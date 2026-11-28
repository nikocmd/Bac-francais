// One page per stylistic device: definition, how to spot it, examples, effect, oral phrasing.
// Examples come from public-domain texts (Rimbaud quotes checked against the Mercure de France edition).
export type Procede = {
  slug: string;
  nom: string;
  famille: "image" | "insistance" | "opposition" | "attenuation" | "son" | "construction" | "versification";
  definition: string;
  reperer: string[];
  exemples: { cite: string; source: string; explication: string }[];
  effets: string[];
  confusion?: string;
  oral: string;
  faq: { q: string; a: string }[];
};

export const FAMILLES: Record<Procede["famille"], string> = {
  image: "Les images",
  insistance: "L'insistance et l'amplification",
  opposition: "L'opposition",
  attenuation: "L'atténuation",
  son: "Les sons",
  construction: "La construction de la phrase",
  versification: "La versification",
};

export const PROCEDES: Procede[] = [
  {
    slug: "metaphore",
    nom: "La métaphore",
    famille: "image",
    definition: "La métaphore rapproche deux réalités sans outil de comparaison (pas de « comme », « tel », « semblable à »). Elle identifie directement un élément (le comparé) à un autre (le comparant) grâce à un point commun.",
    reperer: [
      "Cherche une image qui n'est pas à prendre au sens propre.",
      "Vérifie qu'il n'y a pas d'outil de comparaison : sinon, c'est une comparaison.",
      "Identifie le comparé (ce dont on parle) et le comparant (l'image utilisée).",
      "Si l'image se prolonge sur plusieurs vers ou phrases, on parle de métaphore filée.",
    ],
    exemples: [
      { cite: "« La sève est du champagne et vous monte à la tête »", source: "Rimbaud, « Roman »", explication: "La sève de la nature au printemps est assimilée au champagne : la jeunesse est une ivresse." },
      { cite: "« Pâle dans son lit vert où la lumière pleut »", source: "Rimbaud, « Le Dormeur du val »", explication: "L'herbe devient un « lit », ce qui prolonge l'idée du sommeil et prépare, en creux, l'image du lit de mort." },
      { cite: "« c'est un petit val qui mousse de rayons »", source: "Rimbaud, « Le Dormeur du val »", explication: "La lumière est assimilée à une mousse, comme celle de l'eau ou d'une boisson : le paysage semble pétiller de vie." },
    ],
    effets: [
      "Rendre une idée abstraite concrète et visible.",
      "Créer une image frappante qui surprend le lecteur.",
      "Révéler un lien inattendu entre deux réalités.",
      "Transmettre une émotion ou un jugement (une métaphore peut valoriser ou dévaloriser).",
    ],
    confusion: "Ne confonds pas avec la comparaison, qui utilise un outil (« comme »). « Ce soldat est un lion » est une métaphore ; « ce soldat est courageux comme un lion » est une comparaison.",
    oral: "« Au vers 3, la métaphore du “lit vert” assimile l'herbe à un lit : elle prolonge l'image du sommeil et suggère déjà, discrètement, la mort du soldat. »",
    faq: [
      { q: "Quelle est la différence entre métaphore et comparaison ?", a: "La comparaison utilise un outil de comparaison (comme, tel, pareil à, ressembler à). La métaphore rapproche les deux éléments directement, sans outil." },
      { q: "Qu'est-ce qu'une métaphore filée ?", a: "Une métaphore prolongée sur plusieurs phrases ou vers, avec plusieurs mots qui appartiennent au même champ lexical que le comparant." },
      { q: "Qu'est-ce qu'une métaphore « in absentia » ?", a: "Une métaphore où le comparé n'est pas exprimé : le lecteur doit le deviner. Quand les deux sont présents, on parle de métaphore « in praesentia »." },
    ],
  },
  {
    slug: "comparaison",
    nom: "La comparaison",
    famille: "image",
    definition: "La comparaison rapproche deux éléments (le comparé et le comparant) à l'aide d'un outil de comparaison : « comme », « tel », « ainsi que », « pareil à », « semblable à », « ressembler à »…",
    reperer: [
      "Repère l'outil de comparaison : c'est lui qui distingue la comparaison de la métaphore.",
      "Identifie le comparé, le comparant et le point commun (parfois implicite).",
      "Demande-toi si le rapprochement est attendu ou surprenant.",
    ],
    exemples: [
      { cite: "« Comme des lyres, je tirais les élastiques / De mes souliers blessés »", source: "Rimbaud, « Ma Bohème »", explication: "Les lacets usés deviennent les cordes d'une lyre, symbole de la poésie : l'objet le plus humble devient instrument de création." },
      { cite: "« Un petit baiser, comme une folle araignée, / Te courra par le cou »", source: "Rimbaud, « Rêvé pour l'hiver »", explication: "La comparaison inattendue rend le baiser vivant et chatouilleux, avec humour." },
      { cite: "« Souriant comme / Sourirait un enfant malade »", source: "Rimbaud, « Le Dormeur du val »", explication: "La comparaison insiste sur l'innocence du soldat, mais l'adjectif « malade » glisse un indice inquiétant." },
    ],
    effets: [
      "Rendre une réalité plus concrète en la rapprochant d'une autre, plus familière.",
      "Créer une image surprenante ou poétique.",
      "Orienter le jugement du lecteur (valoriser ou dévaloriser).",
    ],
    confusion: "Tous les « comme » ne sont pas des comparaisons : « comme elle vous trouve naïf » exprime la cause. Il faut qu'il y ait deux éléments rapprochés.",
    oral: "« La comparaison “comme des lyres” transforme les lacets usés en instrument de poésie : Rimbaud fait de sa pauvreté la source même de sa création. »",
    faq: [
      { q: "Quels sont les outils de comparaison ?", a: "Comme, tel, tel que, ainsi que, de même que, pareil à, semblable à, ressembler à, sembler, avoir l'air de…" },
      { q: "Une comparaison doit-elle toujours être poétique ?", a: "Non. Elle peut être banale (« rouge comme une tomate ») ou au contraire très originale. À l'oral, montre en quoi elle est surprenante ou significative." },
    ],
  },
  {
    slug: "personnification",
    nom: "La personnification",
    famille: "image",
    definition: "La personnification attribue des caractéristiques humaines (sentiments, paroles, actions, apparence) à un animal, un objet, une idée ou un élément de la nature.",
    reperer: [
      "Repère un verbe, un adjectif ou un nom normalement réservé aux humains, appliqué à une chose.",
      "Une apostrophe à une chose (« Ô buffet ») est souvent une personnification.",
      "Une majuscule sur un nom commun (« la Nature ») peut aussi en être un indice.",
    ],
    exemples: [
      { cite: "« Le chêne sombre, / Très vieux, a pris cet air si bon des vieilles gens »", source: "Rimbaud, « Le Buffet »", explication: "Le meuble a une expression humaine : il devient un vieillard bienveillant, gardien de la mémoire." },
      { cite: "« C'est un trou de verdure où chante une rivière »", source: "Rimbaud, « Le Dormeur du val »", explication: "La rivière « chante » : la nature est vivante et joyeuse, en contraste avec la mort du soldat." },
      { cite: "« Nature, berce-le chaudement : il a froid. »", source: "Rimbaud, « Le Dormeur du val »", explication: "La Nature est traitée comme une mère à qui le poète demande de bercer le soldat." },
    ],
    effets: [
      "Rendre le décor vivant et expressif.",
      "Créer de l'émotion ou de la proximité avec un objet.",
      "Donner une dimension merveilleuse ou inquiétante.",
    ],
    confusion: "L'allégorie va plus loin : elle représente une idée abstraite par un personnage complet (la Mort avec sa faux). La personnification prête seulement quelques traits humains.",
    oral: "« Rimbaud personnifie la Nature, à qui il s'adresse comme à une mère : “berce-le chaudement”. Cette prière rend la révélation finale encore plus cruelle. »",
    faq: [
      { q: "Quelle différence entre personnification et allégorie ?", a: "La personnification prête des traits humains à une chose. L'allégorie incarne une idée abstraite dans une figure concrète et durable, souvent avec une majuscule (la Justice, la Mort)." },
      { q: "L'animalisation est-elle une personnification ?", a: "Non, c'est l'inverse : l'animalisation donne des traits d'animal à un humain. On parle aussi de réification quand on traite un humain comme un objet." },
    ],
  },
  {
    slug: "anaphore",
    nom: "L'anaphore",
    famille: "insistance",
    definition: "L'anaphore est la répétition d'un même mot ou groupe de mots au début de plusieurs vers, phrases ou propositions successives.",
    reperer: [
      "Regarde le début des vers ou des phrases : le même mot revient-il ?",
      "Compte les occurrences : l'effet grandit avec la répétition.",
      "Note ce qui change après le mot répété : c'est souvent là que le sens progresse.",
    ],
    exemples: [
      { cite: "« dans l'été, dans l'herbe, dans ta joie, / Nature ! »", source: "Rimbaud, « Le Mal »", explication: "La reprise de « dans » crée un rythme ternaire qui célèbre la vie, en contraste avec le massacre décrit autour." },
      { cite: "« Vous êtes amoureux. Loué jusqu'au mois d'août. / Vous êtes amoureux. »", source: "Rimbaud, « Roman »", explication: "La répétition sonne comme un constat ironique : l'état amoureux est affirmé, mais déjà présenté comme passager." },
    ],
    effets: [
      "Insister sur une idée et la graver dans l'esprit du lecteur.",
      "Créer un rythme, une musique proche de l'incantation ou du discours.",
      "Exprimer une émotion forte (colère, passion, obsession).",
    ],
    confusion: "Si la répétition se trouve en fin de vers ou de phrase, c'est une épiphore. Une simple répétition au milieu du texte n'est pas une anaphore.",
    oral: "« L'anaphore de “dans” crée un rythme ternaire qui célèbre la nature : ce moment lyrique s'oppose violemment au tableau du massacre. »",
    faq: [
      { q: "Combien de répétitions faut-il pour une anaphore ?", a: "Au moins deux, en début de vers, de phrase ou de proposition. Plus elles sont nombreuses, plus l'effet d'insistance est fort." },
      { q: "Quelle différence avec l'épiphore ?", a: "L'anaphore répète en début de segment, l'épiphore en fin de segment." },
    ],
  },
  {
    slug: "enumeration-accumulation",
    nom: "L'énumération et l'accumulation",
    famille: "insistance",
    definition: "L'énumération est une suite de termes de même nature ou de même fonction. On parle d'accumulation quand cette liste est longue et produit un effet d'abondance, de surcharge ou d'emportement.",
    reperer: [
      "Repère une suite de noms, d'adjectifs ou de verbes séparés par des virgules ou des « et ».",
      "Regarde si la liste est ordonnée (gradation) ou désordonnée.",
      "Note l'absence ou la présence de mots de liaison : cela change le rythme.",
    ],
    exemples: [
      { cite: "« Tous les hommes sont menteurs, inconstants, faux, bavards, hypocrites, orgueilleux et lâches, méprisables et sensuels »", source: "Musset, On ne badine pas avec l'amour, II, 5", explication: "L'accumulation d'adjectifs péjoratifs a la force d'un réquisitoire contre l'humanité." },
      { cite: "« De linges odorants et jaunes, de chiffons / De femmes ou d'enfants, de dentelles flétries »", source: "Rimbaud, « Le Buffet »", explication: "L'énumération mime le désordre du buffet et l'abondance des souvenirs." },
    ],
    effets: [
      "Donner une impression d'abondance ou de profusion.",
      "Exprimer l'emportement, la colère ou l'enthousiasme.",
      "Créer un rythme et un effet de liste exhaustive.",
    ],
    confusion: "Si les termes sont classés par intensité croissante ou décroissante, c'est une gradation.",
    oral: "« L'accumulation de neuf adjectifs péjoratifs donne à la tirade la force d'un réquisitoire : Perdican accorde tout à Camille, pour mieux renverser son raisonnement ensuite. »",
    faq: [
      { q: "Quelle différence entre énumération et accumulation ?", a: "L'énumération est une simple liste. L'accumulation est une énumération longue, qui produit un effet de surcharge ou d'emportement." },
      { q: "Une énumération est-elle toujours une gradation ?", a: "Non. Il n'y a gradation que si les termes sont ordonnés selon une intensité croissante ou décroissante." },
    ],
  },
  {
    slug: "gradation",
    nom: "La gradation",
    famille: "insistance",
    definition: "La gradation est une énumération dont les termes sont classés par ordre d'intensité croissante (gradation ascendante) ou décroissante (gradation descendante).",
    reperer: [
      "Repère une suite d'au moins trois termes.",
      "Vérifie que leur intensité augmente ou diminue.",
      "Le dernier terme est souvent le plus fort et porte le sens principal.",
    ],
    exemples: [
      { cite: "« Va, cours, vole, et nous venge. »", source: "Corneille, Le Cid, I, 5", explication: "Les verbes de mouvement vont de plus en plus vite (aller, courir, voler) : la gradation traduit l'urgence de la vengeance que Don Diègue confie à son fils." },
      { cite: "« On est souvent trompé en amour, souvent blessé et souvent malheureux »", source: "Musset, On ne badine pas avec l'amour, II, 5", explication: "Les participes vont de la déception à la douleur, puis au malheur : la souffrance amoureuse s'intensifie." },
    ],
    effets: [
      "Donner du dynamisme et une montée en puissance.",
      "Mettre en valeur le dernier terme.",
      "Exprimer une émotion qui s'amplifie.",
    ],
    oral: "« La gradation “va, cours, vole” accélère le rythme et traduit l'impatience de Don Diègue : la vengeance devient une urgence absolue. »",
    faq: [
      { q: "Combien de termes faut-il pour une gradation ?", a: "Au moins trois en général, classés par intensité." },
      { q: "Existe-t-il des gradations descendantes ?", a: "Oui : les termes vont du plus fort au plus faible, souvent pour produire un effet de chute ou d'ironie." },
    ],
  },
  {
    slug: "hyperbole",
    nom: "L'hyperbole",
    famille: "insistance",
    definition: "L'hyperbole est une exagération volontaire qui amplifie une idée, une réalité ou un sentiment, pour frapper le lecteur.",
    reperer: [
      "Cherche les chiffres démesurés, les superlatifs, les mots comme « immense », « infini », « tous », « jamais ».",
      "Demande-toi si l'expression dépasse volontairement la réalité.",
    ],
    exemples: [
      { cite: "« Et fait de cent milliers d'hommes un tas fumant »", source: "Rimbaud, « Le Mal »", explication: "Le nombre démesuré traduit l'ampleur du massacre et la déshumanisation des soldats." },
      { cite: "« le monde n'est qu'un égout sans fond »", source: "Musset, On ne badine pas avec l'amour, II, 5", explication: "L'exagération pousse le pessimisme à son comble, pour mieux préparer le retournement de la tirade." },
      { cite: "« et m'emplit la chope immense »", source: "Rimbaud, « Au Cabaret-Vert »", explication: "L'adjectif traduit le regard émerveillé et l'appétit du jeune voyageur." },
    ],
    effets: [
      "Frapper l'imagination du lecteur.",
      "Exprimer une émotion intense (indignation, admiration, enthousiasme).",
      "Créer un effet comique ou épique selon le contexte.",
    ],
    confusion: "C'est l'inverse de la litote et de l'euphémisme, qui atténuent.",
    oral: "« L'hyperbole “cent milliers d'hommes” montre l'ampleur du massacre et réduit les soldats à une masse : c'est la déshumanisation que Rimbaud dénonce. »",
    faq: [
      { q: "L'hyperbole est-elle toujours exagérée ?", a: "Oui, c'est sa définition : elle dépasse volontairement la réalité pour produire un effet." },
      { q: "Quel est le contraire de l'hyperbole ?", a: "La litote et l'euphémisme, qui disent moins pour suggérer plus ou pour adoucir." },
    ],
  },
  {
    slug: "antithese",
    nom: "L'antithèse",
    famille: "opposition",
    definition: "L'antithèse rapproche dans une même phrase ou un même passage deux mots ou deux idées de sens opposé, pour souligner leur contraste.",
    reperer: [
      "Repère deux termes de sens contraire assez proches dans le texte.",
      "Ils sont souvent placés dans une construction parallèle.",
      "À la différence de l'oxymore, les deux termes ne sont pas directement accolés.",
    ],
    exemples: [
      { cite: "« Nature, berce-le chaudement : il a froid. »", source: "Rimbaud, « Le Dormeur du val »", explication: "L'opposition « chaudement » / « froid » est l'indice le plus net de la mort du soldat." },
      { cite: "« Les crachats rouges de la mitraille / Sifflent tout le jour par l'infini du ciel bleu »", source: "Rimbaud, « Le Mal »", explication: "Le rouge du sang s'oppose au bleu paisible du ciel : la violence humaine contraste avec la beauté du monde." },
    ],
    effets: [
      "Souligner un contraste ou une contradiction.",
      "Montrer un conflit (intérieur ou extérieur).",
      "Donner de la force à une idée en l'opposant à son contraire.",
    ],
    confusion: "Dans l'oxymore, les deux termes opposés sont directement liés (« obscure clarté »). Dans l'antithèse, ils sont séparés dans la phrase.",
    oral: "« L'antithèse entre “chaudement” et “froid” fait comprendre au lecteur, avant la chute, que le soldat ne dort pas : il est mort. »",
    faq: [
      { q: "Quelle différence entre antithèse et oxymore ?", a: "L'oxymore réunit deux termes contraires dans une même expression (« obscure clarté »). L'antithèse les oppose dans une phrase ou un passage." },
      { q: "Une antithèse peut-elle porter sur des idées ?", a: "Oui, elle peut opposer des mots, mais aussi des images, des personnages ou des situations." },
    ],
  },
  {
    slug: "oxymore",
    nom: "L'oxymore",
    famille: "opposition",
    definition: "L'oxymore associe dans une même expression deux termes de sens contraire, qui semblent incompatibles. Il crée une image paradoxale.",
    reperer: [
      "Cherche deux mots contraires directement liés : un nom et son adjectif, un verbe et son adverbe…",
      "L'expression semble illogique au premier abord.",
    ],
    exemples: [
      { cite: "« Cette obscure clarté qui tombe des étoiles »", source: "Corneille, Le Cid, IV, 3", explication: "La lumière des étoiles est à la fois sombre et claire : l'oxymore rend la douceur mystérieuse de la nuit." },
      { cite: "« Belle hideusement d'un ulcère à l'anus »", source: "Rimbaud, « Vénus Anadyomène »", explication: "L'association de la beauté et de la laideur résume le projet du poème : parodier l'idéal classique." },
    ],
    effets: [
      "Créer une image surprenante et frappante.",
      "Exprimer une réalité complexe ou un sentiment ambivalent.",
      "Provoquer le lecteur et l'obliger à réfléchir.",
    ],
    confusion: "Ne confonds pas avec l'antithèse, où les termes opposés sont séparés dans la phrase.",
    oral: "« L'oxymore “belle hideusement” résume la parodie : Rimbaud prétend trouver une beauté dans la laideur et détourne l'idéal de la beauté féminine. »",
    faq: [
      { q: "Faut-il dire « un » ou « une » oxymore ?", a: "On dit « un oxymore ». On rencontre aussi le terme « oxymoron »." },
      { q: "Quel est un exemple célèbre d'oxymore ?", a: "« Cette obscure clarté qui tombe des étoiles » dans Le Cid de Corneille." },
    ],
  },
  {
    slug: "chiasme",
    nom: "Le chiasme",
    famille: "opposition",
    definition: "Le chiasme est une construction en miroir : deux groupes de mots sont disposés selon le schéma A-B / B-A. Il peut opposer ou rapprocher les éléments.",
    reperer: [
      "Repère deux segments qui reprennent les mêmes mots (ou des mots de même nature) dans l'ordre inverse.",
      "Note les éléments A et B pour vérifier le croisement.",
    ],
    exemples: [
      { cite: "« Il faut manger pour vivre, et non pas vivre pour manger. »", source: "Molière, L'Avare, acte III", explication: "Les mots « manger » et « vivre » sont croisés : la construction en miroir oppose une vie raisonnable à la gourmandise." },
    ],
    effets: [
      "Mettre en valeur une opposition ou un renversement.",
      "Créer un effet de symétrie facile à retenir, proche de la maxime.",
      "Suggérer une idée d'enfermement ou d'équilibre.",
    ],
    confusion: "Le parallélisme reprend la même construction dans le même ordre (A-B / A-B). Le chiasme l'inverse (A-B / B-A).",
    oral: "« Le chiasme “manger pour vivre / vivre pour manger” renverse l'ordre des mots pour opposer deux manières de vivre : la formule sonne comme une maxime. »",
    faq: [
      { q: "Comment reconnaître un chiasme ?", a: "Écris les éléments sous la forme A-B / B-A. Si l'ordre est inversé dans la deuxième partie, c'est un chiasme." },
      { q: "Quelle différence avec le parallélisme ?", a: "Le parallélisme garde le même ordre (A-B / A-B) ; le chiasme l'inverse." },
    ],
  },
  {
    slug: "litote",
    nom: "La litote",
    famille: "attenuation",
    definition: "La litote consiste à dire moins pour faire entendre plus. Elle utilise souvent une tournure négative pour exprimer une idée positive forte.",
    reperer: [
      "Cherche une négation qui exprime en réalité une affirmation forte (« ce n'est pas mal » pour « c'est très bien »).",
      "Demande-toi si le sens réel est plus fort que ce qui est dit.",
    ],
    exemples: [
      { cite: "« Va, je ne te hais point. »", source: "Corneille, Le Cid, III, 4", explication: "Chimène ne peut pas avouer son amour à Rodrigue, qui a tué son père. En disant qu'elle ne le hait pas, elle fait entendre qu'elle l'aime toujours." },
    ],
    effets: [
      "Exprimer avec pudeur un sentiment intense.",
      "Suggérer plus qu'on ne dit, en laissant le lecteur comprendre.",
      "Créer un effet d'ironie ou de retenue.",
    ],
    confusion: "L'euphémisme adoucit une réalité désagréable ; la litote atténue l'expression pour renforcer le sens.",
    oral: "« Par la litote “je ne te hais point”, Chimène avoue son amour sans le dire : la retenue rend l'aveu d'autant plus fort. »",
    faq: [
      { q: "Quelle différence entre litote et euphémisme ?", a: "La litote dit moins pour faire entendre plus (elle renforce le sens). L'euphémisme adoucit une réalité pénible (il atténue le sens)." },
      { q: "Une litote est-elle toujours négative ?", a: "Très souvent, mais pas toujours. Ce qui compte, c'est que l'expression soit en retrait par rapport au sens réel." },
    ],
  },
  {
    slug: "euphemisme",
    nom: "L'euphémisme",
    famille: "attenuation",
    definition: "L'euphémisme atténue une réalité brutale, choquante ou douloureuse, en l'exprimant de manière adoucie.",
    reperer: [
      "Repère une manière détournée de parler de la mort, de la maladie, de la violence ou d'un sujet tabou.",
      "Demande-toi quelle réalité est cachée derrière l'expression.",
    ],
    exemples: [
      { cite: "« Il a deux trous rouges au côté droit. »", source: "Rimbaud, « Le Dormeur du val »", explication: "Le mot « mort » n'est jamais écrit : la blessure est simplement décrite. Cet euphémisme rend la révélation plus saisissante." },
      { cite: "« Il dort »", source: "Rimbaud, « Le Dormeur du val »", explication: "Le sommeil, répété trois fois, masque la mort du soldat jusqu'au dernier vers." },
    ],
    effets: [
      "Adoucir une réalité trop dure.",
      "Créer un effet de pudeur ou de respect.",
      "Paradoxalement, renforcer l'émotion en laissant le lecteur comprendre seul.",
    ],
    confusion: "La litote atténue l'expression pour renforcer le sens ; l'euphémisme atténue la réalité elle-même.",
    oral: "« Rimbaud n'écrit jamais le mot “mort” : par l'euphémisme du sommeil, il laisse le lecteur découvrir seul la vérité, ce qui rend la chute plus violente. »",
    faq: [
      { q: "Quels sont des exemples courants d'euphémisme ?", a: "« Il nous a quittés » pour « il est mort », « les personnes âgées » pour « les vieux », « un plan social » pour « des licenciements »." },
      { q: "L'euphémisme peut-il être ironique ?", a: "Oui : en minimisant volontairement une horreur, un auteur peut la rendre encore plus choquante." },
    ],
  },
  {
    slug: "alliteration-assonance",
    nom: "L'allitération et l'assonance",
    famille: "son",
    definition: "L'allitération est la répétition d'un même son consonne dans un groupe de mots. L'assonance est la répétition d'un même son voyelle. Ces jeux sonores créent une musique et peuvent imiter ce dont parle le texte.",
    reperer: [
      "Lis le passage à voix haute et écoute les sons qui reviennent.",
      "Repère les sons, pas les lettres : « c » dans « ciel » se prononce [s].",
      "Note le son entre crochets : allitération en [s], assonance en [i].",
    ],
    exemples: [
      { cite: "« Pour qui sont ces serpents qui sifflent sur vos têtes ? »", source: "Racine, Andromaque, V, 5", explication: "L'allitération en [s] imite le sifflement des serpents qu'Oreste croit voir dans sa folie." },
      { cite: "« Les crachats rouges de la mitraille / Sifflent tout le jour par l'infini du ciel bleu »", source: "Rimbaud, « Le Mal »", explication: "Les sons [s] et [f] font entendre le sifflement des projectiles." },
    ],
    effets: [
      "Imiter un bruit ou un mouvement (harmonie imitative).",
      "Créer une musique, un rythme, une atmosphère.",
      "Mettre en relief des mots importants en les reliant par le son.",
    ],
    oral: "« L'allitération en [s] et en [f] fait entendre le sifflement de la mitraille : le lecteur perçoit la violence de la guerre par le son même du vers. »",
    faq: [
      { q: "Comment ne pas confondre allitération et assonance ?", a: "Allitération = consonnes. Assonance = voyelles. Retiens : A-ssonance comme A, une voyelle." },
      { q: "Combien de répétitions faut-il ?", a: "Il n'y a pas de seuil précis, mais il faut que la répétition soit nette et produise un effet. À l'oral, n'en parle que si tu peux expliquer cet effet." },
    ],
  },
  {
    slug: "parallelisme",
    nom: "Le parallélisme",
    famille: "construction",
    definition: "Le parallélisme reprend la même construction grammaticale dans deux phrases ou segments successifs (A-B / A-B), pour rapprocher ou opposer leur contenu.",
    reperer: [
      "Repère deux segments construits de la même façon (même ordre des mots, mêmes fonctions).",
      "Compare ce qui est identique et ce qui change.",
    ],
    exemples: [
      { cite: "« Tous les hommes sont menteurs, inconstants […] ; toutes les femmes sont perfides, artificieuses […] »", source: "Musset, On ne badine pas avec l'amour, II, 5", explication: "La même construction met les hommes et les femmes sur le même plan : tous sont imparfaits." },
      { cite: "« Je ne parlerai pas, je ne penserai rien »", source: "Rimbaud, « Sensation »", explication: "Les deux propositions négatives parallèles expriment le renoncement du poète à la parole et à la pensée." },
    ],
    effets: [
      "Mettre en relation deux idées (ressemblance ou opposition).",
      "Créer un rythme régulier et marquant.",
      "Donner de la force à une argumentation.",
    ],
    confusion: "Le chiasme inverse l'ordre (A-B / B-A) ; le parallélisme le conserve (A-B / A-B).",
    oral: "« Le parallélisme “Tous les hommes… toutes les femmes…” met les deux sexes à égalité dans le vice : Perdican ne défend aucun camp. »",
    faq: [
      { q: "Le parallélisme est-il une figure d'opposition ?", a: "Il peut opposer ou rapprocher : tout dépend du contenu des deux segments." },
    ],
  },
  {
    slug: "enjambement-rejet-contre-rejet",
    nom: "L'enjambement, le rejet et le contre-rejet",
    famille: "versification",
    definition: "Il y a enjambement quand la phrase déborde d'un vers sur le suivant sans pause. Le rejet est un mot court rejeté au début du vers suivant ; le contre-rejet est un mot court placé à la fin d'un vers et qui appartient à la phrase du vers suivant. Ces procédés mettent un mot en valeur et cassent le rythme régulier.",
    reperer: [
      "Lis le vers : la phrase s'arrête-t-elle à la fin ou continue-t-elle sur le vers suivant ?",
      "Si un ou deux mots seulement débordent au début du vers suivant, c'est un rejet.",
      "Si un ou deux mots en fin de vers annoncent la phrase du vers suivant, c'est un contre-rejet.",
    ],
    exemples: [
      { cite: "« Accrochant follement aux herbes des haillons / D'argent »", source: "Rimbaud, « Le Dormeur du val »", explication: "Le rejet de « D'argent » met en valeur l'éclat de la lumière sur l'eau." },
      { cite: "« Petit-Poucet rêveur, j'égrenais dans ma course / Des rimes. »", source: "Rimbaud, « Ma Bohème »", explication: "Le rejet de « Des rimes » mime le geste de semer et révèle que le vagabond sème de la poésie." },
      { cite: "« Il dort dans le soleil, la main sur sa poitrine, / Tranquille. »", source: "Rimbaud, « Le Dormeur du val »", explication: "Le rejet isole « Tranquille », dernier mot apaisant avant la révélation brutale de la mort." },
    ],
    effets: [
      "Mettre en valeur un mot en l'isolant.",
      "Créer une surprise ou une rupture de rythme.",
      "Imiter un mouvement (débordement, chute, élan).",
    ],
    oral: "« Le rejet de “Tranquille” isole cet adjectif apaisant juste avant la chute : le contraste avec “deux trous rouges” n'en est que plus violent. »",
    faq: [
      { q: "Quelle différence entre rejet et enjambement ?", a: "L'enjambement est le débordement de la phrase sur le vers suivant. Le rejet est un cas particulier : un mot court mis en valeur au début du vers suivant." },
      { q: "Comment parler du rejet à l'oral ?", a: "Cite le mot rejeté, puis explique pourquoi il est mis en relief et ce que cela apporte au sens." },
    ],
  },
  {
    slug: "apostrophe",
    nom: "L'apostrophe",
    famille: "construction",
    definition: "L'apostrophe consiste à interpeller directement une personne, une chose ou une idée, présente ou absente. Elle est souvent introduite par « ô » et suivie d'un point d'exclamation.",
    reperer: [
      "Cherche un nom qui désigne celui à qui l'on s'adresse, souvent entre virgules.",
      "Repère le « ô », le tutoiement, l'impératif.",
    ],
    exemples: [
      { cite: "« – Ô buffet du vieux temps, tu sais bien des histoires »", source: "Rimbaud, « Le Buffet »", explication: "Le poète s'adresse au meuble comme à une personne : l'apostrophe achève sa personnification." },
      { cite: "« J'allais sous le ciel, Muse ! et j'étais ton féal »", source: "Rimbaud, « Ma Bohème »", explication: "L'apostrophe à la Muse reprend la tradition poétique, avec légèreté." },
    ],
    effets: [
      "Créer un ton lyrique ou solennel.",
      "Donner vie à une chose ou à une idée (personnification).",
      "Impliquer le lecteur ou un destinataire.",
    ],
    oral: "« L'apostrophe “Ô buffet du vieux temps” s'adresse au meuble comme à un vieillard : elle achève la personnification et fait du buffet un conteur. »",
    faq: [
      { q: "Quelle est la fonction grammaticale d'une apostrophe ?", a: "On l'appelle elle-même « apostrophe » : c'est un groupe nominal mis en apposition au discours, qui désigne celui à qui l'on parle." },
    ],
  },
];

export const getProcede = (slug: string) => PROCEDES.find((p) => p.slug === slug);
