let enviando = false;

function cadastrar() {
  if (enviando) return; // evita cadastrar duas vezes se apertar Enter rápido

  const campoId = document.getElementById('identificador');
  const campoObs = document.getElementById('observacao');
  const identificador = campoId.value.trim().toUpperCase();
  const observacao = campoObs.value.trim();

  if (!identificador) {
    mostrarStatus('Informe o identificador da multa!', 'erro');
    campoId.focus();
    return;
  }

  enviando = true;

  fetch(`${API}/multas`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ identificador, observacao })
  })
    .then(res => {
      if (!res.ok) throw new Error();
      mostrarStatus(`Processo ${identificador} cadastrado com sucesso!`, 'sucesso');
      campoId.value = '';
      campoObs.value = '';
    })
    .catch(() => mostrarStatus('Erro ao cadastrar. Verifique se o ID já existe.', 'erro'))
    .finally(() => {
      enviando = false;
      campoId.focus(); // volta pro campo pra cadastrar o próximo
    });
}

document.addEventListener('DOMContentLoaded', () => {
  ['identificador', 'observacao'].forEach(id => {
    const campo = document.getElementById(id);
    if (!campo) return;

    campo.addEventListener('keydown', (e) => {
      if (e.key !== 'Enter') return;
      if (campo.tagName === 'TEXTAREA' && !e.ctrlKey) return; // textarea: Enter quebra linha, Ctrl+Enter cadastra
      e.preventDefault();
      cadastrar();
    });
  });

  const primeiro = document.getElementById('identificador');
  if (primeiro) primeiro.focus(); // já abre com o cursor no campo
});

function mostrarStatus(msg, tipo) {
  const el = document.getElementById('statusMsg');
  el.textContent = msg;
  el.className = 'status-msg ' + tipo;
  setTimeout(() => el.className = 'status-msg', 4000);
}