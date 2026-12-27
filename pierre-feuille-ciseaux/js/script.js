// JavaScript Projet 5 : Jeu Pierre-Feuille-Ciseaux

const choixPossibles = ["pierre", "feuille", "ciseaux"];
const boutonsChoix = document.querySelectorAll(".btn-choix");
const scoreJoueurEl = document.getElementById("score-joueur");
const scoreOrdiEl = document.getElementById("score-ordi");
const zoneResultat = document.getElementById("zone-resultat");
const btnReset = document.getElementById("btn-reset");
const listeHistorique = document.getElementById("liste-historique");

let scoreJoueur = 0;
let scoreOrdi = 0;
let manche = 0;

function jouerManche(choixJoueur) {
    const indexAleatoire = Math.floor(Math.random() * choixPossibles.length);
    const choixOrdi = choixPossibles[indexAleatoire];
    manche++;

    let message = "";
    let classe = "";

    if (choixJoueur === choixOrdi) {
        message = "Égalité ! Vous avez tous les deux choisi " + choixJoueur + ".";
        classe = "egalite";
    } else if (
        (choixJoueur === "pierre" && choixOrdi === "ciseaux") ||
        (choixJoueur === "feuille" && choixOrdi === "pierre") ||
        (choixJoueur === "ciseaux" && choixOrdi === "feuille")
    ) {
        scoreJoueur++;
        message = "Gagné ! " + choixJoueur + " bat " + choixOrdi + ".";
        classe = "gagne";
    } else {
        scoreOrdi++;
        message = "Perdu ! " + choixOrdi + " bat " + choixJoueur + ".";
        classe = "perdu";
    }

    scoreJoueurEl.textContent = scoreJoueur;
    scoreOrdiEl.textContent = scoreOrdi;
    zoneResultat.textContent = message;
    zoneResultat.className = "zone-resultat " + classe;

    const li = document.createElement("li");
    li.textContent = "Manche " + manche + " : " + choixJoueur + " vs " + choixOrdi + " → " + message;
    listeHistorique.prepend(li);
}

boutonsChoix.forEach(function (btn) {
    btn.addEventListener("click", function () {
        jouerManche(btn.dataset.choix);
    });
});

btnReset.addEventListener("click", function () {
    scoreJoueur = 0;
    scoreOrdi = 0;
    manche = 0;
    scoreJoueurEl.textContent = "0";
    scoreOrdiEl.textContent = "0";
    zoneResultat.textContent = "Score réinitialisé. Choisissez un coup pour rejouer !";
    zoneResultat.className = "zone-resultat";
    listeHistorique.innerHTML = "";
});
