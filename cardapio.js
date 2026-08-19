let lanches = [
  { nome: "Hambúrguer Clássico", preco: 15.00 },
  { nome: "Cheeseburger", preco: 18.00 },
  { nome: "X-Bacon", preco: 20.00 },
  { nome: "Hot Dog", preco: 12.00 },
  { nome: "Batata Frita", preco: 10.00 },
  { nome: "Milkshake", preco: 14.00 }
];

const cardapioDiv = document.getElementById("cardapio");
const carrinhoUl = document.getElementById("carrinho");
const totalSpan = document.getElementById("total");
const historicoDiv = document.getElementById("historico");
const fidelidadeSpan = document.getElementById("fidelidade");

let carrinho = [];
let total = 0;

// Renderiza cardápio
function renderizarCardapio() {
  cardapioDiv.innerHTML = "";
  lanches.forEach((lanche, index) => {
    const div = document.createElement("div");
    div.className = "lanche";
    div.innerHTML = `
      <span>${lanche.nome}</span> 
      <span class="preco">R$ ${lanche.preco.toFixed(2)}</span>
    `;

    const botaoAdd = document.createElement("button");
    botaoAdd.textContent = "Adicionar";
    botaoAdd.onclick = () => adicionarAoCarrinho(index);

    const botaoExcluir = document.createElement("button");
    botaoExcluir.textContent = "Excluir Lanche";
    botaoExcluir.onclick = () => excluirLanche(index);

    div.appendChild(botaoAdd);
    div.appendChild(botaoExcluir);
    cardapioDiv.appendChild(div);
  });
}

function adicionarAoCarrinho(index) {
  const lanche = lanches[index];
  carrinho.push(lanche);
  atualizarCarrinho();
}

function removerDoCarrinho(index) {
  carrinho.splice(index, 1);
  atualizarCarrinho();
}

function atualizarCarrinho() {
  carrinhoUl.innerHTML = "";
  total = 0;

  carrinho.forEach((lanche, i) => {
    const li = document.createElement("li");
    li.textContent = `${lanche.nome} - R$ ${lanche.preco.toFixed(2)}`;

    const botaoRemover = document.createElement("button");
    botaoRemover.textContent = "Excluir";
    botaoRemover.onclick = () => removerDoCarrinho(i);

    li.appendChild(botaoRemover);
    carrinhoUl.appendChild(li);

    total += lanche.preco;
  });

  totalSpan.textContent = total.toFixed(2);
}

function finalizarPedido() {
  if (carrinho.length === 0) return alert("Carrinho vazio!");

  let brinde = "";
  if (carrinho.length >= 5) {
    brinde = "🎁 Você ganhou 1 lanche de brinde!";
  }

  const pedido = {
    itens: carrinho,
    total: total,
    data: new Date().toLocaleString(),
    brinde: brinde
  };

  salvarPedido(pedido);
  carregarHistorico();
  atualizarFidelidade();

  carrinho = [];
  atualizarCarrinho();
}

function salvarPedido(pedido) {
  let historico = JSON.parse(localStorage.getItem("historico")) || [];
  historico.push(pedido);
  localStorage.setItem("historico", JSON.stringify(historico));
}

function mostrarTicket(pedido, index) {
  const div = document.createElement("div");
  div.className = "ticket";
  div.innerHTML = `
    <h3>Ticket do Pedido</h3>
    <p>Data: ${pedido.data}</p>
    <ul>
      ${pedido.itens.map(item => `<li>${item.nome} - R$ ${item.preco.toFixed(2)}</li>`).join("")}
    </ul>
    <p><strong>Total: R$ ${pedido.total.toFixed(2)}</strong></p>
    <p>${pedido.brinde}</p>
  `;

  const botaoExcluir = document.createElement("button");
  botaoExcluir.textContent = "Excluir Ticket";
  botaoExcluir.onclick = () => excluirTicket(index);

  div.appendChild(botaoExcluir);
  historicoDiv.appendChild(div);
}

function atualizarFidelidade() {
  let pontos = parseInt(localStorage.getItem("fidelidade")) || 0;
  pontos++;
  localStorage.setItem("fidelidade", pontos);
  fidelidadeSpan.textContent = pontos;
}

function excluirTicket(index) {
  let historico = JSON.parse(localStorage.getItem("historico")) || [];
  historico.splice(index, 1);
  localStorage.setItem("historico", JSON.stringify(historico));
  carregarHistorico();
}

function excluirLanche(index) {
  lanches.splice(index, 1);
  renderizarCardapio();
}

function incluirLanche(nome, preco) {
  lanches.push({ nome, preco });
  renderizarCardapio();
}

function editarFidelidade(novoValor) {
  localStorage.setItem("fidelidade", novoValor);
  fidelidadeSpan.textContent = novoValor;
}

function editarFidelidadeManual() {
  const novoValor = parseInt(document.getElementById("editarFidelidadeInput").value);
  if (!isNaN(novoValor)) {
    editarFidelidade(novoValor);
  }
}

function carregarHistorico() {
  historicoDiv.innerHTML = "";
  const historico = JSON.parse(localStorage.getItem("historico")) || [];
  historico.forEach((pedido, i) => mostrarTicket(pedido, i));

  const pontos = parseInt(localStorage.getItem("fidelidade")) || 0;
  fidelidadeSpan.textContent = pontos;
}

// Formulário para incluir lanche
document.getElementById("formLanche").addEventListener("submit", function(e) {
  e.preventDefault();
  const nome = document.getElementById("nomeLanche").value;
  const preco = parseFloat(document.getElementById("precoLanche").value);

  incluirLanche(nome, preco);

  document.getElementById("nomeLanche").value = "";
  document.getElementById("precoLanche").value = "";
});

window.onload = () => {
  renderizarCardapio();
  carregarHistorico();
};
