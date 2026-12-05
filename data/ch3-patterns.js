/* =====================================================================
   Chapitre 3 — Design patterns (GoF)  (CM Patterns p. 83–137)
   ===================================================================== */

COURS.chapitres.push({
  id: "patterns",
  num: 3,
  titre: "Design patterns : création, structure, comportement",
  court: "Design patterns",
  couleur: "#059669",
  source: "CM Patterns · p. 83–137",
  resume: "Singleton, Factory, Builder, Prototype, Composite, Adapter, Façade, Proxy, Décorateur, Commande, Memento, État, Stratégie, Visiteur, Observer, Callback, Promise…",

  sections: [
    {
      id: "creation",
      titre: "Patterns de création",
      diapos: [1083, 1084, 1086, 1088, 1091, 1093, 1095, 1097],
      recherche: "singleton factory builder prototype design pattern",
      html: `
<p>Un design pattern met en scène <b>plusieurs éléments</b> (différence avec GRASP) et résout un problème <b>localisé</b> (différence avec l'architecture) [d1083]. Trois catégories [d1084] : <b>création</b> (instanciation), <b>structure</b> (organisation statique des classes), <b>comportement</b> (collaboration dynamique).</p>
<table>
  <tr><th>Pattern</th><th>Objectif</th><th>Fonctionnement</th></tr>
  <tr><td><b>Singleton</b> [d1086]</td><td><b>Instance unique</b>, point d'accès global (ex. : une Factory)</td><td>Constructeur <b>privé</b> · instance dans une variable <b>statique privée</b> · méthode <b>publique statique</b> qui crée l'instance au 1er appel puis la renvoie</td></tr>
  <tr><td><b>Factory</b> (Fabrique) [d1088-1092]</td><td>Séparer la <b>création</b> quand elle est complexe</td><td>Une classe crée des instances conformes à une interface (Application crée des Document via DocumentFactory, sans connaître les sous-classes). Paramètre <i>discriminator</i>.</td></tr>
  <tr><td><b>Abstract Factory</b> [d1093]</td><td>Créer des <b>familles</b> d'objets</td><td>« Fabrication de fabriques » : le client ne connaît que l'interface de la fabrique abstraite</td></tr>
  <tr><td><b>Builder</b> (Monteur) [d1095]</td><td>Instancier <b>et configurer</b> un objet complexe</td><td>Plutôt pour la <b>configuration</b> que pour le polymorphisme (différence avec Factory)</td></tr>
  <tr><td><b>Prototype</b> [d1097]</td><td>Réutiliser un comportement sans recréer d'instance</td><td>Recopie d'une instance existante (<code>clone()</code>) + comportements spécifiques : « polymorphisme à pas cher ». Modèle d'héritage de JavaScript.</td></tr>
</table>
<div class="retenir"><b>Factory vs constructeur</b> [d1088] : une fabrique a un <b>nom</b>, gère plusieurs méthodes de construction aux signatures proches, et peut renvoyer <b>plusieurs types</b> (polymorphisme). L'appelant ne connaît pas la classe exacte créée.</div>
<div class="piege">Factory ≠ constructeur privé (c'est Singleton) ≠ « constructeur » en Java ≠ <b>fabrication pure</b> (GRASP).</div>`
    },
    {
      id: "structure",
      titre: "Patterns de structure",
      diapos: [1100, 1102, 1104, 1107, 1109, 1111],
      recherche: "composite adapter facade proxy decorator design pattern",
      html: `
<table>
  <tr><th>Pattern</th><th>Problème</th><th>Solution</th></tr>
  <tr><td><b>Composite</b> [d1100]</td><td>Représenter une <b>arborescence</b></td><td>Classe abstraite Composant, sous-classes <b>Feuille</b> et <b>Composite</b> (qui contient des composants). Ex. : nœud DOM.</td></tr>
  <tr><td><b>Adaptateur</b> (Wrapper) [d1102]</td><td><b>Incompatibilité d'interfaces</b></td><td>Un niveau d'indirection qui <b>convertit</b>. Liés : Indirection, Proxy.</td></tr>
  <tr><td><b>Façade</b> [d1104]</td><td>Interface/implémentation <b>complexe</b></td><td>Une interface <b>simple</b> qui regroupe ce dont les clients ont besoin, et réduit leurs dépendances. Liés : Indirection, Adaptateur.</td></tr>
  <tr><td><b>Proxy</b> [d1107]</td><td>Problème d'<b>accès</b> (réseau, ressource coûteuse)</td><td>Une classe qui implémente <b>la même interface</b> et se substitue à l'objet. Liés : Indirection, État, Décorateur.</td></tr>
  <tr><td><b>Décorateur</b> [d1109]</td><td>Ajouter des fonctionnalités <b>sans tout reconcevoir</b> (ouvert/fermé)</td><td>Une classe avec la <b>même interface</b>, qui <b>appelle la classe d'origine</b> et fait des traitements <b>autour</b>.</td></tr>
</table>
<h4>Le Décorateur en détail</h4>
<p>On encapsule A dans B, qui implémente la même interface. <b>Les méthodes de B appellent celles de A</b> en ajoutant des traitements autour. Les décorateurs s'empilent :</p>
<div class="exemple">L'étudiant mange une <code>avecFromage(avecPiment(pizzaMargarita))</code> : chaque <code>getNbCalories()</code> appelle celui qu'il enveloppe et ajoute ses calories [d1111].</div>
<ul><li>Pattern lié : <b>Proxy</b>. Pattern <b>antagoniste</b> : <b>Polymorphisme</b> [d1111].</li></ul>
<div class="piege">Pièges des annales : « les méthodes de <b>A</b> appellent celles de <b>B</b> » est faux (sens inversé) ; « <b>sans aucun</b> traitement autour » n'est pas un décorateur. « Est une fabrication pure » : le CM ne le dit pas, réponse incertaine (neutralisée sur ce site).</div>`
    },
    {
      id: "comportement1",
      titre: "Comportement : Interpréteur, Commande, Memento, État, Stratégie",
      diapos: [1112, 1113, 1115, 1116, 1117, 1119, 1121, 1122],
      recherche: "state strategy command memento design pattern",
      html: `
<table>
  <tr><th>Pattern</th><th>Objectif</th><th>Fonctionnement</th></tr>
  <tr><td><b>Interpréteur</b> [d1113]</td><td>Évaluer une expression (maths, SQL…)</td><td>L'expression est dans un <b>contexte</b> (pile) ; classes <b>terminales et non terminales</b> de même interface</td></tr>
  <tr><td><b>Commande</b> [d1115]</td><td>Encapsuler la logique métier derrière une <b>interface standard</b></td><td><b>Receiver</b> exécute · <b>ConcreteCommand</b> appelle une méthode du Receiver · <b>Command</b> = interface · <b>Invoker</b> stocke et appelle les commandes</td></tr>
  <tr><td><b>Memento</b> [d1117]</td><td>Restaurer un état <b>sans violer l'encapsulation</b></td><td><b>Originator</b> sauvegarde/restaure · <b>Memento</b> stocke l'état · <b>CareTaker</b> le garde, <b>sans pouvoir le modifier</b> (opaque)</td></tr>
  <tr><td><b>État</b> [d1119]</td><td>Comportement selon l'<b>état</b> (généralise les automates)</td><td>Interface <b>State</b>, des <b>ConcreteState</b>, un <b>Context</b> qui stocke l'état courant et délègue. Les ConcreteState peuvent <b>changer l'état</b>.</td></tr>
  <tr><td><b>Stratégie</b> [d1121]</td><td><b>Changement dynamique</b> de comportement</td><td>Les comportements sont déportés dans des classes à <b>interface commune</b> ; un contexte en utilise une, interchangeable</td></tr>
</table>
<div class="attention">Le CM note que <b>Commande introduit un couplage fort</b> entre ses éléments [d1116].</div>
<div class="retenir"><b>Stratégie</b> [d1122] : principe <b>ouvert/fermé</b> (points d'extension, le code testé n'est pas modifié) ; privilégier <b>« a un »</b> (composition) à « est un » (héritage). Liés : État, Décorateur.</div>
<div class="piege"><b>État vs Stratégie</b> : même structure de délégation. Stratégie = choisir un algorithme ; État = le comportement suit l'état courant. Le pattern État remplace les <code>switch/case</code> et <code>if/else</code> sur l'état, il ne les utilise pas. « State » n'a rien à voir avec un pays.</div>`
    },
    {
      id: "comportement2",
      titre: "Comportement : Visiteur, Chaîne, Observer, Callback, Promise",
      diapos: [1124, 1126, 1128, 1129, 1131, 1132, 1135, 1137],
      recherche: "observer visitor callback promise design pattern",
      html: `
<table>
  <tr><th>Pattern</th><th>Objectif</th><th>Fonctionnement</th></tr>
  <tr><td><b>Visiteur</b> [d1124]</td><td>Ajouter des <b>opérations</b> sans modifier la structure d'objets</td><td>Méthodes génériques qui redirigent vers une classe Visiteur (fabrication pure) : <b>double dispatch</b>. Ouvert/fermé.</td></tr>
  <tr><td><b>Chaîne de responsabilité</b> [d1126]</td><td>Plusieurs traitements non liés pour une même requête</td><td>Interface commune à tous les <b>handlers</b>, <b>chaînés</b>, sans couplage entre eux. Variante : arbre (dispatcher).</td></tr>
  <tr><td><b>Observateur</b> [d1128]</td><td>Informer plusieurs souscripteurs des changements d'un diffuseur, avec <b>faible couplage</b></td><td>Interface Observer implémentée par les souscripteurs ; le <b>sujet</b> les enregistre dynamiquement et les <b>notifie</b></td></tr>
  <tr><td><b>Callback</b> [d1132]</td><td>Définir un comportement <b>sans savoir quand</b> il sera déclenché</td><td>Passer une fonction (ou un objet qui encapsule un comportement) en paramètre. Synchrone (bibliothèque) ou asynchrone (événements).</td></tr>
  <tr><td><b>Promise</b> [d1135]</td><td>Comportement déclenché par un événement extérieur, résultat inconnu</td><td>Un objet à <b>3 états</b> : Pending, Fulfilled, Rejected</td></tr>
</table>
<h4>Observer [d1129-1131]</h4>
<ul>
  <li>Autres noms : <b>Publish/Subscribe</b> (Pub/Sub), modèle de délégation d'événements.</li>
  <li><code>java.util.Observer</code> et <code>Observable</code> sont <b>dépréciés depuis 2016</b> : modèle pas assez précis, <b>ordre des notifications non spécifié</b>, <b>pas thread-safe</b>. Mais <b>le pattern reste valable</b> : utiliser <code>PropertyChangeListener</code> (java.beans), java.util.concurrent, ou sa propre implémentation.</li>
</ul>
<h4>Callback et Promise</h4>
<ul>
  <li>Callback = <b>principe d'Hollywood</b> : « N'appelez pas, on vous rappellera. » Liés : IoC, Observer [d1133].</li>
  <li>Promise [d1135] : <b>Pending</b> = pas encore appelée · <b>Fulfilled</b> = appelée et réussie · <b>Rejected</b> = appelée et échouée.</li>
  <li>Très utilisée en JavaScript (ES6), ce n'est qu'une simplification des callbacks. Extensions : <code>Promise.all()</code>, <code>Promise.race()</code> [d1137].</li>
</ul>
<div class="attention">Pour « pending », retiens la définition du CM : <b>la promesse n'a pas encore été appelée</b>.</div>`
    }
  ],

  questions: [
    { s: "creation", d: 1084, q: "Quelles sont les trois catégories de design patterns du CM ?",
      r: ["création", "structure", "comportement", "persistance"], ok: [0, 1, 2], e: "" },
    { s: "creation", d: 1085, q: "Quels patterns sont de création ?",
      r: ["Singleton", "Builder", "Prototype", "Décorateur"], ok: [0, 1, 2], e: "Décorateur est un pattern de structure." },
    { s: "creation", d: 1086, q: "Le Singleton…",
      r: ["garantit une instance unique", "stocke l'instance dans une variable statique privée", "a un constructeur public", "a une méthode publique statique qui crée l'instance au premier appel"], ok: [0, 1, 3],
      e: "Le constructeur est privé." },
    { s: "creation", d: 1088, q: "Avantages d'une fabrique par rapport à un constructeur :",
      r: ["elle a un nom", "elle peut renvoyer plusieurs types d'objets", "elle gère plusieurs méthodes de construction aux signatures proches", "elle est toujours plus rapide"], ok: [0, 1, 2], e: "CM p. 88." },
    { s: "creation", d: 1093, q: "Abstract Factory…",
      r: ["crée des familles d'objets", "est une « fabrication de fabriques »", "est une généralisation de Factory Method", "sert à copier un objet existant"], ok: [0, 1, 2], e: "Copier = Prototype." },
    { s: "creation", d: 1095, q: "Le Monteur (Builder) se distingue de la Factory parce qu'il…",
      r: ["sert plutôt à la configuration initiale d'objets complexes", "gère avant tout le polymorphisme", "copie une instance existante", "garantit une instance unique"], e: "CM p. 95." },
    { s: "creation", d: 1097, q: "Prototype…",
      r: ["crée un objet en recopiant une instance existante", "utilise clone()", "est le modèle d'héritage de JavaScript", "garantit une instance unique"], ok: [0, 1, 2], e: "« Polymorphisme à pas cher »." },
    { s: "structure", d: 1100, q: "Composite…",
      r: ["représente une structure arborescente", "a des Feuilles et des Composites sous une même abstraction", "a pour exemple le nœud DOM", "sert à traduire une interface"], ok: [0, 1, 2], e: "Traduire une interface = Adaptateur." },
    { s: "structure", d: 1102, q: "L'Adaptateur…",
      r: ["résout une incompatibilité d'interfaces", "est aussi appelé Wrapper", "ajoute un niveau d'indirection qui convertit", "simplifie un sous-système entier"], ok: [0, 1, 2], e: "Simplifier un sous-système = Façade." },
    { s: "structure", d: 1104, q: "La Façade…",
      r: ["fournit une interface simple vers un sous-système complexe", "réduit les dépendances des clients", "a la même interface que l'objet qu'elle remplace", "est un pattern de comportement"], ok: [0, 1], e: "Même interface = Proxy ou Décorateur." },
    { s: "structure", d: 1107, q: "Le Proxy…",
      r: ["résout un problème d'accès à un objet (réseau, ressources)", "implémente la même interface que l'objet", "est substitué à l'objet auprès du client", "change l'interface de l'objet"], ok: [0, 1, 2], e: "CM p. 107." },
    { s: "structure", d: 1109, q: "B est un décorateur de A :",
      r: ["B a la même interface que A", "B appelle A et ajoute des traitements autour", "A doit appeler B pour que le pattern marche", "plusieurs décorateurs peuvent s'empiler"], ok: [0, 1, 3], e: "Exemple de la pizza fromage + piment." },
    { s: "structure", d: 1111, q: "Pour le Décorateur, le CM cite…",
      r: ["Proxy comme pattern lié", "Polymorphisme comme pattern antagoniste", "le principe ouvert/fermé", "Singleton comme pattern obligatoire"], ok: [0, 1, 2], e: "CM p. 109–111." },
    { s: "comportement1", d: 1115, q: "Commande…",
      r: ["encapsule la logique métier derrière une interface standard", "l'Invoker stocke et appelle les ConcreteCommand", "le Receiver exécute réellement l'action", "introduit un couplage faible entre ses éléments"], ok: [0, 1, 2],
      e: "Le CM dit au contraire que ce pattern introduit un couplage FORT." },
    { s: "comportement1", d: 1117, q: "Memento…",
      r: ["restaure un état sans violer l'encapsulation", "le CareTaker stocke le Memento sans pouvoir le modifier", "impose des attributs publics", "l'Originator sauvegarde et restaure son état"], ok: [0, 1, 3], e: "CM p. 117." },
    { s: "comportement1", d: 1119, q: "Le pattern État…",
      r: ["change le comportement d'un objet selon son état", "le Context stocke l'état courant", "les ConcreteState peuvent changer l'état du contexte", "repose sur de grands switch/case"], ok: [0, 1, 2], e: "Il remplace justement les switch par de la délégation." },
    { s: "comportement1", d: 1122, q: "Stratégie…",
      r: ["permet le changement dynamique de comportement", "privilégie « a un » plutôt que « est un »", "utilise la surcharge d'opérateur", "respecte ouvert/fermé"], ok: [0, 1, 3], e: "CM p. 121–123." },
    { s: "comportement1", d: 1120, q: "État et Stratégie…",
      r: ["ont une structure de délégation comparable", "sont cités comme patterns liés", "ont exactement le même objectif", "sont des patterns de création"], ok: [0, 1], e: "Stratégie = algorithme interchangeable ; État = comportement selon l'état." },
    { s: "comportement1", d: 1113, q: "Un Interpréteur…",
      r: ["évalue une expression dans un langage", "utilise des classes terminales et non terminales de même interface", "sert à copier des objets", "peut évaluer des expressions mathématiques ou SQL"], ok: [0, 1, 3], e: "CM p. 113." },
    { s: "comportement2", d: 1124, q: "Le Visiteur…",
      r: ["ajoute des opérations sans modifier la structure d'objets", "utilise un double dispatch", "respecte ouvert/fermé", "est un pattern de création"], ok: [0, 1, 2], e: "CM p. 124–125." },
    { s: "comportement2", d: 1126, q: "Chaîne de responsabilité…",
      r: ["enchaîne des handlers de même interface", "sépare des traitements non liés pour une même requête", "évite le couplage entre handlers", "a une variante en arbre (dispatcher)"], ok: [0, 1, 2, 3], e: "Toutes vraies." },
    { s: "comportement2", d: 1129, q: "Observer…",
      r: ["est aussi appelé Publish/Subscribe", "permet au sujet de notifier ses observateurs", "reste valable même si java.util.Observer est déprécié", "impose au sujet de connaître chaque vue concrète"], ok: [0, 1, 2], e: "Le sujet ne connaît que l'interface Observer." },
    { s: "comportement2", d: 1131, q: "Pourquoi java.util.Observer a-t-il été déprécié ?",
      r: ["ordre des notifications non spécifié", "implémentation non thread-safe", "le pattern Observer est faux", "modèle événementiel pas assez précis"], ok: [0, 1, 3], e: "Remplacement conseillé : PropertyChangeListener (java.beans)." },
    { s: "comportement2", d: 1132, q: "Callback…",
      r: ["définit un comportement sans savoir quand il sera déclenché", "peut être synchrone ou asynchrone", "correspond au principe d'Hollywood", "est forcément asynchrone"], ok: [0, 1, 2], e: "Synchrone : déclenché par une bibliothèque externe." },
    { s: "comportement2", d: 1135, q: "Selon le CM, une Promise « pending »…",
      r: ["n'a pas encore été appelée", "a été appelée et a réussi", "a été appelée et a échoué", "est l'un des trois états d'une Promise"], ok: [0, 3], e: "Fulfilled = réussie ; Rejected = échec." },
    { s: "comportement2", d: 1137, q: "Promise…",
      r: ["est très utilisée en JavaScript (ES6)", "simplifie l'encapsulation de callbacks", "propose Promise.all() et Promise.race()", "est un pattern de structure"], ok: [0, 1, 2], e: "C'est un pattern de comportement." },

    /* --- annales --- */
    { s: "comportement1", d: 1121, annale: "Strategie1", q: "Le patron de conception « Stratégie » ...",
      r: ["... utilise une structure récursive dont les feuilles sont les contextes", "... permet le changement dynamique de comportement d'un objet", "... utilise le polymorphisme", "... utilise la surcharge d'opérateur", "... est utile pour respecter le principe « ouvert / fermé » (O de SOLID)"], ok: [1, 2, 4],
      w: ["Faux : une structure récursive avec des feuilles évoque Composite.", "Vrai : objectif donné par le CM.", "Vrai : les stratégies implémentent une interface commune.", "Faux : la surcharge n'est pas le mécanisme.", "Vrai : le CM cite ouvert/fermé pour Stratégie."],
      e: "CM p. 121–123." },
    { s: "creation", d: 1088, annale: "Factory1", q: "En programmation objet, « Factory », ou « Fabrique » ...",
      r: ["... consiste à avoir un constructeur privé", "... est synonyme de « constructeur » en Java", "... est un patron de conception créationnel (ou « pattern de création »)", "... est synonyme de « fabrication pure » ou « pure invention »", "... permet d'instancier des objets dont la classe exacte n'est donc pas connue par l'appelant"], ok: [2, 4],
      w: ["Faux : c'est le Singleton.", "Faux.", "Vrai.", "Faux : fabrication pure est un principe GRASP.", "Vrai : le client manipule l'interface, pas la sous-classe."],
      e: "CM p. 88–92." },
    { s: "structure", d: 1109, annale: "Decorateur", q: "Le patron de conception « décorateur » ...",
      r: ["... permet d'ajouter un comportement à un composant existant sans le modifier.", "... consiste à encapsuler un objet A dans un autre objet B implémentant la même interface. Les méthodes de B appellent les méthodes de A en ajoutant d'éventuels traitements autour de ces appels.", "... consiste à encapsuler un objet A dans un autre objet B implémentant la même interface. Les méthodes de B appellent les méthodes de A sans ajouter aucun traitement autour de ces appels.", "... consiste à encapsuler un objet A dans un autre objet B implémentant la même interface. Les méthodes de A appellent les méthodes de B en ajoutant d'éventuels traitements autour de ces appels.", "... est une fabrication pure (pure invention)"], ok: [0, 1], nz: [4],
      w: ["Vrai.", "Vrai : B enveloppe A et appelle A.", "Faux : sans traitement autour, ce n'est plus une décoration.", "Faux : sens inversé.", "Incertain : le CM ne le dit pas. Proposition ignorée dans la correction."],
      e: "Présente dans les deux sujets (ordre des propositions du sujet d'octobre 2025)." },
    { s: "comportement1", d: 1119, annale: "State1", q: "Le patron de conception « État » (« State ») ...",
      r: ["... définit une interface et des classes concrètes qui dérivent de cette interface et représentent les états possible de l'application", "... consiste à déterminer le pays dans lequel l'utilisateur se trouve", "... consiste à utiliser la construction switch/case pour distinguer le comportement selon l'état de l'application", "... permet de spécifier un comportement différent selon l'état de l'application, en respectant le principe de faible couplage", "... consiste à utiliser la construction if/else if/else pour distinguer le comportement selon l'état de l'application"], ok: [0, 3],
      w: ["Vrai : State + ConcreteState.", "Faux : piège sur le mot « State ».", "Faux : le pattern remplace les switch par de la délégation.", "Vrai.", "Faux : idem."],
      e: "CM p. 119–120." }
  ]
});
