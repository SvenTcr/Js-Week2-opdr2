const blokje = document.getElementById("blokje");
let position = 0;
let richting = 1;

function beweegBlokje() {
    position += 5;
    blokje.style.left = position + "px";

    if (position >= window.innerWidth - 50) {
        position = -1; 
    }

     if (position <= 0) {
        richting = 1;   
    }
}

setInterval(beweegBlokje, 50);