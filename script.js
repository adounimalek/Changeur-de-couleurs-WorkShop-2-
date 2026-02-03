// Attendre que le contenu du DOM soit chargé
document.addEventListener("DOMContentLoaded", function () {
  // Sélectionner les éléments du DOM
  const colorBox = document.getElementById("color-box");
  const changeColorBtn = document.getElementById("change-color-btn");

  // Fonction pour générer une couleur hexadécimale aléatoire
  function getRandomColor() {
    // Générer un nombre aléatoire entre 0 et 16777215 (FFFFFF en hexadécimal)
    const randomColor = Math.floor(Math.random() * 16777215).toString(16);
    // Retourner la couleur au format hexadécimal avec le symbole #
    return "#" + randomColor.padStart(6, "0");
  }

  // Ajouter un écouteur d'événement au bouton
  changeColorBtn.addEventListener("click", function () {
    // Générer une nouvelle couleur aléatoire
    const newColor = getRandomColor();
    // Appliquer la nouvelle couleur à la boîte
    colorBox.style.backgroundColor = newColor;

    // Optionnel: Afficher la couleur dans la console
    console.log("Nouvelle couleur: " + newColor);
  });
});
