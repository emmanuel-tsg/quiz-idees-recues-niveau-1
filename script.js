
var QUESTIONS_TOTALE = 10;
var courante = 0; 


// Cette function obtient le ID (parametre HTML) selon le numero de section soit 'accueil', 'q#', ou 'fin'
//Par exemple: 0 = 'accueil', 1-6 = 'q1-5' et 6= 'fin' (resultats), en totale il y a 7 car on compte de 0 a 6 et non 1 a 6.
function obtenirID(numero) {
  //console.log(numero)
  if (numero == 0) {
    return 'accueil';
  } else if (numero == QUESTIONS_TOTALE + 1) {
    return 'fin';
  } else {
    return 'q' + numero;
  }
}

function afficher(numero) {

  document.getElementById(obtenirID(courante)).style.display = 'none';
  courante = numero;
  document.getElementById(obtenirID(courante)).style.display = 'block';
  
  var boutonSuivant = document.getElementById("btn-suivant");
  
  if (courante === QUESTIONS_TOTALE) {
    boutonSuivant.textContent = "Terminer";
  } else {
    boutonSuivant.textContent = "Suivant";
  }

  //Logique pour la barre de progres au header
  if (courante == 0) {
    document.getElementById('progression').textContent = 'Accueil';
    document.getElementById('barre').style.width = '0%';
  } else if (courante == QUESTIONS_TOTALE + 1) {
    document.getElementById('progression').textContent = 'Terminé';
    document.getElementById('barre').style.width = '100%';
  } else {
    document.getElementById('progression').textContent = 'Question ' + courante + ' / ' + QUESTIONS_TOTALE;
    document.getElementById('barre').style.width = (courante / QUESTIONS_TOTALE * 100) + '%';
  }

    // La navigation n'est pas visible sur l'accueil ou a la fin
  if (courante == 0 || courante == QUESTIONS_TOTALE + 1) {
    document.getElementById('navigation').style.display = 'none';
  } else {
    document.getElementById('navigation').style.display = 'flex';
  }
}

function commencer() {
  afficher(1);
}

function suivant() {
  if (courante >= 1 && courante <= QUESTIONS_TOTALE && !questionsValidees["q" + courante]) {
    return;
  }  

  if (courante == QUESTIONS_TOTALE) {
    terminer();
  } else {
    afficher(courante + 1); // J'ajoute 1 au courant pour afficher la prochaine section
  }
}

function precedent() {
  afficher(courante - 1); //Meme logique ici
}

var questionsValidees = {};

function questionARepondu(question) {
  var section = document.getElementById(question);
  var choix = section.querySelector('input[type="radio"]:checked, input[type="checkbox"]:checked');
  var menu = section.querySelector("select");
  var champ = section.querySelector('input[type="number"], input[type="text"], textarea');

  if (choix !== null) {
    return true;
  }

  if (menu !== null && menu.value !== "") {
    return true;
  }

  return champ !== null && champ.value.trim() !== "";
}

function configurerValidation(question) {
  var section = document.getElementById(question);
  var bouton = document.getElementById("verifier-" + question);
  var champs = section.querySelectorAll("input, select, textarea");

  function actualiserBouton() {
    bouton.disabled = !questionARepondu(question);
  }

  champs.forEach(function (champ) {
    champ.addEventListener("change", actualiserBouton);
    champ.addEventListener("input", actualiserBouton);
  });

  actualiserBouton();
}

for (var numeroQuestion = 1; numeroQuestion <= QUESTIONS_TOTALE; numeroQuestion++) {
  configurerValidation("q" + numeroQuestion);
}

function verrouillerQuestion(question) {
  var section = document.getElementById(question);
  var champs = section.querySelectorAll("input, select, textarea");

  champs.forEach(function (champ) {
    champ.disabled = true;
  });

  document.getElementById("verifier-" + question).disabled = true;
  questionsValidees[question] = true;
}

//to verify if q1 is correct
function q1EstCorrecte() {
  return document.getElementById("q1b").checked;
}

var bonneReponse = "Bonne réponse 🎉, ";
var mauvaiseReponse = "Mauvaise réponse 😔, "

