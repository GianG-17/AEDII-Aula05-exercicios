const tamanhoVetor = 10

function inserirNoInicio(vetor, novoPaciente) {
    let movimentos = 0
    for (let i = tamanhoVetor-2; i >= 0; i--) {
        vetor[i + 1] = vetor[i]
        movimentos++
    }
    vetor[0] = novoPaciente
    return {vetor, movimentos}
}

function removerDaPosicao(vetor, indice) {
    let movimentos = 0
    for (let i = indice; i < tamanhoVetor - 1; i++) {
        vetor[i] = vetor[i + 1]
        movimentos++
    }
    vetor[tamanhoVetor - 1] = null
    return {vetor, movimentos}
}

let vetor = new Array(10).fill(null)
vetor[0] = "Rafael"
vetor[1] = "Henrique"
vetor[2] = "João"

console.log("Vetor inicial:", vetor)

let resultado = inserirNoInicio(vetor, "Bruno")
console.log("Vetor após inserção:", resultado.vetor)
console.log("Movimentos para inserir no início:", resultado.movimentos)

vetor[4] = "Gustavo"
console.log("Movimentos para inserir no final: 0")
console.log("Vetor final:", vetor)

let remover = removerDaPosicao(vetor, 1)
console.log("Vetor após remoção do índice 1:", remover.vetor)
console.log("Movimentos para remover:", remover.movimentos)