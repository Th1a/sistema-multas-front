# Sistema de Controle de Processos de Multas — Front-end

Interface web para o [Sistema de Controle de Processos de Multas](https://github.com/Th1a/sistema-multas), desenvolvida em HTML, CSS e JavaScript puro, consumindo a API REST do back-end.

🔗 **Aplicação em produção:** https://gerenciador-de-multas.netlify.app
🔗 **Repositório do back-end:** https://github.com/Th1a/sistema-multas

---

## 📌 Sobre o projeto

Este é o front-end do sistema de controle de multas, criado para permitir que a equipe cadastre, acompanhe e gerencie processos de multa de forma colaborativa, através de uma interface web simples e direta, sem necessidade de conhecimento técnico para uso no dia a dia.

## 🚀 Tecnologias utilizadas

- HTML5
- CSS3
- JavaScript (vanilla, sem frameworks)
- Consumo de API REST via `fetch()`

## 🏗️ Estrutura do projeto

```
interfaceDocumentos/
├── CSS/          → estilos das páginas
├── HTML/         → páginas da aplicação (index, adicionar, editar, etc.)
├── JS/           → lógica de cada página e configuração da API
│   └── config.js → define a URL da API consumida pelo front-end
└── _redirects    → configuração de rotas para o deploy no Netlify
```

## 📋 Páginas e funcionalidades

| Página | Funcionalidade |
|---|---|
| `Adicionar` | Cadastro de novo processo de multa |
| `Editar` | Busca, edição e exclusão de um processo existente |
| `AdicionarCaixa` | Cadastro de nova caixa de arquivamento |
| `ExcluirCaixa` | Exclusão de uma caixa de arquivamento |
| `IdentificarCaixa` | Consulta de uma caixa pelo nome |
| `Localizar` | Consulta de um processo pelo identificador |

## 🔌 Integração com a API

Todas as páginas consomem a API REST do back-end através da variável `API`, definida centralmente em `JS/config.js`:

```javascript
const API = 'https://sistema-multas-production.up.railway.app';
```

Para trocar o ambiente (produção ↔ local), basta alterar esse único arquivo — nenhuma outra página precisa ser modificada.

## ⚙️ Como rodar o projeto localmente

### Pré-requisitos
- Um navegador
- Extensão tipo **Live Server** (recomendado, para simular um servidor local) ou qualquer servidor HTTP simples

### Passos

```bash
git clone https://github.com/Th1a/sistema-multas-front.git
```

Ajuste o `JS/config.js` para apontar para o back-end local:
```javascript
const API = 'http://localhost:8080';
```

Abra `HTML/index.html` com o Live Server (ou equivalente).

> ⚠️ O back-end ([sistema-multas](https://github.com/Th1a/sistema-multas)) precisa estar rodando (local ou em produção) e com CORS liberado para o endereço de onde o front-end está sendo servido.

## 🌐 Deploy

A aplicação é publicada no **Netlify**, com deploy automático a cada `push` na branch `master`. O arquivo `_redirects` garante que a rota raiz (`/`) direcione corretamente para `HTML/index.html`, mantendo `CSS/` e `JS/` publicados junto.

## 🛣️ Próximos passos

- [ ] Autenticação de usuário antes do acesso às funcionalidades
- [ ] Validação de formulários no front-end (antes do envio à API)
- [ ] Feedback visual mais completo em caso de erro da API
- [ ] Responsividade para uso em dispositivos móveis

## 👤 Autor

**Thiago Faria Teixeira**
Estudante de Análise e Desenvolvimento de Sistemas
[LinkedIn](https://www.linkedin.com/in/thiago-faria-teixeira/) · [GitHub](https://github.com/Th1a)
