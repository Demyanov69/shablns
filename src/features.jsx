import React, { useEffect, useId, useMemo, useState } from 'react'
import { assetBase } from './data'
import { arrow, number } from './visual'
import { Arrows, Choice, Head, Icon, Photo } from './reference-parts'

const fileTypes = /\.(pdf|docx?|png|jpe?g)$/i
const dateLabel = new Intl.DateTimeFormat('ru-RU', { timeZone: 'Europe/Moscow', day: 'numeric', month: 'long' })
const weekLabel = new Intl.DateTimeFormat('ru-RU', { timeZone: 'Europe/Moscow', weekday: 'short' })

function FeatureSection({ title, tag, lead, id, type, children }) {
  return <section className={`feature-section feature-${type} r-inner`} id={id} data-motion data-feature={type}>
    <div className="feature-heading"><Head tag={tag} title={title} lead={lead} /><span className="feature-trace" aria-hidden="true"><i /><i /><i /></span></div>
    {children}
  </section>
}

function Field({ label, children }) {
  const control = useId()
  return <div className="feature-field"><label htmlFor={control}>{label}</label>{React.cloneElement(children, { id: control })}</div>
}

function Input({ label, name, type = 'text', ...props }) {
  return <Field label={label}><input name={name} type={type} required {...props} /></Field>
}

function Dropdown({ label, name, values, placeholder, ...props }) {
  return <Field label={label}><select name={name} required {...props}>
    {placeholder && <option value="">{placeholder}</option>}
    {values.map(value => <option key={value}>{value}</option>)}
  </select></Field>
}

function Form({ title, submit, children, onComplete, className = '' }) {
  const [result, setResult] = useState('')
  return <form className={`feature-form ${className}`} aria-label={title} onSubmit={(event) => {
    event.preventDefault()
    const detail = onComplete?.(new FormData(event.currentTarget))
    setResult(detail || 'Обращение подготовлено в демо. Данные не отправлены.')
  }}>
    <h3>{title}</h3>
    <p className="feature-form-notice">Демо · Данные остаются в браузере</p>
    {children}
    <button className="feature-action" type="submit">{submit}{arrow}</button>
    <p className="feature-result" role="status">{result}</p>
  </form>
}

function FileDrop({ label, multiple = false, hint = 'PDF, DOC, DOCX, JPG или PNG · до 15 МБ' }) {
  const [files, setFiles] = useState([])
  const [dragging, setDragging] = useState(false)
  const [error, setError] = useState('')
  const add = (fileList) => {
    const selection = Array.from(fileList)
    const valid = selection.filter(file => fileTypes.test(file.name) && file.size <= 15 * 1024 * 1024)
    setFiles(multiple ? valid : valid.slice(0, 1))
    setError(valid.length === selection.length ? '' : 'Часть файлов не подходит по формату или размеру.')
  }
  return <div className="feature-file">
    <label className="file-drop" data-dragging={dragging}
      onDragOver={(event) => { event.preventDefault(); setDragging(true) }}
      onDragLeave={() => setDragging(false)}
      onDrop={(event) => { event.preventDefault(); setDragging(false); add(event.dataTransfer.files) }}>
      <Icon index={4} /><span><b>{label}</b><small>{hint}</small></span>
      <input type="file" accept=".pdf,.doc,.docx,.png,.jpg,.jpeg" multiple={multiple} onChange={(event) => add(event.currentTarget.files)} />
    </label>
    <div className="feature-file-list" aria-live="polite">
      {error && <p>{error}</p>}
      {files.length > 0 && <><ul>{files.map(({ name, size }, i) => <li key={`${name}-${size}-${i}`}>{name} · {Math.max(1, Math.round(size / 1024))} КБ</li>)}</ul><p>Файлы выбраны локально. Отправка отсутствует.</p></>}
    </div>
  </div>
}

const documents = [
  ['Покупка', 'Покупка квартиры', 'apartment.pdf'], ['Покупка', 'Дом и участок', 'house.pdf'],
  ['Аренда', 'Договор аренды', 'rent.pdf'], ['Сделка', 'Условия договора', 'contract.pdf'],
  ['Сделка', 'Передача объекта', 'transfer.pdf'], ['Сделка', 'Порядок расчётов', 'payment.pdf'],
]

