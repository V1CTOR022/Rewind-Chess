import { Chess } from 'chess.js'

export type Lance = {
  numero: number
  cor: 'w' | 'b'
  san: string
  de: string
  para: string
  fen: string
}

export type Partida = {
  cabecalho: Record<string, string | null>
  fenInicial: string
  lances: Lance[]
}

export function partidaVazia(): Partida {
  return { cabecalho: {}, fenInicial: new Chess().fen(), lances: [] }
}

export function lerPgn(texto: string): Partida {
  const jogo = new Chess()
  jogo.loadPgn(texto.trim())

  const historico = jogo.history({ verbose: true })

  const lances = historico.map((lance, i) => ({
    numero: Math.floor(i / 2) + 1,
    cor: lance.color,
    san: lance.san,
    de: lance.from,
    para: lance.to,
    fen: lance.after,
  }))

  return {
    cabecalho: jogo.getHeaders(),
    fenInicial: historico[0]?.before ?? jogo.fen(),
    lances,
  }
}
