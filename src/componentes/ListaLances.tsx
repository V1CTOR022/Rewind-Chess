import { useEffect, useRef } from 'react'
import type { Lance } from '../partida/lerPgn'

type Props = {
  lances: Lance[]
  atual: number
  aoEscolher: (indice: number) => void
}

export function ListaLances({ lances, atual, aoEscolher }: Props) {
  const ativo = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    ativo.current?.scrollIntoView({ block: 'nearest' })
  }, [atual])

  const linhas = []
  for (let i = 0; i < lances.length; i += 2) {
    linhas.push({ numero: lances[i].numero, brancas: i, pretas: i + 1 })
  }

  const celula = (indice: number) => {
    const lance = lances[indice]
    if (!lance) return <span />
    const selecionado = indice + 1 === atual
    return (
      <button
        ref={selecionado ? ativo : undefined}
        className={selecionado ? 'lance ativo' : 'lance'}
        onClick={() => aoEscolher(indice + 1)}
      >
        {lance.san}
      </button>
    )
  }

  return (
    <div className="lista-lances">
      {linhas.map((linha) => (
        <div className="linha-lance" key={linha.numero}>
          <span className="numero">{linha.numero}.</span>
          {celula(linha.brancas)}
          {celula(linha.pretas)}
        </div>
      ))}
    </div>
  )
}
