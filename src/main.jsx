import React, { useState, useEffect, useRef } from 'react'
import { createRoot } from 'react-dom/client'
import {
  ArrowUpRight,
  ArrowUp,
  ArrowRight,
  ChevronRight,
  Moon,
  Sun,
  Download,
  Mail,
  Menu,
  X,
  Terminal,
  SquareTerminal,
  Check,
  Phone,
  Send,
  Copy,
  Pause,
  Play,
  Leaf,
  CodeXml,
  Palette,
  Cpu,
  Braces,
  Globe,
  Atom,
  Server,
  GraduationCap,
  BookOpen,
  Sprout,
} from 'lucide-react'
import '@fontsource-variable/outfit'
import '@fontsource-variable/dm-sans'
import '@fontsource/caveat/latin-700.css'
import { nav, github, linkedin, phone, email, skills, projects } from './data'
import { useMotionEffects, Tilt, Role, Scene, Star, ScrollLink } from './effects'
import { Gallery } from './Gallery'
import './style.css'
import './sections.css'
import './dialogs.css'

const pdf = '/Radha-Upadhaye-Resume.pdf?v=2'
const root = document.documentElement
const section = (text) => '#' + text.toLowerCase()
const external = { target: '_blank', rel: 'noopener noreferrer' }
function save(key, value) {
  try {
    localStorage.setItem('radha-' + key, value)
  } catch {}
}

