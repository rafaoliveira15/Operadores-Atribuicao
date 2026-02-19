function executar(){

    let x = Number(document.getElementById("valorX").value);
    let soma = Number(document.getElementById("valorSoma").value);

    let passo1 = "Valor inicial de X: " + x;
    let passo2 = "Valor que será somado: " + soma;
    let passo3 = "Operação: x += " + soma;
    let equivalente = "Equivalente a: x = " + x + "x" + soma;

    x += soma;

    let passo4 = "O resultado final é: x = " + x;

    document.getElementById("resultado").innerHTML =
       passo1 + "<br>" +
       passo2 + "<br>" +
       passo3 + "<br>" +
       equivalente + "<br>" +
       passo4;
}