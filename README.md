# Sistema de Controle de Processos de Multas

Sistema web completo para gestão e acompanhamento de processos de multas de trânsito, desenvolvido para facilitar o trabalho em equipe e centralizar o controle de documentos que antes era feito de forma manual.

🔗 **Aplicação em produção:** https://gerenciador-de-multas.netlify.app
🔗 **API (back-end):** https://sistema-multas-production.up.railway.app

---

## 📌 Sobre o projeto

O sistema nasceu de uma necessidade real do dia a dia: o controle de processos de multas de trânsito (envio a órgãos autuadores, acompanhamento de defesa, recursos e arquivamento) era feito manualmente, sem visibilidade compartilhada entre a equipe.

Este projeto digitaliza esse fluxo, permitindo que a equipe:
- Cadastre novos processos de multa
- Acompanhe o status de cada processo (aguardando apuração, defesa prévia, recurso, deferido/indeferido, etc.)
- Edite e atualize informações de um processo existente
- Organize processos em "caixas" de arquivamento, com vinculação automática baseada no identificador
- Consulte e exclua processos quando necessário

## 🚀 Tecnologias utilizadas

**Back-end**
- Java 21
- Spring Boot (Spring Web, Spring Data JPA)
- MySQL
- Hibernate

**Front-end**
- HTML5
- CSS3
- JavaScript (vanilla)

**Infraestrutura / Deploy**
- Railway (back-end + banco de dados MySQL)
- Netlify (front-end)
- Git / GitHub

## 🏗️ Arquitetura

O back-end segue o padrão em camadas:

```
Controller → Service → Repository → Banco de Dados
```

- **Controller**: recebe as requisições HTTP e retorna as respostas da API REST
- **Service**: concentra as regras de negócio (ex: vinculação automática de processos a caixas de arquivamento)
- **Repository**: interface Spring Data JPA responsável pelo acesso ao banco de dados

## 📋 Funcionalidades

- [x] Cadastro de processos de multa
- [x] Busca de processo por identificador
- [x] Edição de processo (local, observação, status)
- [x] Exclusão de processo
- [x] Cadastro e exclusão de caixas de arquivamento
- [x] Vinculação automática de processo à caixa correta, com base em faixas numéricas do identificador
- [x] Listagem de status disponíveis para o processo

## 🔌 Principais endpoints da API

| Método | Rota | Descrição |
|--------|------|-----------|
| `POST` | `/multas` | Cria um novo processo de multa |
| `GET` | `/multas` | Lista todos os processos |
| `GET` | `/multas/{identificador}` | Busca um processo específico |
| `PATCH` | `/multas/{identificador}` | Atualiza um processo existente |
| `DELETE` | `/multas/{identificador}` | Exclui um processo |
| `PATCH` | `/multas/{identificador}/caixa/{nomeCaixa}` | Arquiva um processo em uma caixa |
| `GET` | `/status-processo` | Lista os status disponíveis |
| `POST` | `/caixas` | Cria uma nova caixa de arquivamento |
| `DELETE` | `/caixas/{nome}` | Exclui uma caixa |

## ⚙️ Como rodar o projeto localmente

### Pré-requisitos
- Java 21+
- Maven
- MySQL rodando localmente

### Back-end
```bash
git clone https://github.com/Th1a/sistema-multas.git
cd sistema-multas
```

Configure o `src/main/resources/application.properties` com os dados do seu banco local:
```properties
spring.datasource.url=jdbc:mysql://localhost:3306/controledemulta
spring.datasource.username=root
spring.datasource.password=
```

Rode a aplicação:
```bash
./mvnw spring-boot:run
```

A API sobe em `http://localhost:8080`.

### Front-end
```bash
git clone https://github.com/Th1a/sistema-multas-front.git
```

Abra o `index.html` com uma extensão tipo Live Server, e ajuste o `config.js` para apontar para `http://localhost:8080`.

## 🛣️ Próximos passos

Este projeto está em evolução ativa. Melhorias planejadas:

- [ ] Autenticação e controle de acesso
- [ ] Validação de dados de entrada (Bean Validation)
- [ ] Tratamento de exceções centralizado (respostas de erro mais claras)
- [ ] Testes automatizados (JUnit + Mockito)
- [ ] Documentação da API com Swagger/OpenAPI
- [ ] Log de auditoria (quem alterou o quê)

## 👤 Autor

**Thiago Faria Teixeira**
Estudante de Análise e Desenvolvimento de Sistemas
[LinkedIn](https://www.linkedin.com/in/thiago-faria-teixeira/) · [GitHub](https://github.com/Th1a)
