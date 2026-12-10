import { acaoJogador, obterEstadoCombate } from "./functions.js";

const imagensInimigos = {
    "Zumbi": "../Imagens/Sprites/demons/Zumbi.png",
    "Slime": "../Imagens/Sprites/demons/Slime.png",
    "Morcego": "../Imagens/Sprites/demons/morcego.png"
};

const imagensAliados = {
    "Erick": "../Imagens/Sprites/caracters/Erick/ErickCombate.png",
    "Aisha": "../Imagens/Sprites/caracters/Aisha/AishaCombate.png",
    "Noah": "../Imagens/Sprites/caracters/Noah/NoahCombat.png",
    "Samuel": "../Imagens/Sprites/caracters/Samuel/SamuelCombate.png"
};

let telaCombate;

let areaTurno;
let areaEquipes;
let areaInimigos;
let areaAliados;
let areaMensagens;
let areaAcoes;
let selecaoAcao = null;

function criarInterfaceCombate()
{
    if (document.getElementById("telaCombate")){
        return;
    }

    telaCombate = document.createElement("div");
    telaCombate.id = "telaCombate";

    // CSS
    telaCombate.style.position = "fixed";
    telaCombate.style.top = "0";
    telaCombate.style.right = "0";
    telaCombate.style.width = "35vw";
    telaCombate.style.height = "100vh";

    telaCombate.style.backgroundColor = "#151520";
    telaCombate.style.color = "white";
    telaCombate.style.borderLeft = "2px solid grey";
    telaCombate.style.boxSizing = "border-box";
    telaCombate.style.zIndex = "9";

    telaCombate.style.display = "grid";
    telaCombate.style.gridTemplateRows =
        "10% 65% 10% 15%";

    document.body.appendChild(telaCombate);

    criarAreasCombate();
    atualizarInterfaceCombate();
};

function criarAreasCombate()
{
    // Área do turno

    areaTurno = document.createElement("div");
    areaTurno.id = "areaTurno";

    areaTurno.style.backgroundColor = "#202030";


    // Área das equipes

    areaEquipes = document.createElement("div");
    areaEquipes.id = "areaEquipes";

    areaEquipes.style.backgroundColor = "#303040";
    areaEquipes.style.display = "grid";
    areaEquipes.style.gridTemplateColumns = "repeat(2, minmax(0, 1fr))";
    areaEquipes.style.minHeight = "0";
    areaEquipes.style.minWidth = "0";
    areaEquipes.style.overflow = "hidden";

    // Área dos inimigos

    areaInimigos = document.createElement("div");
    areaInimigos.id = "areaInimigos";

    areaInimigos.style.display = "grid";
    areaInimigos.style.gridTemplateColumns = "repeat(2, minmax(0, 1fr))";
    areaInimigos.style.gridAutoRows = "minmax(0, 1fr)";
    areaInimigos.style.gap = "8px";
    areaInimigos.style.padding = "10px";
    areaInimigos.style.minWidth = "0";
    areaInimigos.style.minHeight = "0";
    areaInimigos.style.borderRight = "1px solid #505060";
    areaInimigos.style.boxSizing = "border-box";

    // Área dos aliados

    areaAliados = document.createElement("div");
    areaAliados.id = "areaAliados";

    areaAliados.style.display = "grid";
    areaAliados.style.gridTemplateColumns = "repeat(2, minmax(0, 1fr))";
    areaAliados.style.gridAutoRows = "minmax(0, 1fr)";
    areaAliados.style.gap = "8px";
    areaAliados.style.padding = "10px";
    areaAliados.style.minWidth = "0";
    areaAliados.style.minHeight = "0";
    areaAliados.style.boxSizing = "border-box";


    // Área das mensagens

    areaMensagens = document.createElement("div");
    areaMensagens.id = "areaMensagens";

    areaEquipes.style.minWidth = "0";
    areaEquipes.style.overflow = "hidden";

    areaMensagens.style.backgroundColor = "#101015";


    // Área das ações

    areaAcoes = document.createElement("div");
    areaAcoes.id = "areaAcoes";

    areaAcoes.style.backgroundColor = "#252535";


    // Adicionar os elementos

    areaEquipes.append(areaInimigos, areaAliados);

    telaCombate.append(
        areaTurno,
        areaEquipes,
        areaMensagens,
        areaAcoes
    );
};

