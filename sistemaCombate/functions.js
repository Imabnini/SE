import { charC, soulFragmentsC, locatione, party } from "./ingameInfo.js";
import { skillsettings, enemies } from "./info.js";
import { Mapas } from "../mapasExploracao/sistemaMapaMi.js";

const Dungeons = {
    0: [
        [0],
        [0, 1],
        [0, 1, 2],
        [1, 2],
        [0, 1, 2]
    ],

    1: [
        [0],
        [0, 1],
        [0, 1, 2],
        [1, 2],
        [0, 1, 2]
    ]
};

let combat = {
    eParty: [],
    turno: null,
    acoes: 0,
    acoesB: 0,
    indicePersonagem: 0,
    resultado: null,
    recompensas: [],
    historico: []
};

function atributosSoulFrag(personagem){

    return personagem.soulFrag?.somaAT ?? {
        for: 0,
        mag: 0,
        res: 0,
        sor: 0,
        agi: 0
    };
};

function emitirAtualizacaoCombate(){

    document.dispatchEvent(
        new Event("combate:atualizado")
    );
};

function addPMember(character, position)
{
    if (position < 1 || position > 3){
        return;
    }

    else if (party.includes(character)){
        const positionC = party.indexOf(character);

        if (position === positionC)
        {
            return;
        }

        else
        {
            const otherChar = party[position];
            party[positionC] = otherChar;
            party[position] = character
        }
    }

    else
    {
        party[position] = character
    }
};

// =============================================================================================

function verificaAfinidade (alvo, tipo)
{
    return alvo.afinidades.find(afinidade => afinidade.tipo === tipo);
}

// =============================================================================================

function verificaAcerto (atacante, alvo, tipo)
{
    const afinidade = verificaAfinidade(alvo, tipo)
    let chance
    if (afinidade.repel === true || afinidade.multDano <= 0 || afinidade.tipo === "Cura" || afinidade.tipo === "buff" || alvo === atacante){
        chance = 100
    }

    else
    {
        const agiAtacante = atacante.atributosBase.agi;

        const sorteAtacante = atacante.atributosBase.sor;

        const agiAlvo = alvo.atributosBase.agi;

        const sorteAlvo = alvo.atributosBase.sor;

        const precisao = atacante.mdfAt.esq_pre.modifier;

        const esquiva = alvo.mdfAt.esq_pre.modifier;

        chance = 75
            + (agiAtacante - agiAlvo) * 3
            + (sorteAtacante - sorteAlvo) * 2;

        chance *= precisao;
        chance /= esquiva;

        if (chance < 5)
        {
            chance = 5;
        }

        if (chance > 95)
        {
            chance = 95;
        }

    };

    const sorteio = Math.random() * 100;

    return sorteio < chance;
};

// =============================================================================================

function seekPossibilities() {

    const possibilidades =
        Dungeons[Mapas.numero]?.[Mapas.andar] ?? [];

    const validos = possibilidades.filter(
        index => enemies[index] != null &&
        enemies[index].boss !== true
    );

    if (validos.length > 0) {
        return validos;
    }

    return enemies.map((inimigo, index) =>
        inimigo && inimigo.boss !== true
            ? index
            : null
    ).filter(index => index !== null);
}

// =============================================================================================

function combateAtivo(){
    return combat.turno === "player" || combat.turno === "enemy";
};

const combatesEspeciais = {
    MandatoryCombat: [0],
    Boss: [3],
    FinalBoss: [4]
};

