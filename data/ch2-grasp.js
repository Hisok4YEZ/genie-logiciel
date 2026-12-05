/* =====================================================================
   Chapitre 2 — GRASP  (CM Patterns p. 18–81)
   ===================================================================== */

COURS.chapitres.push({
  id: "grasp",
  num: 2,
  titre: "GRASP : attribuer les responsabilités",
  court: "GRASP",
  couleur: "#2563eb",
  source: "CM Patterns · p. 18–81",
  resume: "Les 9 principes GRASP : Expert, Créateur, couplage, cohésion, fabrication pure, indirection, protection des variations, polymorphisme, contrôleur.",

  sections: [
    {
      id: "responsabilites",
      titre: "Responsabilités, rôles, collaborations",
      diapos: [1018, 1019, 1020, 1022, 1023],
      recherche: "GRASP responsabilités conception orientée objet",
      html: `
<p>Idée de départ [d1018] : concevoir une <b>société d'objets responsables qui collaborent</b> dans un objectif commun.</p>
<ul>
  <li><b>Rôle</b> : contrat, obligation vis-à-vis du fonctionnement global [d1019].</li>
  <li><b>Responsabilité</b> : abstraction de comportement qui permet de remplir un rôle. <b>Une responsabilité n'est pas une méthode</b> : ce sont les méthodes qui s'acquittent des responsabilités.</li>
  <li><b>Collaboration</b> : échanges entre responsabilités (appels de méthode, événements…).</li>
</ul>
<h4>Deux catégories de responsabilités [d1020]</h4>
<table>
  <tr><th>Savoir</th><th>Faire</th></tr>
  <tr><td>connaître ses données privées, les objets connexes, les attributs à calculer ou dériver</td><td>faire soi-même (créer, calculer), déclencher une action d'un autre objet, contrôler et coordonner</td></tr>
</table>
<div class="exemple"><b>Bibliothèque [d1021]</b> : Livre <i>sait</i> son ISBN ; Abonné <i>sait</i> s'il peut encore emprunter ; Abonné <i>fait</i> la vérification des retards.</div>
<h4>Les 9 GRASP [d1023]</h4>
<p>GRASP = <i>General Responsibility Assignment Software Patterns</i> (Larman). Ce sont plutôt des <b>principes</b>.</p>
<table>
  <tr><th>Groupe</th><th>GRASP</th></tr>
  <tr><td><b>Principes</b></td><td>1. Expert · 2. Créateur · 3. Faible couplage · 4. Forte cohésion</td></tr>
  <tr><td><b>Outils</b></td><td>5. Fabrication pure · 6. Indirection · 7. Protection des variations · 8. Polymorphisme</td></tr>
  <tr><td><b>Application</b></td><td>9. Contrôleur</td></tr>
</table>
<div class="retenir">Tous les autres patterns sont des applications, spécialisations ou combinaisons des 9 GRASP [d1081].</div>`
    },
    {
      id: "expert",
      titre: "Expert et Créateur",
      diapos: [1024, 1026, 1028, 1033, 1034, 1035],
      recherche: "GRASP expert en information créateur",
      html: `
<h4>Expert en information [d1024]</h4>
<p>Problème : quel est le principe général d'affectation des responsabilités ? Solution : donner la responsabilité à <b>la classe qui possède l'information nécessaire</b>.</p>
<div class="exemple">Qui connaît le nombre d'exemplaires disponibles d'un livre ? Il faut la disponibilité de tous les exemplaires, donc <b>Livre</b> est l'expert : <code>getNbExemplairesDispo()</code> [d1026-1027].</div>
<p><b>Tâche complexe</b> [d1028] : si l'information est répartie, on décompose en <b>experts partiels</b> qui collaborent (Bibliothèque → Livre → Exemplaire).</p>
<ul>
  <li>Le <b>plus utilisé</b> des GRASP. Autres noms : « mettre les responsabilités avec les données », <b>« qui sait, fait »</b>, « faire soi-même » [d1033].</li>
  <li>Avantages : encapsulation, classes légères, comportement distribué.</li>
</ul>
<h4>Créateur [d1034]</h4>
<p>B a la responsabilité de créer des instances de A si une ou plusieurs conditions sont vraies :</p>
<ul>
  <li>B <b>contient ou agrège</b> des A</li>
  <li>B <b>enregistre</b> des A</li>
  <li>B <b>utilise étroitement</b> des A</li>
  <li>B a les <b>données d'initialisation</b> de A</li>
</ul>
<div class="exemple">BasePret contient des Pret : elle les crée [d1035].</div>
<div class="piege">L'<b>héritage</b> n'est jamais un critère du Créateur. Attention aussi au <b>sens</b> : « Y contient des X » ne permet pas à X de créer Y.</div>`
    },
    {
      id: "couplage",
      titre: "Faible couplage et forte cohésion",
      diapos: [1037, 1038, 1040, 1043, 1044, 1046, 1049],
      recherche: "couplage cohésion génie logiciel",
      html: `
<h4>Couplage [d1038]</h4>
<div class="retenir">Le couplage est la <b>mesure du degré auquel un élément est lié à un autre, en a connaissance ou en dépend</b>.</div>
<p>TypeX est couplé à TypeY si : X a un <b>attribut</b> de type Y, une <b>méthode</b> qui référence Y, X est une <b>sous-classe</b> de Y, ou X <b>implémente l'interface</b> Y.</p>
<ul>
  <li>Problèmes du couplage fort [d1039] : un changement se propage, classes difficiles à comprendre et à réutiliser seules.</li>
  <li>Pour comparer deux solutions [d1040] : nombre de relations, nombre de paramètres, fréquence des messages.</li>
  <li>Un couplage fort avec des éléments <b>très stables</b> (java.util) n'est pas dramatique [d1043].</li>
  <li>Le couplage <b>nul</b> est une mauvaise conception (objets isolés qui font tout) : un couplage <b>modéré</b> est normal [d1044].</li>
</ul>
<h4>Forte cohésion [d1045-1046]</h4>
<div class="retenir">La cohésion mesure l'<b>étroitesse des liens et la spécialisation</b> des responsabilités d'un élément. Test : pouvoir <b>décrire la classe en une seule phrase</b>.</div>
<ul>
  <li>Classe peu cohésive : trop de tâches, sans lien, difficile à comprendre, réutiliser, maintenir.</li>
  <li>Va en général <b>de pair</b> avec le faible couplage [d1049].</li>
  <li>Contrairement au couplage, elle s'évalue <b>élément par élément</b>.</li>
</ul>
<div class="exemple">Mettre l'ISBN dans un Prêt : plutôt que GestionPret lise l'ISBN et le copie, on fait <code>pret.setLivre(li)</code> et Prêt lit l'ISBN lui-même. Moins de couplage pour GestionPret, plus de cohésion [d1042] [d1048].</div>
<div class="piege">« Pourcentage de code couvert par les tests » = couverture, pas couplage. « Force × distance » = couple en physique.</div>`
    },
    {
      id: "fabpure",
      titre: "Fabrication pure et indirection",
      diapos: [1051, 1052, 1053, 1054, 1055, 1057, 1059, 1060],
      recherche: "GRASP pure fabrication indirection",
      html: `
<h4>Fabrication pure [d1051]</h4>
<p>Problème : comment respecter faible couplage et forte cohésion quand <b>aucun objet du domaine</b> ne convient ? Solution : une classe <b>artificielle</b>, de commodité, <b>qui ne représente pas un concept du domaine</b>.</p>
<div class="exemple">Enregistrer les Prêt en base [d1053-1054] : si Prêt le fait (Expert), il perd en cohésion et gagne du couplage avec la BD. On crée <b>GestionArchivage</b>, générique et réutilisable.</div>
<ul>
  <li>Décomposition <b>représentationnelle</b> (objets du domaine) vs <b>comportementale</b> (fabrication pure) [d1055].</li>
  <li><b>Ne pas en abuser</b> ; les concevoir pour la réutilisabilité.</li>
  <li>Liés : Contrôleur, Adaptateur, Observateur, Visiteur ; paradigme lié : programmation orientée aspects.</li>
</ul>
<div class="piege">Fabrication pure ≠ <b>Factory</b> (fabrique). Ce n'est ni un pattern de création, ni une méthode qui appelle un constructeur, ni une classe abstraite.</div>
<h4>Indirection [d1057]</h4>
<p>Créer un <b>intermédiaire</b> entre deux composants pour éviter de les coupler directement (couches différentes, API externe). Exemples : adaptateurs, façades, proxys, DAO, ORB, inversion de dépendances entre packages [d1058].</p>
<div class="exemple">Prêt ne parle pas directement au système de stockage par socket : il passe par un <b>AdaptateurStockage</b> à la méthode stable [d1059].</div>
<div class="analogie">« On peut résoudre la plupart des problèmes en ajoutant un niveau d'indirection » (Wheeler)… et « la plupart des problèmes de <b>performance</b> en en supprimant un » [d1060].</div>`
    },
    {
      id: "pv",
      titre: "Protection des variations et loi de Demeter",
      diapos: [1061, 1063, 1064, 1065, 1066, 1067],
      recherche: "protected variations loi de Demeter",
      html: `
<h4>Protection des variations [d1061]</h4>
<div class="retenir">Problème : faire en sorte que les variations ou l'instabilité de certains éléments <b>n'aient pas d'impact indésirable sur d'autres éléments</b>. Solution : identifier les points de variation <b>prévisibles</b> et créer une <b>interface stable</b> autour.</div>
<ul>
  <li>Mise en œuvre : Polymorphisme, Fabrication pure, Indirection. Mécanismes : encapsulation, brokers, machines virtuelles [d1062].</li>
  <li>Ne pas protéger des variations <b>spéculatives</b> à tout prix : leur coût peut dépasser une reconception [d1063].</li>
  <li>Le novice conçoit fragile ; le « meilleur » programmeur généralise tout ; <b>l'expert sait choisir ses combats</b> [d1064].</li>
</ul>
<div class="piege">Ce n'est pas : empêcher toute modification, la visibilité public/private, ni le mot-clé <code>final</code>.</div>
<h4>Ne pas parler aux inconnus (loi de Demeter) [d1065]</h4>
<p>Cas particulier de Protection des variations, contre les changements de <b>structure</b> des objets. À éviter : <code>a.getB().getC().getD().methodeDeD()</code> : si une méthode de la chaîne disparaît, A casse [d1066].</p>
<p>Depuis une méthode, on n'envoie des messages qu'à :</p>
<ol>
  <li><code>this</code></li>
  <li>un <b>paramètre</b> de la méthode</li>
  <li>un <b>attribut</b> de this</li>
  <li>un élément d'une <b>collection attribut</b> de this</li>
  <li>un objet <b>créé</b> dans la méthode</li>
</ol>
<div class="exemple">GestionPret.disponible(li) demande <code>li.nbExDispo()</code> à Livre, au lieu de parcourir lui-même <code>li.exemplaires()</code> [d1067].</div>`
    },
    {
      id: "polymorphisme",
      titre: "Polymorphisme",
      diapos: [1068, 1069, 1070, 1071],
      recherche: "GRASP polymorphisme",
      html: `
<p>Problème [d1068] : comment gérer des alternatives qui dépendent du <b>type</b> ? Comment créer des composants « enfichables » ?</p>
<div class="retenir">Solution : <b>affecter la responsabilité aux types pour lesquels le comportement varie</b>, avec des <b>opérations polymorphes</b> (même nom, redéfinies). Le client est lié à un supertype commun.</div>
<ul>
  <li>Mise en œuvre [d1069] : interfaces pour les opérations polymorphes, classes abstraites pour le comportement commun, ou les deux.</li>
  <li>Exemple [d1070] : interface <code>Exemplaire.disponible()</code>, implémentée par ExemplairePapier et ExemplaireElectronique.</li>
  <li>Mauvaise solution [d1071] : des <b>tests sur le type</b> (if/switch) chez le client, qui doit connaître toutes les variantes : plus de couplage.</li>
  <li>Avantages : évolutivité (nouvelle sous-classe) et <b>stabilité du client</b>.</li>
</ul>
<div class="piege"><b>Surcharge</b> (même nom, paramètres différents, dans une classe) ≠ <b>redéfinition</b> (une sous-classe fournit sa version). Le polymorphisme GRASP repose sur la redéfinition.</div>`
    },
    {
      id: "controleur",
      titre: "Contrôleur",
      diapos: [1072, 1073, 1075, 1076, 1077, 1078, 1079, 1080],
      recherche: "GRASP contrôleur controller",
      html: `
<p>Problème [d1072] : quel est le <b>premier objet au-delà de l'IHM</b> qui reçoit et coordonne une opération système ?</p>
<ul>
  <li>Soit une classe qui représente le <b>système global</b> ou un sous-système : <b>contrôleur Façade</b>.</li>
  <li>Soit une classe par <b>scénario de cas d'utilisation</b> : <b>contrôleur de CU</b> (ou de session).</li>
</ul>
<div class="retenir">Un contrôleur <b>ne fait rien</b> lui-même [d1073] : il reçoit les événements système et <b>délègue</b>. Il n'est pas un objet du domaine : c'est une <b>fabrication pure</b>.</div>
<table>
  <tr><th>Contrôleur Façade [d1076]</th><th>Contrôleur de CU [d1078]</th></tr>
  <tr><td>Peu d'événements système</td><td>Beaucoup d'événements, façade trop chargée</td></tr>
  <tr><td>Risque : façade <b>trop chargée</b> (<i>bloated</i>) qui fait tout le travail [d1077]</td><td>Répartit la gestion entre classes faciles à gérer</td></tr>
</table>
<div class="attention">Les objets graphiques (fenêtres) ne doivent <b>pas</b> traiter les événements système : <code>JFramePret</code> appelle <code>GestionPret</code>, qui délègue à <code>Abonné</code> [d1079].</div>
<p>Avantages [d1080] : réutilisation, couche domaine indépendante du type d'interface (web, client riche, tests), séparation Modèle-Vue.</p>`
    }
  ],

  questions: [
    { s: "responsabilites", d: 1019, q: "Une responsabilité, au sens GRASP…",
      r: ["est une abstraction de comportement pour remplir un rôle", "est la même chose qu'une méthode", "peut être de type « savoir » ou « faire »", "est remplie par une ou plusieurs méthodes"], ok: [0, 2, 3],
      e: "« Une responsabilité n'est pas une méthode » : les méthodes s'en acquittent." },
    { s: "responsabilites", d: 1023, q: "Parmi les 9 GRASP, lesquels sont classés comme « principes » ?",
      r: ["Expert", "Créateur", "Faible couplage et Forte cohésion", "Contrôleur"], ok: [0, 1, 2],
      e: "Outils : Fabrication pure, Indirection, PV, Polymorphisme. Application : Contrôleur." },
    { s: "responsabilites", d: 1020, q: "Lesquelles sont des responsabilités de type « faire » ?",
      r: ["créer un autre objet", "coordonner les activités d'autres objets", "connaître ses données privées", "connaître les objets connexes"], ok: [0, 1],
      e: "Connaître = savoir." },
    { s: "expert", d: 1024, q: "Le principe Expert…",
      r: ["donne la responsabilité à la classe qui possède l'information", "est aussi appelé « qui sait, fait »", "est le moins utilisé des GRASP", "peut répartir une tâche entre experts partiels"], ok: [0, 1, 3],
      e: "C'est le plus utilisé de tous." },
    { s: "expert", d: 1026, q: "Dans la bibliothèque du CM, qui connaît le nombre d'exemplaires disponibles d'un livre ?",
      r: ["Livre", "Abonné", "L'IHM", "Le contrôleur"],
      e: "Livre agrège ses exemplaires : c'est l'expert de cette information." },
    { s: "expert", d: 1034, q: "Selon Créateur, B doit créer A si…",
      r: ["B contient ou agrège des A", "B enregistre des A", "A hérite de B", "B possède les données d'initialisation de A"], ok: [0, 1, 3],
      e: "L'héritage n'est pas un critère." },
    { s: "couplage", d: 1038, q: "Il y a couplage de X vers Y quand…",
      r: ["X a un attribut de type Y", "X est une sous-classe de Y", "X implémente l'interface Y", "X et Y sont dans le même fichier sans se connaître"], ok: [0, 1, 2],
      e: "Aussi : une méthode de X référence Y." },
    { s: "couplage", d: 1040, q: "Pour comparer le couplage de deux solutions, le CM propose de regarder…",
      r: ["le nombre de relations entre classes", "le nombre de paramètres échangés", "la fréquence des messages", "le nombre de commentaires"], ok: [0, 1, 2],
      e: "CM p. 40." },
    { s: "couplage", d: 1043, q: "À propos du faible couplage…",
      r: ["un couplage fort avec un élément très stable (java.util) n'est pas grave", "il faut viser zéro couplage", "un couplage modéré est normal en OO", "il n'a aucun lien avec l'Expert ni la cohésion"], ok: [0, 2],
      e: "Zéro couplage donne des objets isolés qui font tout : mauvaise conception." },
    { s: "couplage", d: 1046, q: "Une classe fortement cohésive…",
      r: ["a des responsabilités étroitement liées", "peut se décrire en une phrase", "effectue un travail gigantesque", "est difficile à réutiliser"], ok: [0, 1],
      e: "Les deux dernières décrivent une classe peu cohésive." },
    { s: "couplage", d: 1049, q: "Contrairement au faible couplage, la forte cohésion…",
      r: ["peut s'évaluer élément par élément", "n'a aucun lien avec le couplage", "s'évalue uniquement sur le système entier", "est un pattern de création"],
      e: "CM p. 49. Les deux vont en général de pair." },
    { s: "fabpure", d: 1051, q: "Une fabrication pure…",
      r: ["est une classe artificielle qui ne représente pas un concept du domaine", "sert à préserver forte cohésion et faible couplage", "est un synonyme de Factory", "peut être par exemple GestionArchivage pour la BD"], ok: [0, 1, 3],
      e: "Ne pas confondre avec la fabrique (Factory)." },
    { s: "fabpure", d: 1055, q: "Le CM conseille, pour les fabrications pures…",
      r: ["de ne pas en abuser", "de les concevoir pour la réutilisabilité", "d'en créer une par méthode", "de toujours les préférer aux objets du domaine"], ok: [0, 1],
      e: "Règle d'or : responsabilités limitées et cohésives." },
    { s: "fabpure", d: 1057, q: "L'indirection…",
      r: ["introduit un intermédiaire entre deux composants", "a pour but principal le faible couplage", "peut prendre la forme d'un adaptateur, d'un proxy ou d'un DAO", "améliore toujours les performances"], ok: [0, 1, 2],
      e: "Contre-adage : on résout les problèmes de performance en supprimant une indirection." },
    { s: "pv", d: 1063, q: "La protection des variations…",
      r: ["met une interface stable autour des points de variation prévisibles", "impose de protéger toutes les évolutions imaginables", "s'appuie sur Polymorphisme, Indirection et Fabrication pure", "empêche toute modification du logiciel"], ok: [0, 2],
      e: "L'expert sait choisir ses combats." },
    { s: "pv", d: 1066, q: "Selon « ne pas parler aux inconnus », une méthode peut envoyer des messages à…",
      r: ["this", "un paramètre de la méthode", "un objet créé dans la méthode", "l'objet renvoyé par a.getB().getC()"], ok: [0, 1, 2],
      e: "Aussi : un attribut de this, un élément d'une collection attribut de this." },
    { s: "pv", d: 1065, q: "La loi de Demeter…",
      r: ["est un cas particulier de Protection des variations", "est aussi appelée « ne pas parler aux inconnus »", "est un pattern de création", "conseille les chaînes d'appels a.getB().getC()"], ok: [0, 1],
      e: "Elle conseille au contraire d'ajouter des opérations intermédiaires dans les objets directs." },
    { s: "polymorphisme", d: 1068, q: "Polymorphisme (GRASP) :",
      r: ["la responsabilité va aux types pour lesquels le comportement varie", "le client teste le type de l'objet avec des if", "ajouter une variante n'affecte pas le client", "utilise des interfaces et/ou des classes abstraites"], ok: [0, 2, 3],
      e: "Les tests sur le type sont la « mauvaise solution » du CM." },
    { s: "controleur", d: 1072, q: "Le contrôleur GRASP…",
      r: ["est le premier objet après l'IHM qui reçoit une opération système", "coordonne et délègue", "fait lui-même tout le travail métier", "est une fabrication pure"], ok: [0, 1, 3],
      e: "« Un contrôleur est un objet qui ne fait rien. »" },
    { s: "controleur", d: 1078, q: "Quand préférer un contrôleur de cas d'utilisation à un contrôleur façade ?",
      r: ["quand la façade devient trop chargée (bloated)", "quand il y a de nombreux événements système", "quand il y a très peu d'événements système", "jamais"], ok: [0, 1],
      e: "La façade convient quand il y a peu d'événements." },
    { s: "controleur", d: 1079, q: "Selon le CM, les fenêtres de la couche présentation…",
      r: ["ne doivent pas prendre en charge les événements système", "transmettent au contrôleur", "doivent valider elles-mêmes les règles métier", "contiennent le modèle"], ok: [0, 1],
      e: "C'est la responsabilité de la couche domaine ou application." },

    /* --- annales --- */
    { s: "couplage", d: 1038, annale: "Couplage1", q: "En informatique, le couplage est ...",
      r: ["... la multiplication d'une force et d'une distance", "... une mesure du pourcentage de code couvert par une base de tests", "... un moyen de stocker deux objets dans une seule unité logicielle", "... une évaluation du niveau d'interaction entre composants logiciels"], ok: [3],
      w: ["Faux : c'est le couple en physique.", "Faux : c'est la couverture de tests.", "Faux.", "Vrai : degré de liaison, de connaissance ou de dépendance."],
      e: "Définition du CM p. 38." },
    { s: "polymorphisme", d: 1068, annale: "Polymorphisme1", q: "Selon le principe GRASP « polymorphisme » :",
      r: ["La responsabilité de définir la variation des comportements basés sur le type est attribuée à la classe utilisant cette variation en appelant ses méthodes. Ce type utilisateur doit utiliser des opérations de branchements explicites basés sur le type.",
          "La responsabilité de définir la variation des comportements doit être réalisée au sein d'une classe utilisant une méthode par variation possible. Toutes les méthodes doivent avoir le même nom (surcharge de méthode).",
          "La responsabilité de définir la variation des comportements basés sur le type est attribuée au type pour lequel cette variation se produit. L'appelant doit utiliser des opérations polymorphes (via la redéfinition de méthodes) à la place d'effectuer des branchements explicites basés sur le type."], ok: [2],
      w: ["Faux : les branchements sur le type chez l'appelant sont justement à éviter.", "Faux : la surcharge n'est pas le polymorphisme GRASP.", "Vrai : définition du CM."],
      e: "CM p. 68–71." },
    { s: "expert", d: 1034, annale: "Createur1", q: "Le principe ou patron Créateur, de GRASP, indique que la classe X peut avoir la responsabilité de créer des instances de Y si :",
      r: ["X contient ou agrège des objets Y", "Y dérive de X", "X enregistre des objets Y", "Y contient ou agrège des objets X", "X dérive de Y", "Y utilise étroitement des objets X", "X utilise étroitement des objets Y", "les données d'initialisation qui seront transmises aux objets Y lors de leur création sont dans X"], ok: [0, 2, 6, 7],
      w: ["Vrai.", "Faux : l'héritage n'est pas un critère.", "Vrai.", "Faux : sens inversé.", "Faux : l'héritage n'est pas un critère.", "Faux : sens inversé.", "Vrai.", "Vrai : X est l'expert de la création."],
      e: "Les 4 critères du CM p. 34, dans le bon sens." },
    { s: "pv", d: 1061, annale: "PV1", q: "La protection des variations ...",
      r: ["... permet d'empêcher toute modification d'un logiciel.", "... est le mécanisme qui permet d'attribuer une visibilité (public, private, protected) à un champ de classe.", "... fait en sorte que les changements de certains éléments n'aient pas d'impact indésirable sur d'autres éléments.", "... est le mécanisme qui permet de rendre une valeur constante (mot clé final en java)"], ok: [2],
      w: ["Faux : on isole les effets du changement, on ne l'interdit pas.", "Faux : la visibilité aide l'encapsulation mais ne définit pas ce principe.", "Vrai : c'est le problème posé par le CM p. 61.", "Faux."],
      e: "CM p. 61–64." },
    { s: "fabpure", d: 1051, annale: "FabPure1", q: "Une fabrication pure (parfois appelée pure invention) est :",
      r: ["Une classe qui ne représente pas un concept dans le domaine du problème", "Une classe qui ne peut être instanciée car elle contient des méthodes abstraites", "Un patron de conception créationnel utilisé en programmation orientée objet", "Une méthode dont le principal rôle est d'appeler un constructeur et de renvoyer l'objet construit"],
      w: ["Vrai.", "Faux : c'est une classe abstraite.", "Faux : confusion avec Factory.", "Faux : c'est une méthode de fabrique."],
      e: "CM p. 51." }
  ]
});
