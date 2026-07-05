import { BuscarEquipamentos, BuscarPorEquipamento, Imagens } from './sistema.js';


const sectionEquipamentos = document.getElementById('equipamentos');

function formatarNome(texto) {
    return String(texto || '')
        .replace(/-/g, ' ')
        .replace(/\b\w/g, letra => letra.toUpperCase());
}

function criarCardExercicio(exercicio, img) {
    const card = document.createElement('div');
    card.className = 'card';

    card.innerHTML = `
        <img src="${img || '../assets/aparelho.png'}" alt="${formatarNome(exercicio.name)}">
        <h3>${formatarNome(exercicio.name)}</h3>
        <p>${formatarNome(exercicio.target)}</p>
        <p>${exercicio.secondaryMuscles ? exercicio.secondaryMuscles.join(', ') : 'Sem músculos secundários'}</p>
    `;

    return card;
}

async function montarCards(listaExercicios, container) {
    container.innerHTML = '';

    if (!listaExercicios || listaExercicios.length === 0) {
        container.innerHTML = '<p class="mensagem-carregando">Nenhum exercício encontrado.</p>';
        return;
    }

    for (const exercicio of listaExercicios) {
        const img = await Imagens(exercicio.id);
        const card = criarCardExercicio(exercicio, img);
        container.appendChild(card);
    }
}


async function construirCategoria(equipamento) {
    const areaCategoria = document.createElement('section');
    areaCategoria.className = 'categoria-equipamento';

    areaCategoria.innerHTML = `
        <div class="cabecalho-categoria">
            <div>
                <h1>${formatarNome(equipamento)}</h1>
                <p>Exercícios usando ${formatarNome(equipamento)}</p>
            </div>
        </div>
        <div class="categoria">
            <div class="cadaCategoria"></div>
        </div>
    `;

    const containerCards = areaCategoria.querySelector('.cadaCategoria');

    containerCards.innerHTML = '<p class="mensagem-carregando">Carregando...</p>';

    const exercicios = await BuscarPorEquipamento(equipamento, 5);
    await montarCards(exercicios || [], containerCards);


    sectionEquipamentos.appendChild(areaCategoria);
}

async function renderizarEquipamentos() {
    sectionEquipamentos.innerHTML = '<p class="mensagem-carregando">Carregando equipamentos...</p>';

    const equipamentos = await BuscarEquipamentos();

    if (!equipamentos || equipamentos.length === 0) {
        sectionEquipamentos.innerHTML = '<p class="mensagem-carregando">Não foi possível carregar os equipamentos.</p>';
        return;
    }

    sectionEquipamentos.innerHTML = '';

    for (const equipamento of equipamentos.slice(0, 8)) {
        await construirCategoria(equipamento);
    }
}

renderizarEquipamentos();
