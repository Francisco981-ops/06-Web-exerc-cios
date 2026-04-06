function calcularFuncao() {
  let x = parseFloat(document.getElementById("valorFuncao").value);

  let resultado = x * 2 + 3; // você pode mudar se tiver a função correta

  document.getElementById("resultadoFuncao").innerText =
    "Resultado: " + resultado;
}