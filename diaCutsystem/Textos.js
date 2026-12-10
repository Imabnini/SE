import { diaSeletor } from "../sistemaCombate/ingameInfo.js";

/* estrutura:
const DialogueText(Referente a qual hitória ele pertence) = [
    {
       Name: "Nome do personagem",
       Dialogue: "Fala",
       Expression: "Neutro, Confuso, Triste, Raiva, Feliz, Empougado...", 
       Index: Indice da conversa
    },
];

const DialogueTextCutcene(Referente a qual hitória ele pertence) = [
    {
       Name: "Nome do personagem",
       Dialogue: "Fala",
       Index: Indice da imagem da cutcene
    },
];
*/

const DialogueTextCutcenePrincipal = [
    
    // Fase 1)
    // Introdução, dialogo 0:
    {
        Name: "...",
        Dialogue: "Finalmente...",
        Index: 0
    },

    {
        Name: "Erick",
        Dialogue: "Espero que esse primeiro dia seja tranquilo...",
        Index: 1
    },

    {
        Name: "Erick",
        Dialogue: "Da ultima vez foi um caos completo hahahaha.",
        Index: 1
    },
];

// História principal
const DialogueTextPrincipal = [
    
    // Fase 1)
    // Victor, dialogo 1:
    {
        Name: "Desconhecido",
        Dialogue: "Ei!... Garoto...",
        Expression: "Neutro",
        Index: 1
    },

    {
        Name: "Erick",
        Dialogue: "Hunm...",
        Expression: "Confuso",
        Index: 1
    },

    {
        Name: "Desconhecido",
        Dialogue: "Tá acordado?",
        Expression: "Neutro",
        Index: 1
    },

    {
        Name: "Erick",
        Dialogue: "O que... Onde eu tô? E o que é isso no meu rosto?!",
        Expression: "Confuso",
        Index: 1
    },

    {
        Name: "Desconhecido",
        Dialogue: "Estamos no subsolo, a explosão abriu um buraco no chão. Isso é confidencial, tudo que você precisa saber é que isso salvou a sua vida.",
        Expression: "Neutro",
        Index: 1
    },

    {
        Name: "Erick",
        Dialogue: "O que? Como isso poderia ter salvado a minha vida?",
        Expression: "Confuso",
        Index: 1
    },

    {
        Name: "Erick",
        Dialogue: "E quem é você? E por que tá aqui?",
        Expression: "Neutro",
        Index: 1
    },

    {
        Name: "Desconhecido",
        Dialogue: "Quem eu sou ou que vim fazer aqui é confidencial.",
        Expression: "Neutro",
        Index: 1
    },

    {
        Name: "Erick",
        Dialogue: "Posso saber pelo menos o seu nome, ou isso também é confidencial?",
        Expression: "Neutro",
        Index: 1
    },

    {
        Name: "Victor",
        Dialogue: "Meu nome é Victor",
        Expression: "Neutro",
        Index: 1
    },

    {
        Name: "Victor",
        Dialogue: "E eu não vou responder mais perguntas.",
        Expression: "Neutro",
        Index: 1
    },

    {
        Name: "Victor",
        Dialogue: "Apenas me siga e faça tudo o que eu mandar, entendeu?",
        Expression: "Neutro",
        Index: 1
    },

    {
        Name: "Erick",
        Dialogue: "(Suspiro) entendi, só me tira daqui logo.",
        Expression: "Neutro",
        Index: 1
    },

    {
        Name: "Victor",
        Dialogue: "Vamos.",
        Expression: "Neutro",
        Index: 1
    },

    //Aisha aparição, dialogo 2:
    {
        Name: "Erick",
        Dialogue: "Eles não param de aparecer!",
        Expression: "Raiva",
        Index: 2
    },

    {
        Name: "Erick",
        Dialogue: "Não sei se consigo continuar lutando desse jeito por mais tempo",
        Expression: "Raiva",
        Index: 2
    },

    {
        Name: "Victor",
        Dialogue: "Aguente firme garoto!",
        Expression: "Raiva",
        Index: 2
    },

    //Aisha aparece e salva o Erick

    {
        Name: "Desconhecida",
        Dialogue: "Vocês estão bem?",
        Expression: "Preocupada",
        Index: 2
    },

    {
        Name: "Desconhecida",
        Dialogue: "Por que você está sem o visor? E o que ele está fazendo aqui Victor?",
        Expression: "Preocupada",
        Index: 2
    },

    {
        Name: "Victor",
        Dialogue: "Uma explosão acertou nós dois e caimos aqui em baixo",
        Expression: "Neutro",
        Index: 2
    },

    {
        Name: "Victor",
        Dialogue: "Quando Eu o encontrei, ele estava em estado crítico e tive que usar meu visor para salva-lo.",
        Expression: "Neutro",
        Index: 2
    },

    {
        Name: "Desconhecida",
        Dialogue: "Meu Deus! Você tá bem?",
        Expression: "Preocupada",
        Index: 2
    },

    {
        Name: "Desconhecida",
        Dialogue: "Você tá todo ferido! Espera um pouco que eu já vou te curar",
        Expression: "Preocupada",
        Index: 2
    },

    {
        Name: "Erick",
        Dialogue: "O-obrigado...",
        Expression: "Feliz",
        Index: 2
    },

    {
        Name: "Aisha",
        Dialogue: "Ah, cade minha educação né? Meu nome é Aisha, qual é o seu?",
        Expression: "Feliz",
        Index: 2
    },

    {
        Name: "Erick",
        Dialogue: "Meu nome é Erick",
        Expression: "Feliz",
        Index: 2
    },
    
    {
        Name: "Victor",
        Dialogue: "Precisamos sair logo daqui, antes que a situação piore",
        Expression: "Neutro",
        Index: 2
    },

    {
        Name: "Victor",
        Dialogue: "Aisha, cure apenas o necessario para continuarmos",
        Expression: "Neutro",
        Index: 2
    },

    {
        Name: "Aisha",
        Dialogue: "Entendido...",
        Expression: "Triste",
        Index: 2
    },

    {
        Name: "Aisha",
        Dialogue: "...",
        Expression: "Triste",
        Index: 2
    },

    {
        Name: "Victor",
        Dialogue: "Parece que os demônios nos encontraram de novo.",
        Expression: "Triste",
        Index: 2
    },

    {
        Name: "Aisha",
        Dialogue: "...",
       Expression: "Triste",
        Index: 2
    },

    {
        Name: "Erick",
        Dialogue: "(suspiro) 'Eles são infinitos?'",
        Expression: "Triste",
        Index: 2
    }
]

function selectDialogo(diaSeletor){
    let Texto = [];

    if(diaSeletor.Historia === "Principal"){

        switch(diaSeletor.Tipo){

            case "Cutcene":
                Texto = DialogueTextCutcenePrincipal.filter(
                    Dialogo => Dialogo.Index === diaSeletor.Dialogo
                );
                break;

            case "Normal":
                Texto = DialogueTextPrincipal.filter(
                    Dialogo => Dialogo.Index === diaSeletor.Dialogo
                );
                break;
        }
    }

    return Texto;
}

let Texto = selectDialogo(diaSeletor);

console.log("Seletor:", diaSeletor);
console.log("Textos encontrados:", Texto);

export { Texto };