export function OporaFeatures({ id }) {
  const filters = ['Все', 'Покупка', 'Аренда', 'Сделка']
  const [filter, setFilter] = useState(0)
  return <FeatureSection id={id('tools')} type="documents" tag="Недвижимость" title="Библиотека документов" lead="Памятки по покупке, аренде и оформлению сделки.">
    <div className="feature-split">
      <div className="feature-content">
        <Choice items={filters} active={filter} onChange={setFilter} />
        <div className="doc-grid">{documents.filter(([category]) => filter === 0 || category === filters[filter]).map(([category, title, filename]) => (
          <a className="doc-card" key={filename} href={`${assetBase}documents/${filename}`} download>
            <span className="doc-format"><Icon index={0} /> PDF</span><strong>{title}</strong><span>{category}{arrow}</span>
          </a>
        ))}</div>
      </div>
      <Form title="Записаться на консультацию" submit="Выбрать встречу" onComplete={data => `Формат «${data.get('format')}» выбран. Запись смоделирована.`}>
        <Input label="Имя" name="name" autoComplete="given-name" />
        <Input label="Электронная почта" name="email" type="email" autoComplete="email" />
        <Dropdown label="Формат консультации" name="format" values={['Онлайн', 'В офисе']} />
      </Form>
    </div>
  </FeatureSection>
}

export function ArgumentContactForm() {
  return <Form title="Контактная форма" submit="Подготовить обращение" onComplete={data => `Тема «${data.get('theme')}» выбрана. Обращение осталось в демо.`}>
    <Input label="Имя" name="name" autoComplete="given-name" />
    <Input label="Электронная почта" name="email" type="email" autoComplete="email" />
    <Dropdown label="Тема обращения" name="theme" placeholder="Выберите тему" values={['Недвижимость', 'Семья', 'Арбитраж']} />
    <Field label="О чём спор?"><textarea name="message" rows="3" required /></Field>
  </Form>
}

export function Articles({ items, themed = false }) {
  const filters = ['Все', ...new Set(items.map(([tag]) => tag))]
  const [tag, setTag] = useState(0)
  return <>
    {themed && <Choice items={filters} active={tag} onChange={setTag} />}
    <div className="feature-articles">
      {items.filter(([label]) => tag === 0 || label === filters[tag]).map(([label, title, caption, image, full]) => (
        <article className="feature-article" key={title}>
          <Photo name={image} width={760} />
          <div><span className="r-cap">{label}</span><h3>{title}</h3><p>{caption}</p>
            <details><summary>Читать статью {arrow}</summary><p>{full}</p></details>
          </div>
        </article>
      ))}
    </div>
  </>
}

export function MeridianServices({ items, id }) {
  return <div className="me-services-accordion" id={id('tools')}>
    <Head tag="Международная практика" title="Мои услуги" />
    <div className="feature-accordion">
      {items.map(([name, text], i) => <details key={name}>
        <summary><span className="feat-number">{number(i)}</span><strong>{name}</strong><span aria-hidden="true">+</span></summary>
        <p>{text}</p>
      </details>)}
    </div>
  </div>
}

export function MeridianCallback() {
  return <Form title="Заказать обратный звонок" submit="Запросить звонок" onComplete={() => 'Запрос на обратный звонок смоделирован. Номер никуда не отправлен.'}>
    <Input label="Имя" name="name" autoComplete="given-name" />
    <Input label="Номер телефона" name="phone" type="tel" autoComplete="tel" minLength="6" />
    <Dropdown label="Удобное время по Москве" name="time" values={['09:00–12:00', '12:00–15:00', '15:00–18:00']} />
  </Form>
}

const outcomes = [
  ['Первая инстанция', 'Оправдательный приговор', 'Пример довода о противоречии в доказательствах.', 'courtroom'],
  ['Апелляция', 'Решение отменено', 'Пример проверки порядка исследования материалов дела.', 'court'],
  ['Досудебная стадия', 'Дело прекращено', 'Пример сверки документов и процессуальных сроков.', 'document'],
]

