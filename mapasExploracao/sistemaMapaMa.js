import { selecionarTipoMapa, RandomDungeon } from "./sistemaMapaMi.js";
let Mapas = {
    numero: 1,
    andar: 0,
};
document.body.style.color = "white";
document.body.style.zIndex = "9";
document.body.style.cursor = "url('../Imagens/designs/cursor.png')";

const mapa = document.getElementById('mapa');
const gridSize = [50, 50];
const posicoes = [
    { x: 10, y: 10 },
    { x: 20, y: 15 },
    { x: 30, y: 25 },
    { x: 40, y: 35 }
];//adicionar as posições corretas dos locais mais tarde
const opcoes = [];
const selecao = [
    "Base",
    "Cinema", //exemplo
    "Loja",
    "Dungeons",
];//adicionar as imagens/icones dos locis mais tarde

function criarMapa() {
    const mapaMacro = document.createElement('div');
    mapaMacro.classList.add('mapaMacro');

    //CSS
    mapaMacro.style.position = 'relative';
    mapaMacro.style.width = '100%';
    mapaMacro.style.height = '100%';
    mapaMacro.style.display = 'grid';
    mapaMacro.style.gridTemplateColumns = '50px 1fr';
    mapaMacro.style.gridTemplateRows = '50px 1fr';
        
    //imagem de fundo
    mapaMacro.style.backgroundImage = "url('../Imagens/Mapas/Macro/cidadeTeste.jpg')";
        
    //correção do tamanho
    mapaMacro.style.backgroundSize = 'cover';
    mapaMacro.style.backgroundPosition = 'center';

    //retornar a variavel para fora da função
    mapa.appendChild(mapaMacro);
    return mapaMacro;
};
    
function colocarOpcoes(mapaMacro) {
    selecao.forEach((select) => {
        const opcao = document.createElement('div');
        opcao.classList.add('botaoOpcao');

        //CSS
        opcao.style.position = 'absolute';
        opcao.style.width = '100px';
        opcao.style.height = '70px';
        opcao.style.backgroundColor = 'rgba(0, 0, 0, 0.5)';
        opcao.style.color = 'white';
        opcao.style.border = 'none';
        opcao.style.cursor = 'url("../Imagens/designs/Pointer.gif")';
        opcao.style.transform = 'translate(-50%, -50%)';
        
        //Colocar o texto
        opcao.textContent = select;
        opcao.addEventListener("click", () => {
            if(select === "Dungeons"){
                telaDungeon();
            }
        })

        mapaMacro.appendChild(opcao);
        opcoes.push(opcao);
    });
};

function posicionarOpcoes() {
    opcoes.forEach((opcao, index) => {
        const alturaMapa = mapaMacro.clientHeight / gridSize[1];
        const larguraMapa = mapaMacro.clientWidth / gridSize[0];
        const { x, y } = posicoes[index];
        const posX = x*larguraMapa;
        const posY = y*alturaMapa;
        opcao.style.position = 'absolute';
        opcao.style.left = posX + 'px';
        opcao.style.top = posY + 'px';
    });
};

//Dungeons

