// JavaScript Projet 3 : Application To-Do List avec localStorage

const formTache = document.getElementById("form-tache");
const champTache = document.getElementById("champ-tache");
const listeTaches = document.getElementById("liste-taches");
const compteur = document.getElementById("compteur");
const boutonsFiltre = document.querySelectorAll(".btn-filtre");

let taches = JSON.parse(localStorage.getItem("taches_mariem_abed")) || [];
let filtreActif = "toutes";

function sauvegarder() {
    localStorage.setItem("taches_mariem_abed", JSON.stringify(taches));
}

function afficherTaches() {
    listeTaches.innerHTML = "";

    const tachesFiltrees = taches.filter(function (tache) {
        if (filtreActif === "actives") return !tache.terminee;
        if (filtreActif === "terminees") return tache.terminee;
        return true;
    });

    tachesFiltrees.forEach(function (tache) {
        const li = document.createElement("li");
        li.className = "item-tache" + (tache.terminee ? " terminee" : "");

        const span = document.createElement("span");
        span.className = "texte-tache";
        span.textContent = tache.texte;
        span.addEventListener("click", function () {
            basculerTache(tache.id);
        });

        const actions = document.createElement("div");
        actions.className = "actions-tache";

        const btnModifier = document.createElement("button");
        btnModifier.type = "button";
        btnModifier.className = "btn-action btn-modifier";
        btnModifier.textContent = "Modifier";
        btnModifier.addEventListener("click", function () {
            modifierTache(tache.id);
        });

        const btnSupprimer = document.createElement("button");
        btnSupprimer.type = "button";
        btnSupprimer.className = "btn-action btn-supprimer";
        btnSupprimer.textContent = "Supprimer";
        btnSupprimer.addEventListener("click", function () {
            supprimerTache(tache.id);
        });

        actions.appendChild(btnModifier);
        actions.appendChild(btnSupprimer);

        li.appendChild(span);
        li.appendChild(actions);
        listeTaches.appendChild(li);
    });

    const restantes = taches.filter(function (t) { return !t.terminee; }).length;
    compteur.textContent = restantes + (restantes <= 1 ? " tâche restante" : " tâches restantes");
}

function ajouterTache(texte) {
    taches.push({
        id: Date.now(),
        texte: texte,
        terminee: false
    });
    sauvegarder();
    afficherTaches();
}

function basculerTache(id) {
    taches = taches.map(function (tache) {
        if (tache.id === id) {
            return { id: tache.id, texte: tache.texte, terminee: !tache.terminee };
        }
        return tache;
    });
    sauvegarder();
    afficherTaches();
}

function modifierTache(id) {
    const tache = taches.find(function (t) { return t.id === id; });
    if (!tache) return;
    const nouveauTexte = prompt("Modifier la tâche :", tache.texte);
    if (nouveauTexte !== null && nouveauTexte.trim() !== "") {
        tache.texte = nouveauTexte.trim();
        sauvegarder();
        afficherTaches();
    }
}

function supprimerTache(id) {
    taches = taches.filter(function (tache) {
        return tache.id !== id;
    });
    sauvegarder();
    afficherTaches();
}

formTache.addEventListener("submit", function (event) {
    event.preventDefault();
    const texte = champTache.value.trim();
    if (texte === "") {
        return;
    }
    ajouterTache(texte);
    champTache.value = "";
    champTache.focus();
});

boutonsFiltre.forEach(function (btn) {
    btn.addEventListener("click", function () {
        boutonsFiltre.forEach(function (b) { b.classList.remove("actif"); });
        btn.classList.add("actif");
        filtreActif = btn.dataset.filtre;
        afficherTaches();
    });
});

afficherTaches();