function Brand() {
  return (
    <a href="#home" className="brand" aria-label="Radha home">
      Radha<span>.</span>
      <svg viewBox="0 0 43 34" fill="currentColor" aria-hidden="true">
        <path d="M17 28C5 27-1 16 2 5c15 2 18 11 15 23" />
        <path d="M21 25C16 11 29 3 42 2c0 14-7 24-21 23" />
      </svg>
    </a>
  )
}
function Header({ dark, toggleTheme }) {
  const [active, setActive] = useState('Home')
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const menu = useRef(null)
  useEffect(() => {
    const areas = nav.map((name) => document.getElementById(name.toLowerCase()))
    const update = () => {
      const atBottom = window.innerHeight + window.scrollY >= root.scrollHeight - 3
      const n = areas.findLastIndex(
        (el) => el.getBoundingClientRect().top <= window.innerHeight * 0.36,
      )
      setActive(atBottom ? 'Contact' : nav[Math.max(n, 0)])
      setScrolled(scrollY > 32)
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])
  useEffect(() => {
    if (!open) return
    const close = (e) => {
      if (e.key === 'Escape') {
        setOpen(false)
        menu.current?.focus()
      }
      if (e.type === 'pointerdown' && !e.target.closest('header')) setOpen(false)
    }
    document.addEventListener('keydown', close)
    document.addEventListener('pointerdown', close)
    return () => {
      document.removeEventListener('keydown', close)
      document.removeEventListener('pointerdown', close)
    }
  }, [open])
  return (
    <header
      className={(scrolled ? 'stuck ' : '') + (open ? 'expanded' : '')}
      onClick={(e) => {
        if (e.target.closest('a')) setOpen(false)
      }}
    >
      <div className="wrap nav-wrap">
        <Brand />
        <nav id="sections" aria-label="Main navigation">
          {nav.map((name) => (
            <a
              key={name}
              href={section(name)}
              aria-current={active === name ? 'location' : undefined}
            >
              {name}
            </a>
          ))}
        </nav>
        <div className="nav-tools">
          <button
            className="circle"
            onClick={toggleTheme}
            aria-label={dark ? 'Use light theme' : 'Use dark theme'}
          >
            {dark ? <Sun /> : <Moon />}
          </button>
          <a className="btn resume" href={pdf} download>
            Resume <Download size={17} />
          </a>
          <button
            className="circle menu"
            ref={menu}
            onClick={() => setOpen(!open)}
            aria-controls="sections"
            aria-expanded={open}
            aria-label={open ? 'Close menu' : 'Open menu'}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </header>
  )
}

function Hero({ still, openTerminal, toggleMotion }) {
  return (
    <section id="home" className="hero">
      <div className="sky" />
      <div className="hills" />
      <div className="wrap intro">
        <div className="hero-text">
          <div className="hello">
            Hey, I’m <span aria-hidden="true">👋</span>
          </div>
          <h1>
            Radha
            <br />
            <span>
              Upadhaye<span className="period">.</span>
              <svg
                className="swash"
                viewBox="0 0 340 26"
                fill="none"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <path
                  d="M4 22Q139 -7 332 12Q193 6 68 24"
                  stroke="currentColor"
                  strokeWidth="6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
          </h1>
          <Role still={still} />
          <p>
            I’m a first-year <strong>AI engineering student</strong> at MIT Academy of Engineering,
            exploring web development and UI/UX design.
          </p>
          <div className="actions">
            <a className="btn" href="#projects">
              View Projects <ArrowUpRight />
            </a>
            <a className="btn outline" href="#contact">
              <Mail /> Contact Me
            </a>
          </div>
        </div>
        <Scene still={still} openTerminal={openTerminal} />
      </div>
      <ScrollLink />
      <button
        className="motion circle"
        onClick={toggleMotion}
        aria-label={still ? 'Enable animation' : 'Pause animation'}
        title={still ? 'Enable animation' : 'Pause animation'}
      >
        {still ? <Play /> : <Pause />}
      </button>
    </section>
  )
}
function Kicker({ children }) {
  return (
    <div className="kicker">
      <Leaf size={17} />
      {children}
    </div>
  )
}
function About({ openTerminal }) {
  return (
    <section className="section" id="about">
      <div className="wrap about-grid" data-reveal>
        <div className="sport">
          <div
            className="prop racket"
            role="img"
            aria-label="A badminton racket, shuttlecock and bottle on a grassy court"
          />
          <Star className="sp1" />
          <Star className="sp3" />
          <span className="scribble">See you on court!</span>
        </div>
        <div className="content">
          <Kicker>About me</Kicker>
          <h2>
            From the court
            <br />
            to the <em>keyboard.</em>
          </h2>
          <p>
            I’m Radha, a first-year Artificial Intelligence student at MIT Academy of Engineering. I
            grew up playing badminton and competed at the national level.
          </p>
          <p>
            I love the little decisions that make a difference, like when to play a drop shot or
            where to put the undo button on a scoreboard. I’m learning to turn those ideas into
            websites, with a goal of becoming a UI/UX designer at Google.
          </p>
          <p>On campus, you’ll find me at Google Developer Groups (GDG) and the Drone Club.</p>
          <button className="text-link" onClick={openTerminal}>
            <SquareTerminal size={21} /> Explore in terminal <ArrowUpRight size={17} />
          </button>
        </div>
      </div>
    </section>
  )
}
const skillIcons = [CodeXml, Globe, Braces, Atom, Server, Cpu, Palette]
function Skills() {
  const [selected, setSelected] = useState(3)
  const [explored, setExplored] = useState(new Set([3]))
  const [name, title, description, group] = skills[selected]
  const choose = (i) => {
    setSelected(i)
    setExplored((previous) => new Set([...previous, i]))
  }
  return (
    <section id="skills" className="section tinted">
      <div className="wrap" data-reveal>
        <Kicker>My skills</Kicker>
        <h2>
          What I’m <em>growing.</em>
        </h2>
        <div className="skills-grid">
          <div className="keys">
            {skills.map(([name], i) => {
              const Icon = skillIcons[i]
              return (
                <button key={name} aria-pressed={selected === i} onClick={() => choose(i)}>
                  <Icon />
                  {name}
                </button>
              )
            })}
          </div>
          <Tilt className="skill-card">
            <div className="prop pot" />
            <div aria-live="polite" key={selected}>
              <div className="overline">{group}</div>
              <h3>{name}</h3>
              <h4>{title}</h4>
              <p>{description}</p>
              <div className="progress-label">
                Skills explored{' '}
                <span>
                  {explored.size} / {skills.length}
                </span>
              </div>
              <div className="progress" aria-hidden="true">
                {skills.map((_, i) => (
                  <i
                    key={i}
                    style={{ '--delay': i * 75 + 'ms' }}
                    className={i < explored.size ? 'filled' : ''}
                  />
                ))}
              </div>
            </div>
          </Tilt>
        </div>
      </div>
    </section>
  )
}
function Journey() {
  return (
    <section id="journey" className="section tinted">
      <div className="wrap journey" data-reveal>
        <div>
          <Kicker>My journey</Kicker>
          <h2>
            Little steps,
            <br />
            <em>big wins.</em>
          </h2>
          <div className="milestones">
            {[
              [
                GraduationCap,
                'First year · In progress',
                'MIT Academy of Engineering',
                'Engineering in Artificial Intelligence',
              ],
              [BookOpen, 'Class XII', 'Higher secondary', '80%'],
              [Sprout, 'Class X', 'Jawahar Navodaya Vidyalaya', '93.40%'],
            ].map(([Icon, caption, title, info]) => (
              <article key={title}>
                <span>
                  <Icon />
                </span>
                <div>
                  <div className="overline">{caption}</div>
                  <h3>{title}</h3>
                  <p>{info}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
        <Tilt className="win">
          <div className="prop trophy" role="img" aria-label="A gold trophy" />
          <div className="scribble">Personal highlight</div>
          <h3>National-level badminton</h3>
          <p>
            Competing at nationals taught me how to keep my head in a close game and come back ready
            for the next point.
          </p>
        </Tilt>
      </div>
    </section>
  )
}

function ContactForm() {
  const [draft, setDraft] = useState(null)
  const [copied, setCopied] = useState(false)
  function submit(event) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const [name, from, msg] = ['name', 'email', 'message'].map((key) => data.get(key).trim())
    const subject = 'Portfolio enquiry from ' + name
    const body = msg + '\n\n' + name + '\n' + from
    const query = new URLSearchParams({ subject, body }).toString().replaceAll('+', '%20')
    setDraft({
      body,
      mailto: 'mailto:' + email + '?' + query,
      gmail:
        'https://mail.google.com/mail/?' +
        new URLSearchParams({ view: 'cm', fs: '1', to: email, su: subject, body }),
    })
  }
  return (
    <form
      className="contact-form"
      onSubmit={submit}
      onChange={() => {
        setDraft(null)
        setCopied(false)
      }}
    >
      <label>
        Your name
        <input
          name="name"
          autoComplete="name"
          placeholder="Full name"
          required
          maxLength={75}
          pattern=".*\S.*"
        />
      </label>
      <label>
        Your email
        <input
          name="email"
          autoComplete="email"
          placeholder="you@example.com"
          type="email"
          required
          maxLength={140}
        />
      </label>
      <label>
        Message
        <textarea
          name="message"
          rows={4}
          placeholder="Tell me about your idea…"
          required
          maxLength={1200}
          onInput={(e) =>
            e.target.setCustomValidity(e.target.value.trim() ? '' : 'Please write a message.')
          }
        />
      </label>
      {draft ? (
        <div className="draft" role="status">
          <strong>Your draft is ready. Send it from your email account.</strong>
          <div className="actions">
            <a href={draft.mailto} className="btn">
              Email app <Send size={16} />
            </a>
            <a href={draft.gmail} className="text-link" {...external}>
              Gmail <ArrowUpRight size={16} />
            </a>
            <button
              className="text-link"
              type="button"
              onClick={async () => {
                try {
                  await navigator.clipboard.writeText(draft.body)
                  setCopied(true)
                } catch {
                  setCopied('failed')
                }
              }}
            >
              {copied === true ? <Check size={16} /> : <Copy size={16} />}
              {copied === 'failed' ? 'Select text above' : copied ? 'Copied' : 'Copy'}
            </button>
          </div>
        </div>
      ) : (
        <div className="form-end">
          <button className="btn">
            Prepare email <ArrowRight />
          </button>
          <small>Review and send in your email app.</small>
        </div>
      )}
    </form>
  )
}
function Contact() {
  return (
    <section id="contact" className="section contact">
      <div className="wrap contact-grid" data-reveal>
        <div>
          <div className="contact-title">
            <h2>
              Let’s <em>connect.</em>
            </h2>
            <div className="prop mailbox" />
          </div>
          <p>
            Have a project in mind, a design tip or a badminton challenge? I’d love to hear from
            you.
          </p>
          <div className="contact-links">
            <a href={'mailto:' + email}>
              <Mail />
              {email}
            </a>
            <a href={'tel:' + phone.replaceAll(' ', '')}>
              <Phone />
              {phone}
            </a>
          </div>
          <div className="socials">
            <a href={linkedin} {...external}>
              LinkedIn <ArrowUpRight />
            </a>
            <a href={github} {...external}>
              Site on GitHub <ArrowUpRight />
            </a>
          </div>
          <span className="status">
            <i />
            Open to collaborations
          </span>
        </div>
        <ContactForm />
      </div>
      <footer className="wrap">
        <span>© {new Date().getFullYear()} Radha Upadhaye</span>
        <a href="#home">
          Back to top <ArrowUp size={17} />
        </a>
      </footer>
    </section>
  )
}
function Console({ close }) {
  const [log, setLog] = useState([])
  const end = useRef(null)
  const dialog = useRef(null)
  const commands = {
    about:
      'Radha Upadhaye · AI engineering at MIT Academy of Engineering. National-level badminton player and aspiring UI/UX designer.',
    skills: skills.map((s) => s[0]).join(' · '),
    projects: projects.map((p) => p.name).join(' · '),
    journey: 'JNV · Class X 93.40% · Class XII 80% · First-year AI engineering',
    contact: email + ' · ' + phone,
    github: 'Source code and recent commits for this portfolio.',
  }
  useEffect(() => {
    dialog.current.showModal()
    dialog.current.querySelector('input').focus()
  }, [])
  useEffect(() => {
    end.current?.scrollIntoView({ block: 'nearest' })
  }, [log])
  function run(value) {
    const cmd = value.toLowerCase().trim()
    if (!cmd) return
    if (cmd === 'exit') return close()
    if (cmd === 'clear') return setLog([])
    const result = Object.hasOwn(commands, cmd)
      ? commands[cmd]
      : cmd === 'help'
        ? 'about, skills, projects, journey, contact, github, clear, exit'
        : 'Unknown command. Type help for a list.'
    setLog((l) => [...l.slice(-30), [cmd, result]])
    dialog.current.querySelector('input').focus()
  }
  return (
    <dialog
      className="console"
      ref={dialog}
      onCancel={close}
      aria-label="Portfolio terminal"
      onClick={(e) => {
        if (e.target === dialog.current) close()
      }}
    >
      <div>
        <div className="console-head">
          <Terminal />
          radha@portfolio{' '}
          <button className="circle" onClick={close} aria-label="Close terminal">
            <X />
          </button>
        </div>
        <div className="history" aria-live="polite">
          <p>Welcome to my garden! Type a command or choose one below.</p>
          <div className="commands">
            {Object.keys(commands).map((cmd) => (
              <button key={cmd} onClick={() => run(cmd)}>
                {cmd}
              </button>
            ))}
          </div>
          {log.map(([cmd, result], index) => (
            <div key={index}>
              <span>~ $ {cmd}</span>
              <p>{result}</p>
              {cmd === 'github' ? (
                <a href={github + '/commits/main/'} {...external}>
                  View GitHub activity ↗
                </a>
              ) : (
                Object.hasOwn(commands, cmd) && (
                  <a href={'#' + cmd} onClick={close}>
                    Go to {cmd} ↗
                  </a>
                )
              )}
            </div>
          ))}
          <div ref={end} />
        </div>
        <form
          onSubmit={(e) => {
            e.preventDefault()
            run(e.target.cmd.value)
            e.target.reset()
          }}
        >
          <ChevronRight />
          <input
            name="cmd"
            placeholder="Type help…"
            aria-label="Command"
            autoComplete="off"
            maxLength={80}
            autoFocus
          />
          <button aria-label="Run command">
            <ArrowRight />
          </button>
        </form>
      </div>
    </dialog>
  )
}
function App() {
  const [still, setStill] = useState(root.dataset.still === 'true')
  const [dark, setDark] = useState(root.dataset.theme === 'dark')
  const [terminal, setTerminal] = useState(false)
  useMotionEffects(still)
  const toggleTheme = () => {
    const theme = dark ? 'light' : 'dark'
    root.dataset.theme = theme
    save('theme', theme)
    setDark(!dark)
  }
  function toggleMotion() {
    save('motion', still ? 'on' : 'off')
    setStill(!still)
  }
  const openTerminal = () => setTerminal(true)
  return (
    <>
      <a className="skip" href="#about">
        Skip introduction
      </a>
      <Header dark={dark} toggleTheme={toggleTheme} />
      <main>
        <Hero still={still} openTerminal={openTerminal} toggleMotion={toggleMotion} />
        <About openTerminal={openTerminal} />
        <Skills />
        <Gallery />
        <Journey />
        <Contact />
      </main>
      {terminal && <Console close={() => setTerminal(false)} />}
    </>
  )
}
createRoot(document.getElementById('root')).render(<App />)
