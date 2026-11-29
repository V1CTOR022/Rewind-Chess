# Rewind Chess

Ferramenta de revisão de partidas de xadrez que roda no navegador. Cole o PGN de uma partida e navegue lance a lance pelo tabuleiro.

Este é um projeto de portfólio, feito para estudar como funciona uma revisão de partida como a do chess.com e a do Lichess.

## O que já funciona

- Leitura de partidas em PGN
- Tabuleiro com navegação pelos lances (botões e setas do teclado)
- Lista de lances clicável
- Destaque do último lance e opção de virar o tabuleiro

## O que vem a seguir

1. Análise com o Stockfish e barra de avaliação
2. Classificação dos lances (melhor, bom, imprecisão, erro e blunder) e precisão
3. Gráfico da partida e nome da abertura
4. Lances brilhantes e ótimos
5. Importar partidas pelo usuário do chess.com e do Lichess
6. Explicações em português para cada lance

## Rodar localmente

Precisa do Node.js 20 ou mais novo.

```
npm install
npm run dev
```

Para gerar a versão final:

```
npm run build
```

## Tecnologias

React, TypeScript e Vite, com [chess.js](https://github.com/jhlywa/chess.js) para as regras e [react-chessboard](https://github.com/Clariity/react-chessboard) para o tabuleiro.

## Licença

GPL-3.0. A análise será feita com o Stockfish, que também é GPL-3.0.
