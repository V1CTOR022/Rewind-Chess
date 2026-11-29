import type { Avaliacao } from '../motor/motor'

export function chanceDasBrancas(avaliacao: Avaliacao): number {
  if (avaliacao.mate !== null) {
    if (avaliacao.mate === 0) return avaliacao.cp > 0 ? 100 : 0
    return avaliacao.mate > 0 ? 100 : 0
  }
  return 50 + 50 * (2 / (1 + Math.exp(-0.00368208 * avaliacao.cp)) - 1)
}

export function textoAvaliacao(avaliacao: Avaliacao): string {
  if (avaliacao.mate !== null) {
    if (avaliacao.mate === 0) return avaliacao.cp > 0 ? '1-0' : '0-1'
    return `${avaliacao.mate > 0 ? '' : '-'}#${Math.abs(avaliacao.mate)}`
  }
  const peoes = avaliacao.cp / 100
  return `${peoes > 0 ? '+' : ''}${peoes.toFixed(2)}`
}
