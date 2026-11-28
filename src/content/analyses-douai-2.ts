import type { Analyse } from "./analyses";

// Texts checked against Rimbaud, Œuvres, Mercure de France (Wikisource).
const D = "2026-11-29";
const DOUAI = "cahier-de-douai-rimbaud-bac-francais";
const base = { auteur: "Arthur Rimbaud", oeuvre: "Cahier de Douai", oeuvreGuide: DOUAI, vers: true, published: D, updated: D };

export const ANALYSES_DOUAI_2: Analyse[] = [
  {
    ...base,
    slug: "roman-rimbaud",
    title: "Roman de Rimbaud : analyse linéaire complète (bac 2027)",
    description: "Analyse linéaire de « Roman » de Rimbaud (« On n'est pas sérieux, quand on a dix-sept ans ») pour l'oral du bac de français : texte, problématique, mouvements, procédés et grammaire.",
    h1: "Roman de Rimbaud : analyse linéaire complète",
    reference: "« Roman », Cahier de Douai, 29 septembre 1870",
    texte: `I
On n'est pas sérieux, quand on a dix-sept ans.
– Un beau soir, foin des bocks et de la limonade,
Des cafés tapageurs aux lustres éclatants !
– On va sous les tilleuls verts de la promenade.

Les tilleuls sentent bon dans les bons soirs de juin !
L'air est parfois si doux, qu'on ferme la paupière ;
Le vent chargé de bruits, – la ville n'est pas loin, –
A des parfums de vigne et des parfums de bière…

II
– Voilà qu'on aperçoit un tout petit chiffon
D'azur sombre, encadré d'une petite branche,
Piqué d'une mauvaise étoile, qui se fond
Avec de doux frissons, petite et toute blanche…

Nuit de juin ! Dix-sept ans ! – On se laisse griser.
La sève est du champagne et vous monte à la tête…
On divague ; on se sent aux lèvres un baiser
Qui palpite là, comme une petite bête…

III
Le cœur fou Robinsonne à travers les romans,
– Lorsque, dans la clarté d'un pâle réverbère,
Passe une demoiselle aux petits airs charmants,
Sous l'ombre du faux-col effrayant de son père…

Et, comme elle vous trouve immensément naïf,
Tout en faisant trotter ses petites bottines,
Elle se tourne, alerte et d'un mouvement vif…
– Sur vos lèvres alors meurent les cavatines…

IV
Vous êtes amoureux. Loué jusqu'au mois d'août.
Vous êtes amoureux. – Vos sonnets La font rire.
Tous vos amis s'en vont, vous êtes mauvais goût.
– Puis l'adorée, un soir, a daigné vous écrire… !

– Ce soir-là,… – vous rentrez aux cafés éclatants,
Vous demandez des bocks ou de la limonade…
– On n'est pas sérieux, quand on a dix-sept ans
Et qu'on a des tilleuls verts sur la promenade.`,
    intro: [
      "« Roman » est daté du 29 septembre 1870. Rimbaud a seize ans, mais il écrit sur l'âge de dix-sept ans, celui des premiers émois. Le poème compte huit quatrains d'alexandrins répartis en quatre parties numérotées, comme les chapitres d'un roman.",
      "Le titre est double : c'est le récit d'une petite histoire d'amour, et c'est aussi la « romance » qu'on se raconte quand on est jeune. Rimbaud la raconte avec tendresse, mais aussi avec une ironie très lucide.",
    ],
    problematique: "Comment Rimbaud raconte-t-il, avec tendresse et ironie, l'ivresse et la désillusion d'un premier amour adolescent ?",
    mouvements: [
      {
        titre: "Premier mouvement : la fuite vers une nuit d'été",
        lignes: "partie I, vers 1 à 8",
        points: [
          { cite: "« On n'est pas sérieux, quand on a dix-sept ans. »", analyse: "Le vers d'ouverture sonne comme une maxime au présent de vérité générale. Le pronom « on » rend l'expérience universelle : tous les adolescents se reconnaissent. Ce vers reviendra à la fin, ce qui donne au poème une structure circulaire." },
          { cite: "« foin des bocks et de la limonade, / Des cafés tapageurs aux lustres éclatants ! »", analyse: "L'interjection familière « foin de » exprime le rejet. L'adolescent fuit les lieux bruyants et artificiels de la ville bourgeoise. Le rythme exclamatif traduit son élan." },
          { cite: "« On va sous les tilleuls verts de la promenade. »", analyse: "Le mouvement va de la ville vers la nature. Les « tilleuls verts » deviennent le refrain du poème : ils symbolisent la fraîcheur et la liberté de la jeunesse." },
          { cite: "« Les tilleuls sentent bon dans les bons soirs de juin ! »", analyse: "Les sensations envahissent la strophe. La répétition « bon… bons » donne une simplicité presque enfantine. L'exclamation traduit l'enthousiasme." },
          { cite: "« L'air est parfois si doux, qu'on ferme la paupière »", analyse: "La subordonnée de conséquence montre l'abandon du corps à la sensation. L'adolescent se laisse porter, les yeux fermés." },
          { cite: "« A des parfums de vigne et des parfums de bière… »", analyse: "La ville reste proche (« la ville n'est pas loin ») : la nature se mêle aux odeurs de la ville. Les points de suspension laissent la rêverie se prolonger." },
        ],
      },
      {
        titre: "Deuxième mouvement : l'ivresse de la nuit",
        lignes: "partie II, vers 9 à 16",
        points: [
          { cite: "« un tout petit chiffon / D'azur sombre, encadré d'une petite branche »", analyse: "Le ciel est vu à travers les branches, comme un petit tableau. La répétition de « petit » et la métaphore du « chiffon » réduisent l'immensité du ciel à une échelle intime, presque enfantine." },
          { cite: "« Piqué d'une mauvaise étoile »", analyse: "L'étoile est piquée comme une épingle sur un tissu. L'adjectif « mauvaise » est ambigu : c'est peut-être une étoile faible, mais l'expression « être né sous une mauvaise étoile » annonce discrètement l'échec amoureux." },
          { cite: "« Nuit de juin ! Dix-sept ans ! – On se laisse griser. »", analyse: "Les phrases nominales exclamatives juxtaposent la saison et l'âge : tout concourt à l'ivresse. Le verbe « griser » relie l'ivresse de l'alcool et celle des sentiments." },
          { cite: "« La sève est du champagne et vous monte à la tête… »", analyse: "La métaphore associe la sève des arbres, la vie de la nature, et le champagne, la fête. Le passage au pronom « vous » implique directement le lecteur dans l'expérience." },
          { cite: "« un baiser / Qui palpite là, comme une petite bête… »", analyse: "Le baiser est seulement rêvé. La comparaison avec une « petite bête » le rend vivant, tremblant, un peu comique. L'adolescent fantasme l'amour avant de le vivre." },
        ],
      },
      {
        titre: "Troisième mouvement : la rencontre",
        lignes: "partie III, vers 17 à 24",
        points: [
          { cite: "« Le cœur fou Robinsonne à travers les romans »", analyse: "Rimbaud invente le verbe « robinsonner », tiré de Robinson Crusoé : le cœur part à l'aventure dans les romans qu'il a lus. Ce néologisme montre que l'adolescent vit l'amour à travers ses lectures. Le mot « romans » fait écho au titre." },
          { cite: "« Passe une demoiselle aux petits airs charmants, / Sous l'ombre du faux-col effrayant de son père… »", analyse: "La jeune fille apparaît sous un réverbère, comme dans une scène de roman. Mais l'ombre du père bourgeois, réduit à son « faux-col effrayant », introduit une touche comique et rappelle les conventions sociales." },
          { cite: "« comme elle vous trouve immensément naïf »", analyse: "L'adverbe « immensément » est ironique : le narrateur se moque de sa propre naïveté. La subordonnée de cause montre que la jeune fille a déjà percé le garçon à jour." },
          { cite: "« Tout en faisant trotter ses petites bottines, / Elle se tourne, alerte et d'un mouvement vif… »", analyse: "Le verbe « trotter » et les adjectifs « alerte », « vif » donnent à la jeune fille une légèreté presque moqueuse. C'est elle qui mène le jeu." },
          { cite: "« Sur vos lèvres alors meurent les cavatines… »", analyse: "Les cavatines sont de courts airs d'opéra. La métaphore montre que les belles déclarations préparées s'éteignent avant d'être prononcées. Le verbe « meurent » marque le premier échec." },
        ],
      },
      {
        titre: "Quatrième mouvement : la désillusion et le retour",
        lignes: "partie IV, vers 25 à 32",
        points: [
          { cite: "« Vous êtes amoureux. Loué jusqu'au mois d'août. »", analyse: "La phrase courte, répétée deux fois, sonne comme un constat. L'image du logement « loué jusqu'au mois d'août » rend cet amour provisoire : il est déjà annoncé comme passager." },
          { cite: "« Vos sonnets La font rire. »", analyse: "La majuscule de « La » est ironique : la jeune fille est divinisée par l'amoureux. Mais elle se moque des poèmes qu'il lui écrit. Rimbaud se moque ici du jeune poète qu'il est lui-même." },
          { cite: "« Tous vos amis s'en vont, vous êtes mauvais goût. »", analyse: "L'amour isole l'adolescent. L'expression familière « être mauvais goût » imite le langage des jeunes." },
          { cite: "« Puis l'adorée, un soir, a daigné vous écrire… ! »", analyse: "Le verbe « daigné » souligne la condescendance de la jeune fille. La ponctuation « … ! » laisse entendre que cette lettre met fin à l'histoire, sans qu'on sache ce qu'elle contient." },
          { cite: "« vous rentrez aux cafés éclatants, / Vous demandez des bocks ou de la limonade… »", analyse: "Le garçon retourne exactement dans les lieux qu'il fuyait au début du poème. La reprise des mêmes mots (« cafés éclatants », « bocks », « limonade ») montre que l'aventure est terminée." },
          { cite: "« On n'est pas sérieux, quand on a dix-sept ans / Et qu'on a des tilleuls verts sur la promenade. »", analyse: "Le premier vers revient, prolongé par un ajout : la nature d'été suffit à expliquer cette légèreté. La boucle est bouclée, mais la tonalité est souriante : l'échec n'est pas tragique, il fait partie de la jeunesse." },
        ],
      },
    ],
    conclusion: [
      "« Roman » raconte en quatre chapitres une histoire d'amour d'été : la fuite vers la nature, l'ivresse, la rencontre, puis la déception et le retour au point de départ. Rimbaud mêle la tendresse pour les émotions adolescentes et une ironie très lucide sur leurs illusions.",
      "Le poème illustre le parcours « Émancipations créatrices » : le jeune poète se moque des clichés romantiques et de ses propres sonnets, et invente une langue libre (« Robinsonne », « mauvais goût »). On peut le rapprocher de « Rêvé pour l'hiver », autre rêverie amoureuse du recueil.",
    ],
    grammaire: {
      question: "Analysez la proposition subordonnée dans « Et, comme elle vous trouve immensément naïf, […] elle se tourne ».",
      reponse: "« comme elle vous trouve immensément naïf » est une proposition subordonnée conjonctive circonstancielle de cause. Elle est introduite par la conjonction de subordination « comme », placée en tête de phrase, et dépend de la proposition principale « elle se tourne ». Elle explique pourquoi la jeune fille se détourne. Dans la subordonnée, « immensément naïf » est attribut du complément d'objet direct « vous ».",
    },
    faq: [
      { q: "Quelle est la forme de « Roman » ?", a: "Huit quatrains d'alexandrins à rimes croisées, regroupés en quatre parties numérotées comme les chapitres d'un roman." },
      { q: "Que signifie le verbe « Robinsonne » ?", a: "C'est un néologisme de Rimbaud formé sur Robinson Crusoé : le cœur part à l'aventure, comme un naufragé, à travers les romans qu'il a lus." },
      { q: "Le poème est-il triste ?", a: "Pas vraiment. L'histoire se termine par une déception, mais le ton reste léger et ironique : l'échec fait partie de la jeunesse." },
    ],
  },
  {
    ...base,
    slug: "au-cabaret-vert-rimbaud",
    title: "Au Cabaret-Vert de Rimbaud : analyse linéaire complète (bac 2027)",
    description: "Analyse linéaire de « Au Cabaret-Vert, cinq heures du soir » de Rimbaud (Cahier de Douai) pour l'oral du bac de français : texte, problématique, mouvements, procédés et grammaire.",
    h1: "Au Cabaret-Vert de Rimbaud : analyse linéaire complète",
    reference: "« Au Cabaret-Vert, cinq heures du soir », Cahier de Douai, octobre 1870",
    texte: `Depuis huit jours, j'avais déchiré mes bottines
Aux cailloux des chemins. J'entrais à Charleroi,
– Au Cabaret-Vert : je demandai des tartines
De beurre et du jambon qui fût à moitié froid.

Bienheureux, j'allongeai les jambes sous la table
Verte : je contemplai les sujets très naïfs
De la tapisserie. – Et ce fut adorable,
Quand la fille aux tétons énormes, aux yeux vifs,

– Celle-là, ce n'est pas un baiser qui l'épeure ! –
Rieuse, m'apporta des tartines de beurre,
Du jambon tiède, dans un plat colorié,

Du jambon rose et blanc parfumé d'une gousse
D'ail, – et m'emplit la chope immense, avec sa mousse
Que dorait un rayon de soleil arriéré.`,
    intro: [
      "« Au Cabaret-Vert, cinq heures du soir » est un sonnet écrit en octobre 1870, pendant la deuxième fugue de Rimbaud en Belgique. Le Cabaret-Vert était une véritable auberge de Charleroi.",
      "Le poème raconte une simple halte : un repas, une servante souriante, une bière. Rimbaud transforme ce moment banal en instant de bonheur parfait, et fait entrer dans le sonnet la vie la plus quotidienne.",
    ],
    problematique: "Comment Rimbaud fait-il d'une simple halte dans une auberge un moment de bonheur parfait ?",
    mouvements: [
      {
        titre: "Premier mouvement : l'arrivée du voyageur fatigué",
        lignes: "vers 1 à 4",
        points: [
          { cite: "« Depuis huit jours, j'avais déchiré mes bottines / Aux cailloux des chemins. »", analyse: "Le poème commence par un récit au passé, comme une page de journal. Le plus-que-parfait installe la fatigue de la marche. Les « bottines déchirées » rappellent les « souliers blessés » de « Ma Bohème » : c'est le même poète vagabond." },
          { cite: "« J'entrais à Charleroi, / – Au Cabaret-Vert »", analyse: "Le lieu est réel et précis. Le nom de l'auberge, en italique dans l'original, introduit la couleur verte qui revient dans le poème." },
          { cite: "« je demandai des tartines / De beurre et du jambon qui fût à moitié froid »", analyse: "Le vocabulaire est prosaïque : tartines, beurre, jambon. Ces mots n'appartiennent pas à la poésie traditionnelle. Le subjonctif imparfait « fût » crée un décalage amusant entre la langue soutenue et le sujet très simple." },
        ],
      },
      {
        titre: "Deuxième mouvement : le bien-être et la contemplation",
        lignes: "vers 5 à 8",
        points: [
          { cite: "« Bienheureux, j'allongeai les jambes sous la table / Verte »", analyse: "L'adjectif « Bienheureux », en tête de vers, a une résonance presque religieuse : le bonheur est total. Le geste d'allonger les jambes traduit le repos du corps. Le rejet de « Verte » met en valeur la couleur de l'auberge." },
          { cite: "« je contemplai les sujets très naïfs / De la tapisserie »", analyse: "Le verbe « contempler » est noble pour regarder une tapisserie naïve. Le poète porte un regard attendri sur les choses simples, comme un enfant." },
          { cite: "« – Et ce fut adorable »", analyse: "Le tiret et le passé simple annoncent l'événement du poème. L'adjectif familier « adorable » traduit un émerveillement spontané." },
          { cite: "« la fille aux tétons énormes, aux yeux vifs »", analyse: "Le portrait de la servante est sensuel et direct. Le mot familier « tétons » choque les codes de la poésie de l'époque. Mais les « yeux vifs » lui donnent aussi de la gaieté et de l'esprit." },
        ],
      },
      {
        titre: "Troisième mouvement : le service, une fête des sens",
        lignes: "vers 9 à 14",
        points: [
          { cite: "« – Celle-là, ce n'est pas un baiser qui l'épeure ! – »", analyse: "L'incise entre tirets est un commentaire du narrateur, sur un ton familier. Le mot « épeure » (effraie) est un régionalisme. La phrase révèle le désir du jeune garçon et l'assurance joyeuse de la servante." },
          { cite: "« Rieuse, m'apporta des tartines de beurre, / Du jambon tiède, dans un plat colorié »", analyse: "La reprise des mots de la commande (« tartines de beurre », « jambon ») montre que le désir est exaucé. Le jambon est maintenant « tiède » : le plaisir dépasse l'attente. Les adjectifs de couleur rendent la scène vivante, comme un tableau." },
          { cite: "« Du jambon rose et blanc parfumé d'une gousse / D'ail »", analyse: "Les sensations se multiplient : couleurs, odeurs. Le rejet de « D'ail » au dernier tercet est audacieux : un mot très ordinaire est placé en valeur, avec humour." },
          { cite: "« et m'emplit la chope immense, avec sa mousse »", analyse: "L'adjectif « immense » traduit le regard émerveillé et l'appétit du voyageur. Le verbe « emplit » suggère la plénitude." },
          { cite: "« Que dorait un rayon de soleil arriéré. »", analyse: "Le dernier vers transforme la bière en or sous un rayon de soleil : le quotidien devient beauté. L'adjectif « arriéré » (en retard) désigne le soleil de fin d'après-midi, qui rappelle l'heure du titre. Le poème se termine sur une lumière douce, image du bonheur atteint." },
        ],
      },
    ],
    conclusion: [
      "Dans ce sonnet, Rimbaud raconte une halte très simple : un voyageur fatigué, un repas, une servante, une bière. Mais par le regard émerveillé du poète, ce moment devient une fête des sens et un instant de bonheur parfait.",
      "Le poème montre l'émancipation de Rimbaud : il fait entrer dans le sonnet des mots familiers et des objets du quotidien, et refuse les sujets nobles. On peut le rapprocher de « La Maline », écrit dans le même lieu, et de « Ma Bohème », qui célèbre aussi la liberté du vagabond.",
    ],
    grammaire: {
      question: "Analysez la proposition subordonnée dans « avec sa mousse / Que dorait un rayon de soleil arriéré ».",
      reponse: "« Que dorait un rayon de soleil arriéré » est une proposition subordonnée relative introduite par le pronom relatif « que », dont l'antécédent est le nom « mousse ». Le pronom « que » est complément d'objet direct du verbe « dorait ». Le sujet du verbe, « un rayon de soleil arriéré », est inversé : il est placé après le verbe. La relative est épithète de l'antécédent « mousse ».",
    },
    faq: [
      { q: "Le Cabaret-Vert existait-il vraiment ?", a: "Oui, c'était une auberge de Charleroi, en Belgique, appelée la Maison Verte. Rimbaud s'y est arrêté pendant sa fugue d'octobre 1870." },
      { q: "Pourquoi ce poème est-il original ?", a: "Parce qu'il fait d'un sujet très banal, un repas dans une auberge, la matière d'un sonnet, avec un vocabulaire familier." },
      { q: "Quel est le lien avec « La Maline » ?", a: "Les deux sonnets se passent dans une auberge de Charleroi et mettent en scène une servante. Ils se répondent dans le recueil." },
    ],
  },
  {
    ...base,
    slug: "reve-pour-l-hiver-rimbaud",
    title: "Rêvé pour l'hiver de Rimbaud : analyse linéaire complète (bac 2027)",
    description: "Analyse linéaire de « Rêvé pour l'hiver » de Rimbaud (Cahier de Douai) pour l'oral du bac de français : texte, problématique, mouvements, procédés, conclusion et grammaire.",
    h1: "Rêvé pour l'hiver de Rimbaud : analyse linéaire complète",
    reference: "« Rêvé pour l'hiver », Cahier de Douai, 7 octobre 1870",
    texte: `À… Elle.

L'hiver, nous irons dans un petit wagon rose
    Avec des coussins bleus.
Nous serons bien. Un nid de baisers fous repose
    Dans chaque coin moelleux.

Tu fermeras l'œil, pour ne point voir, par la glace,
    Grimacer les ombres des soirs,
Ces monstruosités hargneuses, populace
    De démons noirs et de loups noirs.

Puis tu te sentiras la joue égratignée…
Un petit baiser, comme une folle araignée,
    Te courra par le cou…

Et tu me diras : « Cherche ! » en inclinant la tête,
– Et nous prendrons du temps à trouver cette bête
    – Qui voyage beaucoup…`,
    intro: [
      "« Rêvé pour l'hiver » est daté du 7 octobre 1870 et porte la mention « En wagon ». Rimbaud, pendant sa fugue, imagine un voyage amoureux en train avec une jeune femme. Le poème est dédié « À… Elle », une destinataire mystérieuse.",
      "C'est un sonnet original : il alterne des alexandrins et des vers courts, ce qui lui donne un rythme léger et irrégulier, comme celui d'un train.",
    ],
    problematique: "Comment Rimbaud transforme-t-il un voyage en train en rêverie amoureuse, à la fois tendre et malicieuse ?",
    mouvements: [
      {
        titre: "Premier mouvement : un cocon amoureux",
        lignes: "vers 1 à 4",
        points: [
          { cite: "« L'hiver, nous irons dans un petit wagon rose / Avec des coussins bleus. »", analyse: "Le futur de l'indicatif présente le rêve comme une certitude. Le « nous » unit le poète et la femme aimée. Les couleurs douces (« rose », « bleus ») et l'adjectif « petit » créent un univers enfantin et protecteur, qui contraste avec l'hiver." },
          { cite: "« Nous serons bien. »", analyse: "Phrase très courte et simple : le bonheur se dit sans emphase. Elle exprime le confort et la sécurité." },
          { cite: "« Un nid de baisers fous repose / Dans chaque coin moelleux. »", analyse: "La métaphore du « nid » associe la douceur et l'intimité. L'adjectif « fous » introduit une passion qui contraste avec le verbe « repose ». Le wagon devient un refuge amoureux." },
        ],
      },
      {
        titre: "Deuxième mouvement : la menace du monde extérieur",
        lignes: "vers 5 à 8",
        points: [
          { cite: "« Tu fermeras l'œil, pour ne point voir, par la glace »", analyse: "La « glace » désigne la vitre du wagon, qui sépare l'intérieur protégé du monde extérieur. Fermer les yeux, c'est refuser de voir ce qui fait peur." },
          { cite: "« Grimacer les ombres des soirs »", analyse: "Les ombres sont personnifiées par le verbe « grimacer ». Le paysage nocturne qui défile devient inquiétant, comme dans un conte." },
          { cite: "« Ces monstruosités hargneuses, populace / De démons noirs et de loups noirs. »", analyse: "L'accumulation de termes péjoratifs et la répétition de « noirs » créent une atmosphère de cauchemar d'enfant. Le contraste avec le rose et le bleu du premier quatrain renforce la douceur du refuge. Le mot « populace » donne aussi une nuance sociale : le couple s'isole de la foule." },
        ],
      },
      {
        titre: "Troisième mouvement : le jeu amoureux",
        lignes: "vers 9 à 14",
        points: [
          { cite: "« Puis tu te sentiras la joue égratignée… »", analyse: "Le connecteur « Puis » fait avancer le scénario rêvé. La sensation d'égratignure intrigue : on ne comprend qu'au vers suivant qu'il s'agit d'un baiser." },
          { cite: "« Un petit baiser, comme une folle araignée, / Te courra par le cou… »", analyse: "La comparaison inattendue fait du baiser un petit animal qui court sur la peau. L'araignée, d'habitude effrayante, devient ici un jeu tendre et chatouilleux. Elle répond aux « monstres » du quatrain précédent, mais en version amusante." },
          { cite: "« Et tu me diras : « Cherche ! » en inclinant la tête »", analyse: "Le discours direct et l'impératif « Cherche ! » transforment la scène en jeu. C'est la jeune femme qui invite le poète, avec complicité." },
          { cite: "« Et nous prendrons du temps à trouver cette bête / – Qui voyage beaucoup… »", analyse: "La « bête » est le baiser. L'expression « prendre du temps » suggère, avec malice, les caresses du couple. La relative finale joue avec le thème du voyage : comme le train, le baiser « voyage ». Les points de suspension laissent la suite à l'imagination du lecteur." },
        ],
      },
    ],
    conclusion: [
      "Rimbaud invente une rêverie amoureuse à l'abri du monde : un wagon douillet, des monstres tenus à distance derrière la vitre, puis un jeu de baisers plein de tendresse et de malice. Le futur montre qu'il s'agit d'un rêve, celui d'un adolescent en fugue.",
      "La forme, avec l'alternance de vers longs et courts, rend le poème léger et vivant. L'humour des images (le baiser comme une araignée) montre la liberté du jeune poète vis-à-vis de la poésie amoureuse traditionnelle. On peut rapprocher ce texte de « Roman », autre histoire d'amour vue avec tendresse et ironie.",
    ],
    grammaire: {
      question: "Relevez et analysez les verbes au futur dans le premier quatrain. Quelle est leur valeur ?",
      reponse: "Les verbes « irons » (verbe aller) et « serons » (verbe être) sont conjugués au futur simple de l'indicatif, à la première personne du pluriel. Ce futur a une valeur de projection : il présente un projet rêvé comme une certitude. Il exprime le désir du poète d'un avenir heureux avec la femme aimée, ce qu'annonce aussi le titre « Rêvé pour l'hiver ».",
    },
    faq: [
      { q: "Pourquoi le poème mélange-t-il des vers longs et des vers courts ?", a: "L'alternance d'alexandrins et de vers de six ou huit syllabes donne un rythme léger et irrégulier, qui peut évoquer le mouvement du train et le jeu amoureux." },
      { q: "Qui est « Elle » dans la dédicace ?", a: "Une destinataire anonyme. Les points de suspension entretiennent le mystère : c'est surtout une femme rêvée." },
      { q: "Que représente « la bête » à la fin ?", a: "Le baiser, comparé plus haut à une « folle araignée ». Le couple prend son temps pour le « trouver », ce qui suggère des caresses." },
    ],
  },
  {
    ...base,
    slug: "le-buffet-rimbaud",
    title: "Le Buffet de Rimbaud : analyse linéaire complète (bac 2027)",
    description: "Analyse linéaire du sonnet « Le Buffet » de Rimbaud (Cahier de Douai) pour l'oral du bac de français : texte, problématique, mouvements, procédés, conclusion et grammaire.",
    h1: "Le Buffet de Rimbaud : analyse linéaire complète",
    reference: "« Le Buffet », Cahier de Douai, octobre 1870",
    texte: `C'est un large buffet sculpté ; le chêne sombre,
Très vieux, a pris cet air si bon des vieilles gens ;
Le buffet est ouvert, et verse dans son ombre
Comme un flot de vin vieux, des parfums engageants ;

Tout plein, c'est un fouillis de vieilles vieilleries,
De linges odorants et jaunes, de chiffons
De femmes ou d'enfants, de dentelles flétries,
De fichus de grand'mère où sont peints des griffons ;

– C'est là qu'on trouverait les médaillons, les mèches
De cheveux blancs ou blonds, les portraits, les fleurs sèches
Dont le parfum se mêle à des parfums de fruits.

– Ô buffet du vieux temps, tu sais bien des histoires,
Et tu voudrais conter tes contes, et tu bruis
Quand s'ouvrent lentement tes grandes portes noires.`,
    intro: [
      "« Le Buffet » est un sonnet écrit en octobre 1870. Rimbaud y décrit un simple meuble de famille, un vieux buffet en chêne. Ce sujet très ordinaire surprend dans un recueil marqué par la révolte et la fugue.",
      "Mais le buffet devient un personnage : il garde la mémoire des générations passées et semble prêt à raconter des histoires. Le poème transforme un objet en lieu de souvenirs.",
    ],
    problematique: "Comment Rimbaud fait-il d'un simple meuble un gardien vivant de la mémoire familiale ?",
    mouvements: [
      {
        titre: "Premier mouvement : un meuble humanisé",
        lignes: "vers 1 à 4",
        points: [
          { cite: "« C'est un large buffet sculpté ; le chêne sombre »", analyse: "Le présentatif « C'est » ouvre une description, comme dans « Le Dormeur du val ». Le buffet est imposant (« large »), travaillé (« sculpté ») et ancien. La couleur « sombre » installe une atmosphère de mystère." },
          { cite: "« Très vieux, a pris cet air si bon des vieilles gens »", analyse: "La personnification rapproche le meuble des personnes âgées : il a un visage, une expression. La répétition de « vieux / vieilles » insiste sur l'âge, mais avec tendresse (« si bon »)." },
          { cite: "« Le buffet est ouvert, et verse dans son ombre / Comme un flot de vin vieux, des parfums engageants »", analyse: "Le buffet ouvert « verse » ses odeurs comme une bouteille. La comparaison avec le « vin vieux » associe l'âge à la richesse et au plaisir. L'adjectif « engageants » invite le lecteur à s'approcher." },
        ],
      },
      {
        titre: "Deuxième mouvement : un inventaire de souvenirs",
        lignes: "vers 5 à 11",
        points: [
          { cite: "« Tout plein, c'est un fouillis de vieilles vieilleries »", analyse: "Le mot familier « fouillis » montre le désordre. Le pléonasme « vieilles vieilleries » est volontaire : il insiste sur l'accumulation des objets du passé, avec un ton affectueux." },
          { cite: "« De linges odorants et jaunes, de chiffons / De femmes ou d'enfants, de dentelles flétries »", analyse: "L'énumération, rythmée par l'anaphore de « de », mime le désordre du buffet. Les adjectifs « jaunes » et « flétries » montrent l'usure du temps. Les objets évoquent toute une famille : femmes, enfants." },
          { cite: "« De fichus de grand'mère où sont peints des griffons »", analyse: "La « grand'mère » introduit les générations passées. Les griffons, créatures légendaires, ajoutent une touche de merveilleux qui annonce les « contes » de la fin." },
          { cite: "« C'est là qu'on trouverait les médaillons, les mèches / De cheveux blancs ou blonds, les portraits, les fleurs sèches »", analyse: "Le conditionnel « trouverait » ouvre l'imagination. Ces objets sont des reliques intimes : on garde une mèche de cheveux ou un portrait en souvenir d'un être cher. L'opposition « blancs ou blonds » réunit les vieillards et les enfants, toute la chaîne des générations." },
          { cite: "« Dont le parfum se mêle à des parfums de fruits. »", analyse: "Le tercet se termine sur les odeurs, comme le premier quatrain. Le passé (fleurs sèches) se mêle au présent (fruits) : la mémoire reste vivante." },
        ],
      },
      {
        titre: "Troisième mouvement : le buffet conteur",
        lignes: "vers 12 à 14",
        points: [
          { cite: "« – Ô buffet du vieux temps, tu sais bien des histoires »", analyse: "L'apostrophe lyrique « Ô buffet » et le tutoiement s'adressent au meuble comme à une personne. Le poète lui prête un savoir : il garde la mémoire des familles." },
          { cite: "« Et tu voudrais conter tes contes, et tu bruis »", analyse: "Le polyptote « conter tes contes » et la répétition de « et » donnent un rythme de récit populaire. Le buffet « voudrait » parler : il a presque une volonté. Le verbe « bruis » (de bruire) fait entendre le craquement du bois comme un murmure." },
          { cite: "« Quand s'ouvrent lentement tes grandes portes noires. »", analyse: "Le dernier vers, ralenti par l'adverbe « lentement », mime l'ouverture solennelle des portes. Le buffet devient une porte vers le passé, et le poème se termine sur une image mystérieuse, comme le début d'un conte." },
        ],
      },
    ],
    conclusion: [
      "Dans ce sonnet, Rimbaud transforme un meuble ordinaire en personnage. Par la personnification, l'énumération des objets et l'apostrophe finale, le vieux buffet devient le gardien de la mémoire familiale et un conteur prêt à parler.",
      "Le poème montre une autre facette du Cahier de Douai : la révolte n'empêche pas la tendresse pour le passé et les choses simples. Rimbaud prouve que la poésie peut naître de n'importe quel objet. On peut rapprocher ce texte du « Cabaret-Vert », qui célèbre aussi un décor quotidien.",
    ],
    grammaire: {
      question: "Analysez la proposition subordonnée dans « Dont le parfum se mêle à des parfums de fruits ».",
      reponse: "C'est une proposition subordonnée relative introduite par le pronom relatif « dont », qui a pour antécédent « les fleurs sèches ». Le pronom « dont » est complément du nom « parfum » (le parfum des fleurs sèches). La relative est épithète de son antécédent.",
    },
    faq: [
      { q: "Pourquoi Rimbaud écrit-il un poème sur un buffet ?", a: "Pour montrer que la poésie peut naître d'un objet ordinaire. Le buffet devient le symbole de la mémoire familiale et des histoires transmises." },
      { q: "Quel est le procédé principal du poème ?", a: "La personnification : le buffet a l'air bon des vieilles gens, sait des histoires, voudrait les conter et « bruit »." },
      { q: "Quelle est la forme du poème ?", a: "Un sonnet en alexandrins : deux quatrains et deux tercets." },
    ],
  },
  {
    ...base,
    slug: "la-maline-rimbaud",
    title: "La Maline de Rimbaud : analyse linéaire complète (bac 2027)",
    description: "Analyse linéaire du sonnet « La Maline » de Rimbaud (Cahier de Douai) pour l'oral du bac de français : texte, problématique, mouvements, procédés, conclusion et grammaire.",
    h1: "La Maline de Rimbaud : analyse linéaire complète",
    reference: "« La Maline », Cahier de Douai, Charleroi, octobre 1870",
    texte: `Dans la salle à manger brune, que parfumait
Une odeur de vernis et de fruits, à mon aise
Je ramassais un plat de je ne sais quel met
Belge, et je m'épatais dans mon immense chaise.

En mangeant, j'écoutais l'horloge, – heureux et coi.
La cuisine s'ouvrit avec une bouffée,
– Et la servante vint, je ne sais pas pourquoi,
Fichu moitié défait, malinement coiffée

Et, tout en promenant son petit doigt tremblant
Sur sa joue, un velours de pêche rose et blanc,
En faisant, de sa lèvre enfantine, une moue,

Elle arrangeait les plats, près de moi, pour m'aiser ;
– Puis, comme ça, – bien sûr, pour avoir un baiser, –
Tout bas : « Sens donc, j'ai pris une froid sur la joue… »`,
    intro: [
      "« La Maline » est un sonnet daté de Charleroi, en octobre 1870, pendant la fugue de Rimbaud en Belgique. Comme « Au Cabaret-Vert », il raconte un repas dans une auberge et la rencontre avec une servante.",
      "Le titre, écrit avec une orthographe familière, annonce le sujet : une jeune fille « maline », c'est-à-dire rusée, qui cherche à obtenir un baiser du jeune voyageur.",
    ],
    problematique: "Comment Rimbaud fait-il d'une scène de repas une petite comédie de séduction pleine de malice ?",
    mouvements: [
      {
        titre: "Premier mouvement : le bien-être du voyageur",
        lignes: "vers 1 à 5",
        points: [
          { cite: "« Dans la salle à manger brune, que parfumait / Une odeur de vernis et de fruits »", analyse: "Le décor est intime et chaleureux. Les odeurs (« vernis », « fruits ») rappellent « Le Buffet ». Le cadre est celui d'un foyer accueillant." },
          { cite: "« à mon aise / Je ramassais un plat de je ne sais quel met / Belge »", analyse: "Le verbe familier « ramassais » (dévorer) et l'expression « je ne sais quel » donnent un ton spontané. Le rejet de « Belge » crée un effet comique et rappelle la fugue en Belgique." },
          { cite: "« et je m'épatais dans mon immense chaise »", analyse: "Le verbe « s'épater » (s'étaler) est familier. L'adjectif « immense » montre le regard d'un adolescent qui se sent tout petit, mais heureux." },
          { cite: "« En mangeant, j'écoutais l'horloge, – heureux et coi. »", analyse: "Le temps semble suspendu, rythmé seulement par l'horloge. Les adjectifs « heureux et coi » (tranquille et silencieux) résument la paix du moment, avant l'arrivée de la servante." },
        ],
      },
      {
        titre: "Deuxième mouvement : l'entrée de la servante",
        lignes: "vers 6 à 11",
        points: [
          { cite: "« La cuisine s'ouvrit avec une bouffée »", analyse: "Le passé simple marque une rupture : un événement survient. La « bouffée » de chaleur et d'odeur annonce l'arrivée du personnage, comme une entrée en scène au théâtre." },
          { cite: "« – Et la servante vint, je ne sais pas pourquoi »", analyse: "L'incise « je ne sais pas pourquoi » est ironique : le narrateur feint la naïveté, mais il a deviné les intentions de la jeune fille." },
          { cite: "« Fichu moitié défait, malinement coiffée »", analyse: "Le fichu à moitié défait suggère une coquetterie calculée. L'adverbe inventé « malinement » reprend le titre : chaque détail de son apparence fait partie de sa ruse." },
          { cite: "« son petit doigt tremblant / Sur sa joue, un velours de pêche rose et blanc »", analyse: "Les gestes de la servante sont décrits au ralenti, avec des participes présents. La métaphore « velours de pêche » rend la joue douce et appétissante, comme un fruit : la sensualité se mêle au thème du repas." },
          { cite: "« En faisant, de sa lèvre enfantine, une moue »", analyse: "L'adjectif « enfantine » rappelle la jeunesse de la servante. La moue est un geste de séduction, à la fois naïf et étudié." },
        ],
      },
      {
        titre: "Troisième mouvement : la ruse dévoilée",
        lignes: "vers 12 à 14",
        points: [
          { cite: "« Elle arrangeait les plats, près de moi, pour m'aiser »", analyse: "Le complément « près de moi » montre que la servante se rapproche. Le verbe rare « m'aiser » (me mettre à l'aise) cache une autre intention." },
          { cite: "« – Puis, comme ça, – bien sûr, pour avoir un baiser, – »", analyse: "Les tirets encadrent le commentaire amusé du narrateur, qui dévoile enfin la ruse. L'expression « comme ça » imite le faux naturel de la jeune fille. La rime « m'aiser / baiser » relie les deux intentions." },
          { cite: "« Tout bas : « Sens donc, j'ai pris une froid sur la joue… » »", analyse: "Le poème se termine sur le discours direct de la servante, chuchoté. Le prétexte du froid est transparent : elle invite le garçon à toucher sa joue. La faute « une froid », en italique dans l'original, imite le parler populaire belge et donne une note comique. Les points de suspension laissent la suite au lecteur." },
        ],
      },
    ],
    conclusion: [
      "« La Maline » est une petite comédie de séduction : un adolescent heureux de son repas, une servante qui entre en scène avec ses gestes calculés, puis la ruse finale, dévoilée par le narrateur amusé.",
      "Rimbaud fait entrer dans le sonnet le langage familier, les régionalismes et même une faute de français, ce qui montre sa liberté face aux règles poétiques. Le poème forme un diptyque avec « Au Cabaret-Vert » : deux auberges de Charleroi, deux servantes, deux moments de bonheur simple pendant la fugue.",
    ],
    grammaire: {
      question: "Analysez la proposition subordonnée dans « Dans la salle à manger brune, que parfumait une odeur de vernis et de fruits ».",
      reponse: "« que parfumait une odeur de vernis et de fruits » est une proposition subordonnée relative introduite par le pronom relatif « que », dont l'antécédent est « la salle à manger brune ». Le pronom « que » est complément d'objet direct du verbe « parfumait ». Le sujet du verbe, « une odeur de vernis et de fruits », est inversé. La relative est épithète de l'antécédent.",
    },
    faq: [
      { q: "Pourquoi le titre est-il écrit « Maline » ?", a: "C'est une orthographe populaire du féminin de « malin » (la forme correcte est « maligne »). Elle annonce le ton familier du poème." },
      { q: "Pourquoi « une froid » ?", a: "C'est une faute volontaire, qui imite le parler populaire de la servante belge. Rimbaud la mettait en italique." },
      { q: "Quel est le lien avec « Au Cabaret-Vert » ?", a: "Les deux sonnets sont datés de Charleroi en octobre 1870 et racontent un repas dans une auberge avec une servante. Ils se répondent dans le recueil." },
    ],
  },
];
