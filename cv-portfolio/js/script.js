// JavaScript Projet 1 : CV / Portfolio - Mariem Abed

// 1. Mode sombre / mode clair
const btnTheme = document.getElementById("btn-theme");
btnTheme.addEventListener("click", function () {
    document.body.classList.toggle("sombre");
    if (document.body.classList.contains("sombre")) {
        btnTheme.textContent = "Mode clair";
    } else {
        btnTheme.textContent = "Mode sombre";
    }
});

// 2. Bouton retour en haut
const btnHaut = document.getElementById("btn-haut");
window.addEventListener("scroll", function () {
    if (window.scrollY > 250) {
        btnHaut.classList.add("visible");
    } else {
        btnHaut.classList.remove("visible");
    }
});

btnHaut.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
});

// 3. Validation du formulaire de contact côté client
const formContact = document.getElementById("form-contact");
const messageConfirmation = document.getElementById("message-confirmation");

formContact.addEventListener("submit", function (event) {
    event.preventDefault();

    const nom = document.getElementById("nom").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    if (nom === "" || email === "" || message === "") {
        messageConfirmation.textContent = "Veuillez remplir tous les champs obligatoires.";
        messageConfirmation.className = "message-info erreur";
        return;
    }

    if (!email.includes("@") || !email.includes(".")) {
        messageConfirmation.textContent = "Veuillez saisir une adresse e-mail valide.";
        messageConfirmation.className = "message-info erreur";
        return;
    }

    messageConfirmation.textContent = "Merci " + nom + " ! Votre message a bien été validé.";
    messageConfirmation.className = "message-info succes";
    formContact.reset();
});
