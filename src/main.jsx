import React, { useEffect, useRef } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource-variable/manrope'
import '@fontsource-variable/golos-text'
import '@fontsource/cormorant-garamond/600.css'
import '@fontsource/cormorant-garamond/600-italic.css'
import '@fontsource/ibm-plex-mono/cyrillic-500.css'
import '@fontsource/ibm-plex-mono/latin-500.css'
import { assetBase, templates } from './data'
import { arrow, number } from './visual'
import { refOrder, useReferenceMotion } from './reference-parts'
import { Opora, Argument, Meridian, Kontur } from './reference-pages-a'
import { Stoik } from './stoik'
import { Takt, Lad, Glossa, Limit, Smysl } from './reference-pages-b'
import './gallery.css'
import './reference-base.css'
import './reference-a.css'
import './reference-b.css'
import './reference-mobile.css'
import './stoik.css'
import './features.css'
import './motion.css'

const permalink = (id) => `?template=${id}`
const gallery = './'
const pages = { opora: Opora, argument: Argument, meridian: Meridian, stoik: Stoik, kontur: Kontur, takt: Takt, lad: Lad, glossa: Glossa, limit: Limit, smysl: Smysl }
const premiumIds = new Set(templates.slice(5).map(t => t.id))
const ordered = refOrder.map(id => templates.find(t => t.id === id))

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
          <p>{template.upkeep}</p>
        </div>
      </a>
    </article>
  )
}

function Collection({ premium = false }) {
  const group = ordered.filter(template => premiumIds.has(template.id) === premium)
  return (
    <section className={`collection catalog-wrap ${premium ? 'collection-premium' : ''}`} id={premium ? 'premium' : 'base'}>
      <div className="collection-heading">
        <div>
          <div className="catalog-kicker"><span className="catalog-dot" /> {premium ? 'ПРЕМИУМ / 5' : 'БАЗОВЫЕ / 5'}</div>
          <h2>{premium ? 'Для развитой практики' : 'Для частной практики'}</h2>
        </div>
        <p>{premium ? 'Коммерческие споры, международные сделки, авторское право, банкротство и налоговая практика.' : 'Недвижимость, договоры, уголовная защита, трудовые споры и семейное право.'}</p>
      </div>
      <div className="preview-grid">
        {group.map(template => <PreviewCard key={template.id} template={template} index={refOrder.indexOf(template.id)} />)}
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
          <p>Имена и контакты демонстрационные. В макетах использованы фотографии Unsplash и сгенерированные иллюстрации.</p>
          <a href="#content">Наверх ↑</a>
        </div>
      </footer>
    </div>
  )
}

function Template({ t, index, standAlone = false, first = false }) {
  const premium = premiumIds.has(t.id)
  const id = (section) => `${t.id}-${section}`
  const siteRef = useRef(null)
  useReferenceMotion(siteRef)
  const Wrapper = standAlone ? 'main' : 'article'
  const Page = pages[t.id]

  return (
    <Wrapper className={`ref-page ref-${t.id}`} id={t.id} ref={siteRef} aria-labelledby={id('title')}>
      {!standAlone && <div className="template-divider"><span>{number(index)} / {t.name} · {premium ? 'Премиум' : 'Базовый'}</span><a href={permalink(t.id)}>Открыть отдельно {arrow}</a></div>}
      <Page t={t} id={id} first={first} />
    </Wrapper>
  )
}

function DemoBar({ index }) {
  const solo = index >= 0
  return (
    <div className="demo-bar">
      <a href={gallery}>← Каталог</a>
      <span>{solo ? `${number(index)} / 10 · ${ordered[index].name}` : 'Все 10 шаблонов'}</span>
      {solo ? <a href={permalink(ordered[(index + 1) % ordered.length].id)}>Следующий →</a>
        : <label><span className="sr-only">Перейти к шаблону</span><select defaultValue="" onChange={(event) => {
          document.getElementById(event.target.value)?.scrollIntoView()
        }}><option value="" disabled>К шаблону ↓</option>{ordered.map((t, i) => <option key={t.id} value={t.id}>{number(i)}. {t.name}</option>)}</select></label>}
    </div>
  )
}

function App() {
  const query = new URLSearchParams(location.search)
  const index = ordered.findIndex((t) => t.id === query.get('template'))
  const all = query.get('view') === 'all'
  const standalone = index >= 0
  const capture = query.has('capture')

  useEffect(() => {
    if (standalone) document.title = `${ordered[index].name} — ${ordered[index].role} · Правоформа`
    if (all) document.title = 'Все шаблоны — Правоформа'
    const target = document.getElementById(location.hash.slice(1))
    if (target) requestAnimationFrame(() => target.scrollIntoView())
  }, [all, index, standalone])

  if (standalone) return <>{!capture && <DemoBar index={index} />}<Template t={ordered[index]} index={index} standAlone first /></>
  if (all) return <><DemoBar index={-1} /><main>{ordered.map((t, i) => <Template key={t.id} t={t} index={i} first={i === 0} />)}</main></>
  return <Gallery />
}

createRoot(document.getElementById('root')).render(<App />)