function iniCombat(tipo = "Normal"){

    if (combateAtivo()){
        return false;
    }

    if (!party.some(personagem => personagem && personagem.health > 0)){
        return false;
    }

    console.log("Equipe:", party);
    console.log("Personagens:", charC);

    combat.resultado = null;
    combat.recompensas = [];
    combat.historico = [];
    combat.eParty = [];

    const agiA = party.filter(personagem => personagem !== null).reduce((total, personagem) => total + personagem.atributosBase.agi + atributosSoulFrag(personagem).agi, 0);
    const sorA = party.filter(personagem => personagem !== null).reduce((total, personagem) => total + personagem.atributosBase.sor + atributosSoulFrag(personagem).sor, 0);
    if (tipo === "Normal") {

        const possibilities = seekPossibilities();

        if (possibilities.length === 0) {
            return false;
        }

        const eneNumber = Math.floor(Math.random() * 5) + 1;

        for (let i = 1; i <= eneNumber; i++) {

            const indice = possibilities[
                Math.floor(Math.random() * possibilities.length)
            ];

            combat.eParty.push(
                structuredClone(enemies[indice])
            );
        }

    } else {

        const inimigos = combatesEspeciais[tipo];

        if (!inimigos || inimigos.length === 0) {
            return false;
        }

        if (inimigos.some(indice => !enemies[indice])) {
            return false;
        }

        for (const indice of inimigos) {

            combat.eParty.push(
                structuredClone(enemies[indice])
            );
        }
    }

    limparDefesa(party);
    limparDefesa(combat.eParty);
    limparModificadores(party);
    limparModificadores(combat.eParty);
    
    const agiE = combat.eParty.filter(personagem => personagem !== null).reduce((total, personagem) => total + personagem.atributosBase.agi + atributosSoulFrag(personagem).agi, 0);
    const sorE = combat.eParty.filter(personagem => personagem !== null).reduce((total, personagem) => total + personagem.atributosBase.sor + atributosSoulFrag(personagem).sor, 0);
    const totalA = party.filter(personagem => personagem !== null).length;
    const totalE = combat.eParty.filter(personagem => personagem !== null).length;
    combat.turno = ((agiA + sorA/2) / totalA) > ((agiE + sorE/2) / totalE) ? "player" : "enemy";
    if (combat.turno === "player"){
        combat.acoes = party.filter(personagem =>
            personagem !== null && personagem.health > 0
        ).length;

        combat.acoesB = 0;
    } else {
        combat.acoes = combat.eParty.filter(personagem =>
            personagem !== null && personagem.health > 0
        ).length;

        combat.acoesB = 0;
    }

    combat.indicePersonagem = 0;

    personagemAtual();
    emitirAtualizacaoCombate();
    verificarTurnoInimigo();
    return true;
};

// =============================================================================================

