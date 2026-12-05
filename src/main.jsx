import React, { useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource-variable/manrope'
import '@fontsource-variable/golos-text'
import '@fontsource/cormorant-garamond/600.css'
import '@fontsource/cormorant-garamond/600-italic.css'
import '@fontsource/prata/400.css'
import '@fontsource/ibm-plex-mono/cyrillic-500.css'
import '@fontsource/ibm-plex-mono/latin-500.css'
import { assetBase, photo, templates } from './data'
import './gallery.css'
import './templates.css'

const arrow = <span className="diagonal-arrow" aria-hidden="true" />
const number = (index) => String(index + 1).padStart(2, '0')
const permalink = (id) => `?template=${id}`
const gallery = './'

function Image({ name, className = '', eager = false, width }) {
  const { src, alt, fallback } = photo(name, width)
  return (
    <img className={className} src={src} alt={alt} loading={eager ? 'eager' : 'lazy'}
      decoding="async" onError={(event) => {
        if (event.currentTarget.getAttribute('src') !== fallback) event.currentTarget.src = fallback
      }} />
  )
}

function GalleryMark() {
  return <i className="gallery-mark" aria-hidden="true"><i /><i /><i /></i>
}

function CatalogHeader() {
  return (
    <header className="catalog-header catalog-wrap">
      <a className="catalog-brand" href={gallery}><GalleryMark /> Правоформа</a>
      <nav aria-label="Коллекции">
        <a href="#base">Базовые</a><a href="#premium">Премиум</a>
      </nav>
      <a className="header-action" href="?view=all">Листать все {arrow}</a>
    </header>
  )
}

function PreviewCard({ template, index }) {
  return (
    <article className="preview-card">
      <a href={permalink(template.id)} aria-label={`Смотреть шаблон «${template.name}»`}>
        <div className={`preview-image preview-${template.id}`}>
          <img src={`${assetBase}previews/${template.id}.webp`} alt="" loading={index > 1 ? 'lazy' : 'eager'} width="1200" height="750" />
        </div>
        <div className="preview-meta">
          <div className="preview-label"><span>{number(index)}</span><span>{template.role}</span></div>
          <div className="preview-name"><h3>{template.name}</h3><span className="round-arrow" aria-hidden="true">{arrow}</span></div>
          <p>{template.upkeep}</p>
        </div>
      </a>
    </article>
  )
}

function Collection({ premium = false }) {
  const start = premium ? 5 : 0
  return (
    <section className={`collection catalog-wrap ${premium ? 'collection-premium' : ''}`} id={premium ? 'premium' : 'base'}>
      <div className="collection-heading">
        <div>
          <div className="catalog-kicker"><span className="catalog-dot" /> {premium ? '06–10 / ПРЕМИУМ' : '01–05 / БАЗОВЫЕ'}</div>
          <h2>{premium ? 'Для развитой практики' : 'Для частной практики'}</h2>
        </div>
        <p>{premium ? 'Выразительные композиции и интерактивные демо журнала, кейсов, расписания и других разделов.' : 'Сайты-визитки с услугами, контактами и одним разделом, который можно обновлять по мере работы.'}</p>
      </div>
      <div className="preview-grid">
        {templates.slice(start, start + 5).map((template, index) => <PreviewCard key={template.id} template={template} index={start + index} />)}
      </div>
    </section>
  )
}

function Gallery() {
  return (
    <div className="catalog">
      <a className="skip" href="#content">Перейти к коллекции</a>
      <CatalogHeader />
      <main id="content">
        <section className="catalog-hero catalog-wrap" data-enter>
          <div className="catalog-intro">
            <div className="catalog-kicker"><span className="catalog-dot" /> КОЛЛЕКЦИЯ ДЛЯ ЮРИСТОВ</div>
            <h1>Сайты для<br /> юридической<br /> <em>практики.</em></h1>
            <p>Десять готовых дизайнов для адвокатов, частных юристов и бюро. Выберите специализацию, стиль и разделы для своего сайта.</p>
            <a className="catalog-button" href="#base">Смотреть шаблоны <span aria-hidden="true">↓</span></a>
          </div>
          <div className="catalog-feature">
            <a className="feature-visual" href="?template=glossa" aria-label="Смотреть шаблон «Глосса»">
              <Image name="books" eager />
              <span className="feature-index">06 / 10</span>
              <span className="feature-title">Глосса<i>Авторские права</i></span>
              <span className="feature-arrow" aria-hidden="true">{arrow}</span>
            </a>
            <div className="feature-caption"><span><i /> АВТОРСКИЙ ЖУРНАЛ</span><span>ГЛОССА / ПРЕМИУМ</span></div>
          </div>
        </section>
        <Collection />
        <Collection premium />
      </main>
      <footer className="catalog-footer">
        <div className="catalog-wrap">
          <a className="catalog-brand" href={gallery}><GalleryMark /> Правоформа</a>
          <p>Демонстрационные имена, цифры и контакты. Фотографии Unsplash.</p>
          <a href="#content">Наверх ↑</a>
        </div>
      </footer>
    </div>
  )
}

function Mark({ shape }) {
  return <span className={`mark mark-${shape}`} aria-hidden="true"><i /></span>
}

function Hero({ t, id, first }) {
  return (
    <section className="legal-hero" data-enter aria-labelledby={id('title')}>
      <div className="legal-wrap hero-grid">
        <div className="hero-copy">
          <p className="legal-kicker"><i /> {t.role}</p>
          <h1 id={id('title')}>{t.title.map((line, index) => <span key={line} className={index === t.title.length - 1 ? 'hero-last' : ''}>{line}</span>)}</h1>
          <div className="hero-bottom">
            <p>{t.lead}</p>
            <a className="legal-button" href={`#${id('contact')}`}>{t.cta} {arrow}</a>
          </div>
        </div>
        <div className="hero-art">
          <Image name={t.hero} eager={first} />
          <span className="hero-frame" aria-hidden="true" />
        </div>
        <div className="hero-credit"><span>{t.person}</span><span>{t.city}</span></div>
      </div>
    </section>
  )
}

function Trust({ t }) {
  return (
    <div className="trust">
      <div className="legal-wrap trust-grid" aria-label="Практика в цифрах">
        {t.stats.map(([value, label]) => <div key={label}><strong>{value}</strong><span>{label}</span></div>)}
      </div>
    </div>
  )
}

function About({ t, id }) {
  return (
    <section className="legal-section about-section" id={id('about')}>
      <div className="legal-wrap about-grid">
        <div className="about-image"><Image name={t.portrait} width={760} /></div>
        <div className="about-copy">
          <p className="legal-kicker"><i /> Обо мне</p>
          <h2>{t.about}</h2>
          <p>{t.bio}</p>
          <div className="about-person"><Mark shape={t.mark} /><span><b>{t.person}</b><small>{t.role}</small></span></div>
        </div>
      </div>
    </section>
  )
}

function Services({ t, id }) {
  return (
    <section className="legal-section services-section" id={id('services')}>
      <div className="legal-wrap">
        <div className="legal-section-head">
          <p className="legal-kicker"><i /> Направления</p>
          <h2>Чем я могу помочь</h2>
        </div>
        <div className="services-grid">{t.services.map(([name, description], index) => (
          <article key={name}><span className="service-index" aria-hidden="true">{number(index)} /</span><h3>{name}</h3><p>{description}</p></article>
        ))}</div>
      </div>
    </section>
  )
}

function ResourceList({ t }) {
  return <div className="resource-list">{t.items.map(([title, detail], index) => (
    <article key={title}><span className="resource-index">{number(index)}</span><div><h3>{title}</h3><p>{detail}</p></div></article>
  ))}</div>
}

function Library({ t }) {
  return (
    <div className="resources-accordion">
      {t.items.map(([title, detail], index) => <details key={title} open={index === 0}>
        <summary><span className="resource-index">{number(index)}</span>{title}<span className="plus" aria-hidden="true" /></summary>
        <p>{detail}</p>
      </details>)}
    </div>
  )
}

function Cases({ t }) {
  const [active, setActive] = useState(0)
  return (
    <div className="case-slide">
      <div className="case-top"><span>ДЕЛО {number(active)} / {number(t.items.length - 1)}</span><div className="case-controls">
        <button type="button" aria-label="Предыдущий кейс" onClick={() => setActive((active + t.items.length - 1) % t.items.length)}>←</button>
        <button type="button" aria-label="Следующий кейс" onClick={() => setActive((active + 1) % t.items.length)}>→</button>
      </div></div>
      <div aria-live="polite"><h3>{t.items[active][0]}</h3><p>{t.items[active][1]}</p></div>
    </div>
  )
}

function Estimator({ t }) {
  return (
    <div className="estimator">
      {t.items.map(([label, choice]) => <label key={label}>{label}<select defaultValue={choice}>
        {[choice, 'Уточню на консультации'].map((value) => <option key={value}>{value}</option>)}
      </select></label>)}
      <div className="estimator-result"><span>ПЕРВИЧНЫЙ РАЗБОР</span><strong>45 минут</strong><small>Пример отображения результата</small></div>
    </div>
  )
}

function Calendar({ t }) {
  const [active, setActive] = useState(0)
  return (
    <div className="calendar">
      <div className="calendar-month">Декабрь 2026 <span>МСК</span></div>
      <div className="calendar-days">
        {['Вт', 'Чт', 'Пт'].map((day, index) => (
          <button type="button" key={day} aria-pressed={index === active} aria-label={t.items[index][0]} onClick={() => setActive(index)}>
            <span>{day}</span><b>{[15, 17, 18][index]}</b>
          </button>
        ))}
      </div>
      <div className="calendar-slot" aria-live="polite"><b>{t.items[active][0]}</b><span>{t.items[active][1]}</span></div>
    </div>
  )
}

const resourceViews = { glossa: Library, limit: Estimator, argument: Cases, meridian: Calendar, smysl: Library }

function Resources({ t, id }) {
  const View = resourceViews[t.id] || ResourceList
  return (
    <section className="legal-section resources-section" id={id('resources')}>
      <div className="legal-wrap resources-grid">
        <div className="resources-intro">
          <p className="legal-kicker"><i /> {t.module}</p>
          <h2>{t.moduleTitle}</h2><p>{t.moduleLead}</p>
        </div>
        <div className="resources-media"><Image name={t.extra} width={840} /></div>
        <div className="resources-content"><View t={t} /></div>
      </div>
    </section>
  )
}

function Contact({ t, id }) {
  return (
    <section className="contact-section" id={id('contact')}>
      <div className="legal-wrap contact-grid">
        <div><p className="legal-kicker"><i /> Связаться</p><h2>{t.ending}</h2></div>
        <div className="contact-lines">
          <div><span>Почта</span><strong>{`hello@${t.id}.example`}</strong></div>
          <div><span>Формат</span><strong>{t.city}</strong></div>
          <div><span>Первая встреча</span><strong>По предварительной договорённости</strong></div>
        </div>
      </div>
    </section>
  )
}

function useVisualMotion(ref, premium) {
  useEffect(() => {
    if (!premium || !ref.current) return
    const site = ref.current
    const media = window.matchMedia('(prefers-reduced-motion: no-preference) and (hover: hover) and (pointer: fine)')
    const image = site.querySelector('.hero-art img')
    const cursor = site.querySelector('.art-cursor')
    const motionArea = site.querySelector('.hero-art')
    let frame = 0

    const paint = () => {
      frame = 0
      if (!media.matches) {
        image.style.removeProperty('--parallax')
        return
      }
      const top = motionArea.getBoundingClientRect().top
      if (top < innerHeight && top > -motionArea.offsetHeight) {
        image.style.setProperty('--parallax', `${Math.max(-18, Math.min(20, top * -.045))}px`)
      }
    }
    const queue = () => { if (!frame) frame = requestAnimationFrame(paint) }
    const move = (event) => {
      if (!media.matches) return
      cursor.style.transform = `translate3d(${event.clientX}px,${event.clientY}px,0)`
      cursor.classList.add('visible')
    }
    const hide = () => cursor.classList.remove('visible')
    window.addEventListener('scroll', queue, { passive: true })
    media.addEventListener('change', queue)
    motionArea.addEventListener('pointermove', move)
    motionArea.addEventListener('pointerleave', hide)
    queue()
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', queue)
      media.removeEventListener('change', queue)
      motionArea.removeEventListener('pointermove', move)
      motionArea.removeEventListener('pointerleave', hide)
    }
  }, [ref, premium])
}

