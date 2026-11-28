// Black Friday 2026 campaign: free users who signed up in the last 2 months.
// Usage:
//   node scripts/black-friday-email.mjs --preview       -> writes the email HTML for review, sends nothing
//   node scripts/black-friday-email.mjs --dry-run       -> lists recipients, sends nothing
//   node scripts/black-friday-email.mjs --test <email>  -> sends one copy to <email>
//   node scripts/black-friday-email.mjs --send          -> sends to every recipient
// Needs in .env.local: NEXT_PUBLIC_SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, RESEND_API_KEY, UNSUBSCRIBE_SECRET.
import { readFileSync, writeFileSync } from "fs";
import { createHmac } from "crypto";

const readEnv = (rel) => {
  try {
    return Object.fromEntries(
      readFileSync(new URL(rel, import.meta.url), "utf8")
        .split(/\r?\n/).filter((l) => l.includes("=") && !l.startsWith("#"))
        .map((l) => [l.slice(0, l.indexOf("=")).trim(), l.slice(l.indexOf("=") + 1).trim().replace(/^"|"$/g, "")])
    );
  } catch { return {}; }
};
// The service role key lives in the local dashboard's .env, not in the app's .env.local.
const env = { ...readEnv("../../dashboard-local/.env"), ...readEnv("../.env.local") };
for (const k of ["NEXT_PUBLIC_SUPABASE_URL", "SUPABASE_SERVICE_ROLE_KEY", "RESEND_API_KEY", "UNSUBSCRIBE_SECRET"]) {
  if (!env[k]) throw new Error(`Missing ${k} in .env.local`);
}

const SITE = "https://bacfrancaisai.fr";
const SINCE = new Date("2026-09-28T00:00:00Z");
const SUBJECT = "⚡ Black Friday : le Premium à 10€ au lieu de 15€";
const sb = { apikey: env.SUPABASE_SERVICE_ROLE_KEY, Authorization: `Bearer ${env.SUPABASE_SERVICE_ROLE_KEY}` };

const token = (id) => createHmac("sha256", env.UNSUBSCRIBE_SECRET).update(id).digest("hex").slice(0, 32);
const unsubUrl = (id) => `${SITE}/desinscription?u=${id}&t=${token(id)}`;

function html(prenom, unsub) {
  const cta = `${SITE}/premium?promo=BLACKFRIDAY`;
  const hi = prenom ? `${prenom}, ` : "";
  const feat = (emoji, titre, sous) => `<td width="50%" valign="top" style="padding:6px">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#0f1a4a;border:1px solid #1e2f73;border-radius:14px"><tr><td style="padding:18px 16px">
      <div style="font-size:28px;line-height:1">${emoji}</div>
      <div style="margin-top:10px;font-size:15px;font-weight:bold;color:#ffffff">${titre}</div>
      <div style="margin-top:4px;font-size:13px;line-height:1.45;color:#a0b0d0">${sous}</div>
    </td></tr></table></td>`;
  const button = (label) => `<table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td align="center" bgcolor="#FFD700" style="background:#FFD700;border-radius:14px">
    <a href="${cta}" style="display:block;padding:18px 24px;font-size:18px;font-weight:900;letter-spacing:.5px;color:#050a2e;text-decoration:none;text-transform:uppercase">${label}</a></td></tr></table>`;

  return `<!doctype html><html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="dark"><title>Black Friday</title></head>
<body style="margin:0;padding:0;background:#050510;font-family:'Helvetica Neue',Arial,sans-serif">
<div style="display:none;max-height:0;overflow:hidden;opacity:0">Le Premium passe à 10 € au lieu de 15 €. Code appliqué automatiquement, jusqu'à mardi minuit.</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" bgcolor="#050510" style="background:#050510"><tr><td align="center" style="padding:24px 12px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px">

<tr><td align="center" style="padding:0 0 18px;font-size:15px;font-weight:900;color:#ffffff">Bac<span style="color:#1a9fff">Français</span><span style="color:#FFD700">AI</span></td></tr>

<tr><td bgcolor="#000000" style="background:#000000;border:2px solid #FFD700;border-radius:22px;padding:36px 24px 32px" align="center">
  <div style="display:inline-block;background:#FFD700;color:#000000;font-size:12px;font-weight:900;letter-spacing:3px;padding:6px 14px;border-radius:999px">-33&nbsp;%</div>
  <div style="margin-top:14px;font-size:44px;line-height:1;font-weight:900;letter-spacing:4px;color:#FFD700">BLACK<br>FRIDAY</div>
  <div style="margin-top:24px;font-size:13px;font-weight:bold;letter-spacing:3px;color:#a0b0d0;text-transform:uppercase">Premium illimité</div>
  <div style="margin-top:6px;line-height:1">
    <span style="font-size:30px;font-weight:bold;color:#6b7280;text-decoration:line-through">15€</span>
    <span style="font-size:76px;font-weight:900;color:#ffffff;letter-spacing:-2px">&nbsp;10€</span><span style="font-size:20px;font-weight:bold;color:#a0b0d0">/mois</span>
  </div>
  <div style="margin:10px 0 26px;font-size:15px;color:#FFD700;font-weight:bold">Ce prix reste le tien tant que tu restes abonné.</div>
  ${button("J'en profite →")}
  <div style="margin-top:12px;font-size:13px;color:#a0b0d0">Code appliqué automatiquement · Résiliable en 1 clic</div>
  <div style="margin-top:18px;display:inline-block;border:1px solid #3a2f00;background:#1a1500;border-radius:10px;padding:8px 14px;font-size:13px;font-weight:bold;color:#FFD700">⏳ Fin mardi 1er décembre à minuit</div>
</td></tr>

<tr><td style="padding:30px 8px 8px" align="center">
  <div style="font-size:22px;font-weight:900;line-height:1.3;color:#ffffff">${hi}le bac de juin arrive vite.</div>
  <div style="margin-top:8px;font-size:15px;line-height:1.55;color:#a0b0d0">Avec le Premium, tu t'entraînes autant que tu veux, sans aucune limite.</div>
</td></tr>

<tr><td style="padding:12px 2px">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
    <tr>${feat("🎤", "Oral noté sur 20", "Tu parles, le jury IA t'écoute, te questionne et te note.")}${feat("📖", "Analyses linéaires", "Tous tes textes analysés en 30 secondes.")}</tr>
    <tr>${feat("⏱️", "Examens blancs", "Chronométrés et corrigés comme le vrai bac.")}${feat("📚", "Ton œuvre", "Questions d'entretien et révisions sur ton œuvre.")}</tr>
  </table>
</td></tr>

<tr><td style="padding:16px 8px 8px">${button("Passer Premium à 10€")}</td></tr>

<tr><td align="center" style="padding:28px 16px 8px;font-size:12px;line-height:1.6;color:#4b5563">
  Offre valable jusqu'au 1er décembre 2026 à 23h59 pour un premier abonnement Premium.<br>
  Tu reçois cet e-mail car tu as un compte sur bacfrancaisai.fr ·
  <a href="${unsub}" style="color:#6b7280;text-decoration:underline">Ne plus recevoir nos offres</a><br>
  BacFrançaisAI · contact@bacfrancaisai.fr
</td></tr>

</table></td></tr></table></body></html>`;
}

