import {char, soulFragments} from "./info.js";
let charC, soulFragmentsC, locatione, party;

let diaSeletor = {
    Historia: "Principal",
    Tipo: "Normal",
    Dialogo: 1
};
// O diaSeletor dita onde e em qual história devemos buscar os textos

let cutSeletor = {
    Historia: "Principal",
    Indice: 1
}
// O cutSeletor dita onde e em qual história devemos buscar as cutcenes

function inicializarDados()
{
    charC = structuredClone(char);
    soulFragmentsC = structuredClone(soulFragments);

    party = [
        charC.protag,
        charC.Aisha,
        charC.Noah,
        charC.Samuel
    ];

    charC.protag.soulFrag = soulFragmentsC.Arc;
    charC.Aisha.soulFrag = soulFragmentsC.Aeris;

    locatione = {
        local: null,
        posicao: null
    };
};

function newGame()
{
    inicializarDados();

    cutSeletor = {
        Historia: "principal",
        Indice: 1
    };

    $('#jogo').load('../diaCutsystem/cutcene.js');

    if ($('#jogo') === empty){
        let Mapas = {
            numero: 1,
            andar: 0,
        };

        $('#mapa').load('../mapasExploracao/sistemaMapaMi.js');
    }
};

function load()
{
    const data = localStorage.getItem("save");
    if (data)
    {
        const saveData = JSON.parse(data);
        charC = saveData.charS;
        soulFragmentsC = saveData.frags;
        locatione = saveData.localizacao;
        party = saveData.partyS;
    }

    else
    {
        newGame();
    }
};

function saving()
{
    const save = {
        charS: charC,
        frags: soulFragmentsC,
        localizacao: locatione,
        partyS: party
    }

    localStorage.setItem("save", JSON.stringify(save));
};

inicializarDados();

export {saving, load, newGame, charC, soulFragmentsC, locatione, party, diaSeletor, cutSeletor};