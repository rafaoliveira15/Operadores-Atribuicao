function executar() {

    let x = Number(document.getElementById("valorX").value);
    let div = Number(document.getElementById("valorDiv").value);

    let passo1 = " Valor inicial de x: " + x;
    let passo2 = " Valor divisor: " + div;
    let passo3 = " Operação: x /= " + div;
    let equivalente = "   Equivalente a: x = " + x + " / " + div;

    x /= div;

    let passo4 = " Resultado final: x = " + x;

    document.getElementById("resultado").innerHTML =
        passo1 + "<br>" +
        passo2 + "<br>" +
        passo3 + "<br>" +
        equivalente + "<br>" +
        passo4;
}
