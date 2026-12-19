import React, { useState } from 'react'
import { Lock, Unlock, Shuffle } from 'lucide-react'

function makeColor(hue) {
  const ctx = document.createElement('canvas').getContext('2d')
  ctx.fillStyle = 'hsl(' + hue + ' 58% ' + Math.round(40 + Math.random() * 40) + '%)'
  return ctx.fillStyle
}

export default function Hue() {
  const [colors, setColors] = useState(['#625598', '#f49489', '#fce6a4', '#96d8a4', '#306754'])
  const [locks, setLocks] = useState([])
  const [message, setMessage] = useState('Lock a colour to keep it. Tap a hex code to copy it.')
  function shuffle() {
    const base = Math.random() * 360
    setColors(colors.map((c, i) => (locks.includes(i) ? c : makeColor(base + i * 42))))
    setMessage('Your unlocked colours have changed.')
  }
  async function copy(color) {
    try {
      await navigator.clipboard.writeText(color)
      setMessage('Copied ' + color)
    } catch {
      setMessage('Copy this colour code: ' + color)
    }
  }
  return (
    <div className="demo-body hues">
      {colors.map((c, i) => (
        <div className="colour" key={i}>
          <span style={{ background: c }} />
          <button onClick={() => copy(c)}>{c}</button>
          <button
            aria-label={'Keep colour ' + (i + 1)}
            aria-pressed={locks.includes(i)}
            onClick={() =>
              setLocks(locks.includes(i) ? locks.filter((n) => n !== i) : [...locks, i])
            }
          >
            {locks.includes(i) ? <Lock /> : <Unlock />}
          </button>
        </div>
      ))}
      <p aria-live="polite">{locks.length === 5 ? 'Unlock a colour to shuffle again.' : message}</p>
      <button className="btn" disabled={locks.length === 5} onClick={shuffle}>
        <Shuffle />
        Shuffle
      </button>
    </div>
  )
}
