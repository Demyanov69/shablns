import React, { useEffect, useRef, useState } from 'react'
import { Image, arrow, number } from './visual'
import { reels } from './reels'

function useScrollSignal(ref, count, onPhase) {
  useEffect(() => {
    const element = ref.current
    if (!element) return
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    let frame = 0
    let visible = false
    let previous = -1
    const draw = () => {
      frame = 0
      if (media.matches) {
        element.style.removeProperty('--progress')
        return
      }
      const bounds = element.getBoundingClientRect()
      const progress = Math.max(0, Math.min(1, (innerHeight * .82 - bounds.top) / (bounds.height + innerHeight * .38)))
      element.style.setProperty('--progress', progress.toFixed(4))
      const inner = Math.max(0, Math.min(.999, (innerHeight * .21 - bounds.top) / Math.max(1, bounds.height - innerHeight * .65)))
      const phase = Math.floor(inner * count)
      if (onPhase && phase !== previous) {
        previous = phase
        onPhase(phase)
      }
    }
    const queue = () => {
      if (visible && !frame) frame = requestAnimationFrame(draw)
    }
    const observe = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      queue()
    }, { rootMargin: '20% 0px' })
    observe.observe(element)
    window.addEventListener('scroll', queue, { passive: true })
    window.addEventListener('resize', queue)
    media.addEventListener('change', queue)
    return () => {
      observe.disconnect()
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', queue)
      window.removeEventListener('resize', queue)
      media.removeEventListener('change', queue)
    }
  }, [ref, count, onPhase])
}

function Portrait({ name, eager, className = '' }) {
  return <figure className={`edition-photo scene-photo ${className}`}><Image name={name} eager={eager} /></figure>
}

function CoverGraphic({ t, first }) {
  const shot = reels[t.id].portrait
  if (t.id === 'kontur') return <div className="cover-art cover-papers">
    <Portrait name={shot} eager={first} className="hero-art" />
    <div className="cover-chips" aria-hidden="true"><span><i /> Условия сделки</span><span><i /> Редакция договора</span><span><i /> План переговоров</span></div>
  </div>
  if (t.id === 'opora') return <div className="cover-art property-cover">
    <Portrait name="woman2" eager={first} className="hero-art" />
    <div className="property-tag" aria-hidden="true"><span>ПРОВЕРКА ПЕРЕД СДЕЛКОЙ</span><b>Досье объекта</b></div>
  </div>
  if (t.id === 'argument') return <div className="cover-art docket-cover">
    <div className="docket-rules" aria-hidden="true" />
    <div className="docket-portrait"><Portrait name={shot} eager={first} className="hero-art" /><span className="folio">КОММЕРЧЕСКИЕ СПОРЫ</span></div>
    <i className="docket-orbit" aria-hidden="true" />
  </div>
  if (t.id === 'meridian') return <div className="cover-art cross-cover">
    <Portrait name={shot} eager={first} className="hero-art" />
    <div className="cross-pass" aria-hidden="true"><span>ДЕЛОВОЙ МАРШРУТ</span><b>RU <i /> EN</b></div>
    <span className="cross-coordinate">МОСКВА · ОНЛАЙН</span>
  </div>
  const shapes = { lad: 'cover-arc', takt: 'cover-academy', stoik: 'cover-hex', glossa: 'cover-pop', limit: 'cover-lime', smysl: 'cover-wave' }
  return <div className={`cover-art ${shapes[t.id]}`}>
    <Portrait name={shot} eager={first} className="hero-art" />
    <span className="cover-shape" aria-hidden="true" />
    {t.id === 'glossa' && <span className="cover-sun" aria-hidden="true">✦</span>}
    {t.id === 'stoik' && <Portrait name="discussion" eager={first} className="hex-detail" />}
    {t.id === 'limit' && <span className="cover-index" aria-hidden="true">3 / РОЛИ В ДЕЛЕ</span>}
  </div>
}

