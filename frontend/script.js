import { Imagens, ListarExercicios, MostrarPartCorpo, BuscarExerciciosID } from "./sistema.js";




async function mostrarDestaques() {
    const teste = document.getElementById('listaExercicio')

    const id = ["0004", "0210", "0095", "0027", "0167", "0009"]
    for (let i = 1; i < 6; i++) {
        const NomeExercicio = await BuscarExerciciosID(id[i])
        const urlImg = await Imagens(id[i])
        teste.innerHTML += `
        <div class= "imgExercicio"> 
        <img  src = "${urlImg}" > 
        <p> ${NomeExercicio.name } <button id="fav" > ♡ </button> </p>
       <p class = "desc"> ${NomeExercicio.target, NomeExercicio.secondaryMuscles} </p> 
       
       
       </div> `
       
    }
}

async function mostrarCarrocelCorpo() {

    const carrocel = document.getElementById("PartesCorpo")
    const partesCorpo = await MostrarPartCorpo()
    for (let i = 0; i < 10; i++) {
        carrocel.innerHTML += `<div class = "elementos" name="${partesCorpo[i]}" > <a href = ""  onclick = "MostrarPagExercPorParteCorpo()"> ${partesCorpo[i]} </a> </div>  `
        

    }
   


}

async function MostrarPagExercPorParteCorpo() {
    alert('teste')
}







mostrarCarrocelCorpo()
mostrarDestaques()