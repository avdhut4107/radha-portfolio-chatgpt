import React, { useState, useEffect, useRef } from 'react'
import { ArrowUpRight, CodeXml, Leaf, X } from 'lucide-react'
import { Tilt } from './effects'
import { projects, github } from './data'
import Focus from './focus'
import Rally from './rally'
import Hue from './hue'

const demos = { focus: Focus, rally: Rally, hue: Hue }
function Preview({ id }) {
  return (
    <div className={'preview ' + id} aria-hidden="true">
      {id === 'focus' ? (
        <div className="clock-face">
          <Leaf />
          <b>25:00</b>
          <small>FOCUS</small>
        </div>
      ) : id === 'rally' ? (
        <div className="score">
          <div>21</div>
          <div>19</div>
        </div>
      ) : (
        <div className="palette">
          {['#625598', '#f49489', '#fce6a4', '#96d8a4', '#306754'].map((c) => (
            <i key={c} style={{ background: c }} />
          ))}
        </div>
      )}
    </div>
  )
}
function Demo({ project, close }) {
  const ref = useRef(null)
  const Tool = demos[project.id]
  useEffect(() => {
    ref.current.showModal()
  }, [])
  return (
    <dialog
      ref={ref}
      className="demo"
      aria-labelledby="project-name"
      onCancel={close}
      onClick={(e) => {
        if (e.target === ref.current) close()
      }}
    >
      <div>
        <div className="demo-head">
          <h3 id="project-name">{project.name}</h3>
          <button className="circle" onClick={close} aria-label="Close demo">
            <X />
          </button>
        </div>
        <Tool />
      </div>
    </dialog>
  )
}

export function Gallery() {
  const [filter, setFilter] = useState('All')
  const [project, setProject] = useState(null)
  return (
    <section className="section" id="projects">
      <div className="wrap" data-reveal>
        <div className="kicker">
          <Leaf size={17} /> Mini projects
        </div>
        <div className="gallery-head">
          <h2>
            Built for <em>practice.</em>
          </h2>
          <div className="filters">
            {['All', 'React', 'JavaScript', 'CSS'].map((tag) => (
              <button key={tag} aria-pressed={filter === tag} onClick={() => setFilter(tag)}>
                {tag}
              </button>
            ))}
          </div>
        </div>
        <div className="cards" aria-live="polite">
          {projects
            .filter((p) => filter === 'All' || p.tags.includes(filter))
            .map((p) => (
              <Tilt key={p.id} className="project">
                <button
                  className="open-preview"
                  onClick={() => setProject(p)}
                  aria-label={'Try ' + p.name}
                >
                  <Preview id={p.id} />
                </button>
                <div className="description">
                  <div className="overline">{p.tags.join('  /  ')}</div>
                  <h3>{p.name}</h3>
                  <p>{p.description}</p>
                  <div className="project-links">
                    <button className="text-link" onClick={() => setProject(p)}>
                      Live Demo <ArrowUpRight size={18} />
                    </button>
                    <a
                      className="source"
                      target="_blank"
                      rel="noopener noreferrer"
                      href={github + '/blob/main/src/' + p.id + '.jsx'}
                    >
                      <CodeXml size={18} /> GitHub
                    </a>
                  </div>
                </div>
              </Tilt>
            ))}
        </div>
      </div>
      {project && <Demo project={project} close={() => setProject(null)} />}
    </section>
  )
}
