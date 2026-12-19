import React, { useState } from 'react'
import { RotateCcw, Undo2 } from 'lucide-react'
import { getGame } from './scoring'

export default function Rally() {
  const [points, setPoints] = useState([])
  const { score, server, won } = getGame(points)
  const players = ['Green', 'Gold']
  return (
    <div className="demo-body game">
      <p aria-live="polite">
        {won === null ? players[server] + ' to serve' : players[won] + ' wins!'}
      </p>
      <div className="board">
        {players.map((player, i) => (
          <button key={player} disabled={won !== null} onClick={() => setPoints((p) => [...p, i])}>
            {player}
            <b>{score[i]}</b>
            <span>{won === null ? '+1 point' : won === i ? 'Winner' : 'Game over'}</span>
          </button>
        ))}
      </div>
      <p>First to 21, win by two. At 29–29 the next point wins.</p>
      <div className="actions">
        <button
          className="text-link"
          disabled={!points.length}
          onClick={() => setPoints((p) => p.slice(0, -1))}
        >
          <Undo2 size={19} />
          Undo
        </button>
        <button className="text-link" onClick={() => setPoints([])}>
          <RotateCcw size={18} />
          New game
        </button>
      </div>
    </div>
  )
}