function Template({ t, index, standAlone = false, first = false }) {
  const premium = index >= 5
  const id = (section) => `${t.id}-${section}`
  const siteRef = useRef(null)
  useVisualMotion(siteRef, premium)
  const Wrapper = standAlone ? 'main' : 'article'
  return (
    <Wrapper className={`legal theme-${t.id} ${premium ? 'is-premium' : ''}`} id={t.id} ref={siteRef} aria-labelledby={id('title')}>
      {!standAlone && <div className="template-divider"><span>{number(index)} / {t.name} · {premium ? 'Премиум' : 'Базовый'}</span><a href={permalink(t.id)}>Открыть отдельно {arrow}</a></div>}
      <header className="legal-header"><div className="legal-wrap legal-nav">
        <a className="legal-brand" href={`#${t.id}`}><Mark shape={t.mark} />{t.name}</a>
        <nav aria-label={`Разделы сайта «${t.name}»`}>
          <a href={`#${id('about')}`}>Обо мне</a><a href={`#${id('services')}`}>Практика</a><a href={`#${id('resources')}`}>{t.module}</a>
        </nav>
        <a className="nav-contact" href={`#${id('contact')}`}>Связаться {arrow}</a>
      </div></header>
      <Hero t={t} id={id} first={first} />
      <Trust t={t} />
      {['kontur', 'opora', 'takt', 'limit', 'argument'].includes(t.id) ? <><Services t={t} id={id} /><About t={t} id={id} /></> : <><About t={t} id={id} /><Services t={t} id={id} /></>}
      <Resources t={t} id={id} />
      <Contact t={t} id={id} />
      <footer className="legal-footer"><div className="legal-wrap"><span>{t.name} · {t.person}</span><span>Демо-макет · фото Unsplash</span><a href={`#${t.id}`}>Наверх ↑</a></div></footer>
      {premium && <span className="art-cursor" aria-hidden="true" />}
    </Wrapper>
  )
}