export function StoikFeatures({ id }) {
  const [stars, setStars] = useState(0)
  return <FeatureSection id={id('cases')} type="verdicts" tag="Судебная практика" title="Кейсы" lead="Иллюстративные примеры результатов защиты.">
    <div className="verdict-grid">{outcomes.map(([tag, name, copy, image], i) => <article key={name}>
      <Photo name={image} width={760} /><div><span className="r-cap">{tag}</span><h3>{name}</h3><p>{copy}</p><span className="verdict-index">{number(i)}</span></div>
    </article>)}</div>
    <div id={id('review')} className="review-section">
      <div><Head title="Что можно улучшить?" lead="Оцените, насколько понятно прошёл разговор. В демонстрации отзыв виден только вам." /></div>
      <Form title="Оставить отзыв" submit="Показать отзыв" onComplete={() => `Вы выбрали ${stars} из 5. Отзыв остался в демо.`}>
        <fieldset className="star-field"><legend>Оценка</legend><div className="stars">{[1, 2, 3, 4, 5].map(i => <label key={i} data-filled={i <= stars}><input type="radio" name="rating" value={i} required onChange={() => setStars(i)} aria-label={`Оценка ${i} из 5`} /><span aria-hidden="true">★</span></label>)}</div></fieldset>
        <Field label="Ваш отзыв"><textarea rows="3" name="review" required /></Field>
      </Form>
    </div>
  </FeatureSection>
}

const milestones = [
  ['2014', 'Первые договорные проекты', 'Сопровождение поставок и договоров услуг.'],
  ['2018', 'Договорная работа в компании', 'Шаблоны, согласования и вопросы контрагентов.'],
  ['2022', 'Частная практика', 'Аудит договоров и сопровождение переговоров.'],
  ['Сейчас', 'Юридическая поддержка команд', 'Работа с договорами поставки, услуг и подряда.'],
]

export function KonturTimeline({ id }) {
  return <FeatureSection id={id('tools')} type="career" tag="Обо мне" title="Карьера Ильи Ветрова">
    <ol className="career-track">{milestones.map(([year, title, copy]) => <li key={year}><span>{year}</span><h3>{title}</h3><p>{copy}</p></li>)}</ol>
  </FeatureSection>
}

export function KonturOrder() {
  return <Form title="Заказать документ" submit="Подготовить запрос" onComplete={data => `Выбран документ «${data.get('document')}». Запрос не отправлен.`}>
    <Input label="Электронная почта" name="email" type="email" autoComplete="email" />
    <Dropdown label="Что подготовить?" name="document" values={['Договор поставки', 'Договор услуг', 'Протокол разногласий', 'Другой документ']} />
    <FileDrop label="Прикрепить черновик" />
  </Form>
}

function upcomingDates() {
  const tomorrow = new Date(Date.now() + 24 * 60 * 60 * 1000)
  return Array.from({ length: 7 }, (_, index) => {
    const date = new Date(tomorrow.getTime() + index * 24 * 60 * 60 * 1000)
    return { day: new Intl.DateTimeFormat('ru-RU', { timeZone: 'Europe/Moscow', day: 'numeric' }).format(date), label: dateLabel.format(date), weekday: weekLabel.format(date) }
  })
}

const publications = [
  ['Практическое пособие', 'Трудовой спор по шагам', 'Как собрать события, переписку и документы в одну хронологию.', 'books'],
  ['Статья', 'Какие даты имеют значение', 'Дата уведомления, вручения приказа и последнего рабочего дня.', 'writing'],
  ['Разбор', 'Когда пригодится переписка', 'Что сохранить перед разговором с работодателем.', 'calls'],
]

