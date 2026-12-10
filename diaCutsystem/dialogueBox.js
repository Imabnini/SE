import { Texto } from "./Textos.js";

function createBox(){
    DiaBox = document.createElement("div");
    DiaBox.classList.add("DiaBox");

    DiaBox.style.position = "fixed";
    DiaBox.style.bottom = "5%";
    DiaBox.style.left = "15%";
    DiaBox.style.width = "70%";
    DiaBox.style.height = "20%";
    DiaBox.style.backgroundColor = "white";
    DiaBox.style.border = "2px solid";
    DiaBox.style.borderImage = "linear-gradient(rgb(19, 70, 145), rgb(158, 1, 231)) 1";

    NameBox = document.createElement("div");
    NameBox.classList.add("NameBox");

    NameBox.style.position = "fixed";
    NameBox.style.bottom = "25%";
    NameBox.style.left = "15%";
    NameBox.style.width = "150px";
    NameBox.style.height = "70px";
    NameBox.style.border = "2px solid";
    NameBox.style.borderImage = "linear-gradient(rgb(19, 70, 145), rgb(158, 1, 231)) 1";

    document.body.append(DiaBox, NameBox);
}

function prepararCaixa(){
    nome = document.createElement("div");
    nome.classList.add("nome");

    //nome.style.fontFamily = "";
    nome.style.fontSize = "16px";
    nome.style.color = "black";
    nome.style.textAlign = "center";

    fala = document.createElement("div");
    fala.classList.add("fala");

    //fala.style.fontFamily = "";
    fala.style.fontSize = "20px";
    fala.style.color = "black";
    fala.style.textAlign = "center";

    DiaBox.append(fala);
    NameBox.append(nome);
}

function imagemBox(){
    imgBox = document.createElement("div");
    imgBox.classList.add("imgBox");

    imgBox.style.position = "fixed";
    imgBox.style.bottom = "0";
    imgBox.style.left = "1%";
    imgBox.style.width = "210px";
    imgBox.style.height = "450px";
    imgBox.style.backgroundSize = 'cover';
    imgBox.style.backgroundPosition = 'center';
    imgBox.style.backgroundRepeat = "no-repeat";
    imgBox.style.imageRendering = "pixelated";
    
    document.body.appendChild(imgBox);
}

function mostrarDialogo() {
    if (indiceDialogo < Texto.length) {
        nome.textContent = Texto[indiceDialogo].Name;
        fala.textContent = Texto[indiceDialogo].Dialogue;
        imgBox.style.backgroundImage = `url("../Imagens/Sprites/expressions/${Texto[indiceDialogo].Name}/${Texto[indiceDialogo].Expression}.png")`;
    }
}

let DiaBox;
let NameBox;
let nome;
let fala;
let imgBox;
let indiceDialogo = 0;

function avancarDialogo(event){
    if (event.code === "Space" && !event.repeat) {
        event.preventDefault();

        indiceDialogo++;

        if (indiceDialogo < Texto.length) {
            mostrarDialogo();
        } else {
            DiaBox.remove();
            NameBox.remove();
            imgBox.remove();

            document.removeEventListener("keydown", avancarDialogo);
        }
    }
}

if (Texto.length > 0) {
    createBox();
    prepararCaixa();
    imagemBox();
    mostrarDialogo();

    document.addEventListener("keydown", avancarDialogo);
}