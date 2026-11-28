import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ChevronRight } from "lucide-react";
import { PROCEDES, getProcede } from "@/content/procedes";

const SITE = "https://bacfrancaisai.fr";
const CARD = "block h-full rounded-xl bg-[#12121a] border border-[#1e1e2e] hover:border-[#1a9fff]/50 p-4 text-sm font-bold text-[#e8e8f0] transition-colors";

export const dynamicParams = false;

export function generateStaticParams() {
  return PROCEDES.map((p) => ({ slug: p.slug }));
}

const titre = (nom: string) => `${nom} : définition, exemples et effets (bac de français)`;
const nomSimple = (nom: string) => nom.replace(/^(La |Le |L')/, "");

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = getProcede(slug);
  if (!p) return {};
  const url = `${SITE}/figures-de-style/${p.slug}`;
  const description = `${nomSimple(p.nom)} : définition simple, comment la repérer, exemples tirés des œuvres du bac et effets à commenter en analyse linéaire.`;
  return {
    title: { absolute: titre(p.nom) },
    description,
    alternates: { canonical: url },
    openGraph: { type: "article", title: titre(p.nom), description, url },
  };
}

export default async function ProcedePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = getProcede(slug);
  if (!p) notFound();
  const url = `${SITE}/figures-de-style/${p.slug}`;
  const voisins = PROCEDES.filter((x) => x.slug !== p.slug && x.famille === p.famille);
  const autres = PROCEDES.filter((x) => x.slug !== p.slug && x.famille !== p.famille).slice(0, 6 - Math.min(voisins.length, 3));

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "DefinedTerm",
        name: nomSimple(p.nom),
        description: p.definition,
        inDefinedTermSet: { "@type": "DefinedTermSet", name: "Figures de style", url: `${SITE}/figures-de-style` },
      },
      {
        "@type": "FAQPage",
        mainEntity: p.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Accueil", item: SITE },
          { "@type": "ListItem", position: 2, name: "Figures de style", item: `${SITE}/figures-de-style` },
          { "@type": "ListItem", position: 3, name: p.nom, item: url },
        ],
      },
    ],
  };

  return (
    <article className="max-w-3xl mx-auto px-4 py-12">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <nav aria-label="Fil d'Ariane" className="flex flex-wrap items-center gap-1 text-sm text-[#6b7280] mb-8">
        <Link href="/" className="hover:text-[#e8e8f0]">Accueil</Link>
        <ChevronRight size={14} />
        <Link href="/figures-de-style" className="hover:text-[#e8e8f0]">Figures de style</Link>
        <ChevronRight size={14} />
        <span className="text-[#a0b0d0]">{p.nom}</span>
      </nav>

      <h1 className="text-3xl md:text-4xl font-black leading-tight text-white">{p.nom} : définition, exemples et effets</h1>

      <section className="mt-8 rounded-2xl border-l-4 border-[#FFD700] bg-[#FFD700]/5 p-5">
        <h2 className="text-sm font-black uppercase tracking-widest text-[#FFD700]">Définition</h2>
        <p className="mt-2 text-lg leading-relaxed text-[#e8e8f0]">{p.definition}</p>
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-black text-white">Comment la repérer dans un texte</h2>
        <ul className="mt-4 space-y-2 pl-5 list-disc marker:text-[#1a9fff] leading-relaxed text-[#c8cfe0]">
          {p.reperer.map((r) => <li key={r}>{r}</li>)}
        </ul>
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-black text-white">Exemples commentés</h2>
        <div className="mt-4 space-y-4">
          {p.exemples.map((e) => (
            <div key={e.cite} className="rounded-xl bg-[#12121a] border border-[#1e1e2e] p-5">
              <p className="text-lg font-bold text-white">{e.cite}</p>
              <p className="mt-1 text-sm text-[#6b7280]">{e.source}</p>
              <p className="mt-3 leading-relaxed text-[#c8cfe0]">{e.explication}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-black text-white">Quels effets commenter ?</h2>
        <ul className="mt-4 space-y-2 pl-5 list-disc marker:text-[#1a9fff] leading-relaxed text-[#c8cfe0]">
          {p.effets.map((e) => <li key={e}>{e}</li>)}
        </ul>
        {p.confusion && (
          <p className="mt-6 rounded-xl bg-red-500/5 border border-red-500/20 p-4 leading-relaxed text-[#c8cfe0]">
            <strong className="text-red-300">Attention à la confusion : </strong>{p.confusion}
          </p>
        )}
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-black text-white">Comment en parler à l&apos;oral</h2>
        <p className="mt-4 leading-relaxed text-[#c8cfe0]">Ne te contente pas de nommer le procédé : cite, nomme, explique l&apos;effet et relie-le au sens du texte. Par exemple :</p>
        <blockquote className="mt-4 rounded-xl bg-[#0a1543]/60 border border-[#1a9fff]/20 p-5 italic text-[#e8e8f0]">{p.oral}</blockquote>
        <Link href="/analyse" className="mt-6 inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#1a9fff] hover:bg-[#00d9ff] text-[#050a2e] font-bold text-sm transition-colors">
          Repérer les procédés de ton texte avec l&apos;IA <ArrowRight size={16} />
        </Link>
      </section>

      <section className="mt-14">
        <h2 className="text-2xl font-black text-white">Questions fréquentes</h2>
        <div className="mt-4 space-y-3">
          {p.faq.map((f) => (
            <details key={f.q} className="rounded-xl bg-[#12121a] border border-[#1e1e2e] p-5 group">
              <summary className="cursor-pointer font-bold text-white list-none flex justify-between gap-4">{f.q}<span className="text-[#1a9fff] group-open:rotate-45 transition-transform">+</span></summary>
              <p className="mt-3 leading-relaxed text-[#c8cfe0]">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-xl font-black text-white">Autres figures de style</h2>
        <ul className="mt-4 grid gap-3 sm:grid-cols-2">
          {[...voisins, ...autres].map((x) => (
            <li key={x.slug}><Link href={`/figures-de-style/${x.slug}`} className={CARD}>{x.nom}</Link></li>
          ))}
          <li><Link href="/guides/procedes-stylistiques-bac-francais" className={CARD}>Tous les procédés stylistiques pour le bac</Link></li>
          <li><Link href="/analyses-lineaires" className={CARD}>Analyses linéaires rédigées</Link></li>
        </ul>
      </section>
    </article>
  );
}
