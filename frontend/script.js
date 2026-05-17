const form = document.getElementById("formProduto");
const mensagem = document.getElementById("mensagem");
const listaProdutos = document.getElementById("listaProdutos");

const API_URL = "http://127.0.0.1:8000/carros";

form.addEventListener("submit", async function(event) {
  event.preventDefault();

  const carro = {
    marca: document.getElementById("marca").value,
    modelo: document.getElementById("modelo").value,
    ano: parseInt(document.getElementById("ano").value),
    preco: parseFloat(document.getElementById("preco").value)
  };

  try {

    const resposta = await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(carro)
    });

    const dados = await resposta.json();

    mensagem.textContent = dados.mensagem;
    mensagem.style.color = "#4ade80";

    form.reset();

    carregarCarros();

  } catch (erro) {

    mensagem.textContent = "Erro ao cadastrar carro.";
    mensagem.style.color = "red";

    console.error(erro);
  }
});

async function carregarCarros() {

  try {

    const resposta = await fetch(API_URL);
    const carros = await resposta.json();

    listaProdutos.innerHTML = "";

    carros.forEach(carro => {

      const linha = `
        <tr>
          <td>${carro.id}</td>
          <td>${carro.marca}</td>
          <td>${carro.modelo}</td>
          <td>${carro.ano}</td>
          <td>R$ ${Number(carro.preco).toLocaleString("pt-BR")}</td>
        </tr>
      `;

      listaProdutos.innerHTML += linha;

    });

  } catch (erro) {

    console.error("Erro ao carregar carros:", erro);

  }
}

carregarCarros();