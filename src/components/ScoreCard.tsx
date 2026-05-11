
type Score = {
  X: number
  O: number
}

type ScoreCardProps = {
  wins: Score
  losses: Score
  draws: number
}

export function ScoreCard({ wins, losses, draws }: ScoreCardProps) {
  return (
    <div className="scoreCard" aria-label="Scoreboard">
      <div className="scoreTitle">Scoreboard</div>

      <div className="scoreGrid">
        <div className="scoreHeader" />
        <div className="scoreHeader">Player X</div>
        <div className="scoreHeader">Player O</div>

        <div className="scoreRowLabel">Wins</div>
        <div className="scoreValue scoreX">{wins.X}</div>
        <div className="scoreValue scoreO">{wins.O}</div>

        <div className="scoreRowLabel">Losses</div>
        <div className="scoreValue scoreX">{losses.X}</div>
        <div className="scoreValue scoreO">{losses.O}</div>

        <div className="scoreRowLabel">Draws</div>
        <div className="scoreValue scoreDraw" style={{ gridColumn: '2 / span 2' }}>
          {draws}
        </div>

      </div>
    </div>
  )
}

