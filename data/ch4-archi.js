/* =====================================================================
   Chapitre 4 — Patterns architecturaux  (CM Patterns p. 139–162)
   ===================================================================== */

COURS.chapitres.push({
  id: "archi",
  num: 4,
  titre: "Patterns architecturaux : couches, MVC, IoC",
  court: "Architecture",
  couleur: "#d97706",
  source: "CM Patterns · p. 139–162",
  resume: "Couches, multi-tiers, MVC et ses variantes, inversion de contrôle, DAO/ORM/DTO, anti-patterns.",

  sections: [
    {
      id: "couches",
      titre: "Couches et multi-tiers",
      diapos: [1139, 1140, 1141, 1142, 1143, 1144],
      recherche: "architecture en couches multi-tiers",
      html: `
<p>Les patterns architecturaux [d1139] servent à concevoir des systèmes d'information : organisation d'une société de classes, répartition des rôles. Ils sont souvent <b>présents dans les frameworks</b> et traitent de performance, disponibilité, réutilisation.</p>
<ul>
  <li>Niveau de granularité <b>au-dessus</b> des design patterns, qu'ils peuvent réutiliser. Autre nom : <b>patterns applicatifs</b> [d1140].</li>
  <li>Exemples [d1141] : couches, multi-tiers, MV*, IoC, contexte, DAO, DTO.</li>
</ul>
<h4>Pattern Couches [d1142]</h4>
<p>Présentation (vue) → application → domaine → services → middleware → fondation/données.</p>
<h4>Architecture multi-tiers [d1143-1144]</h4>
<p>Objectif : <b>découpler</b> les fonctionnalités (séparation des préoccupations : données, métier, présentation). On les conçoit séparément et on les isole. Exemple : client HTTP / serveur avec interface, métier, données.</p>
<div class="piege">Couches = organisation <b>logique</b>. Tiers = répartition, souvent sur plusieurs machines. MVC n'impose pas trois serveurs.</div>`
    },
    {
      id: "mvc",
      titre: "MVC et ses variantes",
      diapos: [1145, 1146, 1148, 1149, 1150, 1151],
      recherche: "MVC modèle vue contrôleur observer",
      html: `
<p>Problème [d1145] : rendre le <b>modèle</b> (métier) <b>indépendant des vues</b>, réduire le couplage modèle-vue. Solution : une couche <b>contrôleur</b> pour les événements et la synchronisation.</p>
<table>
  <tr><th>Rôle</th><th>Responsabilités [d1146]</th></tr>
  <tr><td><b>Modèle</b></td><td>Fonctionnement du système, accès aux données métier</td></tr>
  <tr><td><b>Vue</b></td><td>Présente les données en cohérence avec le modèle, capture et transmet les actions</td></tr>
  <tr><td><b>Contrôleur</b></td><td>Gère les changements d'état du modèle, l'informe des actions, <b>sélectionne la vue</b></td></tr>
</table>
<h4>Plusieurs versions [d1148]</h4>
<p>La vue connaît ou non le modèle ; le contrôleur connaît ou non la vue ; mélange avec Observer ; un ou plusieurs contrôleurs ; push ou pull. Le choix dépend de l'application.</p>
<table>
  <tr><th>Modèle passif [d1149]</th><th>Modèle actif [d1150]</th></tr>
  <tr><td>Le contrôleur notifie le modèle, puis dit à la vue de se reconstruire</td><td>Le modèle peut changer <b>seul</b> : il informe ses abonnés (pattern <b>Observer</b>), contrôleur et vues</td></tr>
</table>
<h4>Autres MV* [d1151]</h4>
<ul>
  <li><b>MVA</b> : pas de communication directe modèle-vue ; un <b>adaptateur</b> (médiateur) s'en charge.</li>
  <li><b>MVP</b> : vue statique ; elle route les commandes au <b>Presenter</b>, qui gère présentation et appels au modèle.</li>
  <li><b>MVVM</b> (ou <b>MVB</b>, Model-View-Binder) : le <b>ViewModel</b> convertit les données du modèle et porte la logique de présentation.</li>
</ul>`
    },
    {
      id: "ioc",
      titre: "IoC, DAO, ORM, DTO et autres patrons",
      diapos: [1152, 1153, 1154, 1155, 1156, 1157],
      recherche: "inversion de contrôle injection de dépendances DAO DTO",
      html: `
<h4>Inversion de contrôle [d1152-1153]</h4>
<p>Ne pas réimplémenter le code générique : un <b>conteneur</b> gère le <b>flot de contrôle</b>, <b>instancie</b> les composants, <b>résout leurs dépendances</b> et fournit des services (sécurité, données).</p>
<div class="retenir">Bibliothèque : <b>ton code l'appelle</b>. Framework : <b>le framework appelle ton code</b>. Autre nom donné par le CM : <b>injection de dépendances</b>.</div>
<h4>Patrons de données [d1156]</h4>
<table>
  <tr><th>Patron</th><th>Rôle</th></tr>
  <tr><td><b>DAO</b></td><td>Objet (<b>fabrication pure</b>) qui centralise le lien vers un support de persistance</td></tr>
  <tr><td><b>ORM</b></td><td>Objet (<b>adapter</b>) qui traduit la logique métier en requêtes</td></tr>
  <tr><td><b>DTO</b></td><td>Représentation <b>sans comportement</b> (sérialisable) d'un objet métier</td></tr>
</table>
<h4>Autres patrons cités</h4>
<ul>
  <li>Authentification (directe, plateforme, <b>SSO</b> avec CAS), autorisation (rôles, attributs…), sécurité (checkpoint, standby) [d1154].</li>
  <li>Données : transactions, entrepôts, relationnel/dimensionnel, Master Data Management [d1155].</li>
  <li>Architectures : frameworks, <b>SOA</b>, <b>ETL</b> (Extract Transform Load), ESB [d1157].</li>
</ul>`
    },
    {
      id: "anti",
      titre: "Anti-patterns et conclusion",
      diapos: [1159, 1160, 1161, 1162],
      recherche: "anti-patterns lava flow action at a distance",
      html: `
<h4>Anti-patterns [d1160]</h4>
<p>Erreurs de conception courantes et <b>documentées</b>, repérables à : lenteur, coûts élevés, comportements anormaux, bugs.</p>
<ul>
  <li><b>Action à distance</b> : emploi massif de <b>variables globales</b>, fort couplage.</li>
  <li><b>Coulée de lave</b> : code <b>immature mis en production</b>, qui se « solidifie » et empêche sa modification.</li>
</ul>
<h4>Pour aller plus loin</h4>
<ul>
  <li><i>Patterns of Enterprise Application Architecture</i> (Fowler, 2002) : Service Layer, Front Controller, DTO, Registry… [d1159]</li>
  <li>IDE « orientés design patterns » : instanciation et repérage de patterns [d1161].</li>
</ul>
<div class="retenir">Conclusion du CM [d1162] : les GRASP sont les principes les plus généraux ; un bon programmeur doit connaître une cinquantaine de design patterns ; les patterns architecturaux aident à comprendre les frameworks.</div>`
    }
  ],

  questions: [
    { s: "couches", d: 1140, q: "Les patterns architecturaux…",
      r: ["sont aussi appelés patterns applicatifs", "se situent au-dessus des design patterns", "sont souvent présents dans les frameworks", "ne réutilisent jamais d'autres patterns"], ok: [0, 1, 2], e: "Ils peuvent réutiliser d'autres design patterns." },
    { s: "couches", d: 1143, q: "L'architecture multi-tiers…",
      r: ["découple données, métier et présentation", "applique la séparation des préoccupations", "impose d'écrire tout dans une seule classe", "est un pattern de création"], ok: [0, 1], e: "CM p. 143." },
    { s: "mvc", d: 1146, q: "Dans MVC :",
      r: ["le modèle contient la logique métier", "la vue présente les données et capture les actions", "le contrôleur sélectionne la vue appropriée", "le modèle doit connaître toutes les vues concrètes"], ok: [0, 1, 2], e: "Le but est justement de rendre le modèle indépendant des vues." },
    { s: "mvc", d: 1150, q: "Dans MVC à modèle actif…",
      r: ["le modèle peut changer indépendamment du contrôleur", "le modèle notifie ses abonnés (Observer)", "le modèle dépend directement des classes de vue", "il n'y a pas de vue"], ok: [0, 1], e: "Le modèle ne connaît que l'interface Observateur." },
    { s: "mvc", d: 1149, q: "Dans MVC à modèle passif…",
      r: ["le contrôleur informe la vue que le modèle a changé", "la vue se reconstruit à partir du modèle", "le modèle notifie lui-même toutes les vues", "il n'y a pas de contrôleur"], ok: [0, 1], e: "CM p. 149." },
    { s: "mvc", d: 1151, q: "Associer :",
      r: ["MVP → Presenter", "MVVM → ViewModel", "MVA → adaptateur/médiateur", "MVVM → aussi appelé Model-View-Binder"], ok: [0, 1, 2, 3], e: "Toutes vraies." },
    { s: "ioc", d: 1153, q: "L'inversion de contrôle…",
      r: ["repose sur un conteneur qui gère le flot de contrôle", "fait que le framework appelle le code de l'application", "a pour autre nom, selon le CM, l'injection de dépendances", "signifie que ton code appelle une bibliothèque"], ok: [0, 1, 2], e: "Appeler une bibliothèque, c'est le fonctionnement normal, sans inversion." },
    { s: "ioc", d: 1156, q: "Associer les patrons de données :",
      r: ["DAO → centralise l'accès à la persistance", "ORM → traduit la logique métier en requêtes", "DTO → objet sans comportement, sérialisable", "DTO → contient toute la logique métier"], ok: [0, 1, 2], e: "CM p. 156." },
    { s: "ioc", d: 1154, q: "SSO (Single Sign-On) est…",
      r: ["un patron d'authentification", "une connexion unique (ex. CAS)", "un patron d'autorisation par rôles", "un pattern de création"], ok: [0, 1], e: "CM p. 154." },
    { s: "anti", d: 1160, q: "Anti-patterns cités dans le CM :",
      r: ["action à distance (variables globales)", "coulée de lave (code immature figé)", "Singleton", "Observer"], ok: [0, 1], e: "Singleton et Observer sont des patterns." },
    { s: "anti", d: 1160, q: "Un anti-pattern…",
      r: ["est une erreur de conception courante documentée", "se repère par des coûts de maintenance élevés ou des bugs", "est un pattern très performant", "est forcément lié à Git"], ok: [0, 1], e: "CM p. 160." }
  ]
});
