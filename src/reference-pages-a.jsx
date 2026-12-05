import React, { useState } from 'react'
import { arrow, number } from './visual'
import { Action, Arrows, Brand, Choice, ContactDetails, FileObject, Head, Icon, MockForm, Nav, NoteList, Photo, Qa, Silhouette, SiteFooter, Subscribe } from './reference-parts'
import { practices } from './reference-copy'

const navFive = [['services', 'Практика'], ['about', 'Обо мне'], ['scene', 'Разборы'], ['resources', 'Материалы'], ['contact', 'Контакты']]

export function Opora({ t, id, first }) {
  const block = practices.opora
  const [active, setActive] = useState(0)
  return <>
    <Nav t={t} id={id} links={navFive} stacked className="r-inner op-nav" />
    <section className="op-hero" data-motion>
      <Silhouette name="opora" />
      <span className="op-wash" aria-hidden="true" /><span className="op-spark" aria-hidden="true">✦</span>
      <div className="op-hero-copy">
        <h1 id={id('title')}>Право<br />на сделку<em>с опорой</em></h1>
        <p>{t.lead}</p>
        <div><Action href={`#${id('scene')}`}>Смотреть разборы</Action><a href={`#${id('about')}`}>Обо мне ↗</a></div>
      </div>
      <div className="op-hero-art"><Photo name="man2" eager={first} /><i aria-hidden="true" /><span>ДОКУМЕНТЫ<br />ДО АВАНСА</span></div>
    </section>
    <section className="op-about r-inner" id={id('about')}>
      <Photo name="interior" />
      <div><Head title="Я Марк Синицын" tag="Обо мне" /><p>{t.bio}</p><em>Марк</em></div>
      <ul>{block.services.slice(0, 5).map(([name], i) => <li key={name}><Icon index={i} />{name}</li>)}</ul>
    </section>
    <section className="op-work r-wide" id={id('scene')} data-motion>
      <header><h2>Разборы сделок</h2><Action href={`#${id('services')}`} kind="outline">К услугам</Action></header>
      <div className="op-work-grid" id={id('resources')}>
        {block.cases.map(([label, title, , image], i) => <button key={label} type="button" aria-pressed={i === active} onClick={() => setActive(i)}>
          <div><small>{label}</small><b>{title}</b></div><Photo name={image} /><span className="r-round-arrow">{arrow}</span>
        </button>)}
      </div>
      <p className="op-work-answer" aria-live="polite">{block.cases[active][2]}</p>
    </section>
    <section className="op-expertise r-wide" id={id('services')}>
      <div><Head title="Юридические услуги" /><NoteList items={block.services} /></div>
      <div><Head title="Что вы получаете" /><div className="op-proof">{[['Выписка', 'сверенные сведения'], ['Договор', 'правки к проекту'], ['Риски', 'по пунктам'], ['Расчёты', 'порядок платежей']].map(([title, sub]) => <article key={title}><b>{title}</b><span>{sub}</span></article>)}</div></div>
    </section>
    <section className="op-quotes r-inner"><Head title="Как проходит работа" /><div>
      {block.quotes.map(([name, quote, image]) => <article key={name}><strong aria-hidden="true">“</strong><p>{quote}</p><footer><Photo name={image} /><span>{name}<small>Пример обратной связи</small></span></footer></article>)}
    </div></section>
    <section className="op-contact r-inner" id={id('contact')}>
      <div><h2>Сделка<br /><em>начинается</em></h2><ContactDetails t={t} /></div>
      <span className="op-contact-sun" aria-hidden="true">✦</span>
      <article><h3>{t.ending}</h3><p>Укажите тип объекта, стадию сделки и сроки.</p><span className="r-contact-email">{`hello@${t.id}.example`}</span></article>
    </section>
  </>
}

