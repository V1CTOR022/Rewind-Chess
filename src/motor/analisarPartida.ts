import { Chess } from 'chess.js'
import type { Partida } from '../partida/lerPgn'
import { Motor } from './motor'
import type { Avaliacao } from './motor'

const PROFUNDIDADE = 14

async function avaliar(fen: string, motor: Motor): Promise<Avaliacao> {
  const jogo = new Chess(fen)

  if (jogo.isCheckmate()) {
    const brancasLevaramMate = jogo.turn() === 'w'
    return { cp: brancasLevaramMate ? -100000 : 100000, mate: 0, melhor: null }
  }

  if (jogo.isDraw()) {
    return { cp: 0, mate: null, melhor: null }
  }

  return motor.analisar(fen, PROFUNDIDADE)
}

export async function analisarPartida(
  partida: Partida,
  motor: Motor,
  aoAvaliar: (parcial: Avaliacao[]) => void,
  foiCancelada: () => boolean,
) {
  const posicoes = [partida.fenInicial, ...partida.lances.map((lance) => lance.fen)]
  const avaliacoes: Avaliacao[] = []

  for (const fen of posicoes) {
    if (foiCancelada()) return
    avaliacoes.push(await avaliar(fen, motor))
    aoAvaliar([...avaliacoes])
  }
}