export function TaktFeatures({ id }) {
  const dates = useMemo(upcomingDates, [])
  const [selected, setSelected] = useState(0)
  const [publicity, setPublicity] = useState(0)
  const current = publications[publicity]
  const slots = ['10:30', '12:00', '16:30']
  const [time, setTime] = useState('')
  const [booking, setBooking] = useState('')
  function move(step) {
    setPublicity(index => (index + step + publications.length) % publications.length)
  }
  return <FeatureSection id={id('tools')} type="appointments" tag="Трудовая практика" title="Календарь встреч">
    <div className="feature-split takt-tools">
      <div className="meeting-calendar">
        <span className="r-cap">Ближайшие даты · МСК</span>
        <div className="calendar-days">{dates.map(({ day, weekday, label }, i) => (
          <button type="button" key={label} aria-label={label} aria-pressed={i === selected} onClick={() => { setSelected(i); setTime(''); setBooking('') }}>
            <small>{weekday}</small><b>{day}</b>
          </button>
        ))}</div>
        <b>{dates[selected].label}</b>
        <div className="calendar-slots">{slots.map(slot => <button key={slot} type="button" aria-pressed={time === slot} onClick={() => { setTime(slot); setBooking('') }}>{slot}</button>)}</div>
        <button type="button" className="feature-action" disabled={!time} onClick={() => setBooking(`${dates[selected].label}, ${time} МСК. Время выбрано в демо.`)}>Выбрать время {arrow}</button>
        <p className="feature-result" role="status">{booking}</p>
      </div>
      <div className="publication-slider" aria-label="Мои публикации">
        <div><h3>Мои публикации</h3><Arrows onPrev={() => move(-1)} onNext={() => move(1)} /></div>
        <article key={current[1]} aria-live="polite"><Photo name={current[3]} width={760} /><div><span className="r-cap">{current[0]}</span><h3>{current[1]}</h3><p>{current[2]}</p><small>{number(publicity)} / {number(publications.length - 1)}</small></div></article>
      </div>
    </div>
  </FeatureSection>
}

const casePrices = {
  'Первичная консультация': 4500,
  'Подготовка соглашения': 18000,
  'Раздел имущества': 32000,
  'Представительство в суде': 54000,
}
const deadlines = { 'Обычный срок': 1, 'В течение недели': 1.15, 'Срочное обращение': 1.35 }
const rubles = new Intl.NumberFormat('ru-RU', { style: 'currency', currency: 'RUB', maximumFractionDigits: 0 })

function downloadChecklist() {
  const link = document.createElement('a')
  link.href = `${assetBase}documents/family-checklist.pdf`
  link.download = 'Чек-лист к семейной консультации.pdf'
  document.body.append(link)
  link.click()
  link.remove()
  return 'Чек-лист скачивается. Адрес электронной почты не отправлен.'
}

export function LadFeatures({ id }) {
  const [scope, setScope] = useState(Object.keys(casePrices)[0])
  const [deadline, setDeadline] = useState(Object.keys(deadlines)[0])
  const total = Math.round(casePrices[scope] * deadlines[deadline] / 100) * 100
  return <FeatureSection id={id('tools')} type="estimate" tag="Первая встреча" title="Калькулятор стоимости услуг" lead="Демонстрационная оценка по типу дела и сроку.">
    <div className="feature-split">
      <div className="price-calculator">
        <Dropdown label="Тип дела" values={Object.keys(casePrices)} value={scope} onChange={(event) => setScope(event.target.value)} />
        <Dropdown label="Срок" values={Object.keys(deadlines)} value={deadline} onChange={(event) => setDeadline(event.target.value)} />
        <div className="price-output" aria-live="polite"><span>Ориентировочная стоимость</span><strong>{rubles.format(total)}</strong><small>Пример расчёта. Итог зависит от объёма работы.</small></div>
      </div>
      <Form title="Скачать чек-лист" submit="Скачать PDF" onComplete={downloadChecklist}>
        <p>Памятка перед первой семейной консультацией.</p>
        <Input label="Электронная почта" name="email" type="email" autoComplete="email" />
      </Form>
    </div>
  </FeatureSection>
}

