// JavaScript Projet 4 : Convertisseur d'unités et de devises

const selectCategorie = document.getElementById("categorie");
const inputValeur = document.getElementById("valeur");
const selectDepart = document.getElementById("unite-depart");
const selectArrivee = document.getElementById("unite-arrivee");
const btnInverser = document.getElementById("btn-inverser");
const zoneResultat = document.getElementById("resultat");

// Taux indicatifs saisis dans un objet JavaScript (base EUR = 1)
const tauxDevises = {
    EUR: 1,
    TND: 3.35,
    USD: 1.08
};

// Facteurs de longueur (base mètre = 1)
const facteursLongueur = {
    m: 1,
    km: 1000,
    cm: 0.01
};

const unitesParCategorie = {
    devises: ["TND", "EUR", "USD"],
    longueur: ["m", "km", "cm"],
    temperature: ["°C", "°F", "K"]
};

function remplirUnites() {
    const cat = selectCategorie.value;
    const unites = unitesParCategorie[cat];

    selectDepart.innerHTML = "";
    selectArrivee.innerHTML = "";

    unites.forEach(function (u) {
        const opt1 = document.createElement("option");
        opt1.value = u;
        opt1.textContent = u;
        selectDepart.appendChild(opt1);

        const opt2 = document.createElement("option");
        opt2.value = u;
        opt2.textContent = u;
        selectArrivee.appendChild(opt2);
    });

    selectArrivee.selectedIndex = 1;
    convertir();
}

function convertirTemperature(val, de, vers) {
    let celsius = val;
    if (de === "°F") celsius = (val - 32) * 5 / 9;
    if (de === "K") celsius = val - 273.15;

    if (vers === "°C") return celsius;
    if (vers === "°F") return (celsius * 9 / 5) + 32;
    return celsius + 273.15;
}

function convertir() {
    const texte = inputValeur.value.trim().replace(",", ".");
    if (texte === "") {
        zoneResultat.textContent = "Saisissez une valeur pour voir le résultat.";
        zoneResultat.className = "resultat";
        return;
    }

    const valeur = Number(texte);
    if (isNaN(valeur)) {
        zoneResultat.textContent = "Erreur : veuillez saisir un nombre valide.";
        zoneResultat.className = "resultat erreur";
        return;
    }

    const cat = selectCategorie.value;
    const de = selectDepart.value;
    const vers = selectArrivee.value;
    let res = 0;

    if (cat === "devises") {
        const enEuro = valeur / tauxDevises[de];
        res = enEuro * tauxDevises[vers];
    } else if (cat === "longueur") {
        const enMetre = valeur * facteursLongueur[de];
        res = enMetre / facteursLongueur[vers];
    } else if (cat === "temperature") {
        res = convertirTemperature(valeur, de, vers);
    }

    zoneResultat.textContent = valeur + " " + de + " = " + res.toFixed(2) + " " + vers;
    zoneResultat.className = "resultat";
}

btnInverser.addEventListener("click", function () {
    const temp = selectDepart.value;
    selectDepart.value = selectArrivee.value;
    selectArrivee.value = temp;
    convertir();
});

selectCategorie.addEventListener("change", remplirUnites);
inputValeur.addEventListener("input", convertir);
selectDepart.addEventListener("change", convertir);
selectArrivee.addEventListener("change", convertir);

remplirUnites();
