import { cutSeletor } from "../sistemaCombate/ingameInfo.js";

/* estrutura:
const cutceneImage(Referente a qual hitória ela pertence) = [
    {
       Imagem: "../Imagens/Cutcenes/fase(numero da fase)/(estagio)/(numero da imagem).jpeg",
       Dialogue: true ou false, 
       Index: Indice da cutcene,
    },
];
*/

const cutceneImagePrincipal = [

   {
      Imagem: "../Imagens/Cutcenes/fase1/Inicio/1.jpeg",
      Dialogue: true, 
      Index: 1,
   },

   {
      Imagem: "../Imagens/Cutcenes/fase1/Inicio/2.jpeg",
      Dialogue: true, 
      Index: 1,
   },

   {
      Imagem: "../Imagens/Cutcenes/fase1/Inicio/3.jpeg",
      Dialogue: false, 
      Index: 1,
   },

   {
      Imagem: "../Imagens/Cutcenes/fase1/Inicio/4.jpeg",
      Dialogue: false, 
      Index: 1,
   },

   {
      Imagem: "../Imagens/Cutcenes/fase1/Inicio/5.jpeg",
      Dialogue: false, 
      Index: 1,
   },

   {
      Imagem: "../Imagens/Cutcenes/fase1/Inicio/6.jpeg",
      Dialogue: false, 
      Index: 1,
   },

   {
      Imagem: "../Imagens/Cutcenes/fase1/Inicio/7.jpeg",
      Dialogue: false, 
      Index: 1,
   },

   {
      Imagem: "../Imagens/Cutcenes/fase1/Inicio/8.jpeg",
      Dialogue: false, 
      Index: 1,
   },

   {
      Imagem: "../Imagens/Cutcenes/fase1/Inicio/9.jpeg",
      Dialogue: false, 
      Index: 1,
   },

   {
      Imagem: "../Imagens/Cutcenes/fase1/Inicio/10.jpeg",
      Dialogue: false, 
      Index: 1,
   },

   {
      Imagem: "../Imagens/Cutcenes/fase1/Inicio/11.jpeg",
      Dialogue: false, 
      Index: 1,
   },

   {
      Imagem: "../Imagens/Cutcenes/fase1/Inicio/12.jpeg",
      Dialogue: false, 
      Index: 1,
   },

   {
      Imagem: "../Imagens/Cutcenes/fase1/Inicio/13.jpeg",
      Dialogue: false, 
      Index: 1,
   },

   {
      Imagem: "../Imagens/Cutcenes/fase1/Inicio/14.jpeg",
      Dialogue: false, 
      Index: 1,
   },

   {
      Imagem: "../Imagens/Cutcenes/fase1/Inicio/15.jpeg",
      Dialogue: false, 
      Index: 1,
   },

   {
      Imagem: "../Imagens/Cutcenes/fase1/Inicio/16.jpeg",
      Dialogue: false, 
      Index: 1,
   },

   {
      Imagem: "../Imagens/Cutcenes/fase1/Inicio/17.jpeg",
      Dialogue: false, 
      Index: 1,
   },

   {
      Imagem: "../Imagens/Cutcenes/fase1/Inicio/18.jpeg",
      Dialogue: false, 
      Index: 1,
   },

   {
      Imagem: "../Imagens/Cutcenes/fase1/Inicio/19.png",
      Dialogue: false, 
      Index: 1,
   },

   {
      Imagem: "../Imagens/Cutcenes/fase1/Inicio/20.jpeg",
      Dialogue: false, 
      Index: 1,
   },

   {
      Imagem: "../Imagens/Cutcenes/fase1/Inicio/21.jpeg",
      Dialogue: true,
      Index: 1,
   },

   {
      Imagem: "../Imagens/Cutcenes/fase1/Inicio/22.jpeg",
      Dialogue: false, 
      Index: 1,
   },

   {
      Imagem: "../Imagens/Cutcenes/fase1/Inicio/23.jpeg",
      Dialogue: false, 
      Index: 1,
   },
];

function selectCutcene(cutSeletor){
   let Cena = [];

   console.log("História é Principal?",
      cutSeletor.Historia === "Principal"
   );

   console.log("Índice da primeira cena:",
      cutceneImagePrincipal[0].Index
   );

   console.log("Índices são iguais?",
      cutceneImagePrincipal[0].Index === cutSeletor.Indice
   );

   if(cutSeletor.Historia === "Principal"){
      Cena = cutceneImagePrincipal.filter(
         Cutcene => Cutcene.Index === cutSeletor.Indice
      )
   }

   console.log("Índice do seletor:", cutSeletor.Indice);
   console.log("Tipo do índice:", typeof cutSeletor.Indice);
   return Cena;
}

let Cena = selectCutcene(cutSeletor);

export { Cena };