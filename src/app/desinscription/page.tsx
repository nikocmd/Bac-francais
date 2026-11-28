import type { Metadata } from "next";
import Link from "next/link";
import { createAdminClient } from "@/lib/supabase/admin";
import { validUnsubscribeToken } from "@/lib/unsubscribe";

export const metadata: Metadata = {
  title: "Désinscription",
  robots: { index: false, follow: false },
};

export default async function DesinscriptionPage({ searchParams }: { searchParams: Promise<{ u?: string; t?: string }> }) {
  const { u, t } = await searchParams;
  let ok = false;
  if (u && t && validUnsubscribeToken(u, t)) {
    const admin = createAdminClient();
    const { data } = await admin.auth.admin.getUserById(u);
    if (data.user) {
      const { error } = await admin.auth.admin.updateUserById(u, {
        user_metadata: { ...data.user.user_metadata, marketing_opt_out: true },
      });
      ok = !error;
    }
  }

  return (
    <div className="min-h-[60vh] flex items-center justify-center px-4">
      <div className="max-w-md text-center space-y-4">
        <h1 className="text-2xl font-black text-white">{ok ? "C'est noté" : "Lien invalide"}</h1>
        <p className="text-[#a0b0d0]">
          {ok
            ? "Tu ne recevras plus nos offres par e-mail. Tu continueras à recevoir les e-mails liés à ton compte (confirmation, mot de passe)."
            : "Ce lien de désinscription n'est pas valide. Écris-nous à contact@bacfrancaisai.fr et nous te retirerons de la liste."}
        </p>
        <Link href="/" className="inline-block text-[#1a9fff] font-bold hover:text-[#00d9ff]">Retour à l&apos;accueil</Link>
      </div>
    </div>
  );
}
