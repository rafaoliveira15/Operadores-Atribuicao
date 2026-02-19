function executar() {

    let x = Number(document.getElementById("valorX").value);
    let mult = Number(document.getElementById("valorMult").value);

    let passo1 = " Valor inicial de x: " + x;
    let passo2 = " Valor multiplicador: " + mult;
    let passo3 = " Operação: x *= " + mult;
    let equivalente = "   Equivalente a: x = " + x + " * " + mult;

    x *= mult;

    let passo4 = " Resultado final: x = " + x;

    document.getElementById("resultado").innerHTML =
        passo1 + "<br>" +
        passo2 + "<br>" +
        passo3 + "<br>" +
        equivalente + "<br>" +
        passo4;
}
