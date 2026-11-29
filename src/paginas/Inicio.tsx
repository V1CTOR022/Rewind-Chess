import { BarraAvaliacao } from '../componentes/BarraAvaliacao'
import { Tabuleiro } from '../componentes/Tabuleiro'
import { partidaExemplo } from '../partida/exemplo'
import { lerPgn } from '../partida/lerPgn'
import { chanceDasBrancas } from '../revisao/chanceDeVitoria'

type Props = {
  aoComecar: () => void
  aoVerExemplo: () => void
}

const lanceDaPrevia = lerPgn(partidaExemplo).lances[24]
const chanceDaPrevia = chanceDasBrancas({ cp: 717, mate: null, melhor: null })

const passos = [
  {
    titulo: 'Cole o PGN',
    texto: 'Copie a partida do chess.com, do Lichess ou de qualquer lugar e cole na página.',
  },
  {
    titulo: 'O Stockfish analisa',
    texto: 'Cada posição é avaliada pelo motor, direto no seu navegador, em poucos segundos.',
  },
  {
    titulo: 'Reveja lance a lance',
    texto: 'Navegue pela partida e acompanhe a barra de avaliação para ver onde o jogo mudou.',
  },
]

const emBreve = [
  'Classificação dos lances',
  'Precisão dos jogadores',
  'Gráfico da partida',
  'Lances brilhantes',
  'Importar do chess.com e do Lichess',
  'Explicações em português',
]

export function Inicio({ aoComecar, aoVerExemplo }: Props) {
  return (
    <div className="inicio">
      <nav className="inicio-nav">
        <span className="marca">Rewind Chess</span>
        <a href="https://github.com/V1CTOR022/Rewind-Chess" target="_blank" rel="noreferrer">
          GitHub
        </a>
      </nav>

      <section className="heroi">
        <div className="heroi-texto">
          <h1>Revise suas partidas de xadrez, lance a lance.</h1>
          <p>
            Cole o PGN e o Stockfish analisa cada posição para você. Tudo acontece no seu
            navegador, sem cadastro, e a sua partida não sai do seu computador.
          </p>
          <div className="heroi-botoes">
            <button className="principal" onClick={aoComecar}>
              Revisar uma partida
            </button>
            <button className="secundario" onClick={aoVerExemplo}>
              Ver um exemplo
            </button>
          </div>
        </div>

        <div className="heroi-previa">
          <div className="tabuleiro-com-barra">
            <BarraAvaliacao chance={chanceDaPrevia} texto="+7.17" virado={false} />
            <Tabuleiro
              fen={lanceDaPrevia.fen}
              virado={false}
              ultimoLance={{ de: lanceDaPrevia.de, para: lanceDaPrevia.para }}
            />
          </div>
          <p className="legenda">Morphy x Duque de Brunswick, Paris, 1858</p>
        </div>
      </section>

      <section className="secao">
        <h2>Como funciona</h2>
        <div className="passos">
          {passos.map((passo, i) => (
            <div className="passo" key={passo.titulo}>
              <span className="passo-numero">{i + 1}</span>
              <h3>{passo.titulo}</h3>
              <p>{passo.texto}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="secao">
        <h2>Em breve</h2>
        <ul className="etiquetas">
          {emBreve.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      <footer className="rodape">
        <span>Código aberto sob a licença GPL-3.0</span>
        <a href="https://github.com/V1CTOR022/Rewind-Chess" target="_blank" rel="noreferrer">
          Ver no GitHub
        </a>
      </footer>
    </div>
  )
}
