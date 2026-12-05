/* =====================================================================
   Chapitre 6 — Git, forge, historique propre, intégration continue
   (CM Maven-Forge-IC, PDF p. 19–103)
   ===================================================================== */

COURS.chapitres.push({
  id: "git",
  num: 6,
  titre: "Git, forge et intégration continue",
  court: "Git & CI",
  couleur: "#0891b2",
  source: "CM Maven-Forge-IC · p. 19–103",
  resume: "Commandes de base, branches, tickets, historique propre, merge vs rebase, rebase -i, reflog, workflows, merge requests, CI.",

  sections: [
    {
      id: "bases",
      titre: "Forge, Git et commandes de base",
      diapos: [2019, 2020, 2022, 2023, 2024, 2026],
      recherche: "git commandes de base commit push pull",
      html: `
<h4>Forge logicielle [d2019]</h4>
<p>Outil collaboratif : espace partagé, wiki, <b>dépôt</b> (Git, SVN…), gestion des tâches, <b>suivi de bugs</b> (tickets / issues), calendrier, Gantt. <b>forge.univ-lyon1.fr</b> est une forge GitLab (LDAP + CAS) [d2020].</p>
<div class="retenir">GitLab repose sur Git, mais <b>on peut utiliser Git sans GitLab</b>.</div>
<h4>Git [d2022-2023]</h4>
<p>Gestionnaire de versions <b>distribué</b>. Conseil du CM : apprendre la ligne de commande, puis choisir son outil.</p>
<table>
  <tr><th>Catégorie</th><th>Commandes</th></tr>
  <tr><td>Création</td><td><code>init</code>, <code>clone</code></td></tr>
  <tr><td>Fichiers</td><td><code>add</code>, <code>rm</code>, <code>mv</code>, <code>status</code></td></tr>
  <tr><td>Versions</td><td><code>commit</code>, <code>checkout</code></td></tr>
  <tr><td>Branches</td><td><code>branch</code>, <code>merge</code>, <code>rebase</code></td></tr>
  <tr><td>Synchronisation</td><td><code>pull</code>, <code>fetch</code>, <code>push</code></td></tr>
</table>
<h4>Scénario simple [d2024]</h4>
<ol>
  <li><code>clone</code> du dépôt distant, modification, <b>commit</b> : <b>pas encore de modification du dépôt distant</b>.</li>
  <li><code>push</code> vers le distant.</li>
  <li>Plus tard : <code>pull</code>, ou <code>fetch</code> + <code>rebase</code> (≈ <code>git pull --rebase</code>).</li>
</ol>
<h4>Tickets [d2026]</h4>
<p>Une tâche a une description, un statut (ouvert/fermé), et peut avoir échéance, personne assignée, étiquettes, milestone. <code>Fixes #1234</code> dans un message de commit <b>ferme le ticket</b> et crée un lien ; citer le hash d'un commit dans un ticket crée un lien vers ce commit.</p>`
    },
    {
      id: "branches",
      titre: "Branches, tags, blame et bisect",
      diapos: [2028, 2029, 2031, 2032, 2037],
      recherche: "git branch bisect blame tutoriel",
      html: `
<h4>Branches [d2028]</h4>
<div class="retenir">Une branche = <b>une référence nommée vers un commit</b> (à voir comme un ensemble de commits).</div>
<ul>
  <li>Branche de <b>maintenance</b> (bugfix, prochaine version mineure) vs branche de <b>développement</b> (nouveautés, version majeure).</li>
  <li>Branche <b>thématique</b> : une branche par fonctionnalité → commits → demande de merge → suppression une fois fusionnée.</li>
</ul>
<h4>En pratique [d2029]</h4>
<ul>
  <li><code>git switch --create nom</code> : créer et aller sur une branche (avant Git 2.23 : <code>git checkout -b nom</code>).</li>
  <li><code>git switch nom</code> · <code>git branch</code> (locales) · <code>git branch -a</code> (toutes, y compris distantes) · <code>git tag nom</code>.</li>
</ul>
<h4>Retrouver l'origine d'un bug</h4>
<ul>
  <li><code>git blame</code> : qui a modifié chaque ligne, dans quel commit [d2031].</li>
  <li><code>git bisect</code> : recherche <b>dichotomique</b> du premier commit fautif (<code>bisect good</code> / <code>bisect bad</code>) [d2032] [d2037].</li>
</ul>`
    },
    {
      id: "historique",
      titre: "Historique propre",
      diapos: [2038, 2041, 2042, 2043, 2044, 2045],
      recherche: "git clean history commit message why",
      html: `
<p>blame et bisect pointent vers un commit [d2038]. Le rêve : un patch de 50 lignes, avec un message qui explique l'intention. Les cauchemars :</p>
<ol>
  <li>Le commit mélange <b>réindentation, bugfix et vraie fonctionnalité</b>.</li>
  <li>Le commit corrige trivialement le précédent : « Oops, previous commit was stupid ».</li>
  <li>bisect est impossible car la plupart des commits <b>ne compilent pas</b>.</li>
</ol>
<div class="retenir">« Clean history is as important as comments for software maintainability » [d2041].</div>
<h4>Deux approches [d2042-2043]</h4>
<ul>
  <li>« Les erreurs font partie de l'histoire. »</li>
  <li>« L'histoire est un ensemble de mensonges sur lesquels on s'accorde » (Napoléon) : approche moderne, l'historique montre le <b>meilleur chemin logique</b>. Avantages : blame, bisect, revue de code.</li>
</ul>
<h4>Deux rôles du gestionnaire de versions [d2044]</h4>
<p>Pour les débutants : aider le code à arriver dans le dépôt principal. Pour les avancés : <b>empêcher le mauvais code d'y arriver</b> (avant le commit, avant le push, avant le merge).</p>
<h4>Un historique propre [d2045]</h4>
<ul>
  <li>Chaque commit = un petit groupe de changements liés (<b>≈ 100 lignes max</b>, pas de minimum).</li>
  <li>Chaque commit <b>compile et passe les tests</b> (« bisectable history »).</li>
  <li>Le message explique <b>pourquoi</b>, pas comment.</li>
</ul>`
    },
    {
      id: "rebase",
      titre: "Merge, rebase, rebase -i et reflog",
      diapos: [2054, 2060, 2071, 2073, 2074, 2075, 2077, 2082],
      recherche: "git rebase vs merge interactive rebase reflog",
      html: `
<p>Question [d2048] : le dépôt principal (<i>upstream</i>) a du nouveau code, comment le récupérer ?</p>
<table>
  <tr><th>Approche</th><th>Principe</th><th>Inconvénient</th></tr>
  <tr><td>1. <b>merge</b> (défaut de <code>git pull</code>) [d2054]</td><td>Crée un commit de fusion</td><td>Commits de merge inutiles qui <b>distraient les relecteurs</b></td></tr>
  <tr><td>2. pas de merge [d2060]</td><td>On attend la fusion finale</td><td>Les conflits sont résolus par celui qui intègre ; pas toujours possible</td></tr>
  <tr><td>3. <b>rebase</b> (<code>git rebase</code>, <code>git pull --rebase</code>) [d2071]</td><td><b>Rejoue</b> les commits sur la nouvelle base : A devient A', <b>pas de commit de fusion</b></td><td><b>Réécrit l'historique</b> : A', B' jamais testés ; problème si quelqu'un a branché depuis A</td></tr>
</table>
<div class="attention">Règle de base : <b>ne pas réécrire l'historique publié</b>. Et <b>merge comme rebase peuvent provoquer des conflits</b>.</div>
<h4>git rebase -i [d2073-2075]</h4>
<table>
  <tr><th>Commande</th><th>Effet</th></tr>
  <tr><td><code>p, pick</code></td><td>garder le commit (défaut)</td></tr>
  <tr><td><code>r, reword</code></td><td>garder, mais modifier le message</td></tr>
  <tr><td><code>e, edit</code></td><td>s'arrêter pour amender (<code>git add -p</code>, <code>git commit --amend</code>)</td></tr>
  <tr><td><code>s, squash</code></td><td>fusionner avec le commit précédent</td></tr>
  <tr><td><code>f, fixup</code></td><td>comme squash, mais <b>jette le message</b></td></tr>
  <tr><td><code>x, exec</code></td><td>lancer une commande (ex. les tests sur chaque commit : <code>git rebase -i --exec 'make check'</code>)</td></tr>
</table>
<p>Les lignes peuvent être <b>réordonnées</b>. <b>Supprimer une ligne fait perdre le commit</b> ; tout supprimer annule le rebase.</p>
<h4>Reflog [d2077-2082]</h4>
<p>Le reflog mémorise l'<b>historique des références locales</b> (≠ relation d'ascendance). Il rend le rebase moins dangereux : on peut retrouver un commit « perdu ».</p>
<ul>
  <li><code>ref@{n}</code> : où était <i>ref</i> avant ses n dernières mises à jour.</li>
  <li><code>ref~n</code> : ancêtre de n-ième génération.</li>
  <li><code>ref^</code> : premier parent.</li>
</ul>`
    },
    {
      id: "workflows",
      titre: "Workflows, revue de code et merge requests",
      diapos: [2084, 2085, 2086, 2088, 2089, 2102, 2103],
      recherche: "git workflow pull request code review",
      html: `
<h4>Workflow centralisé [d2084]</h4>
<p>On travaille, on sélectionne finement (<code>git add -p</code>, <code>git reset -p</code>, vérifier avec <code>git diff --staged</code>), on commit (sans <code>-a</code>), on met de côté avec <code>git stash</code>, on polit avec <code>git rebase -i</code>, puis on <code>push</code> vers le dépôt central.</p>
<h4>Workflow triangulaire [d2085-2086]</h4>
<p>Les développeurs tirent depuis le dépôt principal et poussent vers un emplacement « à fusionner » (leur dépôt public). <b>Quelqu'un d'autre relit et fusionne</b>. En pratique : branche, commit, push, « Create pull request », le mainteneur relit, commente, demande des changements, fusionne.</p>
<ul>
  <li>Itérer une revue [d2088] : ajouter des commits par-dessus, ou <b>réécrire</b> les commits (rebase -i) et écraser l'ancienne PR (historique propre).</li>
  <li>Avantages [d2089] : les débutants commitent dès le jour 0 ; « faire d'abord, demander la permission après » ; en open source, tout le monde peut contribuer. Dans le projet : <b>au moins une PR obligatoire</b>.</li>
</ul>
<h4>Merge requests [d2102]</h4>
<p>Appelées <b>pull requests</b> sur GitHub. Un contributeur fait un <b>fork</b>, pousse dans une branche, demande l'intégration. Intérêts : liste des branches à intégrer, <b>discussion</b> avant intégration, possibilité de <b>rejeter</b> le mauvais code.</p>
<div class="exemple"><b>Tout ensemble [d2103]</b> : <code>git switch -c mvc</code> → commits → <code>git push -u origin mvc</code> → pull request sur le web → GitLab CI lance <code>mvn test</code> (dépendances, tests, style).</div>`
    },
    {
      id: "ci",
      titre: "Intégration continue",
      diapos: [2091, 2092, 2093, 2094, 2095, 2096, 2100],
      recherche: "intégration continue gitlab ci explication",
      html: `
<h4>L'idée [d2091]</h4>
<ul>
  <li>Intégrer le nouveau code <b>au fur et à mesure</b>.</li>
  <li>Garder une branche principale <b>toujours fonctionnelle</b>.</li>
  <li>Outil indispensable : <b>test automatisé à chaque push</b>. Abus de langage : « intégration continue » = « tests automatisés ».</li>
</ul>
<p>Autrefois réservée aux grands projets, elle est aujourd'hui accessible <b>aux petits projets</b> [d2092].</p>
<h4>Principes [d2093]</h4>
<ul>
  <li><b>Automatisation</b> des phases : compilation, test, mise à disposition de binaires.</li>
  <li><b>Bonnes pratiques</b> : commits réguliers, la branche par défaut compile.</li>
  <li><b>Surveillance</b> : tableaux de bord.</li>
</ul>
<h4>GitLab CI [d2094-2095]</h4>
<p>Fichier <code>.gitlab-ci.yml</code> : un job avec une <code>image</code> Docker (ex. <code>maven:3.6.1-jdk-11</code>) et un <code>script</code> (<code>mvn test --batch-mode</code>). Tests lancés à <b>chaque git push</b>, indicateur pass/fail sur chaque merge request. GitLab a besoin de <b>runners</b> pour exécuter les tâches. Alternatives : <b>Jenkins, Travis-CI, GitHub Actions</b>.</p>
<p><b>SonarQube</b> [d2096] : outil d'<b>audit de code</b>, lancé via un goal Maven, avec des tableaux de bord de qualité et de couverture des tests unitaires.</p>
<h4>« Stop the line » [d2100]</h4>
<p>Pneu crevé à vélo : on s'arrête et on répare. Quand la CI est <b>rouge</b>, on répare en priorité. Vient de Toyota (alarme <b>andon</b> que tout opérateur peut actionner).</p>
<div class="piege">La CI <b>ne se limite pas</b> aux tests d'intégration : elle lance aussi les tests unitaires. Une CI verte ne prouve pas l'absence de bugs. Elle aide à <b>attraper les bugs le plus tôt possible</b>.</div>`
    }
  ],

  questions: [
    { s: "bases", d: 2024, q: "Après git add puis git commit, sans push…",
      r: ["le commit est enregistré localement", "le dépôt distant n'est pas modifié", "GitLab a reçu le code", "les collègues voient le commit"], ok: [0, 1], e: "Il faut push pour partager." },
    { s: "bases", d: 2020, q: "Git et GitLab :",
      r: ["GitLab est une forge qui repose sur Git", "on peut utiliser Git sans GitLab", "GitLab est obligatoire pour commiter", "forge.univ-lyon1.fr utilise LDAP + CAS"], ok: [0, 1, 3], e: "CM diap. 17." },
    { s: "bases", d: 2024, q: "Fetch, pull, push :",
      r: ["fetch + rebase ≈ git pull --rebase", "push envoie les commits vers le dépôt distant", "push récupère les modifications du serveur", "pull fait un merge par défaut"], ok: [0, 1, 3], e: "Récupérer = fetch ou pull." },
    { s: "bases", d: 2026, q: "Écrire « Fixes #1234 » dans un message de commit…",
      r: ["ferme le ticket 1234", "crée un lien vers le ticket", "supprime le commit 1234", "crée une branche 1234"], ok: [0, 1], e: "CM diap. 21." },
    { s: "branches", d: 2028, q: "Une branche Git…",
      r: ["est une référence nommée vers un commit", "se crée avec git switch --create", "se crée aussi avec git checkout -b", "ne peut jamais être supprimée"], ok: [0, 1, 2], e: "On supprime une branche thématique une fois fusionnée." },
    { s: "branches", d: 2032, q: "Quel outil pour quelle tâche ?",
      r: ["bisect → chercher une régression par dichotomie", "blame → qui a modifié chaque ligne", "reflog → retrouver les positions passées des références", "rebase → garantir que chaque commit réécrit a été testé"], ok: [0, 1, 2], e: "Au contraire, les commits rebasés n'ont probablement jamais été testés." },
    { s: "historique", d: 2045, q: "Un historique propre, selon le CM :",
      r: ["chaque commit ≈ 100 lignes max de changements liés", "chaque commit compile et passe les tests", "le message explique le pourquoi", "un commit mélange reformatage, bugfix et fonctionnalité"], ok: [0, 1, 2], e: "Le mélange est le « cauchemar n°1 »." },
    { s: "historique", d: 2038, q: "Pourquoi un historique propre est-il important ?",
      r: ["il rend git bisect utilisable", "il facilite la revue de code", "il est aussi important que les commentaires pour la maintenance", "il accélère la compilation"], ok: [0, 1, 2], e: "CM diap. 27–29." },
    { s: "historique", d: 2044, q: "Les deux rôles du gestionnaire de versions selon le CM :",
      r: ["débutants : aider le code à arriver dans le dépôt principal", "avancés : empêcher le mauvais code d'y arriver", "remplacer les tests", "compiler le projet"], ok: [0, 1], e: "CM diap. 30." },
    { s: "rebase", d: 2071, q: "git rebase…",
      r: ["peut provoquer des conflits", "réécrit l'historique", "crée un commit de fusion", "rejoue les commits sur une nouvelle base"], ok: [0, 1, 3], e: "Le commit de fusion, c'est merge." },
    { s: "rebase", d: 2071, q: "Inconvénients du rebase cités en CM :",
      r: ["les commits rejoués n'ont probablement jamais été testés", "problème si quelqu'un a branché depuis un ancien commit", "il crée des commits de fusion inutiles", "il supprime le dépôt distant"], ok: [0, 1], e: "Règle : ne pas réécrire l'historique publié." },
    { s: "rebase", d: 2054, q: "L'inconvénient du merge (défaut de git pull) selon le CM :",
      r: ["il crée des commits de fusion qui distraient les relecteurs", "il réécrit l'historique publié", "il ne peut jamais avoir de conflit", "il efface les branches"], e: "Merge1 n'est pas pertinent pour la revue." },
    { s: "rebase", d: 2074, q: "Dans git rebase -i :",
      r: ["squash fusionne avec le commit précédent", "fixup fusionne en jetant le message", "supprimer une ligne fait perdre le commit", "pick supprime le commit"], ok: [0, 1, 2], e: "pick = garder le commit." },
    { s: "rebase", d: 2075, q: "Dans git rebase -i, reword et exec…",
      r: ["reword modifie le message du commit", "exec lance une commande shell", "exec peut lancer les tests sur chaque commit", "reword fusionne deux branches"], ok: [0, 1, 2], e: "git rebase -i --exec 'make check'." },
    { s: "rebase", d: 2079, q: "Le reflog…",
      r: ["mémorise l'historique des références locales", "permet de retrouver un commit « perdu » après un rebase", "est la même chose que l'ascendance des commits", "est envoyé au serveur par push"], ok: [0, 1], e: "Il est local et ≠ relation d'ascendance." },
    { s: "rebase", d: 2082, q: "Notation des révisions :",
      r: ["ref@{n} : où était ref avant ses n dernières mises à jour", "ref~n : ancêtre de n-ième génération", "ref^ : premier parent", "ref~n : n-ième entrée du reflog"], ok: [0, 1, 2], e: "CM diap. 39." },
    { s: "workflows", d: 2085, q: "Le workflow triangulaire…",
      r: ["on pousse dans son dépôt public, un autre relit et fusionne", "repose sur les pull requests", "oblige à tout pousser directement sur le dépôt principal", "permet aux débutants de commiter dès le premier jour"], ok: [0, 1, 3], e: "« Faire d'abord, demander la permission après »." },
    { s: "workflows", d: 2084, q: "Dans le workflow centralisé du CM, on utilise…",
      r: ["git add -p pour choisir finement ce qu'on commite", "git stash pour mettre de côté", "git rebase -i pour polir avant de pousser", "git commit -a systématiquement"], ok: [0, 1, 2], e: "Le CM écrit « git commit; // no -a »." },
    { s: "workflows", d: 2102, q: "Une merge request…",
      r: ["s'appelle pull request sur GitHub", "permet une discussion sur le code avant intégration", "peut être rejetée", "est obligatoirement acceptée"], ok: [0, 1, 2], e: "CM diap. 53." },
    { s: "ci", d: 2091, q: "L'intégration continue…",
      r: ["garde une branche principale toujours fonctionnelle", "lance des tests automatisés à chaque push", "ne concerne que les très gros projets", "ne lance que des tests d'intégration"], ok: [0, 1], e: "Elle est utile même sur de petits projets, et lance aussi les tests unitaires." },
    { s: "ci", d: 2093, q: "Selon le CM, les principes de l'IC sont…",
      r: ["l'automatisation des phases du cycle de vie", "l'institution de bonnes pratiques (commits réguliers)", "la surveillance via des tableaux de bord", "le déploiement obligatoire en production"], ok: [0, 1, 2], e: "Rien n'impose de déployer en production." },
    { s: "ci", d: 2094, q: "Dans GitLab CI…",
      r: [".gitlab-ci.yml configure les jobs", "un runner exécute les tâches", "image définit l'environnement (ex. maven)", "un pipeline rouge annule le commit local"], ok: [0, 1, 2], e: "Un pipeline rouge ne fait pas disparaître le commit." },
    { s: "ci", d: 2095, q: "Alternatives citées pour un serveur d'IC :",
      r: ["Jenkins", "Travis-CI", "GitHub Actions", "Maven Central"], ok: [0, 1, 2], e: "Maven Central est un dépôt de bibliothèques." },
    { s: "ci", d: 2096, q: "SonarQube…",
      r: ["est un outil d'audit de code", "fournit des tableaux de bord qualité et couverture", "peut être lancé via un goal Maven", "est un gestionnaire de versions"], ok: [0, 1, 2], e: "CM diap. 51." },
    { s: "ci", d: 2100, q: "Le principe « stop the line »…",
      r: ["dit de réparer en priorité quand la CI est rouge", "vient de Toyota (andon)", "dit d'ignorer une CI rouge tant que ça compile", "est une phase Maven"], ok: [0, 1], e: "CM diap. 52." },
    { s: "ci", d: 2091, q: "Si la CI est verte…",
      r: ["les vérifications configurées ont réussi", "le logiciel ne contient forcément aucun bug", "tous les cas possibles ont été testés", "le déploiement en production est automatique"], e: "Vert ≠ preuve d'absence de bugs." },

    /* --- annales --- */
    { s: "ci", d: 2091, annale: "CI1", q: "L'intégration continue ...",
      r: ["... permet de s'assurer que le dernier commit est compilable et passe les tests à tout moment", "... fait partie des fonctionnalités offertes par une forge GitLab.", "... ne s'intéresse qu'aux tests d'intégration, par opposition aux tests unitaires.", "... permet d'attraper les bugs le plus tôt possible dans le développement.", "... est une propriété de certaines fonctions dérivables."], ok: [0, 1, 3],
      w: ["Vrai : la branche principale reste compilable et testée à chaque push.", "Vrai : GitLab CI.", "Faux : elle lance aussi les tests unitaires.", "Vrai : c'est son but.", "Faux : piège sur le mot « continue » (maths)."],
      e: "CM diap. 46–50." },
    { s: "rebase", d: 2071, annale: "Rebase1", q: "La commande \"git rebase\" ...",
      r: ["... génère parfois des conflits en fusionnant deux branches, contrairement à \"git merge\"", "... permet d'intégrer les changements d'une branche dans une autre, sans créer de commit de fusion (\"merge commit\")", "... ré-écrit l'historique Git", "... permet d'intégrer les changements d'une branche dans une autre, en créant un commit de fusion (\"merge commit\") qui contient les deux branches", "... ne génère jamais de conflits en fusionnant deux branches, contrairement à \"git merge\""], ok: [1, 2],
      w: ["Faux : merge aussi peut avoir des conflits, « contrairement à » rend la phrase fausse.", "Vrai.", "Vrai : A devient A'.", "Faux : c'est merge.", "Faux : rebase peut avoir des conflits."],
      e: "CM diap. 32–36." }
  ]
});
