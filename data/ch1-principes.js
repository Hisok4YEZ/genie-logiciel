/* =====================================================================
   Chapitre 1 — Patterns et principes  (CM Patterns p. 3–16 + rappels du CM d'introduction)
   Format d'une question :
     { s: "section", d: n°diapo, q: "question", r: [...propositions], ok: [indices justes], e: "explication" }
   Sans ok, seule la 1re proposition est juste. nz = propositions neutralisées. w = explication par proposition.
   ===================================================================== */

COURS.chapitres.push({
  id: "principes",
  num: 1,
  titre: "Patterns et principes de conception",
  court: "Principes",
  couleur: "#8b5cf6",
  source: "CM Patterns · p. 3–16",
  resume: "Ce qu'est (et n'est pas) un pattern, KISS, DRY, YAGNI, SOLID, et les qualités d'un logiciel.",

  sections: [
    {
      id: "pattern",
      titre: "Qu'est-ce qu'un pattern ?",
      diapos: [1004, 1005, 1006, 1010, 1011],
      recherche: "design pattern définition gang of four",
      html: `
<p>Le CM part de la <b>réutilisation</b> [d1004] : on réutilise du code métier (bibliothèques, composants), du code générique (frameworks, qu'on spécialise) et des <b>principes de conception</b>. Ces derniers, ce sont les design patterns.</p>
<div class="retenir"><b>Définition [d1005]</b><br>Un pattern est un <b>modèle de solution à un problème de conception classique, dans un contexte donné</b>. Il spécifie la structure et/ou le comportement d'une « société d'objets ».</div>
<h4>Historique [d1006]</h4>
<ul>
  <li><b>1977</b> : Christopher <b>Alexander</b>, <i>A pattern language</i>, en <b>architecture</b> (bâtiments, villes).</li>
  <li><b>1986</b> : Norman et Draper reprennent l'idée en IHM.</li>
  <li><b>1987</b> : Beck et Cunningham, premier projet logiciel avec des patterns.</li>
  <li><b>Gang of Four</b> (GoF) : Gamma, Helm, Johnson, Vlissides, <i>Design Patterns: Elements of Reusable Object-Oriented Software</i> (le livre date de 1994).</li>
</ul>
<h4>Les éléments d'un patron [d1007-1009]</h4>
<p>Nom (évocateur, 1 ou 2 mots), problème, contexte initial, forces et contraintes, solution (statique et dynamique), contexte résultant (conséquences <b>positives et négatives</b>), exemples, justification, patrons associés, discussion.</p>
<table>
  <tr><th>Les patrons sont [d1010]</th><th>Les patrons ne sont pas [d1011]</th></tr>
  <tr><td>des solutions <b>éprouvées</b> à des problèmes récurrents</td><td>limités à l'informatique</td></tr>
  <tr><td>spécifiques à un domaine</td><td>des idées nouvelles</td></tr>
  <tr><td>rien d'exceptionnel pour les experts</td><td>des solutions qui n'ont marché qu'une fois</td></tr>
  <tr><td>un <b>vocabulaire partagé</b></td><td>des principes abstraits ou heuristiques</td></tr>
  <tr><td>un moyen de partager l'expérience</td><td><b>une panacée</b></td></tr>
</table>
<h4>Types et classifications [d1014-1015]</h4>
<ul>
  <li><b>Types</b> : idiomes de programmation (propres à un langage), patrons de conception, patrons d'architecture, d'analyse, d'organisation.</li>
  <li><b>Par portée</b> : classe (statique), (société d')objets (relations dynamiques), application (architecture).</li>
  <li><b>Par objectif</b> : création, structure, comportement, concurrence…</li>
</ul>`
    },
    {
      id: "principes",
      titre: "Principes : KISS, DRY, YAGNI, SOLID",
      diapos: [1012, 1013],
      recherche: "principes SOLID explication java",
      html: `
<p>Le CM insiste : <b>« Principles are not patterns »</b> [d1012]. Ce sont des principes généraux très utiles, mais qui ne s'appliquent pas à un problème concret. Les « patterns » GRASP en font partie.</p>
<table>
  <tr><th>Principe</th><th>Ce qu'il dit</th></tr>
  <tr><td><b>KISS</b></td><td>Keep It Simple, Stupid : faire simple.</td></tr>
  <tr><td><b>DRY</b> (ou DIE, <i>Duplication is Evil</i>)</td><td>Chaque connaissance a une représentation <b>unique</b> dans le système. S'applique à <b>tout</b> : code, configuration, modèles, documentation.</td></tr>
  <tr><td><b>YAGNI</b></td><td>You aren't gonna need it : ne pas coder des besoins hypothétiques. Vient de l'<b>eXtreme Programming</b>.</td></tr>
</table>
<h4>SOLID [d1013]</h4>
<table>
  <tr><th>Lettre</th><th>Principe</th><th>À retenir</th></tr>
  <tr><td><b>S</b></td><td>Single responsibility</td><td>Une responsabilité par classe (voir forte cohésion).</td></tr>
  <tr><td><b>O</b></td><td>Open/closed</td><td>Ouvert à l'<b>extension</b>, fermé à la <b>modification</b>.</td></tr>
  <tr><td><b>L</b></td><td>Liskov substitution</td><td>Un objet doit pouvoir être remplacé par un de ses <b>sous-types</b> (voir <i>Design by Contract</i>).</td></tr>
  <tr><td><b>I</b></td><td>Interface segregation</td><td>Utiliser l'interface <b>la plus spécifique</b> possible.</td></tr>
  <tr><td><b>D</b></td><td>Dependency inversion</td><td>Dépendre d'une <b>abstraction</b> (interface), pas d'une implémentation.</td></tr>
</table>
<div class="piege"><b>Pièges des annales</b> : « SOLution InDependant », « Simple, Open, Large, Independant, Data » ou « solidité face aux attaques » sont faux. La bonne réponse est l'acronyme des 5 principes, même écrit « Open/close, Liskov ».</div>`
    },
    {
      id: "qualites",
      titre: "Rappel : les qualités d'un logiciel",
      diapos: [],
      recherche: "qualités logiciel fiable robuste portable",
      html: `
<p>Ces définitions viennent du <b>CM d'introduction</b> (pas dans ce dossier), mais elles tombent dans les annales.</p>
<table>
  <tr><th>Qualité</th><th>Définition</th></tr>
  <tr><td><b>Fiable</b></td><td>Se comporte correctement dans les conditions <b>normales</b> (résultat attendu).</td></tr>
  <tr><td><b>Robuste</b></td><td>Se comporte correctement dans des situations <b>imprévues / anormales</b>.</td></tr>
  <tr><td><b>Efficace</b></td><td>Rapide, économe en ressources.</td></tr>
  <tr><td><b>Sûr / sécurisé</b></td><td>Résiste aux utilisations <b>malveillantes</b>.</td></tr>
  <tr><td><b>Portable</b></td><td>Tourne sur <b>plusieurs systèmes</b> (OS, architecture matérielle).</td></tr>
  <tr><td><b>Maintenable</b></td><td>Facile à corriger et modifier.</td></tr>
  <tr><td><b>Extensible</b></td><td>Facile d'ajouter des fonctionnalités.</td></tr>
  <tr><td><b>Réutilisable</b></td><td>Utilisable dans une autre application.</td></tr>
</table>
<div class="piege">« Transportable » n'est pas le terme du cours : c'est <b>portable</b>.</div>`
    }
  ],

  questions: [
    { s: "pattern", d: 1005, q: "Un design pattern est…",
      r: ["un modèle de solution à un problème de conception classique, dans un contexte donné", "une bibliothèque de code prête à l'emploi", "une solution qui n'a fonctionné qu'une seule fois", "une panacée applicable partout"],
      e: "Définition du CM. Les patrons ne sont ni une panacée, ni des idées nouvelles, ni du code prêt à copier." },
    { s: "pattern", d: 1008, q: "Quels éléments font partie de la description d'un patron ?",
      r: ["le problème", "le contexte initial et les forces", "le contexte résultant, avec conséquences positives et négatives", "le nom de l'auteur du code"], ok: [0, 1, 2],
      e: "Nom, problème, contexte, forces, solution, contexte résultant, exemples, justification, patrons associés." },
    { s: "pattern", d: 1006, q: "Le « Gang of Four », c'est…",
      r: ["Gamma, Helm, Johnson et Vlissides", "les auteurs du livre Design Patterns", "Christopher Alexander et ses élèves", "les créateurs de Git"], ok: [0, 1],
      e: "Alexander (1977) est l'origine des patterns, en architecture, pas le GoF." },
    { s: "pattern", d: 1011, q: "Selon le CM, les patrons ne sont PAS…",
      r: ["limités au domaine informatique", "des idées nouvelles", "une panacée", "un vocabulaire partagé"], ok: [0, 1, 2],
      e: "Le vocabulaire partagé fait partie de ce que les patrons SONT." },
    { s: "pattern", d: 1015, q: "Classification des patterns de conception :",
      r: ["par portée : classe, objets, application", "par objectif : création, structure, comportement…", "par langage : Java, C++, Python", "par taille du projet"], ok: [0, 1],
      e: "CM p. 15." },
    { s: "principes", d: 1012, q: "Lesquels sont des principes, et non des patterns, selon le CM ?",
      r: ["KISS", "DRY", "les « patterns » GRASP", "Observer"], ok: [0, 1, 2],
      e: "« Principles are not patterns » : GRASP, KISS, DRY, YAGNI, SOLID. Observer est un vrai design pattern." },
    { s: "principes", d: 1012, q: "DRY (Don't Repeat Yourself)…",
      r: ["s'applique au code, à la configuration, aux modèles et à la documentation", "est aussi appelé DIE (Duplication is Evil)", "ne concerne que le code source", "interdit d'avoir deux classes"], ok: [0, 1],
      e: "Chaque connaissance doit avoir une représentation unique dans tout le système." },
    { s: "principes", d: 1012, q: "YAGNI…",
      r: ["vient de l'eXtreme Programming", "dit de ne pas implémenter des besoins hypothétiques", "est un pattern de création", "signifie « You Always Get New Ideas »"], ok: [0, 1],
      e: "You aren't gonna need it." },
    { s: "principes", d: 1013, q: "Le principe ouvert/fermé dit qu'une classe doit être…",
      r: ["ouverte à l'extension", "fermée à la modification", "ouverte à la modification", "fermée à l'héritage"], ok: [0, 1],
      e: "Le CM le cite pour Décorateur, Stratégie et Visiteur." },
    { s: "principes", d: 1013, q: "Le L de SOLID…",
      r: ["est le principe de substitution de Liskov", "dit qu'un objet doit pouvoir être remplacé par un de ses sous-types", "est rattaché au Design by Contract", "signifie Large"], ok: [0, 1, 2],
      e: "CM p. 13." },
    { s: "principes", d: 1013, q: "Associer les principes SOLID :",
      r: ["Dependency inversion → dépendre d'une abstraction", "Interface segregation → l'interface la plus spécifique possible", "Single responsibility → voir forte cohésion", "Dependency inversion → dépendre de la classe concrète"], ok: [0, 1, 2],
      e: "D : dépendre d'une interface et non d'une implémentation." },
    { s: "qualites", q: "Un logiciel robuste…",
      r: ["se comporte correctement dans des situations imprévues", "se comporte correctement dans les conditions normales : c'est la définition de robuste", "résiste aux attaques : c'est la définition de robuste", "tourne sur plusieurs OS"],
      e: "Normal = fiable ; attaques = sécurisé ; plusieurs OS = portable." },
    { s: "qualites", q: "Associer chaque qualité à sa définition :",
      r: ["Maintenable → facile à corriger et modifier", "Extensible → facile d'ajouter des fonctionnalités", "Réutilisable → utilisable dans une autre application", "Efficace → résiste aux usages malveillants"], ok: [0, 1, 2],
      e: "Efficace = rapide, économe. Résister aux usages malveillants = sûr/sécurisé." },

    /* --- annales --- */
    { s: "principes", d: 1013, annale: "SOLID", q: "Dans le contexte de la programmation objet, SOLID désigne :",
      r: ["L'acronyme « Single Responsibility, Open/close, Liskov, Interface Segregation, Dependency Inversion ».", "La résistance, ou solidité d'un logiciel aux attaques de sûreté ou d'intégrité", "La contraction de « SOLution InDependant »", "L'acronyme « Simple, Open, Large, Independant, Data »."],
      w: ["Vrai : les 5 principes (noms complets : Open/Closed, Liskov Substitution).", "Faux : SOLID n'est pas une propriété de sécurité.", "Faux : développement inventé.", "Faux : développement inventé."],
      e: "Question présente dans les deux sujets." },
    { s: "qualites", annale: "Portable", q: "Un logiciel qui peut tourner sur plusieurs systèmes (architecture matérielle, OS, etc.) est dit",
      r: ["Portable", "Maintenable", "Transportable", "Réutilisable", "Extensible"],
      w: ["Vrai.", "Faux : facile à corriger/modifier.", "Faux : le terme du cours est « portable ».", "Faux : utilisable dans une autre application.", "Faux : facile à enrichir."],
      e: "Définition du CM d'introduction." },
    { s: "qualites", annale: "Fiable", q: "Un logiciel qui se comporte correctement dans les conditions normales est dit :",
      r: ["Sécurisé", "Robuste", "Efficace", "Fiable"], ok: [3],
      w: ["Faux : résiste aux utilisations malveillantes.", "Faux : gère les situations imprévues ou anormales.", "Faux : rapide, économe en ressources.", "Vrai."],
      e: "Fiable = conditions normales ; robuste = conditions anormales." }
  ]
});
