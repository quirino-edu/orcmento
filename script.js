const saldo = document.getElementById('saldo');
const dinheiroReceita = document.getElementById('dinheiro-receita');
const dinheiroDespesa = document.getElementById('dinheiro-despesa');
const lista = document.getElementById('lista');
const form = document.getElementById('form');
const texto = document.getElementById('texto');
const valor = document.getElementById('valor');
const btnReceita = document.getElementById('btn-receita');
const btnDespesa = document.getElementById('btn-despesa');

let transacoes = [];

// Função para gerar um ID único para cada transação
function gerarID() {
  return Math.floor(Math.random() * 100000000);
}

// Adicionar transação
function adicionarTransacao(e, tipo) {
  // Se for chamado como handler de submit, previne comportamento padrão
  if (e && typeof e.preventDefault === 'function') e.preventDefault();

  const descricao = texto.value.trim();
  const valorRaw = valor.value.trim();

  if (descricao === '' || valorRaw === '') {
    alert('Por favor, adicione uma descrição e um valor.');
    return;
  }

  let valorNumero = Number(valorRaw);
  if (isNaN(valorNumero)) {
    alert('Valor inválido. Use apenas números, ex: 500 ou -200');
    return;
  }

  // Força o sinal conforme o botão clicado (se informado).
  if (tipo === 'despesa' && valorNumero > 0) valorNumero = -valorNumero;
  if (tipo === 'receita' && valorNumero < 0) valorNumero = -valorNumero;

  const transacao = {
    id: gerarID(),
    texto: descricao,
    valor: valorNumero,
  };

  transacoes.push(transacao);
  adicionarTransacaoDOM(transacao);
  atualizarValores();
  texto.value = '';
  valor.value = '';
}

// Adicionar transações ao DOM (histórico)
function adicionarTransacaoDOM(transacao) {
  const sinal = transacao.valor < 0 ? 'menos' : 'mais';

  const item = document.createElement('li');
  const textoItem = document.createElement('span');
  const valorItem = document.createElement('span');
  const botaoRemover = document.createElement('button');

  item.classList.add(sinal);

  textoItem.textContent = transacao.texto;
  valorItem.textContent = `${sinal === 'menos' ? '-' : '+'}R$${Math.abs(transacao.valor).toFixed(2)}`;

  botaoRemover.type = 'button';
  botaoRemover.className = 'delete-btn';
  botaoRemover.textContent = 'x';
  botaoRemover.setAttribute('aria-label', `Remover transação ${transacao.texto}`);
  botaoRemover.addEventListener('click', () => removerTransacao(transacao.id));

  item.append(textoItem, valorItem, botaoRemover);
  lista.appendChild(item);
}

// Atualizar o saldo, receitas e despesas
function atualizarValores() {
  const valoresTransacoes = transacoes.map(transacao => transacao.valor);

  const total = valoresTransacoes.reduce((acc, item) => (acc += item), 0).toFixed(2);

  const receita = valoresTransacoes
    .filter(item => item > 0)
    .reduce((acc, item) => (acc += item), 0)
    .toFixed(2);

  const despesa = (
    valoresTransacoes.filter(item => item < 0).reduce((acc, item) => (acc += item), 0) *
    -1
  ).toFixed(2);

  saldo.innerText = `R$${total}`;
  dinheiroReceita.innerText = `R$${receita}`;
  dinheiroDespesa.innerText = `R$${despesa}`;
}

// Remover transação por ID
function removerTransacao(id) {
  transacoes = transacoes.filter(transacao => transacao.id !== id);
  iniciar();
}

// Inicializar o app
function iniciar() {
  lista.innerHTML = '';
  transacoes.forEach(adicionarTransacaoDOM);
  atualizarValores();
}

iniciar();

// Adicionar evento de submit ao formulário
form.addEventListener('submit', adicionarTransacao);

// Se o usuário clicar nos botões "Adicionar Receita" ou "Adicionar Despesa",
// chamamos a mesma função passando o tipo para ajustar o sinal do valor.
if (btnReceita) btnReceita.addEventListener('click', () => adicionarTransacao(null, 'receita'));
if (btnDespesa) btnDespesa.addEventListener('click', () => adicionarTransacao(null, 'despesa'));