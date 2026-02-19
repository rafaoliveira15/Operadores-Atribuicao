function executar(){

    let x = Number(document.getElementById("valorX").value);
    let sub = Number(document.getElementById("valorSub").value);

    let passo1 = " Valor inicial de x: " + x;
    let passo2 = " Valor que será subtraído: " + sub;
    let passo3 = " Operação: x -= " + sub;
    let equivalente = "   Equivalente a: x = " + x + " - " + sub;

    x -= sub;

    let passo4 = " Resultado final: x = " + x;

    document.getElementById("resultado").innerHTML =
        passo1 + "<br>" +
        passo2 + "<br>" +
        passo3 + "<br>" +
        equivalente + "<br>" +
        passo4;
}