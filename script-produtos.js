function buscarProduto() {
  let codigo = parseInt(document.getElementById("codigoProduto").value);

  let produtos = {
    1: "Sapato - R$ 99,99",
    2: "Bolsa - R$ 103,89",
    3: "Camisa - R$ 49,98",
    4: "Calça - R$ 89,72",
    5: "Blusa - R$ 97,35"
  };

  document.getElementById("resultadoProduto").innerText =
    produtos[codigo] || "Produto não encontrado";
}