# Biblioteca Harry Potter

Aplicação mobile com Ionic e Angular que lista os livros da saga Harry Potter usando a PotterAPI.

## Objetivo

Consultar a PotterAPI ao clicar no botão **Buscar Livros**, exibir a lista com título e ano de publicação e mostrar, ao tocar em um livro, um card com título, ano e capa. A aplicação exibe indicador de carregamento e mensagem em caso de erro.

## Tecnologias

- Ionic 9
- Angular 22 (arquitetura com NgModules, não standalone)
- HttpClient e RxJS
- PotterAPI (https://potterapi-fedeperin.vercel.app/en/books)

## Pré-requisitos

- Node.js 20.19+ (ou 22.12+/24+)
- npm
- Ionic CLI (`npm install -g @ionic/cli`)

## Instalação e execução

```bash
git clone https://github.com/HenriqueGonzagaDiniz/biblioteca-HarryPotter.git
cd biblioteca-HarryPotter
npm install
npm start
```

A aplicação fica disponível em http://localhost:4200 (`npm start` roda `ng serve`).

Também é possível usar `ionic serve`, que serve em http://localhost:8100.

Para gerar o build de produção:

```bash
ionic build
```
