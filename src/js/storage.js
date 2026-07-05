const CHAVE = "treinos";

export function listarTreinos() {
    return JSON.parse(localStorage.getItem(CHAVE)) || [];
}

export function salvarTreinos(treinos) {
    localStorage.setItem(CHAVE, JSON.stringify(treinos));
}

export function adicionarTreino(nome, descricao = "", exercicios = [], dia = "") {
    const treinos = listarTreinos();

    treinos.push({
        id: Date.now(),
        nome,
        descricao,
        exercicios,
        dia
    });

    salvarTreinos(treinos);
}

export function buscarTreino(id) {
    return listarTreinos().find(t => t.id == id);
}

export function excluirTreino(id) {
    const treinos = listarTreinos().filter(t => t.id != id);
    salvarTreinos(treinos);
}

export function editarTreino(id, novoTreino) {
    const treinos = listarTreinos();

    const indice = treinos.findIndex(t => t.id == id);

    if (indice !== -1) {
        treinos[indice] = {
            ...treinos[indice],
            ...novoTreino
        };

        salvarTreinos(treinos);
    }
}

export function alterarDiaTreino(id, dia) {
    const treinos = listarTreinos();

    const treino = treinos.find(t => t.id == id);

    if (!treino) return;

    treino.dia = dia;

    salvarTreinos(treinos);
}
export function adicionarExercicio(idTreino, exercicio) {
    const treinos = listarTreinos();

    const treino = treinos.find(t => t.id == idTreino);

    if (!treino) return;

    if (!treino.exercicios) {
        treino.exercicios = [];
    }

    treino.exercicios.push(exercicio);

    salvarTreinos(treinos);
}

export function removerExercicio(idTreino, idExercicio) {
    const treinos = listarTreinos();

    const treino = treinos.find(t => t.id == idTreino);

    if (!treino) return;

    treino.exercicios = treino.exercicios.filter(e => e.id != idExercicio);

    salvarTreinos(treinos);
}