import { newGame, load, locatione, charC, soulFragmentsC } from "./sistemaCombate/ingameInfo.js";
$(document).ready(function(){
    $("#newHS").click(function() {
        newGame();
    });
    $("#loadSV").click(function(){
        load()
    })
});