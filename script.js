let noms = ["Alice", "Karim", "Sophie", "Lucas"]; // Tableau contenant les noms des étudiants
let index = 0; // Variable pour suivre la position actuelle dans le tableau

let couleurs = ["lightblue", "lightgreen", "lightpink", "lightyellow"]; // Tableau des couleurs

// Sélectionne le bouton et ajoute un événement "click"
document.getElementById("btn").addEventListener("click", function() {

    // Modifie le texte pour afficher le nom courant
    document.getElementById("nom").textContent = "Nom étudiant : " + noms[index];

    // Change la couleur de fond de la page
    document.body.style.backgroundColor = couleurs[index];

    // Passe à l'index suivant
    index++;

    // Si on dépasse la taille du tableau, on revient au début
    if (index >= noms.length) {
        index = 0;
    }
});