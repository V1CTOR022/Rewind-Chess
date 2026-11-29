import { useCallback, useEffect, useState } from 'react'
import { BarraAvaliacao } from '../componentes/BarraAvaliacao'
import { ListaLances } from '../componentes/ListaLances'
import { Tabuleiro } from '../componentes/Tabuleiro'
import { useAnalise } from '../hooks/useAnalise'
import { lerPgn, partidaVazia } from '../partida/lerPgn'
import type { Partida } from '../partida/lerPgn'
import { chanceDasBrancas, textoAvaliacao } from '../revisao/chanceDeVitoria'

type Props = {
  pgnInicial: string
  aoVoltar: () => void
}

export function Revisao({ pgnInicial, aoVoltar }: Props) {
  const [texto, setTexto] = useState(pgnInicial)
  const [partida, setPartida] = useState<Partida>(() =>
    pgnInicial ? lerPgn(pgnInicial) : partidaVazia(),
  )
  const [atual, setAtual] = useState(0)
  const [virado, setVirado] = useState(false)
  const [erro, setErro] = useState('')

  const { avaliacoes, feitas, total: totalPosicoes } = useAnalise(partida)

  const total = partida.lances.length
  const semPartida = total === 0
  const avaliacaoAtual = avaliacoes[atual]
  const chance = avaliacaoAtual ? chanceDasBrancas(avaliacaoAtual) : null
  const textoNota = avaliacaoAtual ? textoAvaliacao(avaliacaoAtual) : semPartida ? '0.00' : '...'
  const analiseCompleta = feitas === totalPosicoes
  const lanceAtual = atual > 0 ? partida.lances[atual - 1] : undefined
  const fen = lanceAtual ? lanceAtual.fen : partida.fenInicial

  const ir = useCallback(
    (indice: number) => setAtual(Math.max(0, Math.min(total, indice))),
    [total],
  )

  useEffect(() => {
    const aoApertar = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLTextAreaElement) return
      if (e.key === 'ArrowLeft') ir(atual - 1)
      if (e.key === 'ArrowRight') ir(atual + 1)
      if (e.key === 'Home') ir(0)
      if (e.key === 'End') ir(total)
    }
    window.addEventListener('keydown', aoApertar)
    return () => window.removeEventListener('keydown', aoApertar)
  }, [atual, total, ir])

  const carregar = () => {
    try {
      const nova = lerPgn(texto)
      if (nova.lances.length === 0) {
        setErro('Nenhum lance encontrado nesse PGN.')
        return
      }
      setPartida(nova)
      setAtual(0)
      setErro('')
    } catch {
      setErro('Não consegui ler esse PGN. Confira se ele está completo.')
    }
  }

  const brancas = partida.cabecalho.White ?? 'Brancas'
  const pretas = partida.cabecalho.Black ?? 'Pretas'

  return (
    <main className="app">
      <header className="topo">
        <button className="voltar" onClick={aoVoltar}>
          ← Início
        </button>
        <h1>Rewind Chess</h1>
      </header>

      <div className="conteudo">
        <section className="coluna-tabuleiro">
          <div className="jogador">{virado ? brancas : pretas}</div>
          <div className="tabuleiro-com-barra">
            <BarraAvaliacao chance={chance} texto={textoNota} virado={virado} />
            <Tabuleiro
              fen={fen}
              virado={virado}
              ultimoLance={lanceAtual && { de: lanceAtual.de, para: lanceAtual.para }}
            />
          </div>
          <div className="jogador">{virado ? pretas : brancas}</div>

          <div className="controles">
            <button onClick={() => ir(0)} disabled={atual === 0}>
              «
            </button>
            <button onClick={() => ir(atual - 1)} disabled={atual === 0}>
              ‹
            </button>
            <span className="posicao">
              {atual} / {total}
            </span>
            <button onClick={() => ir(atual + 1)} disabled={atual === total}>
              ›
            </button>
            <button onClick={() => ir(total)} disabled={atual === total}>
              »
            </button>
            <button onClick={() => setVirado(!virado)}>Virar</button>
          </div>
        </section>

        <aside className="coluna-lateral">
          {semPartida ? (
            <div className="analise">
              <div className="analise-texto">
                <span>Cole o PGN de uma partida abaixo para começar.</span>
              </div>
            </div>
          ) : (
            <div className="analise">
              <div className="analise-texto">
                <span>{analiseCompleta ? 'Análise concluída' : 'Analisando a partida...'}</span>
                <span>
                  {feitas} / {totalPosicoes}
                </span>
              </div>
              <div className="analise-trilho">
                <div
                  className="analise-preenchimento"
                  style={{ width: `${(feitas / totalPosicoes) * 100}%` }}
                />
              </div>
            </div>
          )}

          <ListaLances lances={partida.lances} atual={atual} aoEscolher={ir} />

          <label className="campo" htmlFor="pgn">
            Cole o PGN da partida
          </label>
          <textarea
            id="pgn"
            value={texto}
            onChange={(e) => setTexto(e.target.value)}
            rows={6}
            spellCheck={false}
            autoFocus={semPartida}
          />
          {erro && <p className="erro">{erro}</p>}
          <button className="principal" onClick={carregar}>
            Carregar partida
          </button>
        </aside>
      </div>
    </main>
  )
}
