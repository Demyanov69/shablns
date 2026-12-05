import React, { useEffect, useRef } from 'react'
import { Image, Mark, arrow, number } from './visual'

export const refOrder = ['opora', 'argument', 'meridian', 'stoik', 'kontur', 'takt', 'lad', 'glossa', 'limit', 'smysl']

export function useReferenceMotion(ref) {
  useEffect(() => {
    const page = ref.current
    if (!page) return
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    const scenes = [...page.querySelectorAll('[data-motion]')]
    const active = new Set()
    let frame = 0

    const draw = () => {
      frame = 0
      for (const scene of active) {
        const { top, height } = scene.getBoundingClientRect()
        const amount = Math.max(0, Math.min(1, (innerHeight * .86 - top) / (height + innerHeight * .42)))
        scene.style.setProperty('--travel', amount.toFixed(3))
      }
    }
    const queue = () => {
      if (!media.matches && active.size && !frame) frame = requestAnimationFrame(draw)
    }
    const observer = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting } of entries) {
        if (isIntersecting) active.add(target)
        else active.delete(target)
      }
      queue()
    }, { rootMargin: '14% 0px' })
    scenes.forEach(scene => observer.observe(scene))
    const preference = () => {
      if (media.matches) scenes.forEach(scene => scene.style.removeProperty('--travel'))
      else queue()
    }
    window.addEventListener('scroll', queue, { passive: true })
    window.addEventListener('resize', queue)
    media.addEventListener('change', preference)
    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', queue)
      window.removeEventListener('resize', queue)
      media.removeEventListener('change', preference)
      cancelAnimationFrame(frame)
    }
  }, [ref])
}

export function Photo({ name, className = '', eager, width }) {
  return <figure className={`r-photo ${className}`}><Image name={name} eager={eager} width={width} /></figure>
}

const silhouettes = {
  stoik: 'M.43 .253 C.427 .216 .438 .179 .475 .166 C.507 .153 .552 .156 .587 .17 C.63 .184 .644 .219 .649 .248 C.666 .242 .677 .267 .664 .291 C.658 .31 .627 .328 .623 .348 L.624 .375 C.629 .397 .664 .412 .701 .423 C.75 .435 .792 .443 .818 .464 C.855 .494 .868 .544 .889 .573 C.916 .614 .944 .631 .944 .679 C.936 .712 .915 .724 .879 .721 L.876 1 .285 1 C.285 .907 .29 .827 .303 .744 C.317 .717 .302 .705 .278 .691 C.258 .67 .254 .627 .244 .588 C.232 .542 .228 .5 .23 .473 C.237 .449 .278 .439 .319 .428 C.375 .412 .426 .393 .457 .369 L.465 .339 C.451 .326 .443 .308 .442 .295 C.427 .305 .42 .276 .419 .269 C.416 .253 .427 .251 .43 .253Z',
  opora: 'M.18 .27 C.19 .11 .28 .025 .44 .005 C.56 -.007 .68 .061 .72 .18 C.75 .25 .758 .362 .779 .46 C.785 .524 .824 .569 .888 .618 C.967 .683 1 .808 1 1 L0 1 C.023 .844 .052 .726 .117 .649 L.237 .54 C.187 .461 .168 .351 .18 .27Z',
  kontur: 'M.29 .14 C.307 .08 .36 .039 .47 .037 C.59 .029 .635 .083 .66 .157 C.678 .219 .672 .256 .699 .276 C.718 .318 .68 .382 .652 .431 L.666 .485 C.725 .496 .856 .526 .925 .562 C.99 .622 1 .728 1 1 L.012 1 C.039 .847 .082 .724 .172 .647 C.238 .573 .298 .536 .364 .499 L.337 .431 C.296 .39 .267 .313 .263 .254 C.259 .219 .267 .185 .29 .14Z',
  takt: 'M.39 .402 C.387 .325 .39 .244 .43 .184 C.467 .122 .498 .09 .554 .084 C.606 .079 .656 .116 .675 .176 C.692 .221 .682 .284 .697 .332 C.708 .375 .745 .394 .772 .437 C.811 .502 .814 .609 .804 .715 C.795 .793 .797 .887 .827 1 L.325 1 C.296 .892 .29 .77 .307 .665 C.319 .581 .344 .532 .36 .472 C.372 .448 .383 .427 .39 .402Z',
  glossa: 'M.176 .25 C.194 .14 .262 .042 .405 .013 C.484 -.007 .62 .007 .707 .063 C.762 .112 .804 .207 .82 .276 C.845 .356 .852 .433 .862 .498 C.858 .569 .824 .605 .778 .639 C.859 .658 .91 .693 .95 .749 C.987 .82 1 .915 1 1 L0 1 C.009 .927 .042 .825 .073 .792 C.116 .741 .236 .706 .309 .667 L.308 .589 C.263 .562 .215 .531 .196 .481 C.175 .434 .178 .388 .177 .35 C.174 .325 .167 .286 .176 .25Z',
}