export function Argument({ t, id, first }) {
  const data = practices.argument
  const [active, setActive] = useState(0)
  return <>
    <Nav t={t} id={id} links={navFive} className="r-inner ar-nav" />
    <section className="ar-opening" data-motion>
      <Photo name="architecture" eager={first} className="ar-left-cut" />
      <Photo name="portrait7" eager={first} className="ar-hero-cut" />
      <div className="r-inner ar-opening-inner">
        <div className="ar-hero-copy"><h1 id={id('title')}>Удержать позицию.<br /><em>Доказать в суде.</em></h1><p>{t.lead}</p><div><Action href={`#${id('scene')}`}>Смотреть практику</Action><Action href={`#${id('contact')}`} kind="light">Связаться</Action></div></div>
        <div className="ar-about" id={id('about')}><Head title="Обо мне" /><p>{t.bio}</p><a href={`#${id('services')}`}>Направления практики ↗</a></div>
        <Subscribe title="Заметки из практики" text="Разбираю документы, сроки и позиции по коммерческим спорам." />
      </div>
    </section>
    <section className="ar-practice" id={id('services')} data-motion>
      <Photo name="man3" className="ar-practice-cut" />
      <div className="ar-practice-inner" id={id('scene')}>
        <Head title="Направления практики" lead="Выберите тип коммерческого спора." />
        <div className="ar-case-thumbs">{data.cases.map(([label, , , photo], i) => <button type="button" key={label} aria-pressed={active === i} onClick={() => setActive(i)}><Photo name={photo} /><span>{label}</span></button>)}</div>
        <div className="ar-case-copy" aria-live="polite"><h3>{data.cases[active][1]}</h3><p>{data.cases[active][2]}</p><Action href={`#${id('contact')}`}>{t.cta}</Action></div>
      </div>
    </section>
    <div className="ar-accent" id={id('resources')} data-motion>
      <section className="r-inner ar-events"><Head title="Этапы работы" lead="От первого разговора до исполнения решения." />
        <div>{data.events.map(([name, copy], i) => <article key={name}><Photo name={['document', 'office', 'court', 'writing'][i]} /><div><h3>{name}</h3><p>{copy}</p></div></article>)}</div>
      </section>
      <section className="ar-articles r-inner"><Head title="Заметки о спорах" /><div>
        {data.articles.map(([label, title, copy, image]) => <article key={label}><Photo name={image} /><h3>{title}</h3><p>{copy}</p></article>)}
      </div><Action href={`#${id('contact')}`} kind="dark">Обсудить ситуацию</Action></section>
    </div>
    <section className="ar-contact" id={id('contact')}><Photo name="architecture" /><div className="r-inner"><div><Head title="Связаться" lead="Укажите предмет спора и ближайшую процессуальную дату." /><MockForm fields={['Имя', 'Стадия спора', 'Краткое описание']} /></div><div><Brand t={t} /><ContactDetails t={t} /></div></div></section>
    <SiteFooter t={t} id={id} />
  </>
}

function MeridianCards({ cards, active }) {
  return <div className="me-package-grid">{cards.map(([label, title, copy, image], i) => <article key={label} className={i === active ? 'me-active-card' : ''}>
    <Photo name={image} /><Icon index={i + 1} />
    <div><span className="r-cap">{label}</span><h3>{title}</h3><p>{copy}</p></div>
  </article>)}</div>
}