function calcEffect (atacante, alvo, skill, cobrarCusto = true) {

    const habilidade = obterHabilidade(skill);

    if (cobrarCusto){
        if (habilidade.custoHP)
        {
            atacante.health -= habilidade.custo;
        }
        else
        {
            atacante.soulbyte -= habilidade.custo;
        }
    }

    const baseEffect = habilidade.effect;
    const acerto = verificaAcerto(atacante, alvo, habilidade.tipo);
    const afinidade = verificaAfinidade(alvo, habilidade.tipo);

    let resultado = "miss";
    let effect = 0;
    let critico = false;

    if (acerto){
        if (afinidade.tipo === "Cura"){
            
            effect = baseEffect + (Math.floor(Math.random() * habilidade.effectV) + 1) * (atacante.atributosBase.mag + atributosSoulFrag(atacante).mag);

            alvo.health += effect;

            resultado = "heal";
        }
        else if (afinidade.tipo === "buff"){

            resultado = "buff";

            switch (baseEffect){
                case "ataque+":
                    if (alvo.mdfAt.ataque.modifier < 1.75){
                        alvo.mdfAt.ataque.modifier += 0.25;
                        alvo.mdfAt.ataque.time = 3;
                    }
                    else if (alvo.mdfAt.ataque.modifier >= 1.75){
                        alvo.mdfAt.ataque.modifier = 1.75;
                        alvo.mdfAt.ataque.time = 3;
                    }
                    break;
                case "defesa+":
                    if (alvo.mdfAt.defesa.modifier < 1.75){
                        alvo.mdfAt.defesa.modifier += 0.25;
                        alvo.mdfAt.defesa.time = 3;
                    }
                    else if (alvo.mdfAt.defesa.modifier >= 1.75){
                        alvo.mdfAt.defesa.modifier = 1.75;
                        alvo.mdfAt.defesa.time = 3;
                    }
                    break;
                case "precisao+":
                    if (alvo.mdfAt.esq_pre.modifier < 1.75){
                        alvo.mdfAt.esq_pre.modifier += 0.25;
                        alvo.mdfAt.esq_pre.time = 3;
                    }
                    else if (alvo.mdfAt.esq_pre.modifier >= 1.75){
                        alvo.mdfAt.esq_pre.modifier = 1.75;
                        alvo.mdfAt.esq_pre.time = 3;
                    }
                    break;
                case "ataque-":
                    if (alvo.mdfAt.ataque.modifier > 0.25){
                        alvo.mdfAt.ataque.modifier -= 0.25;
                        alvo.mdfAt.ataque.time = 3;
                    }
                    else if (alvo.mdfAt.ataque.modifier <= 0.25){
                        alvo.mdfAt.ataque.modifier = 0.25;
                        alvo.mdfAt.ataque.time = 3;
                    }
                    break;
                case "defesa-":
                    if (alvo.mdfAt.defesa.modifier > 0.25){
                        alvo.mdfAt.defesa.modifier -= 0.25;
                        alvo.mdfAt.defesa.time = 3;
                    }
                    else if (alvo.mdfAt.defesa.modifier <= 0.25){
                        alvo.mdfAt.defesa.modifier = 0.25;
                        alvo.mdfAt.defesa.time = 3;
                    }
                    break;
                case "precisao-":
                    if (alvo.mdfAt.esq_pre.modifier > 0.25){
                        alvo.mdfAt.esq_pre.modifier -= 0.25;
                        alvo.mdfAt.esq_pre.time = 3;
                    }
                    else if (alvo.mdfAt.esq_pre.modifier <= 0.25){
                        alvo.mdfAt.esq_pre.modifier = 0.25;
                        alvo.mdfAt.esq_pre.time = 3;
                    }
                    break;
            }
        }

        else if (habilidade.magic) {

            effect = baseEffect + (Math.floor(Math.random() * habilidade.effectV) + 1) * (atacante.atributosBase.mag + atributosSoulFrag(atacante).mag) * atacante.mdfAt.ataque.modifier;

            if (afinidade.repel) {

                const afinidadeAtacante = verificaAfinidade(atacante, habilidade.tipo);

                if (afinidadeAtacante.repel) {
                    effect *= 0;
                }

                effect *= afinidadeAtacante.multDano;
                atacante.health -= effect;
            }

            else {

                let resist = (alvo.atributosBase.res + atributosSoulFrag(alvo).res) * alvo.mdfAt.defesa.modifier;

                effect = Math.max(0, effect - resist);

                resultado = verificaResultado(afinidade, effect, critico);

                effect *= afinidade.multDano;

                if (alvo.defendendo && effect > 0)
                {
                    effect *= 0.5;
                }

                alvo.health -= effect;
            }

            if (afinidade.repel) {
                resultado = "repel";
            }
        }

        else {

            effect = baseEffect + (Math.floor(Math.random() * habilidade.effectV) + 1) * (atacante.atributosBase.for + atributosSoulFrag(atacante).for) * atacante.mdfAt.ataque.modifier;

            critico = verificaCritico(atacante, alvo, habilidade);

            if (critico)
            {
                effect *= 1.5;
            }

            if (afinidade.repel) {

                const afinidadeAtacante = verificaAfinidade(atacante, habilidade.tipo);

                if (afinidadeAtacante.repel) {
                    effect *= 0;
                }

                effect *= afinidadeAtacante.multDano;
                atacante.health -= effect;
            }

            else {

                let resist = (alvo.atributosBase.res + atributosSoulFrag(alvo).res) * alvo.mdfAt.defesa.modifier;

                effect = Math.max(0, effect - resist);

                resultado = verificaResultado(afinidade, effect, critico);

                effect *= afinidade.multDano;

                if (alvo.defendendo && effect > 0)
                {
                    effect *= 0.5;
                }

                alvo.health -= effect;
            }

            if (afinidade.repel) {
                resultado = "repel";
            }
        }
    }

    verificaHP(atacante);
    verificaHP(alvo);

    return {
        resultado: resultado,
        effect: effect,
        critico: critico
    };
};

