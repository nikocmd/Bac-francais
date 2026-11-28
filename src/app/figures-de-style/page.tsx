import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PROCEDES, FAMILLES, type Procede } from "@/content/procedes";

export const metadata: Metadata = {
  title: { absolute: "Figures de style : liste, définitions et exemples (bac de français)" },
  description: "Toutes les figures de style à connaître pour le bac de français : métaphore, comparaison, anaphore, oxymore, chiasme, litote… Définitions, exemples tirés des œuvres et effets à commenter.",
  alternates: { canonical: "https://bacfrancaisai.fr/figures-de-style" },
};

export default function FiguresPage() {
  const familles = Object.entries(FAMILLES) as [Procede["famille"], string][];
  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <h1 className="text-3xl md:text-4xl font-black text-white">Figures de style : la liste pour le bac de français</h1>
      <p className="mt-4 text-lg text-[#a0b0d0]">
        Pour chaque figure : une définition simple, la méthode pour la repérer, des exemples tirés des œuvres au programme et la façon d&apos;en parler à l&apos;oral.
      </p>
      {familles.map(([key, label]) => {
        const items = PROCEDES.filter((p) => p.famille === key);
        if (!items.length) return null;
        return (
          <section key={key} className="mt-10">
            <h2 className="text-2xl font-black text-white">{label}</h2>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {items.map((p) => (
                <li key={p.slug}>
                  <Link href={`/figures-de-style/${p.slug}`} className="group block h-full rounded-2xl bg-[#12121a] border border-[#1e1e2e] hover:border-[#1a9fff]/50 p-5 transition-colors">
                    <h3 className="text-lg font-black text-white group-hover:text-[#00d9ff] transition-colors">{p.nom}</h3>
                    <p className="mt-1 text-sm text-[#a0b0d0] line-clamp-3">{p.definition}</p>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        );
      })}
      <div className="mt-12 rounded-2xl bg-[#0a1543]/60 border border-[#1a9fff]/20 p-6 text-[#c8cfe0]">
        <h2 className="text-xl font-black text-white">Repère les procédés de ton texte</h2>
        <p className="mt-2">Colle ton extrait : l&apos;IA relève les procédés, explique leurs effets et rédige l&apos;analyse linéaire complète.</p>
        <Link href="/analyse" className="mt-4 inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#1a9fff] hover:bg-[#00d9ff] text-[#050a2e] font-bold text-sm transition-colors">
          Analyser mon texte <ArrowRight size={16} />
        </Link>
      </div>
    </div>
  );
}
