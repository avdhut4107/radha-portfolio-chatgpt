import React, { useState, useEffect } from 'react'
import { Pause, Play, RotateCcw } from 'lucide-react'

export default function Focus() {
  const [minutes, setMinutes] = useState(25)
  const [remaining, setRemaining] = useState(25 * 60)
  const [finish, setFinish] = useState(null)
  function reset(next) {
    setMinutes(next)
    setFinish(null)
    setRemaining(next * 60)
  }
  useEffect(() => {
    if (!finish) return
    const timer = setInterval(() => {
      const left = Math.max(0, Math.ceil((finish - Date.now()) / 1000))
      setRemaining(left)
      if (left === 0) setFinish(null)
    }, 200)
    return () => clearInterval(timer)
  }, [finish])
  return (
    <div className="demo-body timer">
      <div className="filters">
        {[25, 5].map((m) => (
          <button key={m} aria-pressed={minutes === m} onClick={() => reset(m)}>
            {m === 25 ? 'Focus' : 'Break'}
          </button>
        ))}
      </div>
      <div className="dial" style={{ '--part': (remaining / (minutes * 60)) * 100 + '%' }}>
        <time>
          {String(Math.floor(remaining / 60)).padStart(2, '0')}:
          {String(remaining % 60).padStart(2, '0')}
        </time>
      </div>
      {remaining === 0 ? (
        <button className="btn" onClick={() => reset(minutes === 25 ? 5 : 25)}>
          Done! Switch to {minutes === 25 ? 'break' : 'focus'}
        </button>
      ) : (
        <button
          className="btn"
          onClick={() => setFinish(finish ? null : Date.now() + remaining * 1000)}
        >
          {finish ? <Pause /> : <Play />}
          {finish ? 'Pause' : 'Start'}
        </button>
      )}
      <button className="circle" aria-label="Reset timer" onClick={() => reset(minutes)}>
        <RotateCcw />
      </button>
    </div>
  )
}