function verificaCritico(atacante, alvo, habilidade ){
    
    if (habilidade.magic){
        return false;
    }

    const sorteAtacante = atacante.atributosBase.sor;
    const sorteAlvo = alvo.atributosBase.sor;

    let chance = 10 + (sorteAtacante - sorteAlvo) * 2;

    if (chance < 5){
        chance = 5;
    }

    if (chance > 35){
        chance = 35;
    }

    const sorteio = Math.random() * 100;

    return sorteio < chance;
};

function verificaHP(personagem)
{
    if (personagem.health < 0){
        personagem.health = 0;
    }

    if (personagem.health > personagem.hpMax){
        personagem.health = personagem.hpMax;
    }
};

function verificaResultado(afinidade, effect, critico)
{
    if (afinidade.repel){
        return "repel";
    }

    else if (afinidade.multDano < 0){
        return "absorb";
    }

    else if (afinidade.multDano === 0 || effect === 0){
        return "null";
    }

    else if (critico){
        return "critical";
    }

    else if (afinidade.multDano > 1){
        return "weak";
    }

    else if (afinidade.multDano < 1){
        return "resist";
    }

    else
    {
        return "normal";
    }
};

// =============================================================================================

function consumirAcoes(quantidade)
{
    for (let i = 0; i < quantidade; i++){
        if (combat.acoes > 0)
        {
            combat.acoes--;
        }

        else if (combat.acoesB > 0)
        {
            combat.acoesB--;
        }

        else
        {
            break;
        }
    }
};

function atualizarAcoes(resultado)
{
    switch (resultado){
        case "normal":
        case "resist":
        case "heal":
        case "buff":

            consumirAcoes(1);
            break;

        case "weak":
        case "critical":

            if (combat.acoes > 0)
            {
                combat.acoes--;
                combat.acoesB++;
            }

            else
            {
                consumirAcoes(1);
            }

            break;

        case "miss":
        case "null":

            consumirAcoes(2);
            break;

        case "absorb":
        case "repel":

            combat.acoes = 0;
            combat.acoesB = 0;
            break;
    }
};

function trocarTurno()
{
    if (combat.acoes > 0 || combat.acoesB > 0){
        return;
    }

    const aliados = party.filter(personagem =>
        personagem !== null && personagem.health > 0
    );

    const inimigos = combat.eParty.filter(personagem =>
        personagem !== null && personagem.health > 0
    );

    if (aliados.length === 0 || inimigos.length === 0){
        return;
    }

    atualizarModificadores(equipeAtual());

    if (combat.turno === "player"){
        combat.turno = "enemy";
        combat.acoes = inimigos.length;
    }

    else if (combat.turno === "enemy"){
        combat.turno = "player";
        combat.acoes = aliados.length;
    }

    combat.acoesB = 0;
    combat.indicePersonagem = 0;

    personagemAtual();
    limparDefesa(equipeAtual());
};

function executarAcao(atacante, alvo, skill)
{
    if (!podeAgir(atacante)){
        return null;
    }

    const habilidade = obterHabilidade(skill);

    if (!habilidade){
        return null;
    }

    const alvos = selecionarAlvos(atacante, alvo, habilidade);

    if (alvos.length === 0){
        return null;
    }

    // Verifica o custo da habilidade

    if (habilidade.custoHP){
        if (atacante.health <= habilidade.custo)
        {
            return null;
        }
    }
    else
    {
        if (atacante.soulbyte < habilidade.custo)
        {
            return null;
        }
    }

    // Executa a habilidade em todos os alvos

    const resultados = [];

    for (let i = 0; i < alvos.length; i++){
        if (atacante.health <= 0)
        {
            break;
        }

        const acao = calcEffect(
            atacante,
            alvos[i],
            habilidade,
            i === 0
        );

        resultados.push({
            alvo: alvos[i],
            ...acao
        });
    }

    const resultado = resultadoGeral(resultados);

    const acao = {
        resultado: resultado,
        effect: resultados.length === 1
            ? resultados[0].effect
            : null,
        critico: resultados.some(acao => acao.critico),
        resultados: resultados
    };

    registrarAcao(atacante, habilidade.nome, acao);

    finalizarAcao(resultado);

    return acao;
};

