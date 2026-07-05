
import { Imagens , PartesCorpo , BuscarExerciciosID } from "./sistema.js";
import { listarTreinos } from "./storage.js";




async function mostrarDestaques() { 
    const teste = document.getElementById('listaExercicio')

    const id = ["0004", "0210", "0095", "0027", "0167", "0009"] 
    for (let i = 1; i < 6; i++) {
        const NomeExercicio = await BuscarExerciciosID(id[i])
        const urlImg = await Imagens(id[i])
        teste.innerHTML += `
        <div class= "imgExercicio" onclick = AbrirModalInfoExercicios("${id[i]}")> 
        <img  src = "${urlImg}" id= "infoExercicio"  > 
        <p> ${NomeExercicio.name } </p>
       <p class = "desc"> ${NomeExercicio.target, NomeExercicio.secondaryMuscles} </p> 
       </div> `
       
    }
}


export default window.AbrirModalInfoExercicios = async function (id){
    const divModal = document.getElementById("modal")
    const Exercicio = await BuscarExerciciosID(id)
    const img = await Imagens(id)  
   


    divModal.style.display = "flex"
    divModal.innerHTML =  `
    <div class="modal-conteudo-exercicio">
        <button class="btn-fechar-modal" onclick = "document.getElementById('modal').style.display = 'none'" > x </button> 
        <h2> ${Exercicio.name} </h2>
        <img src = "${img}"> 
        <p> Parte do corpo: ${Exercicio.bodyPart}</p>
        <p>Músculo alvo: ${Exercicio.target}</p>
        <p>Músculos secundários: ${Exercicio.secondaryMuscles.join(', ')}</p>
        <p>Equipamento: ${Exercicio.equipment}</p>
        <p>Dificuldade: ${Exercicio.difficulty}</p>
        <p>Descrição: ${Exercicio.description} </p>
        <div class="acoes-modal-exercicio">

    </div>
    `
   
}


function mostrarTreinos() {
    const area = document.getElementById("areaMeusTreinos");
    if (!area) return;

    const treinos = listarTreinos();

    if (treinos.length === 0) {
        area.innerHTML = `<h1 id='semTreino'> nenhum treino encontrado </h1>`;
        return;
    }

    area.innerHTML = "";
    treinos.slice(0, 3).forEach(treino => {
    const card = document.createElement("div");
        card.classList.add("card-treino-home");
        card.innerHTML = `
            <h2>${treino.nome}</h2>
            <h3>${treino.descricao || "Sem descrição"}</h3>
            <p class="dia-treino-home">${treino.dia ? "Dia: " + treino.dia : "Sem dia definido"}</p>
        `;

        card.addEventListener("click", () => {
            window.location.href = "treinos.html";
        });

        area.appendChild(card);

    });
}

mostrarTreinos()

mostrarDestaques()