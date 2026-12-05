import React, { useEffect, useRef } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource-variable/manrope'
import '@fontsource-variable/golos-text'
import '@fontsource/cormorant-garamond/600.css'
import '@fontsource/cormorant-garamond/600-italic.css'
import '@fontsource/prata/400.css'
import '@fontsource/ibm-plex-mono/cyrillic-500.css'
import '@fontsource/ibm-plex-mono/latin-500.css'
import { assetBase, templates } from './data'
import { arrow, Mark, number } from './visual'
import { Edition } from './editions'
import './gallery.css'
import './templates.css'
import './editions.css'
import './scenes.css'
import { reels } from './reels'

const permalink = (id) => `?template=${id}`
const gallery = './'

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
        <div className="preview-visuals">
          <div className="preview-image">
            <img src={`${assetBase}previews/${template.id}.webp`} alt="" loading={index > 1 ? 'lazy' : 'eager'} width="1200" height="750" />
          </div>
          <div className="preview-strip" aria-hidden="true">
            <img src={`${assetBase}previews/${template.id}-long.webp`} alt="" loading="lazy" width="270" height="1250" />
          </div>
        </div>
        <div className="preview-meta">
          <div className="preview-label"><span>{number(index)}</span><span>{template.role}</span></div>
          <div className="preview-name"><h3>{template.name}</h3><span className="round-arrow" aria-hidden="true">{arrow}</span></div>
          <p>{reels[template.id].motion} · {template.upkeep}</p>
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
        <p>{premium ? 'Разворот авторского журнала, судебная картотека, календарь встреч и другие интерактивные демо.' : 'Договорная папка, досье на объект, хронология трудового спора и другие форматы для частной практики.'}</p>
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
            <p>Десять готовых дизайнов для адвокатов, частных юристов и бюро. Сравните композиции, сценарии прокрутки и разделы для своей практики.</p>
            <a className="catalog-button" href="#base">Смотреть шаблоны <span aria-hidden="true">↓</span></a>
          </div>
          <div className="catalog-feature">
            <div className="cover-grid">
              <a className="cover-main" href="?template=argument" aria-label="Смотреть сайт «Аргумент»">
                <img src={`${assetBase}previews/argument.webp`} alt="" width="1200" height="750" fetchPriority="high" />
                <span>Аргумент {arrow}</span>
              </a>
              <a href="?template=opora" aria-label="Смотреть сайт «Опора»">
                <img src={`${assetBase}previews/opora.webp`} alt="" width="1200" height="750" /><span>Опора {arrow}</span>
              </a>
              <a href="?template=glossa" aria-label="Смотреть сайт «Глосса»">
                <img src={`${assetBase}previews/glossa.webp`} alt="" width="1200" height="750" /><span>Глосса {arrow}</span>
              </a>
            </div>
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
          <a href={`#${id('about')}`}>Обо мне</a><a href={`#${id('services')}`}>Практика</a><a href={`#${id('scene')}`}>Демо</a><a href={`#${id('resources')}`}>{t.module}</a>
        </nav>
        <a className="nav-contact" href={`#${id('contact')}`}>Связаться {arrow}</a>
      </div></header>
      <Edition t={t} id={id} first={first} />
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
