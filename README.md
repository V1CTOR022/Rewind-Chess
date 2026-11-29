# Rewind Chess

Ferramenta de revisão de partidas de xadrez que roda no navegador. Cole o PGN de uma partida e navegue lance a lance pelo tabuleiro, com a avaliação do Stockfish em cada posição.

Este é um projeto de portfólio, feito para estudar como funciona uma revisão de partida como a do chess.com e a do Lichess.

## O que já funciona

- Página inicial com a apresentação do projeto e uma partida de exemplo
- Leitura de partidas em PGN
- Tabuleiro com navegação pelos lances (botões e setas do teclado)
- Lista de lances clicável
- Destaque do último lance e opção de virar o tabuleiro
- Análise da partida inteira com o Stockfish, direto no navegador
- Barra de avaliação e nota da posição (em peões, ou mate em N lances)

## O que vem a seguir

1. Classificação dos lances (melhor, bom, imprecisão, erro e blunder) e precisão
2. Gráfico da partida e nome da abertura
3. Lances brilhantes e ótimos
4. Importar partidas pelo usuário do chess.com e do Lichess
5. Explicações em português para cada lance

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

## Publicar

O projeto é um site estático e funciona em qualquer hospedagem. No Vercel basta importar o repositório: ele reconhece o Vite sozinho e publica de novo a cada envio para a branch `main`.

## Como a análise funciona

O Stockfish roda dentro de um Web Worker, usando a versão lite de uma thread do [Stockfish.js](https://github.com/nmrugg/stockfish.js), que não exige nenhuma configuração especial do servidor. Cada posição da partida é analisada na profundidade 14 e a nota é convertida para a chance de vitória das brancas, com a mesma curva usada pelo Lichess.

Os arquivos do motor ficam em `public/stockfish`, junto com a licença deles.

## Tecnologias

React, TypeScript e Vite, com [chess.js](https://github.com/jhlywa/chess.js) para as regras e [react-chessboard](https://github.com/Clariity/react-chessboard) para o tabuleiro.

## Licença

GPL-3.0, a mesma do Stockfish.