function equipeAtual()
{
    if (combat.turno === "player"){
        return party;
    }

    else if (combat.turno === "enemy"){
        return combat.eParty;
    }

    return [];
};

function personagemAtual()
{
    const equipe = equipeAtual();

    for (let i = 0; i < equipe.length; i++){
        const personagem = equipe[combat.indicePersonagem];

        if (personagem && personagem.health > 0)
        {
            return personagem;
        }

        combat.indicePersonagem =
            (combat.indicePersonagem + 1) % equipe.length;
    }

    return null;
};

function proximoPersonagem()
{
    const equipe = equipeAtual();

    if (equipe.length === 0){
        return null;
    }

    combat.indicePersonagem =
        (combat.indicePersonagem + 1) % equipe.length;

    return personagemAtual();
};

//============================================================================================

function registrarAcao(personagem, habilidade, acao)
{
    combat.historico.push(structuredClone({
        turno: combat.turno,
        atacante: personagem.nome,
        indicePersonagem: combat.indicePersonagem,
        habilidade: habilidade,
        ...acao
    }));
};

function finalizarAcao(resultado){

    const turnoAnterior = combat.turno;

    atualizarAcoes(resultado);

    // Verifica se o combate terminou

    const fimCombate = verificarFimCombate();

    if (fimCombate !== null){
        endCombat(fimCombate);
        return;
    }

    trocarTurno();

    if (combat.turno === turnoAnterior &&
        (combat.acoes > 0 || combat.acoesB > 0)){
        proximoPersonagem();
    }

    if (turnoAnterior === "player" &&
        combat.turno === "enemy"){
        verificarTurnoInimigo();
    }

    emitirAtualizacaoCombate();
};

function podeAgir(personagem){

    if (combat.acoes <= 0 && combat.acoesB <= 0){
        return false;
    }

    if (!personagem || personagem.health <= 0){
        return false;
    }

    if (personagem !== personagemAtual()){
        return false;
    }

    if (!party.some(p => p && p.health > 0) ||
        !combat.eParty.some(p => p && p.health > 0)){
        return false;
    }

    return true;
};

function obterHabilidade(skill)
{
    if (typeof skill === "number"){
        return skillsettings.skillList[skill];
    }

    return skill;
};

function atacar(atacante, alvo)
{
    const arma = atacante.equipment?.weapon;

    const ataque = {
        nome: "Ataque básico",
        tipo: arma?.afinidade ?? "Contundente",
        custoHP: false,
        custo: 0,
        bf_db: false,
        magic: false,
        effect: arma?.damage ?? 5,
        effectV: 1,
        party: false,
        multTar: false
    };

    return executarAcao(atacante, alvo, ataque);
};

function usarHabilidade(atacante, alvo, skill){

    if (!podeAgir(atacante)){
        return null;
    }

    const habilidade = verificaHabilidade(atacante, skill);

    if (!habilidade){
        return null;
    }

    return executarAcao(atacante, alvo, habilidade);
};

function defender(personagem){

    if (!podeAgir(personagem)){
        return null;
    }

    personagem.defendendo = true;

    const acao = {
        resultado: "defend",
        effect: 0,
        critico: false
    };

    registrarAcao(personagem, "Defender", acao);

    finalizarAcao("normal");

    return acao;
};

function limparDefesa(equipe)
{
    equipe.forEach(personagem =>
    {
        if (personagem)
        {
            personagem.defendendo = false;
        }
    });
};

function passar(personagem){

    if (!podeAgir(personagem)){
        return null;
    }

    const acao = {
        resultado: "pass",
        effect: 0,
        critico: false
    };

    registrarAcao(personagem, "Passar", acao);

    finalizarAcao("normal");

    return acao;
};

