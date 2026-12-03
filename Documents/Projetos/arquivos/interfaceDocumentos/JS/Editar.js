let buscando = false;
let processoAtualId = null;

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

function mostrarStatus(elementId, msg, tipo) {
  const el = document.getElementById(elementId);
  if (!el) return;
  el.textContent = msg;
  el.className = 'status-msg ' + tipo;
  clearTimeout(el._timer);
  el._timer = setTimeout(() => {
    el.className = 'status-msg';
  }, 4000);
}

function localizar() {
  if (buscando) return;

  const campo = document.getElementById('identificador');
  const formCard = document.getElementById('formCard');
  const id = campo.value.trim();

  if (!id) {
    mostrarStatus('statusBusca', 'Informe o identificador!', 'erro');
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
      processoAtualId = multa.identificador || id;

      // Exibe o card de edição
      formCard.classList.add('visible');

      // Preenche os inputs com .value (em vez de .textContent)
      document.getElementById('localAtual').value = multa.localAtual || '';
      document.getElementById('localAnterior').value = multa.localAnterior || '';
      document.getElementById('observacao').value = multa.observacao || '';
      
      // Mantém "-- Manter status atual --" selecionado por padrão (ou selecione o ID se preferir)
      document.getElementById('statusProcesso').value = '';

      mostrarStatus('statusBusca', 'Processo localizado!', 'sucesso');
    })
    .catch(err => {
      processoAtualId = null;
      formCard.classList.remove('visible');
      mostrarStatus('statusBusca', err.message || 'Falha ao buscar processo.', 'erro');
    })
    .finally(() => {
      buscando = false;
      campo.disabled = false;
      campo.focus();
      campo.select();
    });
}

function salvar() {
  if (!processoAtualId) {
    mostrarStatus('statusForm', 'Localize um processo antes de salvar.', 'erro');
    return;
  }

  const dados = {
    localAtual: document.getElementById('localAtual').value.trim(),
    localAnterior: document.getElementById('localAnterior').value.trim(),
    observacao: document.getElementById('observacao').value.trim()
  };

  const statusSelecionado = document.getElementById('statusProcesso').value;
  if (statusSelecionado) {
    dados.statusProcessoId = Number(statusSelecionado); // ajuste o nome do campo conforme sua API espera
  }

  fetch(`${API}/multas/${encodeURIComponent(processoAtualId)}`, {
    method: 'PUT', // ou 'PATCH', conforme configurado no seu backend
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(dados)
  })
    .then(res => {
      if (!res.ok) throw new Error('Erro ao salvar alterações.');
      mostrarStatus('statusForm', 'Alterações salvas com sucesso!', 'sucesso');
    })
    .catch(err => {
      mostrarStatus('statusForm', err.message, 'erro');
    });
}

function excluir() {
  if (!processoAtualId) return;
  if (!confirm(`Tem certeza que deseja excluir o processo ${processoAtualId}?`)) return;

  fetch(`${API}/multas/${encodeURIComponent(processoAtualId)}`, {
    method: 'DELETE'
  })
    .then(res => {
      if (!res.ok) throw new Error('Erro ao excluir o processo.');
      document.getElementById('formCard').classList.remove('visible');
      document.getElementById('identificador').value = '';
      processoAtualId = null;
      mostrarStatus('statusBusca', 'Processo excluído com sucesso.', 'sucesso');
    })
    .catch(err => {
      mostrarStatus('statusForm', err.message, 'erro');
    });
}

document.addEventListener('DOMContentLoaded', () => {
  aoApertarEnter('identificador', localizar);
  const campo = document.getElementById('identificador');
  if (campo) campo.focus();
});
