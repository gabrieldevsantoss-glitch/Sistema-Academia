import { ListarExercicios } from "./sistema.js";

import {
    listarTreinos,
    adicionarTreino,
    excluirTreino,
    editarTreino,
    alterarDiaTreino,
    adicionarExercicio,
    removerExercicio
} from "./storage.js";

const btnCriarTreino = document.getElementById("btnCriarTreino");
const cardsTreinos = document.getElementById("cardsTreinos");
const diasCalendario = document.querySelectorAll(".calendario-grid article");
const modalCriarTreino = document.getElementById("modalCriarTreino");
const tituloModalTreino = document.getElementById("tituloModalTreino");
const fecharModalCriarTreino = document.getElementById("fecharModalCriarTreino");
const nomeTreino = document.getElementById("nomeTreino");
const descricaoTreino = document.getElementById("descricaoTreino");
const salvarNovoTreino = document.getElementById("salvarNovoTreino");
const modalExercicios = document.getElementById("modalExercicios");
const fecharModalExercicios = document.getElementById("fecharModalExercicios");
const pesquisaExercicio = document.getElementById("pesquisaExercicio");
const listaModalExercicios = document.getElementById("listaModalExercicios");
const filtroParteCorpo = document.getElementById("filtroParteCorpo");
const filtroEquipamento = document.getElementById("filtroEquipamento");

let exerciciosApi = [];
let treinoSelecionadoId = null;
let treinoEditandoId = null;

function atualizarCalendario() {
    diasCalendario.forEach(card => {
        card.querySelector("p").textContent = "Descanso";
    });

    listarTreinos().forEach(treino => {
        if (!treino.dia) return;

        diasCalendario.forEach(card => {
            const dia = card.querySelector("h3").textContent;

            if (dia === treino.dia) {
                card.querySelector("p").textContent = treino.nome;
            }
        });
    });
}

function renderizarTreinos() {
    const treinos = listarTreinos();

    cardsTreinos.innerHTML = "";

    if (treinos.length === 0) {
        cardsTreinos.innerHTML = `<p class="sem-treinos">Nenhum treino criado ainda.</p>`;
        return;
    }

    treinos.forEach(treino => {
        const card = document.createElement("article");
        card.classList.add("treino-card");

        card.innerHTML = `
            <div class="icone-treino">
                <img src="../assets/halter.png" alt="">
            </div>

            <div class="conteudo-treino">
                <h3>${treino.nome}</h3>
                <p>${treino.descricao || "Sem descrição"}</p>

                <label class="sr-only">Dia do treino</label>
                <select class="select-dia">
                    <option value="">Escolha o dia</option>
                    <option value="Segunda" ${treino.dia === "Segunda" ? "selected" : ""}>Segunda</option>
                    <option value="Terça" ${treino.dia === "Terça" ? "selected" : ""}>Terça</option>
                    <option value="Quarta" ${treino.dia === "Quarta" ? "selected" : ""}>Quarta</option>
                    <option value="Quinta" ${treino.dia === "Quinta" ? "selected" : ""}>Quinta</option>
                    <option value="Sexta" ${treino.dia === "Sexta" ? "selected" : ""}>Sexta</option>
                </select>

                <button type="button" class="btn-add-exercicio">Adicionar exercício</button>

                <ul class="lista-exercicios"></ul>
            </div>

            <div class="acoes-treino">
                <button type="button" class="btn-editar">editar</button>
                <button type="button" class="btn-excluir">excluir</button>
            </div>
        `;

        const selectDia = card.querySelector(".select-dia");
        const btnAddExercicio = card.querySelector(".btn-add-exercicio");
        const btnExcluir = card.querySelector(".btn-excluir");
        const btnEditar = card.querySelector(".btn-editar");
        const listaExercicios = card.querySelector(".lista-exercicios");

        selectDia.addEventListener("change", () => {
            alterarDiaTreino(treino.id, selectDia.value);
            renderizarTreinos();
            atualizarCalendario();
        });

        btnAddExercicio.addEventListener("click", () => {
            treinoSelecionadoId = treino.id;
            abrirModalExercicios();
        });

        btnEditar.addEventListener("click", () => {
            abrirModalEditarTreino(treino);
        });

        btnExcluir.addEventListener("click", () => {
            excluirTreino(treino.id);
            renderizarTreinos();
            atualizarCalendario();
        });

        if (treino.exercicios && treino.exercicios.length > 0) {
            treino.exercicios.forEach(exercicio => {
                const item = document.createElement("li");

                item.innerHTML = `
                    <span>${exercicio.nome}</span>
                    <button type="button" class="btn-remover-exercicio">remover</button>
                `;

                item.querySelector("button").addEventListener("click", () => {
                    removerExercicio(treino.id, exercicio.id);
                    renderizarTreinos();
                });

                listaExercicios.appendChild(item);
            });
        }

        cardsTreinos.appendChild(card);
    });
}

function abrirModalCriarTreino() {
    treinoEditandoId = null;
    tituloModalTreino.textContent = "Criar treino";
    salvarNovoTreino.textContent = "Salvar treino";
    nomeTreino.value = "";
    descricaoTreino.value = "";
    modalCriarTreino.classList.add("ativo");
    nomeTreino.focus();
}

