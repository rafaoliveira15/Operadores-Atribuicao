function executar(){

    let entrada = document.getElementById("valorX").value;

    let x;
    
    let passo1 = "O usuário digitou: " + entrada;
    x = Number(entrada);

    let passo2 = "O valor foi convertido para número.";

    let passo3 = "x recebeu o valor: " + x;

    let passo4 = "Resultado final: x = " + x;

    document.getElementById("resultado").innerHTML =
       passo1 + "<br>" +
       passo2 + "<br>" +
       passo3 + "<br>" +
       passo4;
}