const glossaPosts = [
  ['Авторство', 'Кому принадлежат исходники?', 'Какие условия сверить перед передачей дизайна.', 'portrait4', 'Проверьте, указаны ли в договоре исходники, способы использования и порядок передачи материалов. Отдельно запишите, кто отвечает за сторонние шрифты и иллюстрации.'],
  ['Бренды', 'Проверка названия проекта', 'Что подготовить до поиска совпадений.', 'client', 'Соберите варианты названия, описание товаров или услуг и рынки, где планируете их предлагать. Эти сведения помогут определить объём проверки.'],
  ['Лицензии', 'Иллюстрация для публикации', 'Что обсудить с автором и издателем.', 'gallery', 'Согласуйте, где выйдет иллюстрация, в каком виде её можно публиковать, какой срок использования нужен и как будет указано авторство.'],
  ['Авторство', 'Условия работы с подрядчиком', 'Как перечислить материалы, относящиеся к проекту.', 'discussion', 'Зафиксируйте, что подрядчик передаст вместе с результатом: макеты, исходники, инструкции и перечень лицензий на сторонние материалы.'],
]

const chatReplies = [
  ['Договор с автором', 'Для разбора договора подготовьте его проект и перечислите материалы, которые хотите использовать.'],
  ['Товарный знак', 'Для первой встречи подойдут варианты названия и описание продукта или услуги.'],
  ['Связаться с юристом', 'Контакты Алины Левиной есть в нижней части страницы.'],
]

export function GlossaFeatures({ id }) {
  const [open, setOpen] = useState(true)
  const [reply, setReply] = useState(null)
  return <FeatureSection id={id('tools')} type="journal" tag="Интеллектуальные права" title="Мои статьи" lead="Заметки об авторстве, брендах и лицензиях.">
    <Articles items={glossaPosts} themed />
    <aside className="feature-chat" aria-label="Онлайн-чат">
      <button type="button" className="chat-launcher" aria-expanded={open} aria-controls={id('chat-panel')} onClick={() => setOpen(value => !value)}><Icon index={2} /><span>Онлайн-чат</span><span>{open ? '−' : '+'}</span></button>
      {open && <div className="chat-panel" id={id('chat-panel')}>
        <p>Здравствуйте! Какой вопрос вы хотите обсудить?</p>
        <div className="chat-topics">{chatReplies.map(([label, message]) => <button key={label} type="button" onClick={() => setReply({ label, message })}>{label}</button>)}</div>
        {reply && <div aria-live="polite"><p className="chat-user">{reply.label}</p><p>{reply.message}</p></div>}
      </div>}
    </aside>
  </FeatureSection>
}

const caseStages = [
  ['Получены документы', 'Договоры и выписки собраны в исходное досье.'],
  ['Идёт анализ', 'Юрист проверяет документы и формирует список вопросов.'],
  ['Подготовка позиции', 'Следующий шаг после сверки обстоятельств и требований.'],
]

export function LimitFeatures({ id }) {
  const [stage, setStage] = useState(1)
  return <FeatureSection id={id('tools')} type="client" tag="Дело в работе" title="Кабинет клиента" lead="Демонстрационное дело № 024 · Банкротство компании">
    <div className="feature-split">
      <div className="client-status">
        <div><Icon index={2} /><div><span className="r-cap">Статус дела</span><h3>{caseStages[stage][0]}</h3></div></div>
        <div className="client-meter" style={{ '--stage': stage + 1 }} aria-hidden="true"><i /></div>
        <Choice items={caseStages.map(([name]) => name)} active={stage} onChange={setStage} />
        <p aria-live="polite">{caseStages[stage][1]}</p>
      </div>
      <div className="client-uploader"><h3>Загрузить документы</h3><p>Перетащите файлы в область или выберите их в проводнике.</p><FileDrop label="Выбрать документы" multiple /></div>
    </div>
  </FeatureSection>
}

const offices = [
  { label: 'Москва', position: [27, 55], address: 'Центральный округ · встреча по записи', hours: 'Будни, 10:00–18:00 МСК' },
  { label: 'Санкт-Петербург', position: [19, 25], address: 'Центральный район · переговорная по записи', hours: 'Будни, 10:00–18:00 МСК' },
  { label: 'Казань', position: [54, 46], address: 'Деловой центр · встреча по договорённости', hours: 'Будни, 10:00–17:00 МСК' },
]

