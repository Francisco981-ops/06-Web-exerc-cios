function calcularSalario() {
  let codigo = parseInt(document.getElementById("codigoFuncionario").value);
  let horas = parseFloat(document.getElementById("horas").value);

  let funcionarios = {
    1: { nome: "Ana", valor: 45.78 },
    2: { nome: "Bruna", valor: 60.00 },
    3: { nome: "Carlos", valor: 38.99 },
    4: { nome: "Diogo", valor: 45.78 },
    5: { nome: "Ester", valor: 45.78 }
  };

  let f = funcionarios[codigo];

  if (!f) {
    document.getElementById("resultadoSalario").innerText =
      "Funcionário não encontrado";
    return;
  }

  let salario = horas * f.valor;

  document.getElementById("resultadoSalario").innerText =
    `${f.nome} - Salário: R$ ${salario.toFixed(2)}`;
}