export function Silhouette({ name }) {
  return <svg className="r-clip-defs" width="0" height="0" aria-hidden="true">
    <defs><clipPath id={`r-silhouette-${name}`} clipPathUnits="objectBoundingBox"><path d={silhouettes[name]} /></clipPath></defs>
  </svg>
}

export function Head({ tag, title, lead, className = '' }) {
  return <div className={`r-head ${className}`}>
    {tag && <span className="r-cap">{tag}</span>}
    <h2>{title}</h2>
    {lead && <p>{lead}</p>}
  </div>
}

export function Action({ href, children, kind = '' }) {
  return <a className={`r-action ${kind}`} href={href}>{children}{arrow}</a>
}

export function Brand({ t, stacked = false }) {
  return <a className={`r-brand ${stacked ? 'r-brand-stack' : ''}`} href={`#${t.id}`} aria-label={t.name}>
    <Mark shape={t.mark} /> <span>{t.name}{stacked && <small>юридическая практика</small>}</span>
  </a>
}

const defaultNav = [['about', 'Обо мне'], ['services', 'Практика'], ['resources', 'Материалы'], ['contact', 'Контакты']]

export function Nav({ t, id, links = defaultNav, className = '', stacked, centerBrand, action = true }) {
  return <header className={`r-nav ${className}`}>
    <Brand t={t} stacked={stacked} />
    <nav aria-label="Разделы сайта">
      {links.map(([key, title]) => <a key={key} href={`#${id(key)}`}>{title}</a>)}
    </nav>
    {action && <Action href={`#${id('contact')}`}>{t.cta}</Action>}
    {centerBrand && <a className="r-nav-last" href={`#${id('contact')}`}>Связаться {arrow}</a>}
  </header>
}

export function SiteFooter({ t, id, columns = [], className = '' }) {
  return <footer className={`r-footer ${className}`}>
    <div className="r-inner">
      <div className="r-footer-grid">
        <div><Brand t={t} stacked /><p>{t.city}</p><p>{`hello@${t.id}.example`}</p></div>
        {columns.map(([label, ...entries]) => <div key={label}><h3>{label}</h3>{entries.map(([key, text]) => <a key={text} href={`#${id(key)}`}>{text}</a>)}</div>)}
        <a className="r-up" href={`#${t.id}`}>Наверх ↑</a>
      </div>
      <div className="r-credit">Демонстрационный сайт · Фотографии Unsplash</div>
    </div>
  </footer>
}

export function ContactDetails({ t }) {
  return <div className="r-contact-details"><strong>{t.person}</strong><span>{`hello@${t.id}.example`}</span><span>{t.city}</span></div>
}

export function MockForm({ fields = ['Имя', 'Почта', 'Суть вопроса'], label = 'Пример обращения', action = 'Отправить' }) {
  return <div className="r-mock-form" aria-label="Демонстрационный вид формы">
    <strong>{label}</strong>
    {fields.map((field, i) => <span className={`r-field field-${i}`} key={field}>{field}</span>)}
    <span className="r-field-action">{action}</span>
  </div>
}

export function Subscribe({ title, text, label = 'Ваш e-mail' }) {
  return <div className="r-subscribe"><div><h2>{title}</h2>{text && <p>{text}</p>}</div><div className="r-mock-inline" aria-label="Демонстрационный вид подписки"><span>{label}</span><b>Подписаться</b></div></div>
}

export function Choice({ items, active, onChange, className = '' }) {
  return <div className={`r-choice ${className}`}>{items.map((label, index) => <button type="button" aria-pressed={active === index} key={label} onClick={() => onChange(index)}>{label}</button>)}</div>
}

export function Arrows({ onPrev, onNext, className = '' }) {
  return <div className={`r-arrows ${className}`}><button type="button" onClick={onPrev} aria-label="Назад">←</button><button type="button" onClick={onNext} aria-label="Вперёд">→</button></div>
}

export function Icon({ index = 0, className = '' }) {
  const signs = ['▤', '◇', '◎', '⌑', '▧', '≋', '⊞', '§']
  return <span className={`r-icon ${className}`} aria-hidden="true">{signs[index % signs.length]}</span>
}

export function FileObject({ title, label, variant = 0 }) {
  return <div className={`r-object r-object-${variant % 4}`} aria-hidden="true">
    <span className="object-edge" />
    <div className="object-face">
      <span className="object-folio">{label}</span><i className="object-mark" />
      <strong>{title}</strong><span className="object-lines" />
    </div>
    <i className="object-tab" />
  </div>
}

export function Roadmap({ items, className = '' }) {
  return <ol className={`r-roadmap ${className}`}>{items.map(([name, text], i) => <li key={name}>
    <span className="r-step">{number(i)}</span><div><h3>{name}</h3><p>{text}</p></div>
  </li>)}</ol>
}

export function NoteList({ items, className = '' }) {
  return <div className={`r-note-list ${className}`}>{items.map(([name, text], i) => <article key={name}><Icon index={i} /><div><h3>{name}</h3><p>{text}</p></div></article>)}</div>
}

export function Qa({ items }) {
  return <div className="r-qa">{items.map(([name, text]) => <details key={name}><summary>{name}<span aria-hidden="true">+</span></summary><p>{text}</p></details>)}</div>
}
