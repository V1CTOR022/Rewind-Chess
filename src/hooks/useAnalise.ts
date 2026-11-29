import { useEffect, useState } from 'react'
import { analisarPartida } from '../motor/analisarPartida'
import { Motor } from '../motor/motor'
import type { Avaliacao } from '../motor/motor'
import type { Partida } from '../partida/lerPgn'

export function useAnalise(partida: Partida) {
  const [avaliacoes, setAvaliacoes] = useState<Avaliacao[]>([])
  const total = partida.lances.length + 1

  useEffect(() => {
    setAvaliacoes([])
    if (partida.lances.length === 0) return

    let cancelada = false
    const motor = new Motor()

    analisarPartida(
      partida,
      motor,
      (parcial) => {
        if (!cancelada) setAvaliacoes(parcial)
      },
      () => cancelada,
    )

    return () => {
      cancelada = true
      motor.encerrar()
    }
  }, [partida])

  return { avaliacoes, feitas: avaliacoes.length, total }
}
