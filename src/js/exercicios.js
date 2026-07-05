import { PartesCorpo, Imagens, BuscarPorParteDoCorpo,BuscarExerciciosID } from './sistema.js'
import AbrirModalInfoExercicios from './main.js'

const sectionExercicios = document.getElementById('exercicios')
 
async function ConstruirCardsExercicios(nome, limite) {
    const quantidade = limite
    let BuscarPelaParteDoCorpo = await BuscarPorParteDoCorpo(nome, quantidade)
    sectionExercicios.innerHTML += `
    <h1>${nome}</h1>
    <a id="verTodos${nome}" class="verTodosExercicios">ver todos ==></a>
        <div class="categoria">
        <div id="imgExercicios${nome}" class = 'cadaCategoria'></div>
        </div>
    `
    const mostrarImgs = document.getElementById(`imgExercicios${nome}`)

    for (let j of BuscarPelaParteDoCorpo) {
        const img = await Imagens(j.id)

        if (!img) {
            continue
        }

        mostrarImgs.innerHTML += `
            <div class = 'card'>
                <img src="${img}" onclick = AbrirModalInfoExercicios(${j.id}) >
                <h3>${j.name}</h3>
                <p> ${j.secondaryMuscles} </p>
                <p>  ${j.target}  </p>
            </div>    
        `
    }
}


async function RenderizarImagens() {

    const NomeParteCorpo = await PartesCorpo()
    for (let i in NomeParteCorpo) {
        await ConstruirCardsExercicios(NomeParteCorpo[i], 5)
        
    }

    for (let i in NomeParteCorpo) {
        let VerTudo = document.getElementById(`verTodos${NomeParteCorpo[i]}`)
        VerTudo.onclick = async function () {



            let BuscarPelaParteDoCorpo = await BuscarPorParteDoCorpo(NomeParteCorpo[i], 10)
            sectionExercicios.innerHTML = `
            <h1>${NomeParteCorpo[i]}</h1>
        <div class = "MostraTodos" >
            <button id="VoltarExercicios"> X </button>
            <div id="imgTodosExercicios${NomeParteCorpo[i]}" class="TodosDaCategoria"></div>
        </div>
    `
            const mostrarImgs = document.getElementById(`imgTodosExercicios${NomeParteCorpo[i]}`)

            for (let j of BuscarPelaParteDoCorpo) {
                const img = await Imagens(j.id)
                if (!img) {
                    continue
                }

                mostrarImgs.innerHTML += `
            <div class="cardTodos">
                <img src="${img}">
                <h3>${j.name}</h3>
                <p> ${j.secondaryMuscles} </p>
                <p>  ${j.target}  </p>
            </div>
        `
            }

            const VoltaPagExercicios = document.getElementById('VoltarExercicios')
            VoltaPagExercicios.onclick = async function () {

                sectionExercicios.innerHTML = ''
                for (let i in NomeParteCorpo) {
                    await ConstruirCardsExercicios(NomeParteCorpo[i], 5)
                }
            }



        }
    }

}


RenderizarImagens()

