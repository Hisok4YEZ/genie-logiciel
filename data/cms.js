/* =====================================================================
   MIF01 Génie logiciel — liste des documents (CM) + infos de l'UE
   ---------------------------------------------------------------------
   Les diapos sont repérées par un numéro unique :
     CM Patterns = 1000 + page du PDF  (ex : [d1038] = page 38)
     CM Maven / Forge / IC = 2000 + page
     CM Coding style = 3000 + page
     CM Métaprogrammation = 4000 + page
   ===================================================================== */

var COURS = {
  ue: "MIF01 — Génie logiciel",
  sousTitre: "M1 Informatique · Lyon 1 · CM, annales et QCM",
  docs: [],
  chapitres: []
};

COURS.docs.push(
  { id: "patterns", court: "CM Patterns", type: "CM", titre: "Design patterns : de la réutilisation dans les SI (L. Médini)", fichier: "CM-patterns.pdf", premiere: 1001, nb: 167, slides: "slides/patterns" },
  { id: "maven", court: "CM Maven", type: "CM", titre: "Maven, Forge, Intégration continue (M. Moy)", fichier: "02-cm-maven-forge-ic-slides.pdf", premiere: 2001, nb: 105, slides: "slides/maven" },
  { id: "style", court: "CM Style", type: "CM", titre: "Coding Styles (M. Moy)", fichier: "03-coding-style-slides.pdf", premiere: 3001, nb: 36, slides: "slides/style" },
  { id: "meta", court: "CM Méta", type: "CM", titre: "Metaprogramming (M. Moy)", fichier: "04-metaprogramming-slides.pdf", premiere: 4001, nb: 37, slides: "slides/meta" }
);

COURS.infos = {
  titre: "Le format du QCM",
  evaluation: [
    "QCM papier d'environ 10 minutes, 8 questions (d'après les annales)",
    "Programme : introduction, outillage (Maven, Git, CI), principes et design patterns"
  ],
  bareme: [
    "Une ou plusieurs réponses justes par question : lis chaque proposition",
    "Sur ce site : 1 point si toutes les bonnes cases, et elles seules, sont cochées ; sinon 0",
    "Méfie-toi des mots « toujours », « uniquement », « jamais » et du sens des appels (A appelle B ou B appelle A ?)"
  ],
  planning: [],
  source: "Le barème officiel n'est pas connu : celui du site sert à s'entraîner."
};
