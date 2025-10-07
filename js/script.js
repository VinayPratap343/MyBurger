// Rotating Text Animation
const texts = ["Fresh. Juicy. Delicious.", "Grilled to Perfection!", "Taste the Bliss!"];
let index = 0;
const rotatingText = document.getElementById("rotatingText");

setInterval(() => {
  index = (index + 1) % texts.length;
  rotatingText.textContent = texts[index];
}, 3000);
