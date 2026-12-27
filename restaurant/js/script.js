// JavaScript Projet 2 : Site d'un restaurant

// 1. Menu hamburger sur mobile
const btnHamburger = document.getElementById("btn-hamburger");
const menuNav = document.getElementById("menu-nav");

btnHamburger.addEventListener("click", function () {
    menuNav.classList.toggle("ouvert");
});

// Fermer le menu mobile après un clic sur un lien
const liensMenu = menuNav.querySelectorAll("a");
liensMenu.forEach(function (lien) {
    lien.addEventListener("click", function () {
        menuNav.classList.remove("ouvert");
    });
});

// 2. Validation du formulaire de réservation
const formReservation = document.getElementById("form-reservation");
const resMessage = document.getElementById("res-message");

formReservation.addEventListener("submit", function (event) {
    event.preventDefault();

    const nom = document.getElementById("res-nom").value.trim();
    const date = document.getElementById("res-date").value;
    const personnes = parseInt(document.getElementById("res-personnes").value, 10);

    if (nom === "" || date === "" || isNaN(personnes) || personnes < 1 || personnes > 20) {
        resMessage.textContent = "Veuillez remplir correctement le nom, la date et le nombre de personnes (1 à 20).";
        resMessage.className = "message-info erreur";
        return;
    }

    resMessage.textContent = "Réservation confirmée pour " + nom + " (" + personnes + " personne(s)) le " + date + ".";
    resMessage.className = "message-info succes";
    formReservation.reset();
});
