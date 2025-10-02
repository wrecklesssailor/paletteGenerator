const generate = document.getElementById("generate");
const paletteContainer = document.querySelector(".paletteContainer");

/* -------------------------------------------------------------------------- */
/*                               Event Listeners                              */
/* -------------------------------------------------------------------------- */
generate.addEventListener("click", palette);

/* -------------------------------------------------------------------------- */
/*                                  Functions                                 */
/* -------------------------------------------------------------------------- */

// Generating the color palette

function randomColor() {
    const letters = "0123456789ABCDEF";
    let color = "";
    for (let i = 0; i < 6; i++) {
        color += letters[Math.floor(Math.random() * 16)];
    }
    return color;
}

async function palette() {
    const link = `https://www.thecolorapi.com/scheme?hex=${randomColor()}&mode=quad`;
    const res = await fetch(link);
    const data = await res.json();
    const hexCodes = data.colors.map(color => color.hex.clean);
    
    console.log(hexCodes);
    
    updatePalette(hexCodes);
}

function updatePalette(hexCodes) {
    const colorContainer = document.querySelectorAll(".colorContainer");
    const background = document.body
    const generateButton = document.querySelector(".generate")

    background.style.background = `linear-gradient(45deg, #${hexCodes[0]}, #${hexCodes[1]})`;
    generateButton.style.background = `linear-gradient(45deg, #${hexCodes[2]}, #${hexCodes[3]})`;

    colorContainer.forEach((box, index) => {
        const color = hexCodes[index];
        const colorDiv = box.querySelector(".color");
        const hexValue = box.querySelector(".hexValue");

        colorDiv.style.backgroundColor = "#" + color;
        hexValue.textContent = "#" + color;
  });
}

// Copying the color palette to the clipboard

paletteContainer.addEventListener("click", function(e) {
    if (e.target.classList.contains("copy-btn")) {
        const hexValue = e.target.previousElementSibling.textContent;
        navigator.clipboard
            .writeText(hexValue)
            .then(() => showCopySuccess(e.target))
            .catch((err) => console.log(err));
    } else if (e.target.classList.contains("color")) {
        const hexValue = e.target.nextElementSibling.textContent;
        navigator.clipboard
            .writeText(hexValue)
            .then(() => showCopySuccess(e.target.nextElementSibling.querySelector(".copy-btn")))
            .catch((err) => console.log(err));
    }
});

function showCopySuccess(element) {
    element.classList.remove("far", "fa-copy");
    element.classList.add("fas", "fa-check");
    setTimeout(() => {
        element.classList.remove("fas", "fa-check");
        element.classList.add("far", "fa-copy");
    }, 1500);
}
