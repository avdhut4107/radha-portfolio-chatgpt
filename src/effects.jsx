import { useEffect, useRef, useState } from 'react'
import { ArrowDown, Terminal } from 'lucide-react'
import { roles } from './data'

export function useMotionEffects(still) {
  useEffect(() => {
    const root = document.documentElement
    root.dataset.still = String(still)
    if (still) return
    const reduced = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('on')
            reduced.unobserve(entry.target)
          }
        })
      },
      { rootMargin: '0px 0px -4% 0px' },
    )
    document.querySelectorAll('[data-reveal]').forEach((el) => reduced.observe(el))
    const pointer = (e) => {
      if (e.pointerType === 'touch') return
      root.style.setProperty('--mx', ((2 * e.clientX) / innerWidth - 1).toFixed(3))
      root.style.setProperty('--my', ((2 * e.clientY) / innerHeight - 1).toFixed(3))
    }
    let frame
    const scroll = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        root.style.setProperty('--shift', Math.min(900, scrollY) + 'px')
        document.querySelectorAll('.prop').forEach((el) => {
          const r = el.parentElement.getBoundingClientRect()
          if (r.bottom > -200 && r.top < innerHeight + 200)
            el.style.setProperty('--sway', ((r.top + r.height / 2) / innerHeight - 0.5).toFixed(3))
        })
      })
    }
    scroll()
    window.addEventListener('pointermove', pointer)
    window.addEventListener('scroll', scroll, { passive: true })
    return () => {
      reduced.disconnect()
      cancelAnimationFrame(frame)
      window.removeEventListener('pointermove', pointer)
      window.removeEventListener('scroll', scroll)
    }
  }, [still])
}

export function Tilt({ children, className = '' }) {
  function move(e) {
    if (e.pointerType === 'touch' || document.documentElement.dataset.still === 'true') return
    const el = e.currentTarget
    const box = el.getBoundingClientRect()
    el.style.setProperty('--ry', ((e.clientX - box.left) / box.width - 0.5) * 15 + 'deg')
    el.style.setProperty('--rx', (0.5 - (e.clientY - box.top) / box.height) * 15 + 'deg')
  }
  return (
    <div
      className={'tilt ' + className}
      onPointerMove={move}
      onPointerLeave={(e) => {
        e.currentTarget.style.removeProperty('--rx')
        e.currentTarget.style.removeProperty('--ry')
      }}
    >
      {children}
    </div>
  )
}

export function Role({ still }) {
  const [word, setWord] = useState(roles[0])
  useEffect(() => {
    if (still) return
    let i = 0,
      count = roles[0].length,
      deleting = true,
      timer
    const step = () => {
      count += deleting ? -1 : 1
      setWord(roles[i].slice(0, count))
      let delay = deleting ? 42 : 83
      if (count === 0) {
        i = (i + 1) % roles.length
        deleting = false
        delay = 160
      } else if (count === roles[i].length) {
        deleting = true
        delay = 2600
      }
      timer = setTimeout(step, delay)
    }
    timer = setTimeout(step, 3100)
    return () => clearTimeout(timer)
  }, [still])
  return (
    <div className="role">
      <Terminal strokeWidth={2.8} />
      <span aria-hidden="true">{still ? roles[0] : word}</span>
      <span className="sr">{roles.join(', ')}</span>
      <i />
    </div>
  )
}

export function Star({ className }) {
  return (
    <svg viewBox="0 0 40 46" aria-hidden="true" className={'star ' + className}>
      <path
        fill="currentColor"
        d="M18 3Q20 -2 22 3C24 16 27 18 38 21Q42 23 38 25C26 27 24 31 22 43Q20 48 18 43C16 30 13 28 2 25Q-2 23 2 21C14 18 16 15 18 3"
      />
    </svg>
  )
}

export function Scene({ still, openTerminal }) {
  const container = useRef(null)
  useEffect(() => {
    let closed = false,
      cleanup
    const host = container.current
    if (!window.WebGL2RenderingContext) return
    import('./ornaments')
      .then(({ mount }) => {
        if (!closed) cleanup = mount(host, still)
      })
      .catch(() => {
        /* The CSS icons remain available without WebGL. */
      })
    return () => {
      closed = true
      cleanup?.()
    }
  }, [still])
  return (
    <div className="scene" ref={container}>
      <div className="sun-halo" />
      <div className="cloud cloud-a" />
      <div className="cloud cloud-b" />
      <svg className="trail" viewBox="0 0 640 600" fill="none" aria-hidden="true">
        <path
          d="M86 332C-38 271 89 176 71 227C48 288 -14 110 173 112M398 69C516 11 638 114 586 160C547 194 500 131 547 129C625 126 623 253 546 294"
          stroke="currentColor"
          strokeWidth="2"
          strokeDasharray="6 9"
          strokeLinecap="round"
        />
      </svg>
      <Star className="sp1" />
      <Star className="sp2" />
      <Star className="sp3" />
      <Star className="sp4" />
      <div className="island-shadow" />
      <div className="island">
        <img
          width="1254"
          height="1254"
          src="/radha.webp"
          alt="3D illustration of Radha with her laptop on a floating island of grass and daisies"
          fetchPriority="high"
        />
      </div>
      <div className="fallback" aria-hidden="true">
        <span>&lt;/&gt;</span>
        <span>
          <i />
          <i />
          <i />
          <i />
          <i />
        </span>
        <span>✦</span>
      </div>
      <button
        type="button"
        className="secret"
        onClick={openTerminal}
        aria-label="Open interactive terminal"
        title="Open terminal"
      >
        <span>Open terminal</span>
      </button>
    </div>
  )
}

export function ScrollLink() {
  return (
    <a className="scroll-link" href="#about">
      <span>
        <ArrowDown size={17} />
      </span>
      Scroll to explore
    </a>
  )
}
