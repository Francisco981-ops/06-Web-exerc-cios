function calcularIMC() {
  let peso = parseFloat(document.getElementById("peso").value);
  let altura = parseFloat(document.getElementById("altura").value);

  let imc = peso / (altura * altura);
  let situacao = "";

  if (imc < 20) situacao = "Abaixo do peso";
  else if (imc < 25) situacao = "Normal";
  else if (imc < 30) situacao = "Sobrepeso";
  else if (imc < 35) situacao = "Obesidade I";
  else if (imc < 40) situacao = "Obesidade II";
  else situacao = "Obesidade III";

  document.getElementById("resultadoIMC").innerText =
    `IMC: ${imc.toFixed(2)} - ${situacao}`;
}