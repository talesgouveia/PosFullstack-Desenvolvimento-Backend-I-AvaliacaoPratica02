# Reservas de Equipamentos

Projeto acadêmico da disciplina de Desenvolvimento Backend I. A aplicação permite consultar equipamentos e gerenciar reservas para espaços de um Centro de Atividades.

## Funcionalidades

- Consulta e pesquisa de equipamentos por nome.
- Visualização dos detalhes e da disponibilidade de cada equipamento.
- Atualização da quantidade disponível.
- Dashboard com indicadores de equipamentos.
- Criação e gerenciamento de reservas.
- Consulta de reservas agrupadas por espaço.

## Tecnologias

- Node.js e Express
- Handlebars (`hbs`) para renderização das páginas
- MongoDB e Mongoose para os equipamentos
- MySQL e Sequelize para participantes, espaços e reservas
- Bootstrap local

## Requisitos

- Node.js e npm
- MySQL
- MongoDB

## Configuração e execução

1. Clone o repositório e entre na pasta do projeto.
2. Instale as dependências:

   ```bash
   npm install
   ```

3. Crie o banco de dados MySQL:

   ```sql
   CREATE DATABASE reservas_equipamentos;
   ```

4. Confira e ajuste as conexões com MySQL e MongoDB nos arquivos da pasta `model/`, de acordo com o seu ambiente. Não publique senhas reais no repositório.
5. Inicie a aplicação:

   ```bash
   npm start
   ```

6. Acesse [http://localhost:3000](http://localhost:3000).

No PowerShell do Windows, se a política de execução bloquear `npm`, use `npm.cmd install` e `npm.cmd start`.

## Dados de demonstração

Depois de iniciar a aplicação, acesse `http://localhost:3000/povoamento` para inserir os dados de exemplo. Execute essa rota **uma única vez em uma base vazia**. Uma nova execução pode causar conflito porque os e-mails dos participantes já estarão cadastrados.

## Rotas principais

| Rota | Descrição |
|---|---|
| `/` | Página inicial e pesquisa de equipamentos |
| `/povoamento` | Inserção dos dados de demonstração |
| `/equipamento/dashboard` | Indicadores de equipamentos |
| `/equipamento/detalhes/:id` | Detalhes de um equipamento |
| `/equipamento/quantidade/:id` | Consulta e atualização da quantidade disponível |
| `/reserva` | Gerenciamento de reservas |
| `/reserva/criar/:id` | Formulário de criação de reserva |
| `/reserva/status/:id/:status` | Atualização do status de uma reserva |

## Organização do projeto

- `routes/`: definição das rotas
- `controller/`: lógica das requisições
- `model/`: modelos e conexões com os bancos de dados
- `views/`: páginas Handlebars
- `public/`: arquivos estáticos, estilos, scripts e ícones

## Contexto acadêmico

O projeto demonstra a integração de bancos de dados relacionais e não relacionais em uma aplicação web com renderização no servidor.