function acaoJogador(tipo, indiceAlvo = null, skill = null)
{
    if (combat.turno !== "player"){
        return null;
    }

    const personagem = personagemAtual();

    if (!podeAgir(personagem)){
        return null;
    }

    switch (tipo){
        case "atacar":
            return atacar(
                personagem,
                combat.eParty[indiceAlvo]
            );

        case "habilidade":
            const habilidade = verificaHabilidade(
                personagem,
                skill
            );

            if (!habilidade)
            {
                return null;
            }

            const equipeAlvo = habilidade.party
                ? party
                : combat.eParty;

            return usarHabilidade(
                personagem,
                equipeAlvo[indiceAlvo],
                habilidade
            );

        case "defender":
            return defender(personagem);

        case "passar":
            return passar(personagem);

        default:
            return null;
    }
};

//=============================================================================================

function alvosDisponiveis(atacante, skill)
{
    const habilidade = obterHabilidade(skill);

    if (!habilidade){
        return [];
    }

    let equipe;

    if (party.includes(atacante)){
        equipe = habilidade.party ? party : combat.eParty;
    }

    else if (combat.eParty.includes(atacante)){
        equipe = habilidade.party ? combat.eParty : party;
    }

    else
    {
        return [];
    }

    return equipe.filter(personagem =>
        personagem && personagem.health > 0
    );
};

function selecionarAlvos(atacante, alvo, skill)
{
    const habilidade = obterHabilidade(skill);

    if (!habilidade){
        return [];
    }

    const disponiveis = alvosDisponiveis(atacante, habilidade);

    if (habilidade.multTar){
        return disponiveis;
    }

    if (disponiveis.includes(alvo)){
        return [alvo];
    }

    return [];
};

function habilidadesPersonagem(personagem)
{
    const habilidades = combat.eParty.includes(personagem)
        ? personagem.skills
        : personagem.soulFrag?.skills;

    return (habilidades ?? []).filter(skill => skill != null);
};

function verificaHabilidade(personagem, skill)
{
    const habilidade = obterHabilidade(skill);

    if (!habilidade){
        return null;
    }

    return habilidadesPersonagem(personagem).find(item =>
        item.nome === habilidade.nome &&
        item.tipo === habilidade.tipo
    ) ?? null;
};

function resultadoGeral(resultados)
{
    const prioridades = [
        "repel",
        "absorb",
        "miss",
        "null",
        "critical",
        "weak",
        "normal",
        "resist",
        "heal",
        "buff"
    ];

    for (const prioridade of prioridades){
        if (resultados.some(acao =>
            acao.resultado === prioridade
        ))
        {
            return prioridade;
        }
    }

    return "normal";
};

//=============================================================================================

function habilidadesDisponiveis(personagem)
{
    return habilidadesPersonagem(personagem).filter(skill =>
    {
        if (alvosDisponiveis(personagem, skill).length === 0)
        {
            return false;
        }

        if (skill.custoHP)
        {
            return personagem.health > skill.custo;
        }

        return personagem.soulbyte >= skill.custo;
    });
};

function sortearElemento(array)
{
    if (array.length === 0){
        return null;
    }

    return array[Math.floor(Math.random() * array.length)];
};

function acaoInimigo()
{
    if (combat.turno !== "enemy"){
        return null;
    }

    const inimigo = personagemAtual();

    if (!podeAgir(inimigo)){
        return null;
    }

    const habilidades = habilidadesDisponiveis(inimigo);

    const opcoes = [null, ...habilidades];

    const skill = sortearElemento(opcoes);

    if (skill === null){
        const alvos = party.filter(personagem =>
            personagem && personagem.health > 0
        );

        const alvo = sortearElemento(alvos);

        return atacar(inimigo, alvo);
    }

    else
    {
        const alvos = alvosDisponiveis(inimigo, skill);

        const alvo = sortearElemento(alvos);

        return usarHabilidade(inimigo, alvo, skill);
    }
};

function turnoInimigo()
{
    const resultados = [];

    while (combat.turno === "enemy"){
        const inimigo = personagemAtual();

        if (!podeAgir(inimigo))
        {
            break;
        }

        let acao = acaoInimigo();

        if (!acao)
        {
            acao = passar(inimigo);
        }

        if (!acao)
        {
            break;
        }

        resultados.push({
            atacante: inimigo,
            acao: acao
        });
    }

    return resultados;
};

