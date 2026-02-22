function calcularIMC(){
    
    //Entrada

    let peso = parseFloat(document.getElementById("peso").value);
    let altura = parseFloat(document.getElementById("altura").value);

    //Processamento

    let valorIMC = peso / (altura * altura);

    let classificacao;

    if (valorIMC > 24.9) {
         classificacao = "Classificação: Sobrepeso";

    } else if (valorIMC >= 18.5 && valorIMC <= 24.9) {
         classificacao = "Classificação: Normal";

    } else if (valorIMC < 18.5) {
         classificacao = "Classificação: Abaixo do peso";
    }


    //Saída

    document.getElementById("resultado").textContent = valorIMC.toFixed(1);
    document.getElementById("classificacao").textContent = classificacao;

}