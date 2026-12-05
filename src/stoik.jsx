import React, { useState } from 'react'
import { assetBase } from './data'
import { arrow } from './visual'
import { Action, Arrows, Brand, ContactDetails, Head, Icon, Photo, Silhouette } from './reference-parts'
import { practices } from './reference-copy'
import { StoikFeatures } from './features'

const sections = [
  ['services', 'Практика'], ['about', 'Обо мне'], ['cases', 'Кейсы'],
  ['review', 'Отзывы'], ['contact', 'Контакты'],
]

function StoikNav({ t, id }) {
  const links = (onClick) => sections.map(([key, title]) => (
    <a key={key} href={`#${id(key)}`} onClick={onClick}>{title}</a>
  ))
  return <header className="st-nav">
    <Brand t={t} />
    <nav className="st-nav-links" aria-label="Разделы сайта">{links()}</nav>
    <Action href={`#${id('contact')}`}>На консультацию</Action>
    <details className="st-nav-menu">
      <summary aria-label="Разделы сайта"><span aria-hidden="true">☰</span></summary>
      <nav aria-label="Мобильная навигация">{links((event) => {
        event.currentTarget.closest('details').open = false
      })}</nav>
    </details>
  </header>
}

const consultation = [
  ['Получена повестка', 'Уточнить статус, дату и основание вызова.'],
  ['Идёт проверка', 'Обсудить участие адвоката в ближайших действиях.'],
  ['Назначено заседание', 'Собрать материалы и сверить сроки подготовки.'],
  ['Вынесено решение', 'Разобрать доводы и возможный порядок обжалования.'],
  ['Нужна вторая оценка', 'Определить, какие вопросы требуют повторной проверки.'],
]

export function Stoik({ t, id, first }) {
  const { fan, orbit } = practices.stoik
  const [active, setActive] = useState(1)
  const [topic, setTopic] = useState(0)
  const center = Math.floor(fan.length / 2)
  const select = step => setActive(current => (current + step + fan.length) % fan.length)

  return <>
    <div className="st-hero-shell r-wide" data-motion>
      <StoikNav t={t} id={id} />
      <section className="st-hero">
        <Silhouette name="stoik" />
        <div className="st-hero-copy">
          <span className="st-tag">{t.role}</span>
          <h1 id={id('title')}>Сергей<br />Волков</h1>
          <p>{t.lead}</p>
        </div>
        <div className="st-hero-facts">
          <span><b>15 лет</b> адвокатской практики</span><span><b>3 стадии</b> от проверки до суда</span>
        </div>
        <div className="st-hero-art">
          <Photo name="man3" className="st-portrait" eager={first} />
          <span className="st-hero-label"><Icon />Проверка · Следствие · Суд</span>
          <span className="st-hero-label st-hero-label-secondary"><Icon index={2} />Адвокат ведёт дело лично</span>
        </div>
        <div className="st-hero-action"><Action href={`#${id('contact')}`}>{t.cta}</Action></div>
      </section>
    </div>
    <section className="st-fan r-wide" id={id('services')} data-motion>
      <Head tag="Услуги" title="С какими вопросами ко мне обращаются" />
      <Arrows onPrev={() => select(-1)} onNext={() => select(1)} />
      <div className="st-fan-view" id={id('scene')} role="group" aria-label="Направления уголовной практики" onKeyDown={(event) => {
        if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
          event.preventDefault()
          select(event.key === 'ArrowLeft' ? -1 : 1)
        }
      }}>
        {fan.map(([label, , , image], i) => {
          const slot = ((i - active + center + fan.length) % fan.length) - center
          const depth = Math.abs(slot)
          return <button type="button" key={label} aria-pressed={i === active} aria-label={label} onClick={() => setActive(i)}
            style={{ '--slot': slot, '--depth': depth, zIndex: fan.length - depth }}>
            <Photo name={image} /><span className="st-card-label">{label}<span className="r-round-arrow">{arrow}</span></span>
          </button>
        })}
      </div>
      <p className="st-fan-answer" aria-live="polite"><strong>{fan[active][1]}.</strong> {fan[active][2]}</p>
    </section>
    <section className="st-orbit r-inner" id={id('about')} data-motion>
      <Head tag="Обо мне" title="Стратегия для каждого этапа дела" lead="Веду уголовные дела лично. На первой встрече определяю процессуальный статус и обсуждаю ближайшие действия." />
      <div className="st-orbit-board">
        <div className="st-orbit-center"><img className="st-dossier-art" src={`${assetBase}illustrations/stoik.webp`} alt="Иллюстрация судебного досье" loading="lazy" width="900" height="900" /></div>
        {orbit.map(([name, copy], i) => <article className={`st-point st-point-${i}`} key={name}><span aria-hidden="true" /><div><h3>{name}</h3><p>{copy}</p></div></article>)}
      </div>
    </section>
    <StoikFeatures id={id} />
    <section className="st-final r-wide" id={id('resources')} data-motion>
      <div className="st-final-head"><Head title="Когда стоит начать с консультации" /><p>Выберите ближайший к вашей ситуации этап.</p></div>
      <div className="st-questions" aria-label="Поводы для консультации">
        {consultation.map(([label, description], i) => <button key={label} type="button" aria-pressed={topic === i} onClick={() => setTopic(i)}><strong>{label}</strong><span>{description}</span></button>)}
      </div>
      <div className="st-final-bottom">
        <span className="st-giant" aria-hidden="true">ДОСЬЕ</span>
        <details className="st-contact" id={id('contact')}>
          <summary><Icon index={2} /><span className="st-contact-label"><b>{t.person}</b><small>Защита по уголовным делам</small></span><span className="st-contact-cta">Контакты {arrow}</span></summary>
          <ContactDetails t={t} />
        </details>
      </div>
    </section>
  </>
}