function removerInterfaceCombate()
{
    if (telaCombate){

        telaCombate.remove();

        telaCombate = null;
        areaTurno = null;
        areaEquipes = null;
        areaInimigos = null;
        areaAliados = null;
        areaMensagens = null;
        areaAcoes = null;
        selecaoAcao = null;
    }
};

function mostrarInimigos(estado = obterEstadoCombate())
{
    if (!areaInimigos){
        return;
    }

    areaInimigos.innerHTML = "";

    estado.eParty.forEach((inimigo, index) =>{
        if (!inimigo || inimigo.health <= 0)
        {
            return;
        }

        const inimigoBox = document.createElement("div");

        inimigoBox.classList.add("inimigoBox");
        inimigoBox.id = `inimigo${index}`;
        inimigoBox.dataset.index = index;

        // CSS do container

        inimigoBox.style.width = "100%";
        inimigoBox.style.height = "100%";
        inimigoBox.style.minWidth = "0";
        inimigoBox.style.minHeight = "0";
        inimigoBox.style.boxSizing = "border-box";
        inimigoBox.style.padding = "4px";

        inimigoBox.style.display = "flex";
        inimigoBox.style.flexDirection = "column";
        inimigoBox.style.justifyContent = "center";
        inimigoBox.style.alignItems = "center";

        // Imagem do inimigo

        const imagem = document.createElement("img");

        imagem.src = imagensInimigos[inimigo.nome] ?? "";
        imagem.alt = inimigo.nome;

        imagem.style.width = "100%";
        imagem.style.height = "0";
        imagem.style.flex = "1 1 0";
        imagem.style.minHeight = "0";
        imagem.style.maxHeight = "150px";
        imagem.style.objectFit = "contain";
        imagem.style.imageRendering = "pixelated";

        // Nome do inimigo

        const nome = document.createElement("div");

        nome.textContent = inimigo.nome;
        nome.style.fontSize = "12px";
        nome.style.textAlign = "center";

        // Adicionar os elementos

        const hp = criarBarra(
            inimigo.health,
            inimigo.hpMax,
            "#ef4444"
        );

        if (estado.turno === "enemy" &&
            estado.indicePersonagem === index)
        {
            inimigoBox.style.outline = "2px solid red";
        }

        configurarAlvo(
            inimigoBox,
            inimigo,
            "enemy",
            index,
            estado
        );

        inimigoBox.append(imagem, nome, hp);
        mostrarModificadores(inimigoBox, inimigo);
        areaInimigos.appendChild(inimigoBox);
    });
};