export function Landing({ t, id, first }) {
  const ref = useRef(null)
  const l = reels[t.id]
  useScrollSignal(ref, 1)
  return <section className={`legal-hero scene-landing landing-${t.id}`} data-enter ref={ref}>
    <div className="legal-wrap landing-grid">
      <div className="landing-copy hero-copy">
        <p className="legal-kicker"><i />{t.role}</p>
        <h1 id={id('title')}>{l.title.map((line, i) => <span className={i === l.title.length - 1 ? 'hero-last' : undefined} key={line}>{line}</span>)}</h1>
        <div className="hero-action"><p>{t.lead}</p><a className="legal-button" href={`#${id('contact')}`}>{t.cta}{arrow}</a></div>
      </div>
      <CoverGraphic t={t} first={first} />
      {t.id === 'takt' && <a className="academy-entry" href={`#${id('scene')}`}><span>6 тем для первого разбора</span>{arrow}</a>}
      {t.id === 'meridian' && <div className="cross-tray"><a href={`#${id('scene')}`}>Маршрут сделки {arrow}</a><span>RU / EN</span></div>}
      {t.id === 'smysl' && <div className="wave-tray"><Portrait name="desk" /><Portrait name="meeting3" /><Portrait name="writing" /></div>}
      <div className="hero-credit"><span>{t.person}</span><span>{t.city}</span></div>
    </div>
  </section>
}

function SectionHeading({ data }) {
  return <div className="section-lead reel-head">
    <p className="legal-kicker"><i />{data.module}</p><h2>{data.chapter}</h2><p className="section-summary">{data.intro}</p>
  </div>
}

function Choice({ cards, active, select }) {
  return <div className="scene-choices">{cards.map(([label], i) => <button key={label} type="button" aria-pressed={i === active} onClick={() => select(i)}>{label}</button>)}</div>
}

function Card({ card, className = '' }) {
  const [label, title, detail, name] = card
  return <article className={`scene-card ${className}`}>
    <Portrait name={name} />
    <div><span className="folio">{label}</span><h3>{title}</h3><p>{detail}</p></div>
  </article>
}

function MotionFrame({ t, id, content, sticky = false, autoSelect = false }) {
  const ref = useRef(null)
  const data = reels[t.id]
  const [active, setActive] = useState(sticky ? 1 : 0)
  useScrollSignal(ref, data.cards.length, autoSelect ? setActive : undefined)
  return <section className={`scene-reel reel-${t.id} ${sticky ? 'reel-sticky' : ''}`} ref={ref} id={id('scene')} data-scroll={t.id}>
    <div className="legal-wrap reel-inner">
      <SectionHeading data={data} />
      {content({ cards: data.cards, active, setActive })}
    </div>
  </section>
}

function ContractReel(props) {
  return <MotionFrame {...props} content={({ cards, active, setActive }) => <>
    <div className="steps-line"><i aria-hidden="true" /><Choice cards={cards} active={active} select={setActive} /></div>
    <div className="agreement-stage" aria-live="polite">
      <Card card={cards[active]} />
      <div className="agreement-preview" aria-hidden="true"><span className="folio">ЛИСТ СОГЛАСОВАНИЯ / {number(active)}</span><b>{cards[active][1]}</b><span /><span /><span /><span /><span /></div>
    </div>
  </>} />
}

function FamilyReel(props) {
  return <MotionFrame {...props} content={({ cards, active, setActive }) => <div className="family-reel-grid">
    <div className="family-reel-photo"><Portrait name={cards[active][3]} /><span aria-hidden="true" /></div>
    <div className="family-reel-copy">
      <Choice cards={cards} active={active} select={setActive} />
      <div className="scene-answer" aria-live="polite"><h3>{cards[active][1]}</h3><p>{cards[active][2]}</p></div>
    </div>
  </div>} />
}

