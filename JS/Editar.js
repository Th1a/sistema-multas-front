let buscando = false;
let statusTimer = null;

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
  if (buscando) return;

  const campo = document.getElementById('identificador');
  const id = campo.value.trim();
  if (!id) {
    mostrarStatus('Informe o identificador!', 'erro');
    campo.focus();
    return;
  }

  buscando = true;
  campo.disabled = true;

  fetch(`${API}/multas/${encodeURIComponent(id)}`)
    .then(res => {
      if (res.status === 404) throw new Error('Processo não encontrado.');
      if (!res.ok) throw new Error('Erro ao consultar o servidor.');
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
      document.getElementById('r-data').textContent = multa.dataAtualizacao
        ? new Date(multa.dataAtualizacao).toLocaleString('pt-BR')
        : '—';
    })
    .catch((err) => {
      document.getElementById('resultado').classList.remove('visible');
      mostrarStatus(err.message || 'Falha de conexão com o servidor.', 'erro');
    })
    .finally(() => {
      buscando = false;
      campo.disabled = false;
      campo.focus();
      campo.select();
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

  clearTimeout(statusTimer);
  statusTimer = setTimeout(() => {
    el.className = 'status-msg';
  }, 4000);
}