//verify and and comment
function verify() {
  var commentaire = document.getElementById("commentaire-q1");
  var comment = "Les chauves-souris ne sont pas aveugles : elles voient, et elles utilisent en plus l'écholocation pour se repérer dans le noir."

  if (q1EstCorrecte()) {
    commentaire.textContent = bonneReponse + comment;
  } else {
    commentaire.textContent = mauvaiseReponse + comment;
  }

  verrouillerQuestion("q1");
}

function verifyQ2() {
  var commentaire = document.getElementById("commentaire-q2");
  var comment = "Le poisson rouge peut se souvenir de choses pendant plusieurs mois.";

  if (document.getElementById("q2c").checked) {
    commentaire.textContent = bonneReponse + comment;
  } else {
    commentaire.textContent = mauvaiseReponse + "La bonne réponse est « Plusieurs mois ». " + comment;
  }

  verrouillerQuestion("q2");
}

function verifyQ3() {
  var commentaire = document.getElementById("commentaire-q3");
  var comment = "La foudre peut frapper plusieurs fois au même endroit.";

  if (document.getElementById("q3b").checked) {
    commentaire.textContent = bonneReponse + comment;
  } else {
    commentaire.textContent = mauvaiseReponse + "La bonne réponse est « Faux ». " + comment;
  }

  verrouillerQuestion("q3");
}

function pointsQuestion4() {
  var points = 0;

  if (document.getElementById("q4a").checked) { points = points + 0.25; }
  if (document.getElementById("q4b").checked) { points = points + 0.25; }
  if (!document.getElementById("q4c").checked) { points = points + 0.25; }
  if (document.getElementById("q4d").checked) { points = points + 0.25; }

  return points;
}

function verifyQ4() {
  var commentaire = document.getElementById("commentaire-q4");
  var comment = "Les affirmations sur le rasage, les Vikings et les taureaux sont fausses; celle sur les koalas est vraie.";
  var points = pointsQuestion4();

  if (points === 1) {
    commentaire.textContent = bonneReponse + comment;
  } else if (points > 0) {
    commentaire.textContent = "Partiellement correct. " + comment;
  } else {
    commentaire.textContent = mauvaiseReponse + comment;
  }

  verrouillerQuestion("q4");
}

function verifyQ5() {
  var commentaire = document.getElementById("commentaire-q5");
  var comment = "Le système de notation de son école en Suisse avait été inversé; Einstein n'a pas échoué en mathématiques.";

  if (document.getElementById("q5-response").value === "notation") {
    commentaire.textContent = bonneReponse + comment;
  } else {
    commentaire.textContent = mauvaiseReponse + "La bonne réponse est que le système de notation était inversé. " + comment;
  }

  verrouillerQuestion("q5");
}

function pointsQuestion6() {
  var nombre = Number(document.getElementById("q6-response").value);

  if (nombre === 2) {
    return 1;
  }

  if (nombre === 1.5 || nombre === 2.5) {
    return 0.5;
  }

  return 0;
}

function verifyQ6() {
  var commentaire = document.getElementById("commentaire-q6");
  var comment = "Les besoins en eau varient selon les personnes; l'idée reçue popularisée est de boire 2 litres par jour.";
  var points = pointsQuestion6();

  if (points === 1) {
    commentaire.textContent = bonneReponse + comment;
  } else if (points > 0) {
    commentaire.textContent = "Presque. La réponse attendue est 2 L. " + comment;
  } else {
    commentaire.textContent = mauvaiseReponse + "La réponse attendue est 2 L. " + comment;
  }

  verrouillerQuestion("q6");
}

function verifyQ7() {
  var commentaire = document.getElementById("commentaire-q7");
  var comment = "Nous utilisons toutes les zones du cerveau, à des degrés différents selon nos actions et nos pensées.";

  if (document.getElementById("q7c").checked) {
    commentaire.textContent = bonneReponse + comment;
  } else {
    commentaire.textContent = mauvaiseReponse + "La bonne réponse est que nous utilisons 100 % de notre cerveau. " + comment;
  }

  verrouillerQuestion("q7");
}

