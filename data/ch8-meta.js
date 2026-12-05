/* =====================================================================
   Chapitre 8 — Métaprogrammation  (CM Metaprogramming, PDF p. 1–37)
   ===================================================================== */

COURS.chapitres.push({
  id: "meta",
  num: 8,
  titre: "Métaprogrammation et JUnit",
  court: "Métaprog",
  couleur: "#db2777",
  source: "CM Metaprogramming · p. 2–37",
  resume: "Le programme comme donnée : références de méthodes, interfaces fonctionnelles, réflexion, annotations, et un mini-JUnit fait maison.",

  sections: [
    {
      id: "intro",
      titre: "Métaprogrammation et mini-JUnit",
      diapos: [4003, 4005, 4006, 4007, 4009, 4015],
      recherche: "métaprogrammation java réflexion",
      html: `
<p>JUnit [d4003] liste toutes les méthodes annotées <code>@Test</code>, les exécute et signale les assertions qui échouent. Le CM réimplémente un <b>mini-JUnit</b> pour comprendre comment.</p>
<div class="retenir"><b>Programmer</b> = manipuler des données. <b>Métaprogrammer</b> = <b>considérer le programme comme une donnée</b> [d4005].</div>
<p>À quoi ça sert : documentation automatique, programmation générique (Java Persistence API, sérialisation XML avec JAXB), vérifications statiques (transformer des erreurs d'exécution en erreurs de compilation).</p>
<h4>Les versions du mini-JUnit [d4007]</h4>
<table>
  <tr><th>Version</th><th>Principe</th><th>Limite</th></tr>
  <tr><td>v0 [d4009]</td><td>L'utilisateur appelle les méthodes à la main</td><td>Code répété pour chaque méthode, copier-coller</td></tr>
  <tr><td>v1 [d4011]</td><td>Liste explicite de <code>Runnable</code> (<code>runner.addTestMethod(tc::testMethod1)</code>)</td><td>Il faut lister les méthodes, on peut en <b>oublier</b> une [d4015]</td></tr>
  <tr><td>v2 [d4019]</td><td><b>Réflexion</b> : lancer les méthodes dont le nom commence par <code>test</code></td><td>Repose sur une <b>convention de nommage</b> (ce que faisait <b>JUnit 3</b>) [d4023]</td></tr>
  <tr><td>v3 [d4028]</td><td><b>Annotations</b> <code>@HomeMadeTest</code></td><td>C'est la solution de JUnit 4 et 5</td></tr>
</table>`
    },
    {
      id: "references",
      titre: "Interfaces fonctionnelles et références de méthodes",
      diapos: [4016, 4017],
      recherche: "java interface fonctionnelle lambda référence de méthode",
      html: `
<h4>Interface fonctionnelle [d4016]</h4>
<p>Interface pour des classes qui représentent des fonctions : <b>une seule méthode abstraite</b>, éventuellement annotée <code>@FunctionalInterface</code> (optionnel).</p>
<pre><code>@FunctionalInterface
interface IntToInt { int run(int x); }

IntToInt fi = C::increment;   // référence de méthode
IntToInt fi = x -&gt; x + 1;    // lambda</code></pre>
<h4>Références de méthodes [d4017]</h4>
<table>
  <tr><th>Code</th><th>Type</th><th>Appel équivalent</th></tr>
  <tr><td><code>Runnable m1 = tc::testMethod1;</code></td><td>méthode d'un <b>objet particulier</b></td><td><code>m1.run()</code> → <code>tc.testMethod1()</code></td></tr>
  <tr><td><code>Consumer&lt;TestClass&gt; m2 = TestClass::testMethod2;</code></td><td>méthode d'un objet <b>quelconque</b> du type</td><td><code>m2.accept(tc)</code></td></tr>
  <tr><td><code>BiConsumer&lt;TestClass, Integer&gt; m3 = TestClass::testMethodWithArg;</code></td><td>idem, avec un argument</td><td><code>m3.accept(tc, 42)</code></td></tr>
</table>`
    },
    {
      id: "reflexion",
      titre: "Réflexion",
      diapos: [4021, 4024, 4025],
      recherche: "java reflection getMethods invoke",
      html: `
<h4>Mini-JUnit v2 [d4021]</h4>
<pre><code>Class&lt;? extends Object&gt; cut = objectUnderTest.getClass();
for (Method method : cut.getMethods()) {
    if (method.getName().startsWith("test")
        &amp;&amp; method.getParameterCount() == 0) {
        method.invoke(objectUnderTest);
    }
}</code></pre>
<h4>Récapitulatif [d4024]</h4>
<ul>
  <li><code>TestClass.class</code> : objet qui décrit la classe ; <code>obj.getClass()</code> : la classe de <i>obj</i>.</li>
  <li><code>getMethods()</code> : les méthodes <b>publiques</b>, héritées comprises.</li>
  <li><code>Method m</code> : <code>m.getName()</code>, <code>m.getParameterCount()</code>, <code>m.invoke(objet, args…)</code>.</li>
</ul>
<h4>Dans les autres langages [d4025]</h4>
<table>
  <tr><th>Langage</th><th>Réflexivité</th></tr>
  <tr><td>Scheme / LISP</td><td>Programme = donnée, macros puissantes</td></tr>
  <tr><td>Python</td><td>Tout est dynamique, on peut ajouter des méthodes à l'exécution</td></tr>
  <tr><td>C</td><td><b>Aucune</b></td></tr>
  <tr><td>C++</td><td><b>Faible</b> : RTTI donne le nom de classe, pas la liste des méthodes</td></tr>
</table>`
    },
    {
      id: "annotations",
      titre: "Annotations et JUnit",
      diapos: [4027, 4029, 4031, 4033, 4037],
      recherche: "java annotations retention runtime junit parameterized test",
      html: `
<h4>Annotations [d4027]</h4>
<p>Des métadonnées attachées au code (<code>@SomeAnnotation(arg1, arg2)</code>). Utilisées par :</p>
<ul>
  <li>le <b>compilateur</b> : vérifications (<code>@Override</code>, <code>@Deprecated</code>) ;</li>
  <li>des <b>outils externes</b> : JavaDoc, générateurs de code ;</li>
  <li>d'autres classes de l'application.</li>
</ul>
<p>On peut annoter : package, classe, interface, enum, annotation, constructeur, méthode, paramètre, attribut, variable locale.</p>
<h4>Déclarer une annotation [d4029]</h4>
<pre><code>@Retention(RetentionPolicy.RUNTIME)
@Target(ElementType.METHOD)
public @interface HomeMadeTest { }</code></pre>
<div class="attention">Ne pas oublier <code>RUNTIME</code> : la rétention par défaut est <b>CLASS</b>, qui garde l'annotation dans le <code>.class</code> mais <b>ne la charge pas à l'exécution</b>. (SOURCE : dans le source seulement.)</div>
<h4>La lire [d4031]</h4>
<pre><code>HomeMadeTest a = method.getAnnotation(HomeMadeTest.class);
if (a != null) method.invoke(objectUnderTest);</code></pre>
<p>Tests paramétrés maison [d4033] : <code>@HomeMadeArgs({1, 2, 33})</code>, déclarée avec <code>int[] value();</code>, puis une boucle qui appelle <code>method.invoke(obj, arg)</code>.</p>
<h4>Le vrai JUnit [d4036-4037]</h4>
<ul>
  <li><code>@Test</code>, <code>assertEquals(attendu, obtenu)</code>, <code>assertThrows(MyException.class, () -&gt; { … })</code> (échoue si l'exception n'est pas levée).</li>
  <li><code>@ParameterizedTest</code> avec <code>@ValueSource(ints = {1, 3, 5})</code> ou <code>@CsvSource({"1,1", "2,2"})</code>.</li>
</ul>`
    }
  ],

  questions: [
    { s: "intro", d: 4005, q: "La métaprogrammation…",
      r: ["considère le programme comme une donnée", "sert par exemple à la doc automatique, à JPA ou à la sérialisation", "empêche à elle seule tout bug", "n'existe qu'en Java"], ok: [0, 1], e: "CM p. 5." },
    { s: "intro", d: 4015, q: "Mini-JUnit v1 (liste explicite de Runnable) :",
      r: ["le code générique est écrit une seule fois", "l'utilisateur doit encore lister ses méthodes", "on peut oublier un addTestMethod", "les méthodes sont trouvées par réflexion"], ok: [0, 1, 2], e: "La réflexion arrive en v2." },
    { s: "intro", d: 4023, q: "Mini-JUnit v2 (réflexion + préfixe « test »)…",
      r: ["dépend d'une convention de nommage", "correspond à ce que faisait JUnit 3", "oblige l'utilisateur à lister ses méthodes", "utilise des annotations"], ok: [0, 1], e: "Les annotations, c'est v3 (JUnit 4 et 5)." },
    { s: "references", d: 4016, q: "Une interface fonctionnelle Java…",
      r: ["a une seule méthode abstraite", "peut recevoir une lambda", "peut recevoir une référence de méthode", "doit obligatoirement porter @FunctionalInterface"], ok: [0, 1, 2], e: "L'annotation est optionnelle." },
    { s: "references", d: 4017, q: "Avec TestClass tc, on écrit Runnable m1 = tc::testMethod1;",
      r: ["m1.run() appelle tc.testMethod1()", "c'est une référence à une méthode d'un objet particulier", "il faut appeler m1.accept(tc)", "c'est une annotation"], ok: [0, 1], e: "accept(tc), c'est pour Consumer<TestClass> m2 = TestClass::testMethod2." },
    { s: "references", d: 4017, q: "Consumer<TestClass> m2 = TestClass::testMethod2;",
      r: ["s'appelle avec m2.accept(tc)", "référence une méthode d'un objet quelconque de ce type", "s'appelle avec m2.run()", "nécessite la réflexion"], ok: [0, 1], e: "CM p. 17." },
    { s: "reflexion", d: 4024, q: "Pour inspecter une classe à l'exécution…",
      r: ["obj.getClass() renvoie l'objet Class", "getMethods() donne les méthodes publiques, héritées comprises", "m.invoke(obj) appelle la méthode", "il faut forcément lire le code source"], ok: [0, 1, 2], e: "C'est le principe de la réflexion." },
    { s: "reflexion", d: 4025, q: "Réflexivité selon les langages :",
      r: ["C n'a pas de réflexivité", "C++ a une réflexivité faible (RTTI)", "en Python tout est dynamique", "LISP ne traite jamais le programme comme une donnée"], ok: [0, 1, 2], e: "En LISP, programme = donnée." },
    { s: "annotations", d: 4027, q: "Les annotations Java…",
      r: ["peuvent être utilisées par le compilateur (@Override)", "peuvent être lues par des outils externes", "exécutent du code à elles seules", "peuvent annoter méthodes, classes, paramètres…"], ok: [0, 1, 3], e: "Une annotation n'exécute rien seule : il faut du code qui la lit." },
    { s: "annotations", d: 4029, q: "Pour lire une annotation par réflexion à l'exécution…",
      r: ["il faut @Retention(RetentionPolicy.RUNTIME)", "on utilise method.getAnnotation(X.class)", "la rétention par défaut CLASS suffit", "la rétention SOURCE suffit"], ok: [0, 1], e: "CLASS : dans le .class, mais pas chargée à l'exécution." },
    { s: "annotations", d: 4029, q: "@Target(ElementType.METHOD)…",
      r: ["limite l'usage de l'annotation aux méthodes", "rend l'annotation lisible à l'exécution", "exécute la méthode annotée", "est obligatoire pour toute annotation"], e: "La lisibilité à l'exécution, c'est @Retention(RUNTIME)." },
    { s: "annotations", d: 4037, q: "Annotations JUnit :",
      r: ["@Test marque un test", "@ParameterizedTest avec @ValueSource teste plusieurs entrées", "@CsvSource fournit des valeurs (ex. « 1,1 »)", "les tests doivent s'appeler testQuelqueChose en JUnit 5"], ok: [0, 1, 2], e: "La convention de nommage, c'était JUnit 3." },
    { s: "annotations", d: 4036, q: "assertThrows(MyException.class, () -> { ... })",
      r: ["fait échouer le test si l'exception n'est pas levée", "prend une lambda", "vérifie une égalité", "est une annotation"], ok: [0, 1], e: "CM p. 2 et 36." }
  ]
});
