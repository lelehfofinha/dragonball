//  OBJETIVO PRINCIPAL
//           Quando o usuário clicar em algum icon de personagem selecionável, muda a carta do lado direito da tela.

//           - pegar todos os icones

//           - pegar todas as cartas

//           - percorrer por todos os icones

//           - descobrir qual icone clicado

//           - remover a classe visible de todas as cartas

//           - adicionar a classe visible na carta referente ao icone clicado


//1 - pegar todos os icones
 const icones = document.querySelectorAll(".selection-content .img");


//2 - pegar todas as cartas
 const cartas = document.querySelectorAll(".char-content");

 //3 - percorrer por todos os icones
 icones.forEach(function(icone, indice){

    //4 - descobrir qual icone clicado
      icone.addEventListener("click", function(){

           cartas.forEach(function(carta){
            //5 - remover a classe visible de todas as cartas

            carta.classList.remove("visible")
           })
          
           //6 - adicionar a classe visible na carta referente ao icone clicado
           cartas[indice].classList.add("visible")

           

      })


 })
 

