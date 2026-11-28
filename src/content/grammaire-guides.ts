import type { Guide } from "./guides";

const D = "2026-11-29";
const ORAL = { label: "S'entraîner à la question de grammaire avec l'IA", href: "/oral" };

export const GRAMMAIRE_GUIDES: Guide[] = [
  {
    slug: "negation-bac-francais",
    title: "La négation : fiche de grammaire pour le bac de français",
    description: "La négation pour la question de grammaire du bac de français : négation totale, partielle, restrictive, lexicale. Méthode d'analyse et exemples corrigés.",
    h1: "La négation : la fiche complète pour la question de grammaire",
    intro: [
      "La négation est l'un des sujets les plus fréquents de la question de grammaire à l'oral du bac de français. Bonne nouvelle : c'est aussi l'un des plus faciles à maîtriser, à condition de connaître les quatre grands types et la bonne façon de les analyser.",
      "Cette fiche te donne les définitions, la méthode et des exemples corrigés tirés des œuvres au programme.",
    ],
    sections: [
      {
        h2: "1. La négation totale",
        p: [
          "Elle porte sur l'ensemble de la proposition. Elle se forme avec « ne… pas » ou « ne… point » (plus littéraire), qui encadrent le verbe conjugué (ou l'auxiliaire aux temps composés).",
          "Exemple : « Les parfums ne font pas frissonner sa narine » (Rimbaud, « Le Dormeur du val »). La phrase affirmative correspondante est « Les parfums font frissonner sa narine » : c'est toute la proposition qui est niée.",
        ],
      },
      {
        h2: "2. La négation partielle",
        p: [
          "Elle ne porte que sur un élément de la phrase : une personne, une chose, le temps, le lieu. Elle se forme avec « ne » associé à un autre mot : rien, personne, jamais, plus, nulle part, aucun, nul, guère.",
          "Exemple : « je ne penserai rien » (Rimbaud, « Sensation »). La négation porte sur le complément d'objet direct, exprimé par le pronom indéfini « rien ».",
        ],
      },
      {
        h2: "3. La négation restrictive (ou exceptive)",
        p: [
          "Formée avec « ne… que », elle n'est pas vraiment négative : elle signifie « seulement ». Elle restreint l'affirmation à un seul élément.",
          "Exemple : « le monde n'est qu'un égout sans fond » (Musset, On ne badine pas avec l'amour, II, 5) signifie « le monde est seulement un égout sans fond ».",
        ],
      },
      {
        h2: "4. La négation lexicale",
        p: ["Elle s'exprime par le vocabulaire et non par la syntaxe : préfixes privatifs (in-, im-, dé-, mal-), mots de sens négatif (refuser, sans, absence), ou prépositions comme « sans ». Exemple : « impossible », « inconnu », « sans bruit »."],
      },
      {
        h2: "La méthode pour répondre à l'oral",
        list: [
          "Relève précisément la ou les négations dans la phrase proposée.",
          "Identifie leur type : totale, partielle, restrictive, lexicale.",
          "Nomme les éléments : « ne » est l'adverbe de négation (discordantiel), « pas », « rien », « jamais »… sont les forclusifs.",
          "Précise sur quoi porte la négation (toute la proposition ou un seul élément).",
          "Termine par une phrase d'interprétation : que produit cette négation dans le texte ?",
        ],
        cta: ORAL,
      },
      {
        h2: "Les pièges à éviter",
        list: [
          "Le « ne » explétif n'est pas une négation : « avant qu'il ne parte » ne veut pas dire qu'il ne part pas. Il est facultatif et appartient à la langue soutenue.",
          "« Ne… que » n'exprime pas une négation mais une restriction.",
          "À l'oral familier, le « ne » disparaît souvent (« je sais pas ») : dans un texte littéraire, cette absence peut imiter la langue parlée.",
        ],
      },
    ],
    faq: [
      { q: "Qu'est-ce que le « ne » explétif ?", a: "Un « ne » qui n'a pas de valeur négative, employé après certains verbes (craindre, empêcher) ou conjonctions (avant que, à moins que) dans la langue soutenue." },
      { q: "Quelle différence entre négation totale et partielle ?", a: "La négation totale porte sur toute la proposition (ne… pas). La partielle ne porte que sur un élément (ne… rien, ne… personne, ne… jamais)." },
      { q: "Comment s'appellent « ne » et « pas » ?", a: "« Ne » est l'adverbe de négation dit discordantiel ; « pas », « rien », « jamais »… sont les forclusifs. On peut aussi dire simplement les deux éléments de la locution adverbiale de négation." },
    ],
    published: D,
    updated: D,
  },
  {
    slug: "propositions-subordonnees-bac-francais",
    title: "Les propositions subordonnées : fiche de grammaire pour le bac",
    description: "Les propositions subordonnées pour la question de grammaire du bac de français : relatives, complétives, circonstancielles. Comment les identifier et les analyser, avec exemples corrigés.",
    h1: "Les propositions subordonnées : la fiche complète pour la question de grammaire",
    intro: [
      "Les propositions subordonnées reviennent très souvent à l'oral du bac de français. On te demande de les identifier, de préciser leur nature, leur mot introducteur et leur fonction.",
      "Il en existe trois grandes familles : les relatives, les conjonctives complétives et les conjonctives circonstancielles. Voici comment les distinguer à coup sûr.",
    ],
    sections: [
      {
        h2: "Rappel : principale et subordonnée",
        p: ["Une phrase complexe contient plusieurs verbes conjugués, donc plusieurs propositions. La proposition subordonnée dépend d'une autre proposition, dite principale (ou régissante), et ne peut pas fonctionner seule. Elle est introduite par un mot subordonnant."],
      },
      {
        h2: "1. La subordonnée relative",
        p: [
          "Elle est introduite par un pronom relatif (qui, que, quoi, dont, où, lequel et ses composés). Ce pronom reprend un nom ou un pronom placé avant : l'antécédent. La relative complète cet antécédent : elle est en général épithète (ou apposée si elle est entre virgules).",
          "Exemple : « avec sa mousse / Que dorait un rayon de soleil arriéré » (Rimbaud, « Au Cabaret-Vert »). « Que » a pour antécédent « mousse » et il est complément d'objet direct du verbe « dorait ». La relative est épithète de « mousse ».",
          "Attention : il faut aussi donner la fonction du pronom relatif dans la subordonnée (sujet, COD, complément du nom…).",
        ],
      },
      {
        h2: "2. La subordonnée conjonctive complétive",
        p: [
          "Elle est introduite par la conjonction « que » (sans antécédent) et complète le plus souvent un verbe. Elle est généralement complément d'objet direct, mais peut aussi être sujet ou attribut.",
          "Exemple : « Je crois qu'il viendra » : « qu'il viendra » est COD du verbe « crois ».",
          "Astuce : si tu peux remplacer la subordonnée par « cela », c'est souvent une complétive.",
        ],
      },
      {
        h2: "3. La subordonnée conjonctive circonstancielle",
        p: [
          "Elle est introduite par une conjonction ou une locution conjonctive de subordination (quand, lorsque, parce que, puisque, comme, si, bien que, afin que, de sorte que…). Elle est complément circonstanciel de la principale et exprime une circonstance.",
          "Exemple : « comme elle vous trouve immensément naïf, […] elle se tourne » (Rimbaud, « Roman ») : subordonnée circonstancielle de cause introduite par « comme ».",
        ],
        list: [
          "Temps : quand, lorsque, dès que, tandis que, avant que…",
          "Cause : parce que, puisque, comme, étant donné que…",
          "Conséquence : si bien que, de sorte que, si… que, tellement… que…",
          "But : pour que, afin que…",
          "Concession : bien que, quoique, même si…",
          "Condition (hypothèse) : si, à condition que, pourvu que…",
          "Comparaison : comme, ainsi que, de même que…",
        ],
      },
      {
        h2: "La méthode pour répondre à l'oral",
        list: [
          "Délimite la subordonnée : du mot subordonnant jusqu'à la fin de la proposition.",
          "Nomme le mot subordonnant et sa nature (pronom relatif, conjonction de subordination).",
          "Donne la nature de la subordonnée (relative, complétive, circonstancielle de…).",
          "Indique sa fonction (épithète de…, COD de…, complément circonstanciel de cause…).",
          "Pour une relative, précise l'antécédent et la fonction du pronom relatif.",
          "Termine par une phrase d'interprétation reliée au texte.",
        ],
        cta: ORAL,
      },
    ],
    faq: [
      { q: "Comment distinguer « que » relatif et « que » conjonction ?", a: "Le « que » relatif a un antécédent (un nom placé avant qu'il reprend) et une fonction dans la subordonnée. Le « que » conjonction n'a pas d'antécédent et n'a aucune fonction : il sert seulement à relier." },
      { q: "Qu'est-ce qu'une relative sans antécédent ?", a: "Une relative introduite par « qui » ou « quiconque » sans nom repris : « Qui dort dîne ». Elle a alors une fonction nominale (ici sujet)." },
      { q: "Faut-il connaître toutes les conjonctions par cœur ?", a: "Non, mais il faut savoir reconnaître la circonstance exprimée. Demande-toi : quand ? pourquoi ? dans quel but ? malgré quoi ? à quelle condition ?" },
    ],
    published: D,
    updated: D,
  },
  {
    slug: "interrogation-bac-francais",
    title: "L'interrogation : fiche de grammaire pour le bac de français",
    description: "L'interrogation pour la question de grammaire du bac de français : interrogation totale et partielle, directe et indirecte, les trois constructions. Méthode et exemples corrigés.",
    h1: "L'interrogation : la fiche complète pour la question de grammaire",
    intro: [
      "L'interrogation est un sujet classique de la question de grammaire. Pour bien répondre, il faut savoir distinguer trois choses : l'interrogation totale ou partielle, directe ou indirecte, et la construction utilisée.",
      "Il faut aussi penser à la valeur de la question dans le texte : toutes les phrases interrogatives n'attendent pas de réponse.",
    ],
    sections: [
      {
        h2: "1. Interrogation totale et partielle",
        p: [
          "L'interrogation totale porte sur l'ensemble de la phrase : on y répond par « oui » ou « non ». Exemple : « Viens-tu ce soir ? »",
          "L'interrogation partielle porte sur un seul élément de la phrase. Elle est introduite par un mot interrogatif (qui, que, quoi, quel, où, quand, comment, pourquoi, combien) et on ne peut pas y répondre par oui ou non. Exemple : « Pour qui sont ces serpents qui sifflent sur vos têtes ? » (Racine, Andromaque, V, 5)",
        ],
      },
      {
        h2: "2. Les trois constructions de l'interrogation directe",
        list: [
          "L'intonation seule (langue familière) : « Tu viens ? »",
          "La locution « est-ce que » (langue courante) : « Est-ce que tu viens ? »",
          "L'inversion du sujet (langue soutenue) : « Viens-tu ? ». Si le sujet est un nom, on le reprend par un pronom : c'est l'inversion complexe (« Pierre vient-il ? »).",
        ],
        p: ["Le choix de la construction indique le niveau de langue : à l'oral, c'est une remarque appréciée du jury."],
      },
      {
        h2: "3. Interrogation directe et indirecte",
        p: [
          "L'interrogation directe se termine par un point d'interrogation et constitue une phrase autonome.",
          "L'interrogation indirecte est une proposition subordonnée qui dépend d'un verbe comme demander, se demander, savoir, ignorer. Elle n'a pas de point d'interrogation et pas d'inversion du sujet. Exemple : « Je me demande s'il viendra » (interrogation indirecte totale, introduite par « si ») ; « Je me demande qui viendra » (indirecte partielle).",
        ],
      },
      {
        h2: "4. La valeur de la question dans le texte",
        list: [
          "Question réelle : on attend une réponse.",
          "Question rhétorique (ou oratoire) : la réponse est évidente, la question sert à convaincre ou à interpeller.",
          "Question délibérative : un personnage s'interroge lui-même (monologue).",
          "Question exprimant une émotion : indignation, surprise, angoisse.",
        ],
      },
      {
        h2: "La méthode pour répondre à l'oral",
        list: [
          "Relève la phrase interrogative.",
          "Dis s'il s'agit d'une interrogation directe ou indirecte, totale ou partielle.",
          "Précise la construction (intonation, « est-ce que », inversion simple ou complexe) et le mot interrogatif éventuel avec sa fonction.",
          "Indique la valeur de la question dans le texte et son effet.",
        ],
        cta: ORAL,
      },
    ],
    faq: [
      { q: "Qu'est-ce qu'une question rhétorique ?", a: "Une question qui n'attend pas de réponse, car celle-ci est évidente. Elle sert à convaincre, à prendre le destinataire à témoin ou à exprimer une émotion." },
      { q: "Comment reconnaître une interrogation indirecte ?", a: "Elle est subordonnée à un verbe comme demander ou savoir, ne comporte pas de point d'interrogation et pas d'inversion du sujet." },
      { q: "Quelle différence entre inversion simple et complexe ?", a: "Dans l'inversion simple, le pronom sujet est placé après le verbe (« Viens-tu ? »). Dans l'inversion complexe, le sujet nom reste devant et il est repris par un pronom après le verbe (« Pierre vient-il ? »)." },
    ],
    published: D,
    updated: D,
  },
];