function verificarTurnoInimigo()
{
    if (combat.turno === "enemy"){
        queueMicrotask(() =>
        {
            if (combat.turno === "enemy")
            {
                turnoInimigo();
            }
        });
    }
};

// =============================================================================================

function atualizarModificadores(equipe)
{
    for (const personagem of equipe){
        if (!personagem || !personagem.mdfAt)
        {
            continue;
        }

        for (const atributo of Object.values(personagem.mdfAt))
        {
            if (!atributo || typeof atributo !== "object")
            {
                continue;
            }

            if (atributo.time > 0)
            {
                atributo.time--;

                if (atributo.time === 0)
                {
                    atributo.modifier = 1;
                    atributo.time = null;
                }
            }
        }
    }
};

function limparModificadores(equipe)
{
    for (const personagem of equipe){
        if (!personagem || !personagem.mdfAt)
        {
            continue;
        }

        for (const atributo of Object.values(personagem.mdfAt))
        {
            if (!atributo || typeof atributo !== "object")
            {
                continue;
            }

            atributo.modifier = 1;
            atributo.time = null;
        }
    }
};

// =============================================================================================

function subirNivel(personagem)
{
    personagem.level++;

    personagem.atributosBase.for++;
    personagem.atributosBase.mag++;
    personagem.atributosBase.res++;
    personagem.atributosBase.sor++;
    personagem.atributosBase.agi++;

    personagem.hpMax += 5;
    personagem.sbMax += 3;

    personagem.expCap = Math.round(personagem.expCap * 1.20);
};

function adicionarExperiencia(personagem, exp)
{
    const nivelAnterior = personagem.level;

    if (!Number.isFinite(personagem.expCap) ||
        personagem.expCap <= 0){
        personagem.expCap = Math.round(
            75 * Math.pow(1.20, personagem.level - 1)
        );
    }

    personagem.exp += exp;

    while (personagem.exp >= personagem.expCap){
        personagem.exp -= personagem.expCap;

        subirNivel(personagem);
    }

    return {
        nome: personagem.nome,
        expRecebida: exp,
        nivelAnterior: nivelAnterior,
        nivelAtual: personagem.level,
        niveisGanhos: personagem.level - nivelAnterior
    };
};

function distribuirExperiencia()
{
    const expTotal = combat.eParty.filter(personagem =>
        personagem !== null
    ).reduce((total, personagem) =>
        total + personagem.expRwd, 0
    );

    const aliados = party.filter(personagem =>
        personagem !== null
    );

    const recompensas = [];

    if (aliados.length === 0){
        return recompensas;
    }

    const expIndividual = expTotal / aliados.length;

    for (const personagem of aliados){
        const recompensa = adicionarExperiencia(
            personagem,
            expIndividual
        );

        recompensas.push(recompensa);
    }

    return recompensas;
};

// =============================================================================================

function obterEstadoCombate()
{
    return structuredClone({
        ativo: combateAtivo(),
        ...combat,
        party: party
    });
};

// =============================================================================================

function verificarFimCombate()
{
    if (combat.turno === null){
        return null;
    }

    const aliados = party.some(personagem =>
        personagem && personagem.health > 0
    );

    const inimigos = combat.eParty.some(personagem =>
        personagem && personagem.health > 0
    );

    if (!aliados){
        return "derrota";
    }

    if (!inimigos){
        return "vitoria";
    }

    return null;
};

function endCombat(resultado){

    if (combat.turno === null){
        return;
    }

    if (resultado !== "vitoria" && resultado !== "derrota"){
        return;
    }

    combat.resultado = resultado;

    limparDefesa(party);
    limparDefesa(combat.eParty);

    limparModificadores(party);
    limparModificadores(combat.eParty);

    if (resultado === "vitoria"){

        combat.recompensas = distribuirExperiencia();
    } else {
        combat.recompensas = [];
    }

    combat.eParty = [];
    combat.turno = null;
    combat.acoes = 0;
    combat.acoesB = 0;
    combat.indicePersonagem = 0;

    emitirAtualizacaoCombate();
};

export { iniCombat, combateAtivo, acaoJogador, obterEstadoCombate };