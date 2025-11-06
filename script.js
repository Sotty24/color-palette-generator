function getRandomColor() {
    // all possible characters that can appear in a color code 
  const letters = "0123456789ABCDEF";
  // every color starts with the # symbol
  let color = "#";
  for (let i = 0; i < 6; i++) {
    color += letters[Math.floor(Math.random() * 16)];
  }
  return color;
}
// this function changes the background color of all boxes
function generatePalette() {
  for (let i = 1; i <= 5; i++) {
    // find each color box by its ID (like "color1")
    const box = document.getElementById(`color${i}`);
    if (box) {
      const randomColor = getRandomColor();
      box.style.backgroundColor = randomColor;
    }
  }
}

document.getElementById("generate-btn").addEventListener("click", generatePalette);
generatePalette();