function mostrarAliados(estado = obterEstadoCombate())
{
    if (!areaAliados){
        return;
    }

    areaAliados.innerHTML = "";

    estado.party.forEach((aliado, index) =>{
        if (!aliado)
        {
            return;
        }

        const aliadoBox = document.createElement("div");

        aliadoBox.classList.add("aliadoBox");
        aliadoBox.id = `aliado${index}`;
        aliadoBox.dataset.index = index;

        // CSS do container

        aliadoBox.style.width = "100%";
        aliadoBox.style.height = "100%";
        aliadoBox.style.minWidth = "0";
        aliadoBox.style.minHeight = "0";
        aliadoBox.style.boxSizing = "border-box";
        aliadoBox.style.padding = "4px";

        aliadoBox.style.display = "flex";
        aliadoBox.style.flexDirection = "column";
        aliadoBox.style.justifyContent = "center";
        aliadoBox.style.alignItems = "center";

        // Imagem

        const imagem = document.createElement("img");

        imagem.src = imagensAliados[aliado.nome] ?? "";
        imagem.alt = aliado.nome;

        imagem.style.width = "100%";
        imagem.style.height = "0";
        imagem.style.flex = "1 1 0";
        imagem.style.minHeight = "0";
        imagem.style.maxHeight = "150px";
        imagem.style.objectFit = "contain";
        imagem.style.imageRendering = "pixelated";

        // Nome

        const nome = document.createElement("div");

        nome.textContent = aliado.nome;
        nome.style.fontSize = "12px";
        nome.style.textAlign = "center";

        // Barras

        const hp = criarBarra(
            aliado.health,
            aliado.hpMax,
            "#22c55e"
        );

        const sb = criarBarra(
            aliado.soulbyte,
            aliado.sbMax,
            "#3b82f6"
        );

        // Identificar aliado derrotado

        if (aliado.health <= 0)
        {
            aliadoBox.style.opacity = "0.35";
            aliadoBox.style.filter = "grayscale(100%)";
        }

        // Identificar personagem atual

        if (estado.turno === "player" &&
            estado.indicePersonagem === index)
        {
            aliadoBox.style.outline = "2px solid cyan";
        }

        configurarAlvo(
            aliadoBox,
            aliado,
            "player",
            index,
            estado
        );

        aliadoBox.append(imagem, nome, hp, sb);
        mostrarModificadores(aliadoBox, aliado);
        areaAliados.appendChild(aliadoBox);
    });
};

function criarBarra(valor, maximo, cor)
{
    const barra = document.createElement("div");
    const preenchimento = document.createElement("div");

    let porcentagem = maximo > 0
        ? (valor / maximo) * 100
        : 0;

    porcentagem = Math.max(0, Math.min(100, porcentagem));

    // Container da barra

    barra.style.width = "90%";
    barra.style.height = "8px";
    barra.style.backgroundColor = "#101015";
    barra.style.border = "1px solid black";
    barra.style.marginTop = "3px";
    barra.style.flexShrink = "0";

    // Preenchimento

    preenchimento.style.width = `${porcentagem}%`;
    preenchimento.style.height = "100%";
    preenchimento.style.backgroundColor = cor;

    barra.title = `${valor}/${maximo}`;

    barra.appendChild(preenchimento);

    return barra;
};

function mostrarTurno(estado = obterEstadoCombate())
{
    if (!areaTurno){
        return;
    }

    areaTurno.innerHTML = "";

    areaTurno.style.display = "flex";
    areaTurno.style.justifyContent = "space-evenly";
    areaTurno.style.alignItems = "center";

    const texto = document.createElement("div");

    if (estado.turno === "player"){
        texto.textContent = "Turno do jogador";
        texto.style.color = "cyan";
    }
    else if (estado.turno === "enemy"){
        texto.textContent = "Turno inimigo";
        texto.style.color = "red";
    }
    else
    {
        texto.textContent = "Combate encerrado";
    }

    areaTurno.appendChild(texto);

    const indicadores = document.createElement("div");

    indicadores.style.display = "flex";
    indicadores.style.gap = "5px";

    const cor = estado.turno === "enemy" ? "red" : "cyan";

    // Ações normais

    for (let i = 0; i < estado.acoes; i++){
        const acao = document.createElement("div");

        acao.style.width = "18px";
        acao.style.height = "18px";
        acao.style.borderRadius = "50%";
        acao.style.backgroundColor = cor;

        indicadores.appendChild(acao);
    }

    // Ações de pressão

    for (let i = 0; i < estado.acoesB; i++){
        const acao = document.createElement("div");

        acao.style.width = "18px";
        acao.style.height = "18px";
        acao.style.borderRadius = "50%";
        acao.style.background =
            `linear-gradient(90deg, ${cor} 50%, transparent 50%)`;

        acao.style.border = `1px solid ${cor}`;
        acao.style.boxSizing = "border-box";

        indicadores.appendChild(acao);
    }

    areaTurno.appendChild(indicadores);
};

