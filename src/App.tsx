import * as React from 'react'

import './App.css'
import { Block } from './components/block'
import { ScoreCard } from './components/ScoreCard'

type Player = 'X' | 'O'

const winLines = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
]

function App() {
  const [state, setState] = React.useState<Array<Player | null>>(
    Array(9).fill(null)
  )

  const [turn, setTurn] = React.useState<Player>('X')

  const [winnerLine, setWinnerLine] = React.useState<number[] | null>(null)

  const [gameResult, setGameResult] = React.useState<
    Player | 'draw' | null
  >(null)

  const [wins, setWins] = React.useState({ X: 0, O: 0 })

  const [losses, setLosses] = React.useState({ X: 0, O: 0 })

  const [draws, setDraws] = React.useState(0)

  const [toastMessage, setToastMessage] = React.useState('')


  const showToast = (message: string) => {
  setToastMessage(message)

  setTimeout(() => {
    setToastMessage('')
  }, 2000)
}
  const checkWinner = (board: Array<Player | null>) => {
    for (const line of winLines) {
      const [a, b, c] = line

      if (
        board[a] &&
        board[a] === board[b] &&
        board[a] === board[c]
      ) {
        return {
          winner: board[a],
          line,
        }
      }
    }

    return {
      winner: null,
      line: null,
    }
  }

  const resetBoard = () => {
    setState(Array(9).fill(null))
    setTurn('X')
    setWinnerLine(null)
    setGameResult(null)
  }

  const resetAll = () => {
    resetBoard()

    setWins({ X: 0, O: 0 })
    setLosses({ X: 0, O: 0 })
    setDraws(0)
  }

  const handleBlockClick = (index: number) => {
    if (state[index] || gameResult) return

    const nextBoard = [...state]
    nextBoard[index] = turn

    const { winner, line } = checkWinner(nextBoard)

    const isDraw =
      !winner && nextBoard.every((cell) => cell !== null)

    setState(nextBoard)

    if (winner) {
      setWinnerLine(line)
      setGameResult(winner)

      setWins((prev) => ({
        ...prev,
        [winner]: prev[winner] + 1,
      }))

      setLosses((prev) => ({
        ...prev,
        [winner === 'X' ? 'O' : 'X']:
          prev[winner === 'X' ? 'O' : 'X'] + 1,
      }))

      showToast(`Player ${winner} wins!`)

      setTimeout(resetBoard, 900)

      return
    }

    if (isDraw) {
      setGameResult('draw')
      setDraws((prev) => prev + 1)

      // alert(`It's a draw!`)
      showToast(`It's a draw!`)

      setTimeout(resetBoard, 900)

      return
    }

    setTurn(turn === 'X' ? 'O' : 'X')
  }

  const statusText = gameResult
    ? gameResult === 'draw'
      ? 'Draw'
      : `Winner: Player ${gameResult}`
    : `Turn: Player ${turn}`

  return (
    <><h1 className="title">Tic Tac Toe</h1>
    <div className="boardWrap">
      
      {toastMessage && ( <div className="toast"> {toastMessage}  </div>)}
      <div className="layout">
        <div className="board">
          {[0, 3, 6].map((start) => (
            <div className="row" key={start}>
              {[0, 1, 2].map((offset) => {
                const index = start + offset

                return (
                  <Block
                    key={index}
                    value={state[index]}
                    highlight={
                      winnerLine?.includes(index)
                        ? 'winner'
                        : undefined
                    }
                    onClick={() => handleBlockClick(index)}
                  />
                )
              })}
            </div>
          ))}

          <div className="status">
            <strong>{statusText}</strong>
          </div>
        </div>

        <div className="sidePanel">
          <ScoreCard
            wins={wins}
            losses={losses}
            draws={draws}
          />

          <button
            className="resetBtn resetBtnBottom"
            onClick={resetAll}
            type="button"
          >
            Reset
          </button>
        </div>
      </div>
    </div>
    </>
  )
}

export default App