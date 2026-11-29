export type Avaliacao = {
  cp: number
  mate: number | null
  melhor: string | null
}

const LINHA_PLACAR = /\bdepth (\d+).*?\bscore (cp|mate) (-?\d+)(?: (?:lower|upper)bound)?/
const LINHA_LANCES = / pv (\S+)/

export class Motor {
  private worker: Worker
  private ouvintes = new Set<(linha: string) => void>()
  private fila: Promise<unknown> = Promise.resolve()
  private iniciado: Promise<void>

  constructor() {
    this.worker = new Worker(`${import.meta.env.BASE_URL}stockfish/stockfish-19-lite-single.js`)
    this.worker.onmessage = (evento) => {
      const linha = String(evento.data)
      this.ouvintes.forEach((ouvinte) => ouvinte(linha))
    }
    this.iniciado = this.perguntar('uci', 'uciok').then(() => this.perguntar('isready', 'readyok'))
  }

  private perguntar(comando: string, esperado: string): Promise<void> {
    return new Promise((resolve) => {
      const ouvinte = (linha: string) => {
        if (!linha.startsWith(esperado)) return
        this.ouvintes.delete(ouvinte)
        resolve()
      }
      this.ouvintes.add(ouvinte)
      this.worker.postMessage(comando)
    })
  }

  analisar(fen: string, profundidade: number): Promise<Avaliacao> {
    const tarefa = this.fila.then(() => this.iniciado).then(() => this.rodar(fen, profundidade))
    this.fila = tarefa.catch(() => undefined)
    return tarefa
  }

  private rodar(fen: string, profundidade: number): Promise<Avaliacao> {
    const sinal = fen.split(' ')[1] === 'w' ? 1 : -1

    return new Promise((resolve) => {
      let cp = 0
      let mate: number | null = null
      let melhor: string | null = null

      const ouvinte = (linha: string) => {
        if (linha.startsWith('bestmove')) {
          this.ouvintes.delete(ouvinte)
          resolve({ cp, mate, melhor })
          return
        }

        if (linha.includes('bound')) return
        const placar = LINHA_PLACAR.exec(linha)
        if (!placar) return

        const valor = Number(placar[3]) * sinal
        if (placar[2] === 'mate') {
          mate = valor
          cp = valor > 0 ? 100000 : -100000
        } else {
          mate = null
          cp = valor
        }
        melhor = LINHA_LANCES.exec(linha)?.[1] ?? melhor
      }

      this.ouvintes.add(ouvinte)
      this.worker.postMessage(`position fen ${fen}`)
      this.worker.postMessage(`go depth ${profundidade}`)
    })
  }

  encerrar() {
    this.worker.terminate()
  }
}
