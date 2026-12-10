import { voltarParaMacro, Mapas } from "./sistemaMapaMa.js";
import { iniCombat, combateAtivo } from "../sistemaCombate/functions.js";
import { criarInterfaceCombate } from "../sistemaCombate/interface.js";

let controleDungeon;

const mapa = document.getElementById("mapa");

function selecionarTipoMapa(Mapas){
    //verifica em qual fase o jogador está.
    if(Mapas.numero === 1){// fase 1

        const posicoesEspeciais = {
            Inicio: {
                x: 9,
                y: 3
            },

            BatalhaInicial: {
                x: 8,
                y: 3
            },

            EscadaSubir: {
                x: 2,
                y: 8
            },

            EscadaDescer: {
                x: 8,
                y: 1
            },

            SalaProfessores: {
                andar: 2,
                x: 4,
                y: 12
            },

            FinalBoss: {
                andar: 5,
                x: 7,
                y: 7
            },

            SaidaFundos: {
                andar: 1,
                x: 14,
                y: 7
            }
        };

        const imagensP = {
            //Sem saida
            1: { imagem: "../Imagens/Mapas/Micro/fase1/noPoraoPath.png", rotacao: 270 },
            2: { imagem: "../Imagens/Mapas/Micro/fase1/noPoraoPath.png", rotacao: 90 },
            4: { imagem: "../Imagens/Mapas/Micro/fase1/noPoraoPath.png", rotacao: 180 },
            8: { imagem: "../Imagens/Mapas/Micro/fase1/noPoraoPath.png", rotacao: 0 },

            //Retas
            3: { imagem: "../Imagens/Mapas/Micro/fase1/poraoPath.png", rotacao: 90 },
            12: { imagem: "../Imagens/Mapas/Micro/fase1/poraoPath.png", rotacao: 0 },

            //Curvas
            5: { imagem: "../Imagens/Mapas/Micro/fase1/curvaPoraoPath.png", rotacao: 270 },
            9: { imagem: "../Imagens/Mapas/Micro/fase1/curvaPoraoPath.png", rotacao: 0 },
            6: { imagem: "../Imagens/Mapas/Micro/fase1/curvaPoraoPath.png", rotacao: 180 },
            10: { imagem: "../Imagens/Mapas/Micro/fase1/curvaPoraoPath.png", rotacao: 90 },

            //Caminho em T
            7: { imagem: "../Imagens/Mapas/Micro/fase1/biPoraoPath.png", rotacao: 270 },
            11: { imagem: "../Imagens/Mapas/Micro/fase1/biPoraoPath.png", rotacao: 180 },
            13: { imagem: "../Imagens/Mapas/Micro/fase1/biPoraoPath.png", rotacao: 0 },
            14: { imagem: "../Imagens/Mapas/Micro/fase1/biPoraoPath.png", rotacao: 90 },

            //Quatro direções
            15: { imagem: "../Imagens/Mapas/Micro/fase1/fourPoraoPath.png", rotacao: 0 }
        };

        const imagensS = {
            //Sem saida
            1: { imagem: "../Imagens/Mapas/Micro/fase1/noSchoolPath.png", rotacao: 270 },
            2: { imagem: "../Imagens/Mapas/Micro/fase1/noSchoolPath.png", rotacao: 90 },
            4: { imagem: "../Imagens/Mapas/Micro/fase1/noSchoolPath.png", rotacao: 180 },
            8: { imagem: "../Imagens/Mapas/Micro/fase1/noSchoolPath.png", rotacao: 0 },

            //Retas
            3: { imagem: "../Imagens/Mapas/Micro/fase1/schoolPath.png", rotacao: 90 },
            12: { imagem: "../Imagens/Mapas/Micro/fase1/schoolPath.png", rotacao: 0 },

            //Curvas
            5: { imagem: "../Imagens/Mapas/Micro/fase1/curvaSchoolPath.png", rotacao: 270 },
            9: { imagem: "../Imagens/Mapas/Micro/fase1/curvaSchoolPath.png", rotacao: 0 },
            6: { imagem: "../Imagens/Mapas/Micro/fase1/curvaSchoolPath.png", rotacao: 180 },
            10: { imagem: "../Imagens/Mapas/Micro/fase1/curvaSchoolPath.png", rotacao: 90 },

            //Caminho em T
            7: { imagem: "../Imagens/Mapas/Micro/fase1/biSchoolPath.png", rotacao: 270 },
            11: { imagem: "../Imagens/Mapas/Micro/fase1/biSchoolPath.png", rotacao: 180 },
            13: { imagem: "../Imagens/Mapas/Micro/fase1/biSchoolPath.png", rotacao: 0 },
            14: { imagem: "../Imagens/Mapas/Micro/fase1/biSchoolPath.png", rotacao: 90 },

            //Quatro direções
            15: { imagem: "../Imagens/Mapas/Micro/fase1/fourSchoolPath.png", rotacao: 0 }
        };

        const pisos = {
            
            // Porão
            0: [
                ".........#",
                "#.###.##.#",
                "#.###.....",
                "...##.##.#",
                ".#.#.....#",
                "...#.#.#..",
                "##...#..#.",
                ".#.#.##.##",
                ".........#",
                "###.######"
            ],

            // Entrada da escola
            1: [
                "###############",
                "#.....#.......#",
                "#.###.#..####.#",
                "#.#...#..#....#",
                "#.#.###..#.##.#",
                "#.#......#....#",
                "#.#####.#####.#",
                "#.............#",
                "#.#####.#####.#",
                "#.....#.#.....#",
                "#.###.#.#.###.#",
                "#.#...#.#...#.#",
                "#.#.###.###.#.#",
                "#.............#",
                "#######.#######"
            ],

            // Segundo andar
            2: [
                "###############",
                "#.......#.....#",
                "#.#####..####.#",
                "#.....#.....#.#",
                "#####.######..#",
                "#.....#.......#",
                "#.###.#.#####.#",
                "#.#...........#",
                "#.#.#########.#",
                "#.#.....#.....#",
                "#.#####.#.###.#",
                "#.......#...#.#",
                "#.#########.#.#",
                "#.............#",
                "###############"
            ],

            // Terceiro andar
            3: [
                "###############",
                "#.............#",
                "#.######.####.#",
                "#.#.........#.#",
                "#.#.#######.#.#",
                "#.#.#.....#.#.#",
                "#.#.#.###.#.#.#",
                "#...#.#...#...#",
                "#.###.#.#####.#",
                "#.....#.......#",
                "#.###########.#",
                "#.............#",
                "#.#####.#####.#",
                "#.............#",
                "###############"
            ],

            // Quarto andar
            4: [
                "###############",
                "#.....#.......#",
                "#.###.#..####.#",
                "#...#....#....#",
                "###.######.##.#",
                "#.............#",
                "#.#####.#####.#",
                "#.#...#.#...#.#",
                "#.#.#.#.#.#.#.#",
                "#...#...#.#...#",
                "#####.###.###.#",
                "#.....#.......#",
                "#.#####.#####.#",
                "#.............#",
                "###############"
            ],

            // Terraço
            5: [
                "###############",
                "###############",
                "###############",
                "###############",
                "####.......####",
                "####.......####",
                "####.......####",
                "####.......####",
                "#..........####",
                "####.......####",
                "####.......####",
                "###############",
                "###############",
                "###############",
                "###############"
            ]
        };

        //Parte premeditada, criar ou modificar uma função já existente
        //Parte aleatória que possa ser reutilizada, reutilizar

        const gridSize = {
            X: 0,
            Y: 0
        };

        let wall = [];
        let tipoDaSala = [];

        const andaresSalvos = {};

        let nivelAtual = 0;
        let emCombate = false;

        let miniBossDerrotado = false;
        let finalBossDerrotado = false;

        controleDungeon?.abort();

        const controle = new AbortController();

        controleDungeon = controle;

        Mapas.andar = 0;

        document.body.style.backgroundColor = "black";

        function criarPisosIni() {

            const piso = pisos[Mapas.andar];

            wall = piso.map(linha =>
                linha.split("").map(celula =>
                    celula === "." ? "Path" : "wall"
                )
            );

            gridSize.X = wall.length;
            gridSize.Y = wall[0].length;
        }

        function salvarAndar() {
            andaresSalvos[Mapas.andar] = {
                wall: wall,
                tipoDaSala: tipoDaSala
            };
        }

        function carregarAndar() {

            const andarSalvo = andaresSalvos[Mapas.andar];

            if (andarSalvo) {

                wall = andarSalvo.wall;
                tipoDaSala = andarSalvo.tipoDaSala;

                gridSize.X = wall.length;
                gridSize.Y = wall[0].length;

            } else {

                criarPisosIni();
                tipoDaSala = tiposalasPremeditado();
                salvarAndar();
            }
        }

        let Player = {
            x: posicoesEspeciais.Inicio.x,
            y: posicoesEspeciais.Inicio.y
        };

        function ColocarImagens(cell, codigo) {

            const imagens = Mapas.andar === 0
                ? imagensP
                : imagensS;

            const configuracao = imagens[codigo];

            if (!configuracao) return;

            cell.style.backgroundImage = `url(${configuracao.imagem})`;
            cell.style.backgroundSize = "contain";
            cell.style.imageRendering = "pixelated";
            cell.style.backgroundPosition = "center";
            cell.style.backgroundRepeat = "no-repeat";
            cell.style.transform = `rotate(${configuracao.rotacao}deg)`;
        }

        function tiposalasPremeditado() {

            let salas = wall.map(linha =>
                linha.map(celula =>
                    celula === "Path" ? "Empty" : null
                )
            );

            function definirSala(posicao, tipo) {
                salas[posicao.x][posicao.y] = tipo;
            }

            // Escadas

            if (Mapas.andar < 5) {
                definirSala(
                    posicoesEspeciais.EscadaSubir,
                    "LadderUp"
                );
            }

            if (Mapas.andar > 0) {
                definirSala(
                    posicoesEspeciais.EscadaDescer,
                    "LadderDown"
                );
            }

            // Eventos específicos dos andares

            switch (Mapas.andar) {

                case 0:

                    definirSala(
                        posicoesEspeciais.Inicio,
                        "Entrance"
                    );

                    definirSala(
                        posicoesEspeciais.BatalhaInicial,
                        "MandatoryCombat"
                    );

                    break;

                case 1:

                    definirSala(
                        posicoesEspeciais.SaidaFundos,
                        "Exit"
                    );

                    break;

                case 2:

                    definirSala(
                        posicoesEspeciais.SalaProfessores,
                        "Boss"
                    );

                    break;

                case 5:

                    definirSala(
                        posicoesEspeciais.FinalBoss,
                        "FinalBoss"
                    );

                    break;
            }

            // Não gerar inimigos aleatórios no terraço

            if (Mapas.andar === 5) {

                for (let x = 0; x < gridSize.X; x++) {
                    for (let y = 0; y < gridSize.Y; y++) {

                        if (salas[x][y] === "Empty") {
                            salas[x][y] = "Safe";
                        }
                    }
                }

                return salas;
            }

            // Distribuir salas aleatórias

            for (let x = 0; x < gridSize.X; x++) {
                for (let y = 0; y < gridSize.Y; y++) {

                    if (salas[x][y] !== "Empty") {
                        continue;
                    }

                    const sorteio = Math.random();

                    if (sorteio < 0.05) {
                        salas[x][y] = "Safe";

                    } else if (sorteio < 0.30) {
                        salas[x][y] = "Demon";

                    } else if (
                        sorteio < 0.35 &&
                        lootNoPath(x, y)
                    ) {
                        salas[x][y] = "Loot";
                    }
                }
            }

            return salas;
        }

        function identificarSala(cell, x, y, codigo) {

            const sala = tipoDaSala[x][y];

            const simbolos = {
                LadderUp: "↑",
                LadderDown: "↓",
                Entrance: "E",
                Exit: "S",
                Boss: "!",
                FinalBoss: "XIII"
            };

            if (!simbolos[sala]) return;

            const indicador = document.createElement("div");

            indicador.textContent = simbolos[sala];

            indicador.style.position = "absolute";
            indicador.style.inset = "0";
            indicador.style.display = "flex";
            indicador.style.justifyContent = "center";
            indicador.style.alignItems = "center";
            indicador.style.color = "white";
            indicador.style.fontSize = "24px";
            indicador.style.fontWeight = "bold";
            indicador.style.textShadow = "0 0 5px black";
            indicador.style.pointerEvents = "none";

            const imagens = Mapas.andar === 0
                ? imagensP
                : imagensS;

            const rotacao = imagens[codigo]?.rotacao ?? 0;

            indicador.style.transform = `rotate(${-rotacao}deg)`;

            cell.appendChild(indicador);
        }

        function updateGrid() {

            mapa.innerHTML = "";

            mapa.style.display = "grid";

            mapa.style.gridTemplateColumns =
                `repeat(${gridSize.Y}, 64px)`;

            mapa.style.gridTemplateRows =`repeat(${gridSize.X}, 64px)`;

            for (let x = 0; x < gridSize.X; x++) {
                for (let y = 0; y < gridSize.Y; y++) {

                    let cell = document.createElement("div");

                    cell.style.position = "relative";
                    cell.className = wall[x][y];

                    if (wall[x][y] === "wall") {

                        cell.style.backgroundColor = "black";

                    } else {

                        let caminhoDisponivel = direcoesDisponiveis(x, y);

                        let codigo = codificarDirecoes(caminhoDisponivel);

                        ColocarImagens(cell, codigo);
                        identificarSala(cell, x, y, codigo);
                    }

                    if (x === Player.x && y === Player.y) {

                        let PlayerIcon = document.createElement("img");

                        PlayerIcon.src = "../Imagens/designs/iconePlayer.png";

                        PlayerIcon.style.position = "absolute";
                        PlayerIcon.style.width = "50%";
                        PlayerIcon.style.top = "25%";
                        PlayerIcon.style.left = "25%";

                        const imagens = Mapas.andar === 0
                            ? imagensP
                            : imagensS;

                        const codigo = codificarDirecoes(
                            direcoesDisponiveis(x, y)
                        );

                        const rotacao = imagens[codigo]?.rotacao ?? 0;

                        PlayerIcon.style.transform = `rotate(${-rotacao}deg)`;

                        cell.appendChild(PlayerIcon);
                    }

                    mapa.appendChild(cell);
                }
            }
        }

        function trocarAndar(direcao) {

            const proximoAndar = Mapas.andar + direcao;

            if (proximoAndar < 0 || proximoAndar > 5) {
                return;
            }

            if (
                Mapas.andar === 2 &&
                direcao === 1 &&
                !miniBossDerrotado
            ) {
                alert("Você precisa investigar a sala dos professores!");
                return;
            }

            const mensagem = direcao === 1
                ? "Deseja subir para o próximo andar?"
                : "Deseja descer para o andar anterior?";

            if (!confirm(mensagem)) return;

            salvarAndar();

            Mapas.andar = proximoAndar;

            carregarAndar();

            Player = direcao === 1
                ? { ...posicoesEspeciais.EscadaDescer }
                : { ...posicoesEspeciais.EscadaSubir };

            nivelAtual = 0;

            updateGrid();
        }

        function iniciarCombateDungeon(tipo = "Normal") {

            if (
                combateAtivo() ||
                document.getElementById("telaCombate")
            ) {
                return;
            }

            if (iniCombat(tipo)) {

                emCombate = true;
                nivelAtual = 0;

                criarInterfaceCombate();

            } else {

                emCombate = false;
            }
        }

        function funcaoTipoSala() {

            const sala = tipoDaSala[Player.x][Player.y];

            switch (sala) {

                case "MandatoryCombat":

                    iniciarCombateDungeon("MandatoryCombat");

                    break;

                case "Demon":

                    iniciarCombateDungeon();

                    break;

                case "Boss":

                    alert("Você entrou na sala dos professores!");

                    iniciarCombateDungeon("Boss");

                    break;

                case "FinalBoss":

                    finalBoss();

                    break;

                case "LadderUp":

                    trocarAndar(1);

                    break;

                case "LadderDown":

                    trocarAndar(-1);

                    break;

                case "Empty":

                    if (nivelAtual < 3) {
                        nivelAtual++;
                    }

                    if (perigo(nivelAtual)) {
                        iniciarCombateDungeon();
                    }

                    break;

                case "Loot":

                    alert("Você encontrou um tesouro!");

                    tipoDaSala[Player.x][Player.y] = "Safe";

                    break;

                case "Safe":

                    nivelAtual = 0;

                    break;

                case "Exit":

                    if (!finalBossDerrotado) {

                        alert("Você ainda precisa investigar a escola.");

                        return;
                    }

                    if (confirm("Deseja sair da Dungeon?")) {

                        controle.abort();

                        voltarParaMacro();
                    }

                    break;
            }
        }

        function finalBoss() {

            if (finalBossDerrotado) return;

            alert("Você encontrou o Boss Final!");

            iniciarCombateDungeon("FinalBoss");
        }

        document.addEventListener("keydown", function(event) {

            if (
                emCombate ||
                combateAtivo() ||
                document.getElementById("telaCombate")
            ) {
                return;
            }

            let novoX = Player.x;
            let novoY = Player.y;

            switch (event.key) {

                case "ArrowUp":
                    novoX--;
                    break;

                case "ArrowDown":
                    novoX++;
                    break;

                case "ArrowLeft":
                    novoY--;
                    break;

                case "ArrowRight":
                    novoY++;
                    break;

                default:
                    return;
            }

            event.preventDefault();

            if (
                novoX >= 0 &&
                novoX < gridSize.X &&
                novoY >= 0 &&
                novoY < gridSize.Y &&
                wall[novoX][novoY] === "Path"
            ) {

                Player.x = novoX;
                Player.y = novoY;

                updateGrid();

                funcaoTipoSala();
            }

        }, { signal: controle.signal });

        document.addEventListener("combate:fechado", function(event) {

            emCombate = false;
            nivelAtual = 0;

            if (event.detail.resultado === "vitoria") {

                const sala = tipoDaSala[Player.x][Player.y];

                switch (sala) {

                    case "Demon":

                    case "MandatoryCombat":

                        tipoDaSala[Player.x][Player.y] = "Safe";

                        break;

                    case "Boss":

                        miniBossDerrotado = true;

                        tipoDaSala[Player.x][Player.y] = "Safe";

                        alert("Mini Boss derrotado!");

                        break;

                    case "FinalBoss":

                        finalBossDerrotado = true;

                        tipoDaSala[Player.x][Player.y] = "Safe";

                        alert(
                            "Boss Final derrotado! " +
                            "Retorne à saída dos fundos."
                        );

                        break;
                }

                salvarAndar();

                updateGrid();

            } else if (event.detail.resultado === "derrota") {

                controle.abort();

                voltarParaMacro();
            }

        }, { signal: controle.signal });

        function direcoesDisponiveis(x, y) {

            let caminhoDisponivel = {
                cima: false,
                baixo: false,
                esquerda: false,
                direita: false
            };

            if (x < gridSize.X - 1 && wall[x+1][y] === "Path") {
                caminhoDisponivel.direita = true;
            }

            if (x > 0 && wall[x-1][y] === "Path") {
                caminhoDisponivel.esquerda = true;
            }

            if (y < gridSize.Y - 1 && wall[x][y+1] === "Path") {
                caminhoDisponivel.cima = true;
            }

            if (y > 0 && wall[x][y-1] === "Path") {
                caminhoDisponivel.baixo = true;
            }

            return caminhoDisponivel;
        }

        function codificarDirecoes(caminhoDisponivel) {

            let codigo = 0;

            if (caminhoDisponivel.cima) codigo += 1;
            if (caminhoDisponivel.baixo) codigo += 2;
            if (caminhoDisponivel.esquerda) codigo += 4;
            if (caminhoDisponivel.direita) codigo += 8;

            return codigo;
        }

        function lootNoPath(x, y) {

            let paths = direcoesDisponiveis(x, y);
            let codigo = codificarDirecoes(paths);

            return (
                codigo === 1 ||
                codigo === 2 ||
                codigo === 4 ||
                codigo === 8
            );
        }

        function perigo(nivelAtual) {

            const emPerigo = Math.floor(Math.random() * 100);

            switch (nivelAtual) {

                case 1:
                    return emPerigo < 10;

                case 2:
                    return emPerigo < 40;

                case 3:
                    return emPerigo < 80;

                default:
                    return false;
            }
        }

        carregarAndar();
        updateGrid();
    }
    
    else if(Mapas.numero === 2){// fase 2

    }
}

