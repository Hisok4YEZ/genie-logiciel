/* =====================================================================
   Chapitre 7 — Coding style  (CM Coding Styles, PDF p. 1–36)
   ===================================================================== */

COURS.chapitres.push({
  id: "style",
  num: 7,
  titre: "Coding style",
  court: "Style",
  couleur: "#64748b",
  source: "CM Coding Styles · p. 4–36",
  resume: "Pourquoi la forme compte, la fenêtre brisée, les conventions Oracle : indentation, nommage, espaces, commentaires.",

  sections: [
    {
      id: "pourquoi",
      titre: "Pourquoi soigner la forme",
      diapos: [3007, 3008, 3009, 3016, 3018],
      recherche: "coding style lisibilité code broken window theory",
      html: `
<p>Le CM part d'une <b>page de journal</b> [d3007-3009] : articles avec titres, colonnes d'environ 40 caractères (le regard revient facilement à la ligne), paragraphes (une pause = une nouvelle idée), espaces et ponctuation bien placés. Puis il montre le même énoncé de TP mal mis en forme : illisible.</p>
<div class="retenir">Le fond est important… mais on a du mal à se concentrer sur le fond si la forme est imparfaite. <b>C'est pareil pour du code</b> [d3016].</div>
<h4>La « fenêtre brisée » [d3018]</h4>
<p>Une fenêtre brisée laisse entrer le vent et la saleté, et le voisin se dit « pourquoi entretenir les miennes ? ». Pour le code : une ligne mal indentée → « je ne corrige pas, ça fera des conflits » → « pourquoi formater proprement ? » → « pourquoi écrire de la doc ? » → « pas besoin de tests »…</p>
<div class="attention">Attention à la <b>dette technique</b> : corriger tôt les petites dégradations.</div>
<p>L'exemple de recherche dans un arbre en C [d3020-3026] est amélioré pas à pas : espaces, accolades, <b>retour anticipé</b> pour le cas <code>NULL</code>, suppression de la variable inutile, <code>else if</code> à plat.</p>`
    },
    {
      id: "regles",
      titre: "Conventions Java (Oracle)",
      diapos: [3028, 3031, 3032, 3033, 3036],
      recherche: "java code conventions oracle naming indentation",
      html: `
<p>Les directives d'Oracle sont très utilisées en Java mais <b>pas universelles</b> (Eclipse ne les suit pas, Google a les siennes) [d3028]. Bon ou mauvais style est subjectif : <b>l'important est d'être homogène</b>.</p>
<h4>Présentation [d3031]</h4>
<ul>
  <li>Indentation de <b>4 caractères</b> ; une tabulation = <b>8</b> caractères.</li>
  <li>Pas de ligne de plus de <b>80 caractères</b>.</li>
  <li>Si les deux règles semblent en conflit, c'est qu'il faut <b>mieux découper</b>.</li>
  <li>Lignes vides pour marquer une pause (comme un paragraphe).</li>
</ul>
<h4>Nommage [d3032]</h4>
<table>
  <tr><th>Élément</th><th>Règle</th><th>Exemple</th></tr>
  <tr><td>Classes, interfaces</td><td>Nom, majuscule au début, pas d'abréviation</td><td><code>User</code>, <code>UserList</code></td></tr>
  <tr><td>Méthodes</td><td>Verbe, minuscule au début</td><td><code>select()</code>, <code>addContact()</code></td></tr>
  <tr><td>Constantes</td><td>Tout en majuscules, séparées par _</td><td><code>DEFAULT_STRATEGY</code></td></tr>
</table>
<h4>Espaces [d3033]</h4>
<table>
  <tr><th>Glop</th><th>Pas glop</th></tr>
  <tr><td><code>if (condition) {</code></td><td><code>if(condition) {</code></td></tr>
  <tr><td><code>a += c + d;</code></td><td><code>a += c+d;</code></td></tr>
  <tr><td><code>a = (a + b) / (c * d);</code></td><td><code>a = (a + b) / (c * d) ;</code></td></tr>
  <tr><td><code>myMethod((byte) aNum, (Object) x);</code></td><td><code>x = (byte)aNum;</code> · <code>myMethod(x,y);</code></td></tr>
</table>
<div class="attention"><b>Pour nous</b> [d3036] : style imposé, <b>aucun warning Checkstyle</b>. Indenter à 3 au lieu de 4 = points en moins.</div>`
    },
    {
      id: "commentaires",
      titre: "Commentaires, noms et fonctions",
      diapos: [3034, 3035],
      recherche: "javadoc commentaires bonnes pratiques",
      html: `
<h4>Commentaires [d3034]</h4>
<table>
  <tr><th>Type</th><th>Syntaxe</th><th>Rôle</th></tr>
  <tr><td>Implémentation</td><td><code>// ...</code>, <code>/* ... */</code></td><td>Documenter les cas particuliers et spécificités. <b>Ne pas répéter</b> ce que dit le code.</td></tr>
  <tr><td>Documentation (JavaDoc)</td><td><code>/** ... */</code></td><td>La <b>spécification</b>, compréhensible <b>sans accès au source</b>.</td></tr>
</table>
<div class="retenir">Si le code a besoin de beaucoup de commentaires pour expliquer comment il marche, il est trop complexe : <b>simplifiez-le plutôt que de le commenter</b>. Expliquez <b>pourquoi</b> le code est ainsi, pas comment [d3035].</div>
<h4>Autres conseils [d3035]</h4>
<ul>
  <li>Noms <b>courts et expressifs</b> : <code>ThisVariableIsATemporaryCounter</code> est trop long, <code>a</code> ou <code>var1</code> pas expressifs. Nom expressif indispensable pour le global ; plus court acceptable en local.</li>
  <li>Une fonction doit tenir sur <b>un écran</b> (en théorie 25 lignes) : des fonctions courtes, qui font <b>une chose</b> et la font bien.</li>
</ul>`
    }
  ],

  questions: [
    { s: "pourquoi", d: 3016, q: "La conclusion de l'exemple du journal :",
      r: ["on a du mal à se concentrer sur le fond si la forme est imparfaite", "c'est pareil pour du code", "seul le fond compte", "la mise en forme est une affaire de goût sans conséquence"], ok: [0, 1], e: "CM diap. 15." },
    { s: "pourquoi", d: 3018, q: "Le principe de la « fenêtre brisée »…",
      r: ["dit qu'un petit défaut non corrigé entraîne une dégradation générale", "est lié à la dette technique", "concerne les interfaces graphiques", "dit de ne jamais reformater le code"], ok: [0, 1], e: "Une ligne mal indentée → plus de doc, plus de tests…" },
    { s: "regles", d: 3031, q: "Conventions de présentation vues en CM :",
      r: ["indentation à 4 caractères", "80 caractères max par ligne", "une tabulation = 8 caractères", "indentation à 3 caractères"], ok: [0, 1, 2], e: "Indenter à 3 = points en moins." },
    { s: "regles", d: 3031, q: "Si l'indentation à 4 et la limite de 80 caractères semblent en conflit…",
      r: ["c'est qu'il faut mieux découper le code", "on passe à une indentation de 2", "on ignore la limite de 80 caractères", "on met tout sur une ligne"], e: "CM diap. 31." },
    { s: "regles", d: 3032, q: "Nommage Java (Oracle) :",
      r: ["classe : UserList", "méthode : addContact()", "constante : DEFAULT_STRATEGY", "méthode : AddContact()"], ok: [0, 1, 2], e: "Méthode = verbe en minuscule." },
    { s: "regles", d: 3033, q: "Lesquels respectent le style du CM ?",
      r: ["if (condition) {", "a = (a + b) / (c * d);", "myMethod(x,y);", "x = (byte)aNum;"], ok: [0, 1], e: "Espace après la virgule et après un cast." },
    { s: "regles", d: 3028, q: "Les conventions Oracle…",
      r: ["sont très utilisées mais pas universelles", "sont suivies par Eclipse et Google", "l'important est d'être homogène", "sont imposées par le compilateur Java"], ok: [0, 2], e: "Eclipse ne les suit pas, Google a les siennes." },
    { s: "regles", d: 3036, q: "Dans l'UE, pour le style :",
      r: ["le style est imposé", "aucun warning Checkstyle n'est toléré", "chacun choisit son style", "l'indentation à 3 est acceptée"], ok: [0, 1], e: "CM diap. 28." },
    { s: "commentaires", d: 3034, q: "Commentaires :",
      r: ["la JavaDoc est une spécification compréhensible sans le source", "on explique pourquoi, pas comment", "un code qui a besoin de beaucoup de commentaires doit être simplifié", "il faut commenter chaque instruction"], ok: [0, 1, 2], e: "Ne pas répéter ce que le code dit déjà." },
    { s: "commentaires", d: 3035, q: "Une fonction, selon le CM…",
      r: ["doit tenir sur un écran (≈ 25 lignes)", "fait une chose et la fait bien", "doit faire au moins 100 lignes", "n'a pas besoin de nom expressif"], ok: [0, 1], e: "CM diap. 27." },
    { s: "commentaires", d: 3035, q: "Sur le nommage :",
      r: ["ThisVariableIsATemporaryCounter est trop long", "a ou var1 ne sont pas expressifs", "des noms plus courts sont acceptables pour les variables locales", "les abréviations sont recommandées pour les classes"], ok: [0, 1, 2], e: "Éviter les abréviations pour les classes." }
  ]
});
