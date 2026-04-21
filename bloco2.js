const tamanhoVetor = 24
const temperaturas = [18, 17, 16, 15, 15, 14, 14, 16, 18, 21, 23, 26, 28, 30, 31, 31, 30, 28, 26, 24, 23, 21, 20, 19]
const horas = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24]

function acessoDireto(temperaturas, hora) {
    return temperaturas[hora - 1]
}

function existeTemperatura(vetor, valorBuscado, tamanhoVetor) {
    for (let i = 0; i < tamanhoVetor; i++) {
        if (vetor[i] === valorBuscado) {
            return i
        }
    }
    return -1
}

console.log("Hora 1:", acessoDireto(temperaturas, 1))
console.log("Hora 10:", acessoDireto(temperaturas, 10))
console.log("Hora 24:", acessoDireto(temperaturas, 24))
console.log("Buscar 31:", existeTemperatura(temperaturas, 31, tamanhoVetor))
console.log("Buscar 99:", existeTemperatura(temperaturas, 99, tamanhoVetor))