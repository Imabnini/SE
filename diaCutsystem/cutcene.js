import { Cena } from "./selecao.js";

document.body.style.background = "black";

let cutBox;
let indiceCutcene = 0;

function cutceneBox(){
    cutBox = document.createElement("div");
    cutBox.classList.add("cutBox");

    cutBox.style.position = "fixed";
    cutBox.style.inset = "0";
    cutBox.style.backgroundSize = "cover";
    cutBox.style.backgroundPosition = "center";
    cutBox.style.backgroundRepeat = "no-repeat";
    cutBox.style.imageRendering = "pixelated";

    document.body.appendChild(cutBox);
}

function mostrarCutcene(){
    if (indiceCutcene < Cena.length) {
        cutBox.style.backgroundImage = `url("${Cena[indiceCutcene].Imagem}")`;
    }
}

function avancarCutcene(event){
    if (event.code === "Space" && !event.repeat) {
        event.preventDefault();

        indiceCutcene++;

        if (indiceCutcene < Cena.length) {
            mostrarCutcene();
        } else {
            cutBox.remove();
            $("#jogo").empty();

            document.removeEventListener("keydown", avancarCutcene);
        }
    }
}

if (Cena.length > 0) {
    cutceneBox();
    mostrarCutcene();

    document.addEventListener("keydown", avancarCutcene);
}