function RandomDungeon(dificuldade){

    controleDungeon?.abort();

    const controle = new AbortController();

    controleDungeon = controle;

    document.body.style.backgroundColor = "black";
    const imagens = {
        //Sem saida
        1: { imagem: "../Imagens/Mapas/Micro/Random/noPath.png", rotacao: 270 },
        2: { imagem: "../Imagens/Mapas/Micro/Random/noPath.png", rotacao: 90 },
        4: { imagem: "../Imagens/Mapas/Micro/Random/noPath.png", rotacao: 180 },
        8: { imagem: "../Imagens/Mapas/Micro/Random/noPath.png", rotacao: 0 },

        //Retas
        3: { imagem: "../Imagens/Mapas/Micro/Random/Path.png", rotacao: 90 },
        12: { imagem: "../Imagens/Mapas/Micro/Random/Path.png", rotacao: 0 },

        //Curvas
        5: { imagem: "../Imagens/Mapas/Micro/Random/curvaPath.png", rotacao: 270 },
        9: { imagem: "../Imagens/Mapas/Micro/Random/curvaPath.png", rotacao: 0 },
        6: { imagem: "../Imagens/Mapas/Micro/Random/curvaPath.png", rotacao: 180 },
        10: { imagem: "../Imagens/Mapas/Micro/Random/curvaPath.png", rotacao: 90 },

        //Caminho em T
        7: { imagem: "../Imagens/Mapas/Micro/Random/biPath.png", rotacao: 270 },
        11: { imagem: "../Imagens/Mapas/Micro/Random/biPath.png", rotacao: 90 },
        13: { imagem: "../Imagens/Mapas/Micro/Random/biPath.png", rotacao: 0 },
        14: { imagem: "../Imagens/Mapas/Micro/Random/biPath.png", rotacao: 180 },

        //Quatro direções
        15: { imagem: "../Imagens/Mapas/Micro/Random/fourPath.png", rotacao: 0 }
    };

    function configuracao(dificuldade){
        let tamanhoX;
        let tamanhoY;
        let maxAndar;
        let maxPaths;
        let minPaths;
        
        if(dificuldade === "Facil"){
            tamanhoX = 10;
            tamanhoY = 11;
            maxAndar = 3;
            maxPaths = 45;
            minPaths = 30;

        }else if(dificuldade === "Normal"){
            tamanhoX = 15;
            tamanhoY = 25;
            maxAndar = 5;
            maxPaths = 200;
            minPaths = 160;

        }else if(dificuldade === "Difícil"){
            tamanhoX = 21;
            tamanhoY = 35;
            maxAndar = 8;
            maxPaths = 370;
            minPaths = 300;

        };

        return{ tamanhoX: tamanhoX,
                tamanhoY: tamanhoY,
                maxPaths: maxPaths,
                minPaths: minPaths,
                maxAndar: maxAndar
        };
    }

    let confg = configuracao(dificuldade);

    let tamanhoX = confg.tamanhoX;
    let tamanhoY = confg.tamanhoY;
    let maxAndar = confg.maxAndar;
    let maxPaths = confg.maxPaths;
    let minPaths = confg.minPaths;
    
    const gridSize = {
        X: tamanhoX,
        Y: tamanhoY
    };

    let wall = [];
    let totalPaths = 0;

    const Path = [
        [0, 2],
        [2, 0],
        [-2, 0],
        [0, -2]
    ];

    function sortearDirecoes() {
        const direcoes = [...Path];

        for (let i = direcoes.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));

            [direcoes[i], direcoes[j]] =
                [direcoes[j], direcoes[i]];
        }

        return direcoes;
    }

    function dentroDaMatriz(x, y) {
        return (
            x >= 0 &&
            x < gridSize.X &&
            y >= 0 &&
            y < gridSize.Y
        );
    }

    function createGrid() {
        wall = [];

        for (let x = 0; x < gridSize.X; x++) {
            wall[x] = [];

            for (let y = 0; y < gridSize.Y; y++) {
                wall[x][y] = "wall";
            }
        }
    }

    function temExpansao(x, y) {
        return Path.some(([dx, dy]) => {
            const newX = x + dx;
            const newY = y + dy;

            const middleX = x + dx / 2;
            const middleY = y + dy / 2;

            return (
                dentroDaMatriz(newX, newY) &&
                wall[newX][newY] === "wall" &&
                wall[middleX][middleY] === "wall"
            );
        });
    }

    function adicionarPosicao(x, y, pilha, registadas) {
        if (!dentroDaMatriz(x, y)) return;
        if (wall[x][y] !== "Path") return;

        const id = `${x},${y}`;

        if (registadas.has(id)) return;
        if (!temExpansao(x, y)) return;

        registadas.add(id);

        pilha.push({
            x,
            y,
            direcoes: sortearDirecoes(),
            indice: 0
        });
    }

    function explorarPilha(
        pilha,
        registadas,
        incluirIntermediarias
    ) {
        while (
            pilha.length > 0 &&
            totalPaths < minPaths &&
            totalPaths < maxPaths
        ) {
            const atual = pilha[pilha.length - 1];

            if (atual.indice >= atual.direcoes.length) {
                pilha.pop();
                continue;
            }

            const [dx, dy] =
                atual.direcoes[atual.indice];

            atual.indice++;

            const newX = atual.x + dx;
            const newY = atual.y + dy;

            const middleX = atual.x + dx / 2;
            const middleY = atual.y + dy / 2;

            if (!dentroDaMatriz(newX, newY)) continue;

            if (
                wall[newX][newY] !== "wall" ||
                wall[middleX][middleY] !== "wall"
            ) {
                continue;
            }

            if (totalPaths + 2 > maxPaths) continue;

            wall[middleX][middleY] = "Path";
            totalPaths++;

            wall[newX][newY] = "Path";
            totalPaths++;

            adicionarPosicao(
                newX,
                newY,
                pilha,
                registadas
            );

            if (incluirIntermediarias) {
                adicionarPosicao(
                    middleX,
                    middleY,
                    pilha,
                    registadas
                );
            }
        }
    }

    function criarLabirinto(x, y) {
        const pilha = [];
        const registadas = new Set();

        wall[x][y] = "Path";
        totalPaths++;

        adicionarPosicao(x, y, pilha, registadas);

        explorarPilha(pilha, registadas, false);
    }

    function abrirCaminhosAdicionais() {
        const pilha = [];
        const registadas = new Set();

        for (let x = 0; x < gridSize.X; x++) {
            for (let y = 0; y < gridSize.Y; y++) {
                adicionarPosicao(
                    x,
                    y,
                    pilha,
                    registadas
                );
            }
        }

        explorarPilha(pilha, registadas, true);
    }

    function verificarConexoes() {
        const visitadas = new Set();
        const fila = [];

        fila.push({ x: 1, y: 1 });
        visitadas.add("1,1");

        const direcoes = [
            [0, 1],
            [0, -1],
            [1, 0],
            [-1, 0]
        ];

        let indice = 0;

        while (indice < fila.length) {
            const atual = fila[indice++];

            for (const [dx, dy] of direcoes) {
                const x = atual.x + dx;
                const y = atual.y + dy;
                const id = `${x},${y}`;

                if (!dentroDaMatriz(x, y)) continue;
                if (wall[x][y] !== "Path") continue;
                if (visitadas.has(id)) continue;

                visitadas.add(id);
                fila.push({ x, y });
            }
        }

        const pathsConectados = visitadas.size;
        const pathsIsolados = totalPaths - pathsConectados;

        return {
            pathsConectados,
            pathsIsolados
        };
    }

    function conectarPathsDesconectados() {
        const direcoes = [
            [0, 1],
            [0, -1],
            [1, 0],
            [-1, 0]
        ];

        let conectou = true;

        while (conectou && totalPaths < maxPaths) {
            conectou = false;

            const resultado = verificarConexoes();

            if (!resultado || resultado.pathsIsolados === 0) {
                break;
            }

            const visitadas = new Set();
            const fila = [{ x: 1, y: 1 }];

            visitadas.add("1,1");

            let indice = 0;

            while (indice < fila.length) {
                const atual = fila[indice++];

                for (const [dx, dy] of direcoes) {
                    const x = atual.x + dx;
                    const y = atual.y + dy;
                    const id = `${x},${y}`;

                    if (!dentroDaMatriz(x, y)) continue;
                    if (wall[x][y] !== "Path") continue;
                    if (visitadas.has(id)) continue;

                    visitadas.add(id);
                    fila.push({ x, y });
                }
            }

            for (
                let x = 0;
                x < gridSize.X && !conectou;
                x++
            ) {
                for (
                    let y = 0;
                    y < gridSize.Y && !conectou;
                    y++
                ) {
                    if (wall[x][y] !== "Path") continue;
                    if (visitadas.has(`${x},${y}`)) continue;

                    for (const [dx, dy] of direcoes) {
                        const paredeX = x + dx;
                        const paredeY = y + dy;

                        if (!dentroDaMatriz(paredeX, paredeY)) {
                            continue;
                        }

                        if (
                            wall[paredeX][paredeY] !== "wall"
                        ) {
                            continue;
                        }

                        const conectadoX = paredeX + dx;
                        const conectadoY = paredeY + dy;

                        if (
                            !dentroDaMatriz(
                                conectadoX,
                                conectadoY
                            )
                        ) {
                            continue;
                        }

                        if (
                            wall[conectadoX][conectadoY] !== "Path"
                        ) {
                            continue;
                        }

                        if (
                            !visitadas.has(
                                `${conectadoX},${conectadoY}`
                            )
                        ) {
                            continue;
                        }

                        if (totalPaths + 1 > maxPaths) {
                            return;
                        }

                        wall[paredeX][paredeY] = "Path";
                        totalPaths++;

                        conectou = true;
                        break;
                    }
                }
            }
        }
    }

    function desenharGrid() {
        const fragment = document.createDocumentFragment();

        mapa.innerHTML = "";

        mapa.style.display = "grid";

        mapa.style.gridTemplateColumns = `repeat(${gridSize.Y}, 32px)`;
        mapa.style.gridTemplateRows = `repeat(${gridSize.X}, 32px)`;

        for (let x = 0; x < gridSize.X; x++) {
            for (let y = 0; y < gridSize.Y; y++) {
                const celula = document.createElement("div");

                celula.className = wall[x][y];
                celula.dataset.x = x;
                celula.dataset.y = y;

                fragment.appendChild(celula);
            }
        }

        mapa.appendChild(fragment);
    }

    function gerarLabirinto() {
        totalPaths = 0;

        createGrid();

        criarLabirinto(1, 1);

        if (totalPaths < minPaths) {
            abrirCaminhosAdicionais();
        }

        conectarPathsDesconectados();

        desenharGrid();
    }

    function gerarProximoAndar(Player) {
        totalPaths = 0;

        createGrid();

        criarLabirinto(Player.x, Player.y);

        if (totalPaths < minPaths) {
            abrirCaminhosAdicionais();
        }

        conectarPathsDesconectados();

        desenharGrid();
    }
    
    function setPlayer(){
        let Player = { x: 0 , y: 0  };
        Player.x = Math.floor(Math.random() * gridSize.X);
        Player.y = Math.floor(Math.random() * gridSize.Y);

        if(wall[Player.x][Player.y] !== "Path" || tipoDaSala[Player.x][Player.y] === "Loot" || tipoDaSala[Player.x][Player.y] === "Ladder" || tipoDaSala[Player.x][Player.y] === "Boss"){
            return setPlayer();
        };
        return Player;
    }

    function updateGrid() {
        //Monta o labirinto de forma visual (alterar quando as imagens existirem), 
        //permitindo que o jogador se mova sem refazer o labirinto,
        //apenas alterando a posição do jogador
        const grid = document.getElementById("mapa");
        grid.innerHTML = "";

        for (let x = 0; x < gridSize.X; x++) {
            for (let y = 0; y < gridSize.Y; y++) {
                let cell = document.createElement("div");

                if (wall[x][y] === "wall") {
                    cell.style.backgroundColor = "black";
                    cell.innerHTML = "wall";
                } else if (wall[x][y] === "Path") {
                    let caminhoDisponivel = direcoesDisponiveis(x, y);
                    let codigo = codificarDirecoes(caminhoDisponivel);
                    ColocarImagens(cell, codigo);
                }

                if (x === Player.x && y === Player.y) {
                    let PlayerIcon = document.createElement('img')
                    PlayerIcon.src = "../Imagens/designs/iconePlayer.png";
                    PlayerIcon.style.position = "absolute";
                    PlayerIcon.style.margin = "8px 0px 5px 8px";

                    cell.appendChild(PlayerIcon);
                }

                grid.appendChild(cell);
            }
        }
    }

    function tipoSala(){

        let numeroPaths = 0;
        //Quantos noPath existem
        for (let x = 0; x < gridSize.X; x++) {
            for (let y = 0; y < gridSize.Y; y++) {

                if(wall[x][y] === "Path"){
                    numeroPaths = numeroPaths +1;
                }
            }
        }

        const Room = [
            { nome: "Safe", porcentagem: 0.05 },
            { nome: "Empty", porcentagem: 0.45 },
            { nome: "Demon", porcentagem: 0.25 },
            { nome: "Boss", porcentagem: 0.05 },
            { nome: "Ladder", porcentagem: 0.15 },
            { nome: "Loot", porcentagem: 0.05 }
        ]

        Room.forEach(function(room) {
            room.quantidade = Math.floor(numeroPaths*room.porcentagem);
        });

        let quantidadeDistribuida = 0;

        Room.forEach(room => {
            quantidadeDistribuida += room.quantidade;
        });

        let sobra = numeroPaths - quantidadeDistribuida;

        Room[1].quantidade += sobra;

        //noPath

        let noPaths = [];
        //Verificando se é noPath

        for (let x = 0; x <gridSize.X; x++ ) {
            for (let y = 0; y <gridSize.Y; y++) {
                
                if (wall[x][y] === "Path") {
                    if (lootNoPath(x, y)) {

                        noPaths.push /*Para adicionar valor no array*/({
                            x: x,
                            y: y
                        });
                    } 
                }
            }
        }

        //Criar Tipo da Sala

        let tipoDaSala = [];

        for (let x = 0; x < gridSize.X; x++){
            
            tipoDaSala[x] = [];

            for(let y = 0; y <gridSize.Y; y++){
                
                tipoDaSala[x][y] = null;
            }
        }

        //Criando o boss

        let quantidadeBoss = Room[3].quantidade;

        for (let i = 0; i < quantidadeBoss; i++) {

            if (noPaths.length === 0) {
                break;
            }

            if(noPaths.length > 0) {
            let numero = Math.floor(Math.random() * noPaths.length);

            let boss = noPaths[numero];

            tipoDaSala[boss.x][boss.y] = "Boss";
            //Mexendo no array com .splice
            noPaths.splice(numero, 1);
            }
        }

        //Criando os loots (ps:Ctrl Preguiça)

        let quantidadeLoot = Room[5].quantidade;

        for (let i = 0; i < quantidadeLoot; i++) {

            if (noPaths.length === 0) {
                break;
            }

            let numero = Math.floor(Math.random() * noPaths.length);
            let loot = noPaths[numero];

            tipoDaSala[loot.x][loot.y] = "Loot";

            noPaths.splice(numero, 1);

            //Avisar que boss e loot já foram colocados

            Room[3].quantidade = 0;
            Room[5].quantidade = 0;
        }

        //Resto das salas
        
        for (let x = 0; x <gridSize.X; x++ ) {
            for (let y = 0; y <gridSize.Y; y++) {
                
                if (wall[x][y] !== "Path") {

                        continue; //Para continuar. KKKKKKKKK
                    }
                    //Se existir boss ou loot continua
                    if (tipoDaSala[x][y] !== null) {
                        continue;
                }
                const aindaDisponivel = Room.filter(function(room) {

                    //Se for boss ou loot não mexe

                    return room.quantidade > 0

                });

                if (aindaDisponivel.length > 0) {
                    let tipoAleatorio = Math.floor(Math.random() * aindaDisponivel.length);
                    let salas = aindaDisponivel[tipoAleatorio];

                    tipoDaSala[x][y] = salas.nome;

                    salas.quantidade--;
                }
            }
        }
    return tipoDaSala;
    } 

    function popupClimbLadder() {

        const box = $(`
            
            <div id = "fundo">
                <div id = "popup">
                    <p>
                        Você encontrou uma escada!
                        Deseja ir para o próximo andar?
                    </p>
                    <button id="yesLadder">SIM</button>
                    <button id="noLadder">NÃO</button>
                </div>
            </div>
        `);

        box.find("#fundo").css({
            position: "fixed",
            background: "rgba(0, 0, 0, 0.4)",
            inset: "0",
            display: "flex",
            zIndex: "10",
            justifyContent: "center",
            alignItems: "center",
            border: "3px solid black"
        });

        box.find("#popup").css({
            position: "absolute",
            background: "white",
            textAlign: "center"
        })

        $("body").append(box);

        $("#yesLadder").click(function() {
            box.remove();

            Mapas.andar +=1;

            if(Mapas.andar -1 === maxAndar - 1){
                finalBoss();
            }else{
                gerarProximoAndar(Player);
                tipoDaSala = tipoSala();
                updateGrid();
            }
        });

        $("#noLadder").click(function() {
            box.remove();
        });
    }

    function iniciarCombateDungeon(){

        if (combateAtivo() ||
            document.getElementById("telaCombate"))
        {
            return;
        }

        if (iniCombat())
        {
            emCombate = true;
            nivelAtual = 0;

            criarInterfaceCombate();
        }
        else
        {
            emCombate = false;
        }
    };

    function funcaoTipoSala(tipoDaSala){

        const sala = tipoDaSala[Player.x][Player.y];

        if (sala === "Demon" || sala === "Boss")
        {
            iniciarCombateDungeon();
        }
        else if (sala === "Ladder")
        {
            popupClimbLadder();
        }
        else if (sala === "Empty")
        {
            if (nivelAtual < 3)
            {
                nivelAtual++;
            }

            if (perigo(nivelAtual))
            {
                iniciarCombateDungeon();
            }
        }
        else if (sala === "Loot")
        {
            alert("Você encontrou um tesouro!");
        }

        return {
            nivelAtual: nivelAtual,
            emCombate: emCombate,
            Mapas: Mapas
        };
    };

    function perigo(nivelAtual){

        /*
        Niveis de perigo:
        0 - 0%
        1 - 10%
        2 - 40%
        3 - 80%
        */
        const emPerigo = Math.floor(Math.random() * 100);

        switch (nivelAtual)
        {
            case 1:
                return emPerigo < 10;

            case 2:
                return emPerigo < 40;

            case 3:
                return emPerigo < 80;

            default:
                return false;
        }
    };
    
    document.addEventListener("keydown", function(event){

        if (emCombate || combateAtivo() || document.getElementById("telaCombate")){
            return;
        }

        let novoX = Player.x;
        let novoY = Player.y;

        if (event.key === "ArrowUp"){
            novoX--;
        }
        else if (event.key === "ArrowDown"){
            novoX++;
        }
        else if (event.key === "ArrowLeft"){
            novoY--;
        } else if (event.key === "ArrowRight"){
            novoY++;
        } else {
            return;
        }

        event.preventDefault();

        if (novoX >= 0 && novoX < gridSize.X && novoY >= 0 && novoY < gridSize.Y && wall[novoX][novoY] === "Path"){
            Player.x = novoX;
            Player.y = novoY;

            updateGrid();
            funcaoTipoSala(tipoDaSala);
        }

    }, { signal: controle.signal });
    
    //direções para onde há Paths no array
    function direcoesDisponiveis(x, y){
        let caminhoDisponivel = {
            cima: false,
            baixo: false,
            esquerda: false,
            direita: false
        };

        //direita
        if(x < gridSize.X -1 && wall[x+1][y] === "Path"){ caminhoDisponivel.direita = true; };
        //esquerda
        if(x > 0 && wall[x-1][y] === "Path"){ caminhoDisponivel.esquerda = true; };
        //cima
        if(y < gridSize.Y -1 && wall[x][y+1] === "Path"){ caminhoDisponivel.cima = true; };
        //baixo
        if(y > 0 && wall[x][y-1] === "Path"){ caminhoDisponivel.baixo = true; };
        
        return caminhoDisponivel;
    }

    //codifica as posições para facilitar posiciona-las em cada cell
    function codificarDirecoes(caminhoDisponivel){
        let codigo = 0;

        //se o if possuir apenas uma função, o {} não é necessario
        if(caminhoDisponivel.cima) codigo += 1
        if(caminhoDisponivel.baixo) codigo += 2
        if(caminhoDisponivel.esquerda) codigo += 4
        if(caminhoDisponivel.direita) codigo += 8

        return codigo;
    }

    function lootNoPath (x, y) {

        let paths = direcoesDisponiveis(x, y);
        let codigo = codificarDirecoes(paths);
    
        if (codigo === 1 || codigo === 2 || codigo === 4 || codigo === 8) {

            return true;

        }else {

            return false;
        
        }
    }

    function ColocarImagens(cell, codigo){
        let configuracao = imagens[codigo];

        cell.style.backgroundImage = `url(${configuracao.imagem})`;
        cell.style.backgroundSize = "contain";
        cell.style.imageRendering = "pixelated";
        cell.style.backgroundPosition = "center";
        cell.style.backgroundRepeat = "no-repeat";
        cell.style.transform = `rotate(${configuracao.rotacao}deg)`;
    }

    function finalBoss(){
        alert("Você chegou ao boss final");

        document.body.style.backgroundColor = "grey";

        controle.abort();

        voltarParaMacro();
    }

    gerarLabirinto();
    let tipoDaSala = tipoSala();
    let Player = setPlayer();
    updateGrid();
    let nivelAtual = 0;
    let emCombate = false;

    document.addEventListener("combate:fechado", function(event){

        emCombate = false;
        nivelAtual = 0;

        if (event.detail.resultado === "vitoria"){
            const sala = tipoDaSala[Player.x][Player.y];

            if (sala === "Demon" || sala === "Boss"){
                tipoDaSala[Player.x][Player.y] = "Empty";
            }

            updateGrid();
        } else if (event.detail.resultado === "derrota"){
            controle.abort();

            voltarParaMacro();
        }

    }, { signal: controle.signal });
    ({emCombate, nivelAtual} = funcaoTipoSala(tipoDaSala));
}

export { Mapas, selecionarTipoMapa, RandomDungeon };