function atualizarInterfaceCombate()
{
    if (!telaCombate){
        return;
    }

    const estado = obterEstadoCombate();
    const totalInimigos = estado.eParty.filter(inimigo => inimigo && inimigo.health > 0).length;
    const totalAliados = estado.party.filter(aliado => aliado).length;
    const linhas = Math.max(1, Math.ceil(totalInimigos / 2), Math.ceil(totalAliados / 2));

    areaInimigos.style.gridTemplateRows =`repeat(${linhas}, minmax(0, 1fr))`;
    areaAliados.style.gridTemplateRows =`repeat(${linhas}, minmax(0, 1fr))`;

    mostrarInimigos(estado);
    mostrarAliados(estado);
    mostrarTurno(estado);
    mostrarMenuAcoes(estado);
    mostrarMensagens(estado);
    mostrarResultado(estado);
};

function criarBotaoAcao(texto, funcao, desativado = false)
{
    const botao = document.createElement("button");

    botao.textContent = texto;
    botao.disabled = desativado;

    botao.style.backgroundColor = "#303050";
    botao.style.color = "white";
    botao.style.border = "1px solid grey";
    botao.style.cursor = desativado ? "default" : "pointer";
    botao.style.minHeight = "30px";

    if (desativado){
        botao.style.opacity = "0.4";
    }

    botao.addEventListener("click", funcao);

    areaAcoes.appendChild(botao);

    return botao;
};

function mostrarMenuAcoes(estado = obterEstadoCombate())
{
    if (!areaAcoes){
        return;
    }

    areaAcoes.innerHTML = "";

    areaAcoes.style.display = "grid";
    areaAcoes.style.gridTemplateColumns = "1fr 1fr";
    areaAcoes.style.gap = "5px";
    areaAcoes.style.padding = "5px";
    areaAcoes.style.overflow = "auto";

    if (estado.turno !== "player"){
        selecaoAcao = null;

        areaAcoes.textContent = estado.turno === "enemy"? "Aguardando inimigos...": "Combate encerrado";

        return;
    }

    // Caso esteja selecionando um alvo

    if (selecaoAcao){
        areaAcoes.textContent = "Selecione um alvo";

        criarBotaoAcao("Cancelar", () =>
        {
            selecaoAcao = null;
            atualizarInterfaceCombate();
        });

        return;
    }

    // Menu principal

    criarBotaoAcao("Atacar", () =>{
        iniciarSelecao("atacar");
    });

    criarBotaoAcao("Habilidades", () =>{
        mostrarMenuHabilidades();
    });

    criarBotaoAcao("Defender", () =>{
        executarAcaoInterface("defender");
    });

    criarBotaoAcao("Passar", () =>{
        executarAcaoInterface("passar");
    });
};

function mostrarMenuHabilidades()
{
    const estado = obterEstadoCombate();

    if (estado.turno !== "player"){
        return;
    }

    const personagem = estado.party[estado.indicePersonagem];

    if (!personagem){
        return;
    }

    const habilidades = personagem.soulFrag?.skills ?? [];

    areaAcoes.innerHTML = "";

    habilidades.forEach(habilidade =>{
        if (!habilidade){
            return;
        }

        const podeUsar = habilidade.custoHP? personagem.health > habilidade.custo: personagem.soulbyte >= habilidade.custo;

        const recurso = habilidade.custoHP? "HP": "SB";

        criarBotaoAcao(
            `${habilidade.nome} (${habilidade.custo} ${recurso})`,
            () =>{
                iniciarSelecao("habilidade", habilidade);
            },
            !podeUsar
        );
    });

    criarBotaoAcao("Voltar", () =>{
        mostrarMenuAcoes();
    });
};

