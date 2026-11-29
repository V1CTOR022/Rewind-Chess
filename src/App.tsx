import { useState } from 'react'
import { Inicio } from './paginas/Inicio'
import { Revisao } from './paginas/Revisao'
import { partidaExemplo } from './partida/exemplo'

type Tela = { nome: 'inicio' } | { nome: 'revisao'; pgn: string }

export default function App() {
  const [tela, setTela] = useState<Tela>({ nome: 'inicio' })

  if (tela.nome === 'revisao') {
    return <Revisao pgnInicial={tela.pgn} aoVoltar={() => setTela({ nome: 'inicio' })} />
  }

  return (
    <Inicio
      aoComecar={() => setTela({ nome: 'revisao', pgn: '' })}
      aoVerExemplo={() => setTela({ nome: 'revisao', pgn: partidaExemplo })}
    />
  )
}
