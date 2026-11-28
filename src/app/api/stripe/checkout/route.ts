import { stripe, PLANS, type PlanKey } from "@/lib/stripe";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { checkRateLimit } from "@/lib/rateLimit";

const APP_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://bacfrancaisai.fr";

export async function POST(request: Request) {
  try {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return Response.json({ error: "Non connecté" }, { status: 401 });

    if (!checkRateLimit(`checkout:${user.id}`, 5, 60_000)) {
      return Response.json({ error: "Trop de requêtes." }, { status: 429 });
    }

    const { plan, promo } = await request.json();
    const selected = PLANS[plan as PlanKey];
    if (!selected?.priceId) return Response.json({ error: "Offre invalide — recharge la page." }, { status: 400 });

    const { data: profile } = await supabase
      .from("profiles")
      .select("stripe_customer_id")
      .eq("id", user.id)
      .single();

    let customerId: string | null = profile?.stripe_customer_id ?? null;

    // IDs from a previous Stripe account don't exist in the current one.
    if (customerId) {
      const found = await stripe.customers.retrieve(customerId).catch(() => null);
      if (!found || found.deleted) customerId = null;
    }

    if (!customerId) {
      const customer = await stripe.customers.create({
        email: user.email,
        metadata: { supabase_uid: user.id },
      });
      customerId = customer.id;
      await createAdminClient()
        .from("profiles")
        .update({ stripe_customer_id: customerId })
        .eq("id", user.id);
    }

    // Already subscribed: switch the existing subscription instead of creating a second one.
    const existing = await stripe.subscriptions.list({ customer: customerId, status: "active", limit: 1 });
    const sub = existing.data[0];
    if (sub) {
      if (sub.items.data[0]?.price.id === selected.priceId) {
        return Response.json({ error: "Tu as déjà cette offre." }, { status: 400 });
      }
      await stripe.subscriptions.update(sub.id, {
        items: [{ id: sub.items.data[0].id, price: selected.priceId }],
        proration_behavior: "create_prorations",
      });
      return Response.json({ url: `${APP_URL}/premium/success` });
    }

    const base = {
      customer: customerId,
      mode: "subscription" as const,
      line_items: [{ price: selected.priceId, quantity: 1 }],
      success_url: `${APP_URL}/premium/success`,
      cancel_url: `${APP_URL}/premium`,
      metadata: { supabase_uid: user.id, tier: selected.tier },
    };

    // A code from an email link is applied directly. If Stripe refuses it (expired, not a first
    // subscription...), fall back to the normal page where the user can still type a code.
    let session = null;
    if (typeof promo === "string" && /^[A-Z0-9]{3,30}$/.test(promo)) {
      const found = await stripe.promotionCodes.list({ code: promo, active: true, limit: 1 });
      if (found.data[0]) {
        session = await stripe.checkout.sessions
          .create({ ...base, discounts: [{ promotion_code: found.data[0].id }] })
          .catch(() => null);
      }
    }
    if (!session) session = await stripe.checkout.sessions.create({ ...base, allow_promotion_codes: true });

    return Response.json({ url: session.url });
  } catch (err) {
    console.error("[stripe]", err instanceof Error ? err.message : err);
    return Response.json({ error: "Erreur de paiement. Réessaie ou contacte le support." }, { status: 500 });
  }
}
