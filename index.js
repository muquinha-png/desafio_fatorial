let numero = 5;
let fatorial = 1;

// PASSO 4: Verifica se o número é inteiro e positivo (maior ou igual a 0)
if (Number.isInteger(numero) && numero >= 0) {
    for (let i = 1; i <= numero; i++) {
        fatorial = fatorial * i;
    }
    console.log("O fatorial de " + numero + " é: " + fatorial);
} else {
    console.log("Por favor, digite um número inteiro e positivo.");
}