function text(prenom, unsub) {
  return `${prenom ? `Salut ${prenom},` : "Salut,"}

Pour le Black Friday, le Premium BacFrançaisAI passe à 10 € par mois au lieu de 15 €, et ce prix reste le tien tant que tu restes abonné.
Analyses linéaires, entraînement à l'oral avec un jury IA noté sur 20, examens blancs et aide sur ton œuvre : tout est illimité.

J'en profite (code appliqué automatiquement) : ${SITE}/premium?promo=BLACKFRIDAY

Offre valable jusqu'au 1er décembre 2026 à 23h59, pour un premier abonnement. Résiliable à tout moment.

Ne plus recevoir nos offres : ${unsub}`;
}

// Usernames like "iris657" become "Iris"; anything too short is dropped so the greeting stays plain.
function firstName(raw) {
  const w = raw.split(/\s+/)[0].replace(/[^\p{L}'-]/gu, "").slice(0, 30);
  return w.length >= 2 ? w[0].toUpperCase() + w.slice(1).toLowerCase() : "";
}

async function recipients() {
  const users = [];
  for (let page = 1; ; page++) {
    const r = await fetch(`${env.NEXT_PUBLIC_SUPABASE_URL}/auth/v1/admin/users?per_page=1000&page=${page}`, { headers: sb });
    const d = await r.json();
    const batch = d.users ?? d;
    users.push(...batch);
    if (batch.length < 1000) break;
  }
  const profiles = await (await fetch(`${env.NEXT_PUBLIC_SUPABASE_URL}/rest/v1/profiles?select=id,is_premium`, { headers: sb })).json();
  const paid = new Set(profiles.filter((p) => p.is_premium).map((p) => p.id));
  return users
    .filter((u) => new Date(u.created_at) >= SINCE)
    .filter((u) => u.email && u.email_confirmed_at)
    .filter((u) => !paid.has(u.id))
    .filter((u) => !u.user_metadata?.marketing_opt_out)
    .map((u) => ({ id: u.id, email: u.email, prenom: firstName(u.user_metadata?.username || u.user_metadata?.full_name || "") }));
}

async function send(to, id, prenom) {
  const unsub = unsubUrl(id);
  const r = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: "BacFrançaisAI <bonjour@bacfrancaisai.fr>",
      reply_to: "contact@bacfrancaisai.fr",
      to: [to],
      subject: SUBJECT,
      html: html(prenom, unsub),
      text: text(prenom, unsub),
      headers: { "List-Unsubscribe": `<${unsub}>` },
    }),
  });
  const d = await r.json();
  if (!r.ok) throw new Error(`${to}: ${JSON.stringify(d)}`);
  return d.id;
}

const [mode, arg] = process.argv.slice(2);
const list = await recipients();

if (mode === "--preview") {
  writeFileSync(arg || "black-friday-apercu.html", html(list[0]?.prenom || "Léa", unsubUrl(list[0]?.id || "apercu")));
  console.log(`Aperçu écrit. ${list.length} destinataires.`);
} else if (mode === "--dry-run") {
  console.log(`${list.length} destinataires :`);
  for (const u of list) console.log(`- ${u.email.replace(/^(.{2}).*(@.*)$/, "$1***$2")} ${u.prenom ? `(${u.prenom})` : ""}`);
} else if (mode === "--test" && (arg || env.TEST_EMAIL)) {
  // Without an address, the test goes to TEST_EMAIL from .env.local.
  // Fake id: the unsubscribe link in a test copy must not opt out a real recipient.
  const me = { id: "test", prenom: list[0]?.prenom ?? "" };
  console.log("Test envoyé :", await send(arg || env.TEST_EMAIL, me.id, me.prenom));
} else if (mode === "--send") {
  let ok = 0;
  for (const u of list) {
    try { await send(u.email, u.id, u.prenom); ok++; } catch (e) { console.error("Échec", e.message); }
    await new Promise((r) => setTimeout(r, 600)); // stay under Resend rate limit
  }
  console.log(`Envoyés : ${ok}/${list.length}`);
} else {
  console.log("Usage : --preview [fichier] | --dry-run | --test <email> | --send");
}
