/* =====================================================================
   Chapitre 5 — Maven  (CM Maven-Forge-IC, PDF p. 3–17)
   ===================================================================== */

COURS.chapitres.push({
  id: "maven",
  num: 5,
  titre: "Maven : automatiser le build",
  court: "Maven",
  couleur: "#dc2626",
  source: "CM Maven-Forge-IC · p. 3–17",
  resume: "Plugins, phases et goals, cycle de vie, pom.xml, arborescence, dépôts, dépendances et scopes, archetypes.",

  sections: [
    {
      id: "role",
      titre: "Maven, plugins, phases et cycle de vie",
      diapos: [2003, 2004, 2006, 2007, 2008, 2009],
      recherche: "maven cycle de vie phase goal plugin",
      html: `
<p>Au-delà du code [d2003] : tests, documentation, partage, suivi de bugs, qualité, distribution. D'où des outils [d2004] : frameworks de tests, générateurs de doc, gestionnaires de versions, de tickets, audit de code, builders.</p>
<h4>Maven [d2006]</h4>
<p>Automatise les phases du cycle de vie : un <b>« super Makefile »</b> qui lance compilation, tests, archives, déploiement, documentation. Alternatives : CMake, Premake, Grunt, Gulp.</p>
<h4>Architecture à plugins [d2007]</h4>
<ul>
  <li>Un plugin = un script Java (une classe), paramétrable par un morceau de XML.</li>
  <li>Une exécution de Maven = une suite d'exécutions de plugins.</li>
  <li>Les plugins sont <b>téléchargés à la demande</b>.</li>
</ul>
<h4>Phases et cycles de vie [d2008]</h4>
<div class="retenir">Une <b>phase</b> regroupe des tâches (<b>goals</b>), 1 tâche = 1 plugin. Un <b>cycle de vie</b> est une suite de phases. <b>Déclencher une phase déclenche toutes les phases précédentes du cycle.</b></div>
<p>Le cycle dépend du <b>packaging</b> (jar, war…), qui fixe le format d'archive, l'ordre des phases, l'affectation des tâches aux phases et leur préconfiguration.</p>
<h4>Phases du packaging jar [d2009]</h4>
<table>
  <tr><th>Phase</th><th>Goal (plugin:tâche)</th></tr>
  <tr><td>process-resources</td><td><code>resources:resources</code></td></tr>
  <tr><td>compile</td><td><code>compiler:compile</code></td></tr>
  <tr><td>process-test-resources</td><td><code>resources:testResources</code></td></tr>
  <tr><td>test-compile</td><td><code>compiler:testCompile</code></td></tr>
  <tr><td>test</td><td><code>surefire:test</code></td></tr>
  <tr><td>package</td><td><code>jar:jar</code></td></tr>
  <tr><td>install</td><td><code>install:install</code></td></tr>
  <tr><td>deploy</td><td><code>deploy:deploy</code></td></tr>
</table>
<div class="piege"><code>mvn package</code> compile et lance les tests avant de créer le jar. <code>clean</code> est un <b>autre cycle</b> : <code>mvn install</code> ne nettoie pas, <code>mvn clean install</code> oui.</div>`
    },
    {
      id: "fichiers",
      titre: "pom.xml, arborescence et dépôts",
      diapos: [2010, 2011, 2012, 2013, 2016, 2017],
      recherche: "maven pom.xml tutoriel",
      html: `
<h4>Organisation des fichiers [d2010]</h4>
<ul>
  <li><code>pom.xml</code> : configuration du projet.</li>
  <li><code>src/main/java</code> : code ; <code>src/main/resources</code> : fichiers à distribuer (config, images) ; <code>webapp/</code> pour les war.</li>
  <li><code>src/test/…</code> : uniquement pour les tests.</li>
  <li><code>target/</code> : <b>tout ce qui est généré</b>, supprimé par <code>clean</code>. <b>Ne pas le versionner</b> (le mettre dans <code>.gitignore</code>).</li>
</ul>
<h4>Le pom.xml [d2011]</h4>
<p>Contient <code>groupId</code>, <code>artifactId</code> (et version), les <code>&lt;dependencies&gt;</code> et les <code>&lt;build&gt;&lt;plugins&gt;</code>. Les blocs de dépendance se copient depuis search.maven.org [d2013].</p>
<h4>Dépôts Maven [d2012]</h4>
<table>
  <tr><th>Distant</th><th>Local : <code>~/.m2/repository</code></th></tr>
  <tr><td>Plugins et bibliothèques, téléchargés automatiquement. Défaut : repo1.maven.org ; miroirs : Nexus, Archiva.</td><td>Contient les archives des projets locaux (phase <b>install</b>) et sert de <b>cache</b> pour les dépôts web.</td></tr>
</table>
<div class="retenir"><b>install</b> = copie dans le dépôt <b>local</b>. <b>deploy</b> = publication sur un dépôt <b>distant</b>.</div>
<h4>Archetypes et IDE</h4>
<ul>
  <li>Un <b>archetype</b> = un mini-projet de départ, préconfiguré (<code>maven-archetype-quickstart</code>), via <code>mvn archetype:generate</code> [d2016].</li>
  <li>Les IDE lisent le pom.xml (IntelliJ, Netbeans par défaut ; VSCode avec Maven for Java ; Eclipse avec m2e ou <code>mvn eclipse:eclipse</code>) [d2017].</li>
</ul>`
    },
    {
      id: "dependances",
      titre: "Dépendances et scopes",
      diapos: [2013, 2014, 2015],
      recherche: "maven dependency scope compile provided runtime test",
      html: `
<p>Pour les bibliothèques externes, Maven gère [d2014] : le <b>téléchargement</b>, les <b>versions</b> (build reproductible), la <b>transitivité</b> des dépendances, le <b>CLASSPATH</b>. Même chose pour les plugins.</p>
<h4>Les scopes [d2015]</h4>
<table>
  <tr><th>Scope</th><th>Compilation</th><th>Exécution</th><th>Test</th><th>Déploiement</th></tr>
  <tr><td><b>compile</b> (défaut)</td><td class="oui">✓</td><td class="oui">✓</td><td class="oui">✓</td><td class="oui">✓</td></tr>
  <tr><td><b>provided</b></td><td class="oui">✓</td><td class="oui">✓</td><td class="oui">✓</td><td class="non">✗</td></tr>
  <tr><td><b>runtime</b></td><td class="non">✗</td><td class="oui">✓</td><td class="oui">✓</td><td class="oui">✓</td></tr>
  <tr><td><b>test</b></td><td class="non">✗</td><td class="non">✗</td><td class="oui">✓</td><td class="non">✗</td></tr>
</table>
<div class="exemple">JUnit est en scope <code>test</code> : il n'est pas disponible dans <code>mvn exec:java</code>. Il existe aussi les scopes <code>system</code> et <code>import</code>.</div>`
    }
  ],

  questions: [
    { s: "role", d: 2006, q: "Maven…",
      r: ["est vu comme un « super Makefile »", "fonctionne avec des plugins téléchargés à la demande", "est un gestionnaire de versions", "gère la transitivité des dépendances"], ok: [0, 1, 3], e: "Le gestionnaire de versions, c'est Git." },
    { s: "role", d: 2008, q: "Phase et goal :",
      r: ["une phase regroupe un ensemble de goals", "un goal correspond à un plugin", "déclencher une phase déclenche les phases précédentes", "déclencher install déclenche automatiquement clean"], ok: [0, 1, 2], e: "clean est un autre cycle." },
    { s: "role", d: 2009, q: "Lancer mvn package sur un projet jar…",
      r: ["lance les phases précédentes (compile, test…)", "crée l'archive", "publie sur un dépôt distant", "efface target"], ok: [0, 1], e: "Publier = deploy ; effacer = clean." },
    { s: "role", d: 2009, q: "Associer phase et goal (packaging jar) :",
      r: ["test → surefire:test", "package → jar:jar", "compile → compiler:compile", "install → deploy:deploy"], ok: [0, 1, 2], e: "install → install:install." },
    { s: "role", d: 2008, q: "Le packaging (jar, war…) détermine…",
      r: ["le format d'archive", "l'ordre des phases", "l'affectation des tâches aux phases", "le nom du dépôt Git"], ok: [0, 1, 2], e: "CM diap. 6." },
    { s: "fichiers", d: 2010, q: "Le répertoire target/…",
      r: ["contient tout ce qui est généré", "est supprimé par mvn clean", "doit être versionné pour que la CI compile", "doit être mis dans .gitignore"], ok: [0, 1, 3], e: "La CI régénère target/ elle-même." },
    { s: "fichiers", d: 2010, q: "Arborescence Maven :",
      r: ["src/main/java contient le code", "src/test/java contient les tests", "src/main/resources contient les fichiers à distribuer", "src/test contient le code livré aux clients"], ok: [0, 1, 2], e: "src/test est uniquement pour les tests." },
    { s: "fichiers", d: 2012, q: "~/.m2/repository…",
      r: ["contient les archives des projets locaux (phase install)", "sert de cache pour les dépôts web", "est le dépôt distant par défaut", "est créé par git clone"], ok: [0, 1], e: "Le dépôt distant par défaut est repo1.maven.org." },
    { s: "fichiers", d: 2012, q: "Associer les commandes :",
      r: ["install → dépôt Maven local", "deploy → dépôt Maven distant", "clean → suppression de target/", "install → lancement de l'application"], ok: [0, 1, 2], e: "Lancer l'application : exec:java ou javafx:run." },
    { s: "fichiers", d: 2016, q: "Un archetype Maven…",
      r: ["est un mini-projet de départ préconfiguré", "se génère avec mvn archetype:generate", "est un type de dépendance", "remplace le pom.xml"], ok: [0, 1], e: "Ex. : maven-archetype-quickstart." },
    { s: "dependances", d: 2014, q: "Pour les bibliothèques externes, Maven gère…",
      r: ["le téléchargement", "les versions (build reproductible)", "la transitivité", "l'historique Git"], ok: [0, 1, 2], e: "Et la configuration du CLASSPATH." },
    { s: "dependances", d: 2015, q: "Associer scope et disponibilité :",
      r: ["test → seulement pour les tests", "provided → absent au déploiement", "compile → partout", "runtime → compilation uniquement"], ok: [0, 1, 2], e: "runtime : exécution, test, déploiement, mais pas la compilation." },
    { s: "dependances", d: 2015, q: "Une dépendance JUnit en scope test…",
      r: ["est disponible pour les tests", "n'est pas disponible dans mvn exec:java", "doit être utilisée dans le code métier", "est livrée avec l'application"], ok: [0, 1], e: "Commentaire du pom.xml du CM." }
  ]
});