export function Meridian({ t, id, first }) {
  const data = practices.meridian
  const [active, setActive] = useState(1)
  const [caseIndex, setCaseIndex] = useState(2)
  return <>
    <div className="me-top r-inner"><Brand t={t} /><span>Международная практика</span><span>{t.city}</span><Action href={`#${id('contact')}`} kind="outline">Назначить встречу</Action></div>
    <Nav t={t} id={id} links={navFive} className="r-inner me-nav" action={false} />
    <section className="me-hero" data-motion>
      <div className="me-hero-inner r-inner"><div><span className="r-cap">Сопровождение сделки</span><h1 id={id('title')}>Сделки через границы<br />с понятными условиями</h1><p>{t.lead}</p><div><Action href={`#${id('services')}`}>Смотреть практику</Action><Action href={`#${id('contact')}`} kind="dark">{t.cta}</Action></div></div><Photo name="woman3" eager={first} /></div>
    </section>
    <section className="me-service" id={id('services')}><div className="r-inner"><Head tag="Практика" title="Чем могу помочь" lead="Веду договоры и переговоры, когда работа идёт в нескольких странах." /><div className="me-service-grid">{data.services.map(([name, copy], i) => <article key={name}><Icon index={i} /><h3>{name}</h3><p>{copy}</p><a href={`#${id('scene')}`}>Подробнее ↗</a></article>)}</div></div></section>
    <section className="me-about r-inner" id={id('about')}>
      <div><Head tag="Обо мне" title="Две юрисдикции. Одна рабочая версия." lead={t.bio} /><div className="me-bars" aria-hidden="true">{['Договоры', 'Переговоры', 'Координация'].map((name, i) => <div key={name}><span>{name}</span><i style={{ '--bar': `${78 + i * 7}%` }} /></div>)}</div><div className="me-sign"><Photo name="woman3" /><b>{t.person}</b></div></div>
      <div className="me-hexes" data-motion><Photo name="meeting2" /><Photo name="document" /><span>RU<br />EN</span></div>
    </section>
    <section className="me-packages" id={id('scene')} data-motion><div className="r-inner">
      <Head tag="Форматы работы" title="Юридические пакеты сделки" lead="Объём сопровождения зависит от этапа и числа участников." />
      <Choice items={data.packages.map(([label]) => label)} active={active} onChange={setActive} />
      <MeridianCards active={active} cards={data.packages} />
    </div></section>
    <section className="me-results r-inner"><Head title="Что остаётся после работы" />
      <div>{[['RU / EN', 'Согласованный текст'], ['Право', 'Правила исполнения'], ['Сроки', 'График действий'], ['Документы', 'Комплект закрытия']].map(([title, text]) => <article key={title}><b>{title}</b><p>{text}</p></article>)}</div>
    </section>
    <section className="me-cases"><Head title="Примеры международной практики" lead="Типовые задачи в проектах с участниками из разных стран." />
      <div className="me-case-row">{data.packages.slice(0, 5).map(([label, title, , image], i) => <button key={label} type="button" aria-pressed={caseIndex === i} onClick={() => setCaseIndex(i)}><Photo name={image} /><span>{title}</span></button>)}</div>
    </section>
    <section className="me-contact" id={id('contact')}>
      <div className="r-inner"><div><Head title="Обсудим вашу сделку" lead="Для начала перечислите страны сторон, стадию переговоров и ключевой вопрос." /><ContactDetails t={t} /></div><Photo name="mediator" /><MockForm label="Назначить встречу" fields={['Имя', 'Страны участников', 'Этап сделки', 'Комментарий']} action="Запись на консультацию" /></div>
    </section>
    <div className="me-facts r-inner"><article><Icon index={2} /><div><h3>Очно или онлайн</h3><p>Согласуем удобный формат.</p></div></article><article><Icon index={4} /><div><h3>Русский или английский</h3><p>Работаю с обеими версиями.</p></div></article></div>
    <section className="me-faq r-inner"><Head tag="Перед встречей" title="Частые вопросы" /><Qa items={data.faq} /></section>
    <section className="me-posts r-inner" id={id('resources')}><Head tag="Публикации" title="Свежие материалы" /><div>{data.posts.map(([label, title, copy, image]) => <article key={label}><Photo name={image} /><div><small>{label}</small><h3>{title}</h3><p>{copy}</p></div></article>)}</div></section>
    <div className="me-partner r-inner"><span>Договоры</span><span>Переговоры</span><span>RU / EN</span><span>Расчёты</span><span>Координация</span></div>
    <Subscribe title="Заметки о международных сделках" />
    <SiteFooter t={t} id={id} columns={[[ 'Практика', ['services','Услуги'], ['scene','Пакеты']], ['Информация',['about','Обо мне'],['resources','Публикации']], ['Связаться',['contact','Назначить встречу']]]} />
  </>
}

