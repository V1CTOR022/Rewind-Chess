import { Chessboard } from 'react-chessboard'

type Props = {
  fen: string
  ultimoLance?: { de: string; para: string }
  virado: boolean
}

const destaque = { backgroundColor: 'rgba(250, 204, 21, 0.45)' }

export function Tabuleiro({ fen, ultimoLance, virado }: Props) {
  const casas = ultimoLance
    ? { [ultimoLance.de]: destaque, [ultimoLance.para]: destaque }
    : {}

  return (
    <div className="tabuleiro">
      <Chessboard
        options={{
          position: fen,
          boardOrientation: virado ? 'black' : 'white',
          allowDragging: false,
          squareStyles: casas,
          darkSquareStyle: { backgroundColor: '#52525b' },
          lightSquareStyle: { backgroundColor: '#d4d4d8' },
          animationDurationInMs: 150,
        }}
      />
    </div>
  )
}
