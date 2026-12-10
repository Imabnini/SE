const trocaD = document.getElementById("trocaD");
const trocaC = document.getElementById("trocaC");
const defaulte = document.getElementById("Default");
const music = new Audio("./Music/Mapa1Sountrack.mp3");

music.loop = true;
music.volume = 0.5;

defaulte.addEventListener("click", function defaultMusic(){
    music.pause();
    music.currentTime = 0;
    music.src = "./Music/Mapa1Sountrack.mp3";
    music.play();
});

trocaD.addEventListener("click", function dungeonMusic(){
    music.pause();
    music.currentTime = 0;
    music.src = "./Music/DungeonSoundtrack.mp3";
    music.play();
});

trocaC.addEventListener("click", function combateMusic(){
    music.pause();
    music.currentTime = 0;
    music.src = "./Music/CombateSoundtrack.mp3";
    music.play();
});