function telaDungeon() {
    //Fundo que ficara por cima da tela, deixando ela mais escura
    const fundo = document.createElement("div");
    fundo.classList.add("Fundo");
    let dificuldade = null;

    //CSS
    fundo.style.position = "fixed";
    fundo.style.background = "rgba(0, 0, 0, 0.4)";
    fundo.style.inset = "0";
    fundo.style.display = "flex";
    fundo.style.zIndex = "10";
    fundo.style.justifyContent = "center";
    fundo.style.alignItems = "center";
    
    //Tela de opções
    const telaSelect = document.createElement("div");
    telaSelect.classList.add("Dungeon");

    //CSS
    telaSelect.style.backgroundColor = "rgb(37, 47, 80)";
    telaSelect.style.border = "1px solid black";
    telaSelect.style.position = "relative";
    telaSelect.style.width = "250px";
    telaSelect.style.height = "250px";
    telaSelect.style.zIndex = "11";
    telaSelect.style.display = "flex";
    telaSelect.style.flexDirection = "colunm";
    telaSelect.style.justifyContent = "center";
    telaSelect.style.alignItems = "center";
    telaSelect.style.gap = "10px";

    //Opção facil
    const easyB = document.createElement("button");
    easyB.classList.add("btnFacil");

    //CSS
    easyB.style.backgroundColor = "rgb(35, 8, 134)";
    easyB.style.border = "2px solid black";
    easyB.style.width = "40px";
    easyB.style.height = "20px";
    easyB.innerHTML = "Facil";
    easyB.style.fontSize = "10px";
    easyB.style.textAlign = "center";

    //Função
    easyB.addEventListener("click", () => {
        selecionarDificuldade(easyB);
    });

    //Opção normal
    const normalB = document.createElement("button");
    normalB.classList.add("btnNormal");

    //CSS
    normalB.style.backgroundColor = "rgb(35, 8, 134)";
    normalB.style.border = "2px solid black";
    normalB.style.width = "40px";
    normalB.style.height = "20px";
    normalB.innerHTML = "Normal";
    normalB.style.fontSize = "10px";
    normalB.style.textAlign = "center";

    //Função
    normalB.addEventListener("click", () => {
        selecionarDificuldade(normalB);
    });

    //Opção dificil
    const hardB = document.createElement("button");
    hardB.classList.add("btnDificil");

    //CSS
    hardB.style.backgroundColor = "rgb(35, 8, 134)";
    hardB.style.border = "2px solid black";
    hardB.style.width = "40px";
    hardB.style.height = "20px";
    hardB.innerHTML = "Difícil";
    hardB.style.fontSize = "10px";
    hardB.style.textAlign = "center";

    //Função
    hardB.addEventListener("click", () => {
        selecionarDificuldade(hardB);
    });

    //bloquear a seleção mais de uma opção
    function selecionarDificuldade(botaoSelecionado) {
        [easyB, normalB, hardB].forEach(botao => {
            botao.style.backgroundColor = "rgb(35, 8, 134)";
        });

        botaoSelecionado.style.backgroundColor = "rgb(10, 8, 134)";
        botaoSelecionado.style.border = "4px solid grey";
        dificuldade = botaoSelecionado.textContent;
    }

    //Iniciar dungeon
    const inicio = document.createElement("button");
    inicio.classList.add("iniciar");

    //CSS
    inicio.style.position = "absolute";
    inicio.style.bottom = "0";
    inicio.style.right = "0";
    inicio.style.backgroundColor = "rgb(0, 28, 105)";
    inicio.style.border = "2px solid black";
    inicio.innerHTML = "Entrar na Dungeon";
    inicio.style.width = "100px";
    inicio.style.height = "40px";
    
    //Função
    inicio.addEventListener("click", () => {
        if (dificuldade === null) {
            alert("Você precisa selecionar uma dificuldade antes de entrar!");
            return;
        }

        Dungeons(dificuldade);

        fundo.remove();
    });

    //Botão que fecha a tela
    const close = document.createElement("button");
    close.classList.add("close");

    //CSS
    close.style.position = "absolute";
    close.style.border = "1px solid black";
    close.style.borderRadius = "5%";
    close.style.top = "0";
    close.style.right = "0";
    close.style.width = "30px";
    close.style.height = "30px";
    close.style.backgroundImage = "url('../Imagens/designs/close.png')";
    close.style.imageRendering = "pixelated";
    close.style.backgroundPosition = "center";
    close.style.backgroundSize = "cover";
    close.style.backgroundRepeat = "no-repeat";

    close.addEventListener("mouseenter", () => {
        close.style.backgroundImage = "url('../Imagens/designs/closeCursor.png')";
    });

    close.addEventListener("mouseleave", () => {
        close.style.backgroundImage = "url('../Imagens/designs/close.png')";
    });

    close.addEventListener("click", () => {
        fundo.remove();
    });

    telaSelect.append(close, easyB, normalB, hardB, inicio);
    fundo.appendChild(telaSelect);
    document.body.appendChild(fundo);
}

function Dungeons(dificuldade){
    document.body.style.color = "black";
    RandomDungeon(dificuldade);
}

function voltarParaMacro() {
    const mapa = document.getElementById("mapa");

    mapa.innerHTML = "";
    mapa.appendChild(mapaMacro);
}

//coletar a variavel e executar a função
const mapaMacro = criarMapa();
colocarOpcoes(mapaMacro);
posicionarOpcoes(mapaMacro);
let dificuldade = null;

export { voltarParaMacro, Mapas };