type Props = {
  chance: number | null
  texto: string
  virado: boolean
}

export function BarraAvaliacao({ chance, texto, virado }: Props) {
  const brancas = chance ?? 50
  const brancasEmbaixo = !virado
  const lideraBrancas = brancas >= 50
  const rotuloEmbaixo = lideraBrancas === brancasEmbaixo

  return (
    <div className="barra-avaliacao" title="Avaliação do Stockfish">
      <div
        className="barra-brancas"
        style={{ height: `${brancas}%`, [brancasEmbaixo ? 'bottom' : 'top']: 0 }}
      />
      <span
        className="barra-rotulo"
        style={{
          [rotuloEmbaixo ? 'bottom' : 'top']: 4,
          color: lideraBrancas ? '#0b0b0c' : '#f4f4f5',
        }}
      >
        {texto}
      </span>
    </div>
  )
}
