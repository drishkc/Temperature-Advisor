const btn = document.getElementById("btn")

btn.addEventListener("click", () => {
    const usrInp = Number(document.getElementById("usrInput").value)
    let errDisplay = document.getElementById("errorOutput")


    if (usrInp === 0 && document.getElementById("usrInput").value === "") {
        console.log("fill in the inp field")
        errDisplay.style.display = "flex"
        errDisplay.textContent = "Fill in the input Field"
        setTimeout(() => {
            errDisplay.style.display = "none"
        }, 3000) 
    } else if (usrInp > 100 || usrInp < 0) {
        console.log("invalid input")
        errDisplay.style.display = "flex"
        errDisplay.textContent = "invalid Input"
        setTimeout(() => {
            errDisplay.style.display = "none"
        }, 3000) 
    } else {
        console.log("logged")
        gradeCheck(usrInp)
    }

})

function gradeCheck(inp) {
    let outputDisplay = document.getElementById("tempDisplay");

    let img = "";

    if (inp <= 10) {
        img = "jacker.png";
    } 
    else if (inp <= 20) {
        img = "sweater.png";
    } 
    else if (inp <= 30) {
        img = "tshirt.png";
    } 
    else {
        img = "waterbottle.png";
    }

    outputDisplay.style.backgroundImage = `url('images/${img}')`;
    outputDisplay.style.backgroundSize = "contain";
    outputDisplay.style.backgroundRepeat = "no-repeat";
    outputDisplay.style.backgroundPosition = "center";
}