export function Stoik({ t, id, first }) {
  const data = practices.stoik
  const [active, setActive] = useState(1)
  const [topic, setTopic] = useState(0)
  const select = step => setActive((active + step + data.fan.length) % data.fan.length)
  return <>
    <div className="st-hero-shell r-wide" data-motion>
      <Nav t={t} id={id} links={navFive} />
      <section className="st-hero">
        <div><span className="r-cap">Адвокат по уголовным делам</span><h1 id={id('title')}>Сергей<br />Волков</h1><p>{t.lead}</p><Action href={`#${id('contact')}`}>{t.cta}</Action><div className="st-hero-facts"><span><b>15 лет</b> адвокатской практики</span><span><b>3 стадии</b> от проверки до суда</span></div></div>
        <Photo name="man3" eager={first} /><span className="st-hero-label"><Icon />Проверка · Следствие · Суд</span>
      </section>
    </div>
    <section className="st-fan r-wide" id={id('services')} data-motion>
      <Head tag="Услуги" title="С какими вопросами ко мне обращаются" />
      <Arrows onPrev={() => select(-1)} onNext={() => select(1)} />
      <div className="st-fan-view" id={id('scene')}>
        {data.fan.map(([label, , , image], i) => <button type="button" key={label} aria-pressed={i === active} onClick={() => setActive(i)} style={{ '--shift': i - active, '--depth': Math.abs(i - active), zIndex: 6 - Math.abs(i - active) }}>
          <Photo name={image} /><span>{label} {arrow}</span>
        </button>)}
      </div>
      <p className="st-fan-answer" aria-live="polite"><strong>{data.fan[active][1]}</strong> {data.fan[active][2]}</p>
    </section>
    <section className="st-orbit r-inner" id={id('about')} data-motion>
      <Head tag="Обо мне" title="Стратегия для каждого этапа дела" lead="Веду уголовные дела лично. На первой встрече определяю процессуальный статус и обсуждаю ближайшие действия." />
      <div className="st-orbit-board"><div className="st-orbit-center"><FileObject title="Материалы дела" label="СТОИК" variant={2} /></div>
        {data.orbit.map(([name, copy], i) => <article className={`st-point st-point-${i}`} key={name}><span aria-hidden="true" /><div><h3>{name}</h3><p>{copy}</p></div></article>)}
      </div>
    </section>
    <section className="st-final r-wide" id={id('resources')} data-motion>
      <div><Head title="Когда стоит начать с консультации" /><p>Выберите ближайший к вашей ситуации этап.</p></div>
      <Choice items={data.topics} active={topic} onChange={setTopic} />
      <span className="st-giant" aria-hidden="true">ДОСЬЕ</span>
      <div className="st-contact" id={id('contact')}><Icon index={2} /><ContactDetails t={t} /><a href={`#${t.id}`} className="r-action">К началу ↑</a></div>
    </section>
  </>
}

export function Kontur({ t, id, first }) {
  const data = practices.kontur
  const [active, setActive] = useState(-1)
  return <>
    <div className="ko-shell r-wide">
      <div className="ko-top">
        <Nav t={t} id={id} links={navFive} />
        <section className="ko-hero" data-motion>
      <Silhouette name="kontur" />
          <div><h1 id={id('title')}>Договоры для бизнеса<br />с ясными условиями</h1><p>{t.lead}</p>
            <div className="ko-actions"><Action href={`#${id('services')}`} kind="light">Выбрать услугу</Action><Action href={`#${id('scene')}`} kind="outline">Форматы работы</Action></div>
            <a className="ko-hero-proof" href={`#${id('about')}`}><div><b>12 лет</b><span>договорной практики</span></div><div className="ko-faces"><Photo name="man" /><Photo name="woman3" /><Photo name="man2" /></div></a>
          </div>
          <Photo name="man" eager={first} className="ko-hero-person" />
        </section>
      </div>
      <section className="ko-offers" id={id('services')} data-motion>
        <Head title={<>Форматы работы<br />для разных задач</>} />
        <div className="ko-offer-grid" id={id('scene')}>{data.offers.map(([title, copy, label], i) => <article key={title}>
          <div><h3>{title}</h3><p>{copy}</p><button type="button" aria-expanded={active === i} onClick={() => setActive(active === i ? -1 : i)}>{active === i ? 'Свернуть' : 'Подробнее'} {arrow}</button></div><FileObject title={label} label="Контур" variant={i} />
          {active === i && <p className="ko-detail">На первой встрече сверим задачу, имеющиеся документы и ожидаемый результат.</p>}
        </article>)}</div>
      </section>
      <section className="ko-about" id={id('about')}><div><Head title="Юридическая опора для вашей команды" /><NoteList items={data.benefits} /></div><Photo name="advisor" /></section>
      <section className="ko-contact" id={id('contact')}><div id={id('resources')}><Head title={t.ending} lead="Пришлите предмет договора, срок согласования и вопросы к условиям." /></div><ContactDetails t={t} /></section>
    </div>
  </>
}