function OfficeMap() {
  const [office, setOffice] = useState(0)
  return <div className="feature-office">
    <div className="office-map" role="group" aria-label="Интерактивная схема офисов">
      <svg viewBox="0 0 640 350" preserveAspectRatio="none" aria-hidden="true">
        <path className="map-land" d="M0 50L150 22 230 58 292 30 377 75 487 37 640 71V350H0Z" />
        <path className="map-water" d="M0 318C105 250 154 281 187 228S190 149 264 149 357 182 390 114 489 130 505 77 529 23 568 0" />
        <path className="map-roads" d="M0 110L184 147 338 92 640 200M10 290L180 192 345 164 640 76M101 0L175 193 207 350M350 0L345 164 482 350M586 0L488 144 630 350M0 242L276 258 554 212 640 235" />
      </svg>
      {offices.map(({ label, position }, i) => <button type="button" key={label} className="office-marker" aria-label={label} aria-pressed={i === office}
        style={{ '--x': `${position[0]}%`, '--y': `${position[1]}%` }} onClick={() => setOffice(i)}><span aria-hidden="true" /><b>{label}</b></button>)}
    </div>
    <div className="office-address" aria-live="polite"><h3>{offices[office].label}</h3><p>{offices[office].address}</p><span>{offices[office].hours}</span></div>
  </div>
}

function nextWebinar() {
  const moscowOffset = 3 * 60 * 60 * 1000
  const local = new Date(Date.now() + moscowOffset)
  let days = (4 - local.getUTCDay() + 7) % 7
  if (days === 0 && local.getUTCHours() >= 19) days = 7
  return Date.UTC(local.getUTCFullYear(), local.getUTCMonth(), local.getUTCDate() + days, 19) - moscowOffset
}

function WebinarTimer() {
  const [target] = useState(nextWebinar)
  const [remaining, setRemaining] = useState(() => Math.max(0, Math.ceil((target - Date.now()) / 1000)))
  useEffect(() => {
    const interval = setInterval(() => {
      const seconds = Math.max(0, Math.ceil((target - Date.now()) / 1000))
      setRemaining(seconds)
      if (seconds === 0) clearInterval(interval)
    }, 1000)
    return () => clearInterval(interval)
  }, [target])
  const parts = [Math.floor(remaining / 86400), Math.floor(remaining / 3600) % 24, Math.floor(remaining / 60) % 60, remaining % 60]
  return <div className="webinar-timing">
    <span>{dateLabel.format(target)} · 19:00 МСК</span>
    <div className="webinar-clock" role="timer" aria-label="До начала вебинара">
      {parts.map((part, i) => <span key={i}><b>{String(part).padStart(2, '0')}</b><small>{['дни', 'часы', 'минуты', 'секунды'][i]}</small></span>)}
    </div>
  </div>
}

export function SmyslFeatures({ id }) {
  return <FeatureSection id={id('tools')} type="offices" tag="Налоговая практика" title="Офисы и встречи" lead="Выберите город на демонстрационной схеме.">
    <div className="feature-split">
      <OfficeMap />
      <div className="feature-video"><h3>Видеовизитка</h3><video aria-label="Видеовизитка Елены Савиной" controls playsInline preload="none" poster={`${assetBase}media/smysl-video-poster.webp`} width="1280" height="720">
        <source src={`${assetBase}media/smysl-intro.mp4`} type="video/mp4" />
        <a href={`${assetBase}media/smysl-intro.mp4`}>Скачать видеовизитку</a>
      </video><p>Короткая презентация практики Елены Савиной.</p></div>
    </div>
    <div className="webinar-card">
      <div><Head tag="Открытый вебинар" title="Как подготовиться к налоговой проверке" /><WebinarTimer /></div>
      <Form title="Запись на вебинар" submit="Записаться в демо" onComplete={() => 'Регистрация подготовлена в демо. Письмо не отправлено.'}>
        <Input label="Имя" name="name" autoComplete="given-name" />
        <Input label="Электронная почта" name="email" type="email" autoComplete="email" />
      </Form>
    </div>
  </FeatureSection>
}