function iniciarSelecao(tipo, habilidade = null)
{
    if (habilidade?.multTar){
        executarAcaoInterface(tipo, null, habilidade);
        return;
    }

    selecaoAcao = { tipo: tipo, habilidade: habilidade, equipe: habilidade?.party? "player": "enemy" };

    atualizarInterfaceCombate();
};

function configurarAlvo(box, personagem, equipe, index, estado)
{
    if (estado.turno !== "player" || !selecaoAcao || selecaoAcao.equipe !== equipe || personagem.health <= 0){
        return;
    }

    box.style.cursor = "pointer";
    box.style.outline = "2px solid yellow";

    box.addEventListener("mouseenter", () =>{
        box.style.backgroundColor = "rgba(255,255,0,0.15)";
    });

    box.addEventListener("mouseleave", () =>{
        box.style.backgroundColor = "transparent";
    });

    box.addEventListener("click", () =>{
        if (!selecaoAcao ||
            selecaoAcao.equipe !== equipe)
        {
            return;
        }

        executarAcaoInterface(
            selecaoAcao.tipo,
            index,
            selecaoAcao.habilidade
        );
    });
};

function executarAcaoInterface(tipo, index = null, habilidade = null){
    selecaoAcao = null;

    const acao = acaoJogador(tipo, index, habilidade);

    if (!acao){
        atualizarInterfaceCombate();
        areaMensagens.textContent = "Ação indisponível.";
    }
};

function mostrarModificadores(box, personagem){
    const modificadores = document.createElement("div");

    modificadores.style.display = "flex";
    modificadores.style.justifyContent = "center";
    modificadores.style.flexWrap = "wrap";
    modificadores.style.gap = "3px";
    modificadores.style.fontSize = "10px";

    const nomes = {
        ataque: "ATK",
        defesa: "DEF",
        esq_pre: "PRE"
    };

    for (const atributo of Object.keys(nomes)){
        const modificador = personagem.mdfAt?.[atributo];

        if (!modificador ||
            typeof modificador !== "object" ||
            modificador.modifier === 1)
        {
            continue;
        }

        const indicador = document.createElement("span");

        const buff = modificador.modifier > 1;

        indicador.textContent = nomes[atributo] +
            (buff ? "↑" : "↓");

        indicador.style.color = buff
            ? "#22c55e"
            : "#ef4444";

        indicador.title =
            `Multiplicador: ${modificador.modifier} | Turnos: ${modificador.time}`;

        modificadores.appendChild(indicador);
    }

    box.appendChild(modificadores);
};

function formatarMensagem(acao)
{
    const resultados = {
        normal: "Acerto",
        weak: "Fraqueza!",
        critical: "Crítico!",
        resist: "Resistência!",
        miss: "Errou!",
        null: "Anulado!",
        absorb: "Absorvido!",
        repel: "Repelido!",
        heal: "Cura",
        buff: "Modificador aplicado",
        defend: "Defendeu",
        pass: "Passou a vez"
    };

    let mensagem = `${acao.atacante}: ${acao.habilidade}`;

    if (acao.resultados?.length){
        for (const resultado of acao.resultados)
        {
            mensagem += `\n${resultado.alvo.nome}: `;

            mensagem += resultados[resultado.resultado]
                ?? resultado.resultado;
        }
    }
    else
    {
        mensagem += ` — ${resultados[acao.resultado]}`;
    }

    return mensagem;
};

function mostrarMensagens(estado = obterEstadoCombate())
{
    if (!areaMensagens){
        return;
    }

    areaMensagens.innerHTML = "";

    areaMensagens.style.overflowY = "auto";
    areaMensagens.style.padding = "5px";
    areaMensagens.style.boxSizing = "border-box";
    areaMensagens.style.fontSize = "12px";

    const historico = estado.historico ?? [];

    if (historico.length === 0){
        areaMensagens.textContent = "O combate começou!";
        return;
    }

    historico.forEach(acao =>{
        const mensagem = document.createElement("div");

        mensagem.textContent = formatarMensagem(acao);

        mensagem.style.whiteSpace = "pre-line";
        mensagem.style.marginBottom = "5px";

        mensagem.style.color = acao.turno === "player"
            ? "#93c5fd"
            : "#fca5a5";

        areaMensagens.appendChild(mensagem);
    });

    areaMensagens.scrollTop = areaMensagens.scrollHeight;
};

