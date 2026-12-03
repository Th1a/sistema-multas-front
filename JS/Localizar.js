let buscando = false;

// Chama "acao" quando apertar Enter no campo (em textarea, só com Ctrl+Enter)
function aoApertarEnter(id, acao) {
  const campo = document.getElementById(id);
  if (!campo) return;
  campo.addEventListener('keydown', (e) => {
    if (e.key !== 'Enter' || e.repeat) return;
    if (campo.tagName === 'TEXTAREA' && !e.ctrlKey) return;
    e.preventDefault();
    acao();
  });
}

function localizar() {
  if (buscando) return; // ignora Enter enquanto a busca anterior não terminou

  const campo = document.getElementById('identificador');
  const id = campo.value.trim();
  if (!id) {
    mostrarStatus('Informe o identificador!', 'erro');
    campo.focus();
    return;
  }

  buscando = true;

  fetch(`${API}/multas/${id}`)
    .then(res => {
      if (!res.ok) throw new Error();
      return res.json();
    })
    .then(multa => {
      document.getElementById('resultado').classList.add('visible');
      document.getElementById('r-identificador').textContent = multa.identificador || '—';
      document.getElementById('r-localAtual').textContent = multa.localAtual || '—';
      document.getElementById('r-localAnterior').textContent = multa.localAnterior || '—';
      document.getElementById('r-observacao').textContent = multa.observacao || '—';
      document.getElementById('r-caixa').textContent = multa.caixa ? multa.caixa.nome : 'Sem caixa';
      document.getElementById('r-status').textContent = multa.statusProcesso ? multa.statusProcesso.identificador : '—';
      document.getElementById('r-data').textContent = multa.dataAtualizacao ? new Date(multa.dataAtualizacao).toLocaleString('pt-BR') : '—';
    })
    .catch(() => {
      // esconde o resultado anterior pra não confundir com os dados de outra multa
      document.getElementById('resultado').classList.remove('visible');
      mostrarStatus('Processo não encontrado.', 'erro');
    })
    .finally(() => {
      buscando = false;
      campo.focus();
      campo.select(); // já deixa o texto selecionado: é só digitar o próximo
    });
}

document.addEventListener('DOMContentLoaded', () => {
  aoApertarEnter('identificador', localizar);
  const campo = document.getElementById('identificador');
  if (campo) campo.focus();
});

function mostrarStatus(msg, tipo) {
  const el = document.getElementById('statusMsg');
  el.textContent = msg;
  el.className = 'status-msg ' + tipo;
  setTimeout(() => el.className = 'status-msg', 4000);
}