function DemoBar({ index }) {
  const solo = index >= 0
  return (
    <div className="demo-bar">
      <a href={gallery}>← Каталог</a>
      <span>{solo ? `${number(index)} / 10 · ${templates[index].name}` : 'Все 10 шаблонов'}</span>
      {solo ? <a href={permalink(templates[(index + 1) % templates.length].id)}>Следующий →</a>
        : <label><span className="sr-only">Перейти к шаблону</span><select defaultValue="" onChange={(event) => {
          document.getElementById(event.target.value)?.scrollIntoView()
        }}><option value="" disabled>К шаблону ↓</option>{templates.map((t, i) => <option key={t.id} value={t.id}>{number(i)}. {t.name}</option>)}</select></label>}
    </div>
  )
}

function App() {
  const query = new URLSearchParams(location.search)
  const index = templates.findIndex((t) => t.id === query.get('template'))
  const all = query.get('view') === 'all'
  const standalone = index >= 0
  const capture = query.has('capture')

  useEffect(() => {
    if (standalone) document.title = `${templates[index].name} — ${templates[index].role} · Правоформа`
    if (all) document.title = 'Все шаблоны — Правоформа'
    const target = document.getElementById(location.hash.slice(1))
    if (target) requestAnimationFrame(() => target.scrollIntoView())
  }, [all, index, standalone])

  if (standalone) return <>{!capture && <DemoBar index={index} />}<Template t={templates[index]} index={index} standAlone first /></>
  if (all) return <><DemoBar index={-1} /><main>{templates.map((t, i) => <Template key={t.id} t={t} index={i} first={i === 0} />)}</main></>
  return <Gallery />
}

createRoot(document.getElementById('root')).render(<App />)