function PropertyReel(props) {
  const track = useRef(null)
  const scroll = (i) => {
    const element = track.current
    const target = element?.children[i]
    if (target) element.scrollTo({ left: target.offsetLeft, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' })
  }
  return <MotionFrame {...props} content={({ cards, active, setActive }) => <>
    <Choice cards={cards} active={active} select={(i) => { setActive(i); scroll(i) }} />
    <div className="property-track" ref={track} aria-label="Галерея объектов" tabIndex="0">
      {cards.map((card) => <Card key={card[0]} card={card} />)}
    </div>
  </>} />
}

function SchoolReel(props) {
  return <MotionFrame {...props} content={({ cards }) => <>
    <div className="school-progress" aria-hidden="true"><span /></div>
    <div className="school-grid">{cards.map(([label, title, detail, name], i) => <details className="school-slot" key={label} style={{ '--i': i }}>
      <summary><Portrait name={name} /><span><small>{label}</small><b>{title}</b><i aria-hidden="true">+</i></span></summary>
      <p>{detail}</p>
    </details>)}</div>
  </>} />
}

function HexReel(props) {
  return <MotionFrame {...props} content={({ cards, active, setActive }) => <div className="hex-area">
    <div className="hex-map"><i aria-hidden="true" /><Portrait name={cards[active][3]} /><span className="hex-chip">{number(active)}</span></div>
    <div><Choice cards={cards} active={active} select={setActive} /><div className="scene-answer" aria-live="polite"><h3>{cards[active][1]}</h3><p>{cards[active][2]}</p></div></div>
  </div>} />
}

function FolioReel(props) {
  return <MotionFrame {...props} content={({ cards, active, setActive }) => <>
    <div className="folio-rail">
      {cards.map(([label, title, , name], i) => <button key={label} type="button" aria-pressed={i === active} onClick={() => setActive(i)} style={{ '--i': i }}>
        <Portrait name={name} /><span className="folio">{label}</span><b>{title}</b><span className="folio-arrow">{arrow}</span>
      </button>)}
    </div>
    <div className="folio-annotation" aria-live="polite"><strong>{cards[active][1]}</strong><p>{cards[active][2]}</p></div>
  </>} />
}

function FanReel(props) {
  return <MotionFrame {...props} sticky autoSelect content={({ cards, active, setActive }) => <div className="fan-scene">
    <div className="fan-tiles">
      {cards.map(([label, , , name], i) => <button type="button" key={label} aria-pressed={i === active} onClick={() => setActive(i)} style={{ '--slot': i - active, zIndex: cards.length - Math.abs(i - active) }}>
        <Portrait name={name} /><span>{label}</span>
      </button>)}
    </div>
    <div className="fan-answer" aria-live="polite">
      <button type="button" aria-label="Предыдущий сценарий" onClick={() => setActive((active + cards.length - 1) % cards.length)}>←</button>
      <div><h3>{cards[active][1]}</h3><p>{cards[active][2]}</p></div>
      <button type="button" aria-label="Следующий сценарий" onClick={() => setActive((active + 1) % cards.length)}>→</button>
    </div>
  </div>} />
}

function DocketReel(props) {
  return <MotionFrame {...props} sticky autoSelect content={({ cards, active, setActive }) => <div className="docket-scene">
    <div className="docket-object"><span className="docket-page page-a" aria-hidden="true" /><span className="docket-page page-b" aria-hidden="true" /><Portrait name={cards[active][3]} /><span className="folio">МАТЕРИАЛЫ ДЕЛА / {number(active)}</span></div>
    <div><Choice cards={cards} active={active} select={setActive} /><div className="scene-answer" aria-live="polite"><h3>{cards[active][1]}</h3><p>{cards[active][2]}</p></div></div>
  </div>} />
}

function RouteReel(props) {
  return <MotionFrame {...props} sticky autoSelect content={({ cards, active, setActive }) => <>
    <div className="route-plates">
      {cards.map(([label, title, , name], i) => <button key={label} type="button" aria-pressed={i === active} onClick={() => setActive(i)} style={{ '--shift': i - 1 }}>
        <Portrait name={name} /><span><small>{label}</small><b>{title}</b></span>
      </button>)}
    </div>
    <p className="route-answer" aria-live="polite">{cards[active][2]}</p>
  </>} />
}

function WaveReel(props) {
  return <MotionFrame {...props} content={({ cards }) => <div className="wave-accordion">
    {cards.map(([label, title, detail, name]) => <details key={label}><summary><span className="folio">{label}</span><b>{title}</b><span aria-hidden="true">+</span></summary><div><Portrait name={name} /><p>{detail}</p></div></details>)}
  </div>} />
}

const scenes = {
  kontur: ContractReel, lad: FamilyReel, opora: PropertyReel, takt: SchoolReel, stoik: HexReel,
  glossa: FolioReel, limit: FanReel, argument: DocketReel, meridian: RouteReel, smysl: WaveReel,
}

export function Showcase({ t, id }) {
  const Scene = scenes[t.id]
  return <Scene t={t} id={id} />
}