function mostrarResultado(estado = obterEstadoCombate())
{
    const anterior = document.getElementById("resultadoCombate");

    if (!estado.resultado){
        anterior?.remove();
        return;
    }

    if (anterior){
        return;
    }

    selecaoAcao = null;

    const resultadoBox = document.createElement("div");
    resultadoBox.id = "resultadoCombate";

    // CSS

    resultadoBox.style.position = "absolute";
    resultadoBox.style.inset = "0";
    resultadoBox.style.zIndex = "2";
    resultadoBox.style.backgroundColor = "#151520";

    resultadoBox.style.display = "flex";
    resultadoBox.style.flexDirection = "column";
    resultadoBox.style.alignItems = "center";
    resultadoBox.style.justifyContent = "safe center";

    resultadoBox.style.padding = "15px";
    resultadoBox.style.gap = "10px";
    resultadoBox.style.overflowY = "auto";
    resultadoBox.style.boxSizing = "border-box";

    // Título

    const titulo = document.createElement("h1");

    const vitoria = estado.resultado === "vitoria";

    titulo.textContent = vitoria
        ? "VITÓRIA!"
        : "DERROTA";

    titulo.style.color = vitoria
        ? "gold"
        : "red";

    resultadoBox.appendChild(titulo);

    // Recompensas

    if (vitoria){
        const texto = document.createElement("h3");
        texto.textContent = "Recompensas";

        resultadoBox.appendChild(texto);

        estado.recompensas.forEach(recompensa =>
        {
            const personagemBox = document.createElement("div");

            personagemBox.style.width = "90%";
            personagemBox.style.backgroundColor = "#303040";
            personagemBox.style.padding = "10px";
            personagemBox.style.boxSizing = "border-box";
            personagemBox.style.textAlign = "center";

            const nome = document.createElement("div");

            nome.textContent = recompensa.nome;

            const exp = document.createElement("div");

            exp.textContent =
                `+${Number(recompensa.expRecebida.toFixed(2))} EXP`;

            exp.style.color = "cyan";

            personagemBox.append(nome, exp);

            if (recompensa.niveisGanhos > 0)
            {
                const nivel = document.createElement("div");

                nivel.textContent =
                    `LEVEL UP! ${recompensa.nivelAnterior} → ${recompensa.nivelAtual}`;

                nivel.style.color = "gold";

                personagemBox.appendChild(nivel);
            }

            resultadoBox.appendChild(personagemBox);
        });
    }
    else
    {
        const texto = document.createElement("p");

        texto.textContent = "Sua equipe foi derrotada.";

        resultadoBox.appendChild(texto);
    }

    // Botão para fechar

    const fechar = document.createElement("button");

    fechar.textContent = "Continuar";
    fechar.style.width = "80%";
    fechar.style.minHeight = "40px";
    fechar.style.backgroundColor = "#303050";
    fechar.style.color = "white";
    fechar.style.border = "1px solid grey";
    fechar.style.cursor = "pointer";

    fechar.addEventListener("click", () =>{
        removerInterfaceCombate();

        document.dispatchEvent(
            new CustomEvent("combate:fechado", {
                detail: {
                    resultado: estado.resultado
                }
            })
        );
    });

    resultadoBox.appendChild(fechar);

    telaCombate.appendChild(resultadoBox);
};

document.addEventListener(
    "combate:atualizado",
    atualizarInterfaceCombate
);

export { criarInterfaceCombate, removerInterfaceCombate, atualizarInterfaceCombate };