function abrirModalEditarTreino(treino) {
    treinoEditandoId = treino.id;
    tituloModalTreino.textContent = "Editar treino";
    salvarNovoTreino.textContent = "Salvar alterações";
    nomeTreino.value = treino.nome;
    descricaoTreino.value = treino.descricao || "";
    modalCriarTreino.classList.add("ativo");
    nomeTreino.focus();
}

function fecharModalTreino() {
    modalCriarTreino.classList.remove("ativo");
    treinoEditandoId = null;
}

function salvarTreinoPeloModal() {
    const nome = nomeTreino.value.trim();
    const descricao = descricaoTreino.value.trim();

    if (!nome) {
        nomeTreino.focus();
        return;
    }

    if (treinoEditandoId) {
        editarTreino(treinoEditandoId, { nome, descricao });
    } else {
        adicionarTreino(nome, descricao, [], "");
    }

    fecharModalTreino();
    renderizarTreinos();
    atualizarCalendario();
}

async function carregarExerciciosApi() {
    exerciciosApi = await ListarExercicios(50);

    if (!exerciciosApi) {
        exerciciosApi = [];
    }

    preencherFiltrosModal();
}

function preencherFiltrosModal() {
    const partesCorpo = [...new Set(exerciciosApi.map(ex => ex.bodyPart))];
    const equipamentos = [...new Set(exerciciosApi.map(ex => ex.equipment))];

    filtroParteCorpo.innerHTML = `<option value="">Todas as partes do corpo</option>`;
    filtroEquipamento.innerHTML = `<option value="">Todos os equipamentos</option>`;

    partesCorpo.forEach(parte => {
        const option = document.createElement("option");
        option.value = parte;
        option.textContent = parte;
        filtroParteCorpo.appendChild(option);
    });

    equipamentos.forEach(equipamento => {
        const option = document.createElement("option");
        option.value = equipamento;
        option.textContent = equipamento;
        filtroEquipamento.appendChild(option);
    });
}
function abrirModalExercicios() {
    pesquisaExercicio.value = "";
    modalExercicios.classList.add("ativo");
    mostrarExerciciosModal(exerciciosApi);
}

function fecharModalListaExercicios() {
    modalExercicios.classList.remove("ativo");
    treinoSelecionadoId = null;
}

function mostrarExerciciosModal(lista) {
    listaModalExercicios.innerHTML = "";

    if (!lista || lista.length === 0) {
        listaModalExercicios.innerHTML = `<p class="sem-treinos">Nenhum exercício encontrado.</p>`;
        return;
    }

    lista.forEach(exercicio => {
        const item = document.createElement("article");
        item.classList.add("item-exercicio-modal");

        item.innerHTML = `
            <div>
                <h3>${exercicio.name}</h3>
                <p>${exercicio.bodyPart} • ${exercicio.equipment}</p>
            </div>
            <button type="button">Adicionar</button>
        `;

        item.querySelector("button").addEventListener("click", () => {
            adicionarExercicioAoTreino(exercicio);
        });

        listaModalExercicios.appendChild(item);
    });
}

function adicionarExercicioAoTreino(exercicio) {
    if (!treinoSelecionadoId) return;

    adicionarExercicio(treinoSelecionadoId, {
        id: exercicio.id,
        nome: exercicio.name,
        parteCorpo: exercicio.bodyPart,
        equipamento: exercicio.equipment
    });

    renderizarTreinos();
    fecharModalListaExercicios();
}

function configurarEventos() {
    btnCriarTreino.addEventListener("click", abrirModalCriarTreino);
    salvarNovoTreino.addEventListener("click", salvarTreinoPeloModal);
    fecharModalCriarTreino.addEventListener("click", fecharModalTreino);
    fecharModalExercicios.addEventListener("click", fecharModalListaExercicios);

    modalCriarTreino.addEventListener("click", event => {
        if (event.target === modalCriarTreino) {
            fecharModalTreino();
        }
    });

    modalExercicios.addEventListener("click", event => {
        if (event.target === modalExercicios) {
            fecharModalListaExercicios();
        }
    });
}
function filtrarExerciciosModal() {
    const texto = pesquisaExercicio.value.toLowerCase();
    const parte = filtroParteCorpo.value;
    const equipamento = filtroEquipamento.value;

    const filtrados = exerciciosApi.filter(exercicio => {
        const nomeBate = exercicio.name.toLowerCase().includes(texto) ||
            exercicio.bodyPart.toLowerCase().includes(texto) ||
            exercicio.equipment.toLowerCase().includes(texto);

        return nomeBate
    });

    mostrarExerciciosModal(filtrados);
}

pesquisaExercicio.addEventListener("input", filtrarExerciciosModal);
filtroParteCorpo.addEventListener("change", filtrarExerciciosModal);
filtroEquipamento.addEventListener("change", filtrarExerciciosModal);

configurarEventos();
renderizarTreinos();
atualizarCalendario();
carregarExerciciosApi();