function pointsQuestion8() {
  var texte = document.getElementById("q8-response").value.toLowerCase();
  var mots = 0;

  if (texte.includes("humeur")) { mots = mots + 1; }
  if (texte.includes("émotion") || texte.includes("emotion")) { mots = mots + 1; }
  if (texte.includes("température") || texte.includes("temperature")) { mots = mots + 1; }
  if (texte.includes("communiqu") || texte.includes("communic")) { mots = mots + 1; }

  if (mots >= 2) {
    return 1;
  }

  if (mots === 1) {
    return 0.5;
  }

  return 0;
}

function verifyQ8() {
  var commentaire = document.getElementById("commentaire-q8");
  var comment = "Le caméléon change notamment de couleur selon son humeur, ses émotions et la température, entre autres pour communiquer.";
  var points = pointsQuestion8();

  if (points === 1) {
    commentaire.textContent = bonneReponse + comment;
  } else if (points > 0) {
    commentaire.textContent = "Partiellement correct. " + comment;
  } else {
    commentaire.textContent = mauvaiseReponse + "La réponse attendue concerne son humeur, ses émotions ou la température. " + comment;
  }

  verrouillerQuestion("q8");
}

function pointsQuestion9() {
  var texte = document.getElementById("q9-response").value.toLowerCase();
  var mots = 0;

  if (texte.includes("œuf") || texte.includes("oeuf")) { mots = mots + 1; }
  if (texte.includes("nid")) { mots = mots + 1; }
  if (texte.includes("sol")) { mots = mots + 1; }
  if (texte.includes("nourriture")) { mots = mots + 1; }

  if (mots >= 2) {
    return 1;
  }

  if (mots === 1) {
    return 0.5;
  }

  return 0;
}

function verifyQ9() {
  var commentaire = document.getElementById("commentaire-q9");
  var comment = "Elle baisse la tête vers le sol pour retourner ses œufs, chercher de la nourriture ou écouter le sol.";
  var points = pointsQuestion9();

  if (points === 1) {
    commentaire.textContent = bonneReponse + comment;
  } else if (points > 0) {
    commentaire.textContent = "Partiellement correct. " + comment;
  } else {
    commentaire.textContent = mauvaiseReponse + "Elle ne met pas la tête dans le sable lorsqu'elle a peur. " + comment;
  }

  verrouillerQuestion("q9");
}

function pointsQuestion10() {
  var points = 0;
  var reponseA = document.querySelector('input[name="q10a"]:checked');
  var reponseB = document.querySelector('input[name="q10b"]:checked');
  var reponseC = document.querySelector('input[name="q10c"]:checked');

  if (reponseA !== null && reponseA.value === "faux") { points = points + 1 / 3; }
  if (reponseB !== null && reponseB.value === "vrai") { points = points + 1 / 3; }
  if (reponseC !== null && reponseC.value === "faux") { points = points + 1 / 3; }

  return points;
}

function verifyQ10() {
  var commentaire = document.getElementById("commentaire-q10");
  var comment = "Muraille de Chine : Faux. Produits laitiers et acné : Vrai. Bananier avec un tronc en bois : Faux.";
  var points = pointsQuestion10();

  if (points === 1) {
    commentaire.textContent = bonneReponse + comment;
  } else if (points > 0) {
    commentaire.textContent = "Partiellement correct. " + comment;
  } else {
    commentaire.textContent = mauvaiseReponse + comment;
  }

  verrouillerQuestion("q10");
}
// terminer + calculer et afficher le résultat
function terminer() {
  let points = 0;

  // Verification des reponses a choix
  if (q1EstCorrecte()){
    points = points + 1;
  }

  if (document.getElementById('q2c').checked) {
    points = points + 1;
  } 

  if (document.getElementById('q3b').checked) {
    points = points + 1;
  }

  points = points + pointsQuestion4();

  if (document.getElementById('q5-response').value == 'notation') {
    points = points + 1;
  } 

  points = points + pointsQuestion6();

  if (document.getElementById('q7c').checked) {
    points = points + 1;
  } 

  points = points + pointsQuestion8();
  points = points + pointsQuestion9();
  points = points + pointsQuestion10();

  document.getElementById('resultat').textContent = 'Vous avez obtenu: ' + (points.toFixed(2)) * 10 + " / 100 !";
  afficher(QUESTIONS_TOTALE + 1); //derniere section (resultats)
}

//affichage initial (accueil)
afficher(0);