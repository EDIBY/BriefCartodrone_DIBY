// =========================================================
// CartoDrone — script.js (À ÉCRIRE)
// Un seul script pour toutes les pages : il est chargé partout.
// Chaque partie commence donc par vérifier que ses éléments existent :
// sur les pages où ils sont absents, querySelector renvoie null,
// et null.addEventListener(…) casse tout le reste du script.
//
// Règles du jeu (comme au sprint 1) :
// - const par défaut, let si la valeur change, jamais var ; === plutôt que == ;
// - addEventListener, jamais onclick="…" dans le HTML ;
// - classes plutôt que style : le JS décide QUAND, le CSS décide COMMENT ;
// - textContent plutôt qu'innerHTML pour afficher des données ;
// - noms en français et en camelCase (boutonMenu, afficherResultat) ;
// - des fonctions courtes, commentées : expliquez le POURQUOI ;
// - console propre avant le rendu : 0 erreur, 0 console.log oublié.
//
// Sur pages/recommandation.html, js/donnees.js est chargé AVANT ce fichier :
// les constantes analyseSol et besoinsCultures y sont donc utilisables.
// =========================================================

// ===== MENU =====
const burger = document.querySelector(".burger")
const menu = document.querySelector("#menu-p")

burger.addEventListener("click", () =>{
    menu.classList.toggle("ouvert");
    const ouvert = menu.classList.contains("ouvert")
    burger.setAttribute("aria-expanded", ouvert)

})

// ===== OUTIL DE RECOMMANDATION (pages/recommandation.html) =====


// ===== FORMULAIRE DE CONTACT (pages/contact.html) =====
const formulaireContact = document.querySelector('#formulaireContact');
const champPrenom = document.querySelector('#Prénom');
const champNom = document.querySelector('#Nom');
const champMail = document.querySelector('#Mail');
const champObjet = document.querySelector('#objet')
const champMessage = document.querySelector('#Message');
const confirmation = document.querySelector('#confirmation')


formulaireContact.addEventListener("submit", () =>{
    formulaireContact.preventDefault();
    let Prenom = champPrenom.value.trim();
    let Nom = champNom.value.trim() ;
    let email = champMail.value.trim();
    let objet = champObjet.value.trim();
    let message = champMessage.value.trim();

    confirmation.textContent = `Merci ${Prenom} ${Nom} ! Un administrateur vous repondra bientôt`

    formulaireContact.reset();
})