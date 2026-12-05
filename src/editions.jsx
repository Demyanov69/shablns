import React, { useState } from 'react'
import { arrow, Image, Mark, number } from './visual'
import { stories } from './stories'

function Kicker({ children }) {
  return <p className="legal-kicker"><i />{children}</p>
}

function Head({ eyebrow, title, lead }) {
  return <div className="section-lead"><Kicker>{eyebrow}</Kicker><h2>{title}</h2>{lead && <p className="section-summary">{lead}</p>}</div>
}

function CTA({ id, children }) {
  return <a className="legal-button" href={`#${id('contact')}`}>{children}{arrow}</a>
}

function Visual({ name, className = '', eager = false, width }) {
  return <figure className={`edition-photo ${className}`}><Image name={name} eager={eager} width={width} /></figure>
}

function Title({ t, id }) {
  return <div className="hero-copy"><Kicker>{t.role}</Kicker><h1 id={id('title')}>{stories[t.id].hero.map((line, i) => <span key={line} className={i === stories[t.id].hero.length - 1 ? 'hero-last' : undefined}>{line}</span>)}</h1></div>
}

function HeroAction({ t, id }) {
  return <div className="hero-action"><p>{t.lead}</p><CTA id={id}>{t.cta}</CTA></div>
}

function Credit({ t }) {
  return <div className="hero-credit"><span>{t.person}</span><span>{t.city}</span></div>
}

function Trust({ t }) {
  return <div className="trust"><dl className="legal-wrap trust-grid" aria-label="Практика в цифрах">
    {t.stats.map(([value, name]) => <div key={name}><dt>{value}</dt><dd>{name}</dd></div>)}
  </dl></div>
}

function About({ t, id, photo = t.portrait, kind = 'profile', quote }) {
  return <section className={`edition-section profile-section profile-${kind}`} id={id('about')}>
    <div className="legal-wrap profile-grid">
      <Visual name={photo} className="profile-image" width={1000} />
      <div className="profile-copy">
        <Head eyebrow="Обо мне" title={t.about} />
        <p>{t.bio}</p>
        <div className="profile-sign"><Mark shape={t.mark} /><span><b>{t.person}</b><small>{t.role}</small></span></div>
        {quote && <blockquote>{quote}</blockquote>}
      </div>
    </div>
  </section>
}

function Index({ items }) {
  return <ol className="subject-index">{items.map(([title, detail], i) => <li key={title}>
    <span className="folio">{number(i)}</span><h3>{title}</h3><p>{detail}</p>
  </li>)}</ol>
}

function Stages({ items }) {
  return <ol className="stages">{items.map(([title, detail], i) => <li key={title}>
    <span className="stage-mark">{number(i)}</span><h3>{title}</h3><p>{detail}</p>
  </li>)}</ol>
}

function StaticCards({ items, images }) {
  return <div className="static-cards">{items.map(([title, detail], i) => <article key={title}>
    {images && <Visual name={images[i]} width={760} />}
    <div className="static-card-copy"><span className="folio">{number(i)}</span><h3>{title}</h3><p>{detail}</p></div>
  </article>)}</div>
}

function Notes({ items }) {
  return <div className="resource-list">{items.map(([title, detail], i) => <article key={title}><span className="folio">{number(i)}</span><div><h3>{title}</h3><p>{detail}</p></div></article>)}</div>
}

function Library({ items, initiallyOpen = true }) {
  return <div className="resources-accordion">
    {items.map(([title, detail], i) => <details key={title} open={initiallyOpen && i === 0}>
      <summary><span className="folio">{number(i)}</span><span>{title}</span><span className="plus" aria-hidden="true" /></summary>
      <p>{detail}</p>
    </details>)}
  </div>
}

function Cases({ t }) {
  const [active, setActive] = useState(0)
  return <div className="argument-docket">
    <div className="case-slide">
      <div className="case-top"><span className="folio">ДЕЛО {number(active)} / {number(t.items.length - 1)}</span><div className="case-controls">
        <button type="button" aria-label="Предыдущий кейс" onClick={() => setActive((active + t.items.length - 1) % t.items.length)}>←</button>
        <button type="button" aria-label="Следующий кейс" onClick={() => setActive((active + 1) % t.items.length)}>→</button>
      </div></div>
      <div className="case-body" aria-live="polite"><h3>{t.items[active][0]}</h3><p>{t.items[active][1]}</p></div>
      <div className="case-tabs" aria-label="Кейсы">
        {['Подряд', 'Корпоративный спор', 'Поставка'].map((topic, i) => <button key={topic} type="button" aria-pressed={i === active} onClick={() => setActive(i)}>{topic}</button>)}
      </div>
    </div>
    <Visual name={['document', 'architecture', 'office'][active]} className="panel-photo" />
  </div>
}

function Estimator({ t }) {
  return <div className="estimator">
    <div className="estimator-fields">{t.items.map(([label, choice]) => <label key={label}>{label}<select defaultValue={choice}>
      {[choice, 'Уточню на консультации'].map((value) => <option key={value}>{value}</option>)}
    </select></label>)}</div>
    <div className="estimator-result"><span className="folio">ПЕРВИЧНЫЙ РАЗБОР</span><strong>45 минут</strong><small>Пример результата</small></div>
  </div>
}

function Calendar({ t }) {
  const [active, setActive] = useState(0)
  const days = [15, 17, 18]
  return <div className="calendar">
    <div className="calendar-month">Декабрь 2026 <span className="folio">МСК</span></div>
    <div className="calendar-week" aria-hidden="true">{['ПН', 'ВТ', 'СР', 'ЧТ', 'ПТ', 'СБ', 'ВС'].map(day => <span key={day}>{day}</span>)}</div>
    <div className="calendar-days">
      {Array.from({ length: 28 }, (_, i) => {
        const date = i
        const index = days.indexOf(date)
        return index >= 0
          ? <button type="button" key={i} aria-pressed={index === active} aria-label={t.items[index][0]} onClick={() => setActive(index)}>{date}</button>
          : <span key={i}>{date || '30'}</span>
      })}
    </div>
    <div className="calendar-slot" aria-live="polite"><b>{t.items[active][0]}</b><span>{t.items[active][1]}</span></div>
  </div>
}

function Contact({ t, id, sub }) {
  return <section className="contact-section" id={id('contact')}>
    <div className="legal-wrap contact-grid">
      <div className="contact-head"><Kicker>Связаться</Kicker><h2>{t.ending}</h2><p>{sub}</p></div>
      <div className="contact-card">
        <span className="contact-label">Контакты</span>
        <strong className="contact-email">{`hello@${t.id}.example`}</strong>
        <div className="contact-facts"><span>{t.person}</span><span>{t.city}</span><span>По предварительной договорённости</span></div>
      </div>
    </div>
  </section>
}

function Kontur({ t, id, first }) {
  const s = stories.kontur
  return <>
    <section className="legal-hero kontur-hero" data-enter><div className="legal-wrap kontur-grid">
      <div className="kontur-opening"><Title t={t} id={id} /><HeroAction t={t} id={id} /></div>
      <Visual name="office" eager={first} className="hero-art" /><Credit t={t} />
    </div></section>
    <Trust t={t} />
    <section className="edition-section kontur-directory" id={id('services')}><div className="legal-wrap side-editorial">
      <Head eyebrow="Практика" title={s.first} lead="Включаюсь на переговорах, проверяю условия перед подписью и настраиваю работу с регулярными договорами." />
      <Index items={s.situations} />
    </div></section>
    <section className="edition-section contract-section"><div className="legal-wrap contract-grid">
      <Visual name="document" className="panel-photo" />
      <div className="contract-sheet">
        <div className="contract-meta"><Mark shape="square" /><span className="folio">ЛИСТ СОГЛАСОВАНИЯ</span></div>
        <h2>Договор поставки</h2><p>Фрагмент разбора условий</p>
        <dl><div><dt>Предмет</dt><dd>Сверить спецификацию и порядок её изменения</dd></div><div><dt>Оплата</dt><dd>Уточнить момент возникновения обязательства</dd></div><div><dt>Приёмка</dt><dd>Согласовать срок и способ фиксации замечаний</dd></div></dl>
        <div className="contract-end"><span>Редакция для переговоров</span><span>01 / 01</span></div>
      </div>
    </div></section>
    <section className="edition-section kontur-process"><div className="legal-wrap">
      <Head eyebrow="Рабочий процесс" title="Три шага до рабочей редакции" /><Stages items={s.phases} />
    </div></section>
    <About t={t} id={id} kind="full" />
    <section className="edition-section kontur-library" id={id('resources')}><div className="legal-wrap side-editorial">
      <div><Head eyebrow={t.module} title={t.moduleTitle} lead={t.moduleLead} /><Visual name="paper" /></div>
      <div className="file-pile">{t.items.map(([title, detail], i) => <article key={title}><span className="folio">ПАМЯТКА {number(i)}</span><h3>{title}</h3><p>{detail}</p></article>)}</div>
    </div></section>
    <Contact t={t} id={id} sub={s.end} />
  </>
}

function Lad({ t, id, first }) {
  const s = stories.lad
  return <>
    <section className="legal-hero lad-hero" data-enter><div className="legal-wrap lad-grid">
      <Title t={t} id={id} />
      <Visual name="woman3" eager={first} className="hero-art" />
      <HeroAction t={t} id={id} /><Credit t={t} />
    </div></section>
    <Trust t={t} />
    <section className="edition-section family-section" id={id('services')}><div className="legal-wrap">
      <Head eyebrow="Семейная практика" title={s.first} />
      <div className="family-grid">{s.situations.map(([title, detail], i) => <article key={title}>
        <Visual name={['meeting', 'interior', 'document'][i]} width={850} /><span className="folio">{number(i)}</span><h3>{title}</h3><p>{detail}</p>
      </article>)}</div>
    </div></section>
    <section className="edition-section mediation-section"><div className="legal-wrap">
      <Head eyebrow="Консультация" title="О чём поговорим на первой встрече" />
      <Stages items={s.phases} />
    </div></section>
    <About t={t} id={id} photo="facade2" kind="arch" quote="Вопросы об имуществе и вопросы о детях часто требуют разных договорённостей. На встрече разбираем их отдельно." />
    <section className="edition-section lad-prep"><div className="legal-wrap split-frame">
      <Visual name="desk" className="panel-photo" />
      <div><Head eyebrow="Что подготовить" title="Запишите то, что хотите обсудить" /><ul className="tick-list"><li>Три вопроса, которые важнее всего решить сейчас</li><li>Имеющиеся соглашения, уведомления и судебные документы</li><li>Даты событий, которые могут повлиять на дальнейшие шаги</li></ul></div>
    </div></section>
    <section className="edition-section lad-faq" id={id('resources')}><div className="legal-wrap side-editorial">
      <Head eyebrow={t.module} title={t.moduleTitle} lead={t.moduleLead} />
      <Notes items={t.items} />
    </div></section>
    <Contact t={t} id={id} sub={s.end} />
  </>
}

function Opora({ t, id, first }) {
  const s = stories.opora
  return <>
    <section className="legal-hero opora-hero" data-enter><div className="legal-wrap opora-grid">
      <Title t={t} id={id} />
      <Visual name="concrete" eager={first} className="hero-art" /><HeroAction t={t} id={id} />
      <div className="opora-key"><span className="folio">ПРОВЕРКА ОБЪЕКТОВ</span><span className="plan-icon" aria-hidden="true" /><Credit t={t} /></div>
    </div></section>
    <Trust t={t} />
    <section className="edition-section buildings-section" id={id('services')}><div className="legal-wrap">
      <Head eyebrow="Недвижимость" title={s.first} lead="Покупка, аренда и сопровождение расчётов по жилой и коммерческой недвижимости." />
      <StaticCards items={s.situations} images={['interior', 'facade', 'house']} />
    </div></section>
    <section className="edition-section inspection-section" id={id('resources')}><div className="legal-wrap inspection-grid">
      <div><Head eyebrow={t.module} title={t.moduleTitle} lead={t.moduleLead} /><Notes items={t.items} /></div>
      <aside className="property-file">
        <Visual name="window" />
        <div className="property-bottom"><span className="folio">ПРИМЕР ДОСЬЕ</span><h3>Квартира в новостройке</h3><dl><div><dt>Объект</dt><dd>Жилое помещение</dd></div><div><dt>Этап</dt><dd>До внесения аванса</dd></div><div><dt>Следующий шаг</dt><dd>Сверка основания права</dd></div></dl></div>
      </aside>
    </div></section>
    <section className="edition-section opora-steps"><div className="legal-wrap">
      <Head eyebrow="Сопровождение" title="Маршрут проверки" /><Stages items={s.phases} />
    </div></section>
    <About t={t} id={id} kind="inset" />
    <section className="edition-section keys-section"><div className="legal-wrap split-frame">
      <Head eyebrow="Результат проверки" title="Отчёт для переговоров" lead="В нём три части. Какие сведения подтвердились, где остались вопросы и какие условия стоит согласовать до передачи денег." /><Visual name="house" className="panel-photo" />
    </div></section>
    <Contact t={t} id={id} sub={s.end} />
  </>
}

function Takt({ t, id, first }) {
  const s = stories.takt
  return <>
    <section className="legal-hero takt-hero" data-enter><div className="legal-wrap takt-grid">
      <div className="takt-issue"><span>{t.person}</span><span>{t.city}</span></div>
      <Title t={t} id={id} />
      <Visual name="portrait5" eager={first} className="hero-art" />
      <HeroAction t={t} id={id} />
    </div></section>
    <Trust t={t} />
    <section className="edition-section labor-section" id={id('services')}><div className="legal-wrap side-editorial">
      <Head eyebrow="Практика" title={s.first} lead="В трудовом споре важно восстановить последовательность событий. От того, когда и как поступил документ, зависит следующий шаг." />
      <ol className="labor-timeline">{s.situations.map(([title, detail], i) => <li key={title}><span className="stage-mark">{number(i)}</span><div><h3>{title}</h3><p>{detail}</p></div></li>)}</ol>
    </div></section>
    <section className="edition-section takt-exhibit"><div className="legal-wrap">
      <Head eyebrow="К первой консультации" title="Соберите историю в три колонки" />
      <div className="labor-exhibit"><Visual name="table" className="panel-photo" /><Stages items={s.phases} /></div>
    </div></section>
    <section className="edition-section case-notes" id={id('resources')}><div className="legal-wrap">
      <Head eyebrow={t.module} title={t.moduleTitle} lead={t.moduleLead} />
      <StaticCards items={t.items} images={['desk', 'document', 'notebook']} />
    </div></section>
    <About t={t} id={id} photo="woman2" kind="narrow" />
    <section className="edition-section takt-check"><div className="legal-wrap split-frame">
      <Head eyebrow="Перед разговором" title="Возьмите документы, которые уже есть" />
      <ul className="tick-list"><li>Трудовой договор и дополнительные соглашения</li><li>Уведомления, приказы или запросы объяснений</li><li>Переписку по ситуации и даты важных событий</li></ul>
    </div></section>
    <Contact t={t} id={id} sub={s.end} />
  </>
}

function Stoik({ t, id, first }) {
  const s = stories.stoik
  return <>
    <section className="legal-hero stoik-hero" data-enter>
      <Visual name="man3" eager={first} className="hero-art" /><div className="legal-wrap stoik-opening"><Credit t={t} /><Title t={t} id={id} /><HeroAction t={t} id={id} /></div>
    </section>
    <Trust t={t} />
    <section className="edition-section stoik-practice" id={id('services')}><div className="legal-wrap">
      <Head eyebrow="Стадии процесса" title={s.first} /><Index items={s.situations} />
    </div></section>
    <section className="edition-section stoik-guide" id={id('resources')}>
      <div className="legal-wrap side-editorial"><div><Head eyebrow={t.module} title={t.moduleTitle} lead={t.moduleLead} /><Visual name="courtroom" /></div><Stages items={t.items} /></div>
    </section>
    <About t={t} id={id} photo="man" kind="inset" />
    <section className="edition-section stoik-prepare"><div className="legal-wrap side-editorial">
      <Head eyebrow="Первая встреча" title="Что обсудим при обращении" /><Notes items={s.phases} />
    </div></section>
    <section className="stoik-statement"><Visual name="court" /><div className="legal-wrap"><p>Заранее определим, какие действия предстоят и что можно успеть подготовить.</p></div></section>
    <Contact t={t} id={id} sub={s.end} />
  </>
}

function Glossa({ t, id, first }) {
  const s = stories.glossa
  return <>
    <section className="legal-hero glossa-hero" data-enter><div className="legal-wrap glossa-grid">
      <div className="glossa-masthead"><span>{t.person}</span><span>{t.city}</span></div>
      <Title t={t} id={id} />
      <Visual name="books" eager={first} className="hero-art" />
      <HeroAction t={t} id={id} />
    </div></section>
    <Trust t={t} />
    <section className="edition-section journal-section" id={id('resources')}><div className="legal-wrap">
      <Head eyebrow={t.module} title={t.moduleTitle} lead={t.moduleLead} />
      <div className="journal-spread">
        <article className="journal-cover"><Visual name="portrait4" /><div><span className="folio">РАЗБОР / АЙДЕНТИКА</span><h3>{t.items[0][0]}</h3><p>{t.items[0][1]}</p></div></article>
        <div className="journal-side">{t.items.slice(1).map(([title, detail], i) => <article key={title}>
          <Visual name={['gallery', 'library'][i]} width={760} /><div><span className="folio">ЗАМЕТКА {number(i)}</span><h3>{title}</h3><p>{detail}</p></div>
        </article>)}</div>
      </div>
    </div></section>
    <section className="edition-section glossa-practice" id={id('services')}><div className="legal-wrap">
      <Head eyebrow="Практика" title={s.first} /><Index items={s.situations} />
    </div></section>
    <About t={t} id={id} kind="glossa" />
    <section className="edition-section glossa-steps"><div className="legal-wrap">
      <Head eyebrow="Сопровождение" title="На каком этапе нужен юрист" /><Stages items={s.phases} />
    </div></section>
    <section className="edition-section glossa-library"><div className="legal-wrap side-editorial">
      <Head eyebrow="Вопросы авторов" title="От макета до первой публикации" lead="Что полезно уточнить перед выпуском работы." /><Library items={[
        ['Можно ли публиковать исходники?', 'Это зависит от договора, лицензий на использованные материалы и условий предыдущих публикаций. На консультации можно разобрать эти документы вместе.'],
        ['Что оговорить с соавтором?', 'Порядок использования работы, имена авторов, участие в согласованиях и условия работы с третьими лицами.'],
        ['Когда проверить название?', 'Лучше до подготовки айдентики и запуска рекламы, когда изменение названия ещё не требует переделки материалов.'],
      ]} />
    </div></section>
    <Contact t={t} id={id} sub={s.end} />
  </>
}

function Limit({ t, id, first }) {
  const s = stories.limit
  return <>
    <section className="legal-hero limit-hero" data-enter><div className="legal-wrap limit-grid">
      <Title t={t} id={id} /><Visual name="tower" eager={first} className="hero-art" /><HeroAction t={t} id={id} />
      <div className="limit-index"><span className="folio">АНТИКРИЗИСНАЯ ПРАКТИКА</span><span className="limit-scanner" aria-hidden="true" /><Credit t={t} /></div>
    </div></section>
    <Trust t={t} />
    <section className="edition-section risk-section" id={id('services')}><div className="legal-wrap">
      <Head eyebrow="Первичный анализ" title={s.first} lead="Четыре группы вопросов, по которым складывается положение бизнеса и его руководителей." />
      <div className="risk-grid">{s.situations.map(([title, detail], i) => <article key={title}><span className="folio">ФАКТОР {number(i)}</span><span className="risk-marker" aria-hidden="true" /><h3>{title}</h3><p>{detail}</p></article>)}</div>
    </div></section>
    <section className="edition-section limit-tools" id={id('resources')}><div className="legal-wrap side-editorial">
      <Head eyebrow="Подготовка" title="С чего начать оценку дела" lead="Выберите параметры, чтобы увидеть, как выглядит экран первичного разбора. В этом примере длительность встречи фиксирована." />
      <Estimator t={t} />
    </div></section>
    <section className="edition-section limit-services"><div className="legal-wrap split-frame">
      <Visual name="columns" className="panel-photo" />
      <div><Head eyebrow="Банкротные споры" title="Защита руководителя" /><Notes items={t.services} /></div>
    </div></section>
    <About t={t} id={id} kind="limit" />
    <section className="edition-section limit-log"><div className="legal-wrap">
      <Head eyebrow="Порядок работы" title="От массива документов к плану" /><Stages items={s.phases} />
    </div></section>
    <section className="edition-section limit-brief"><div className="legal-wrap">
      <Head eyebrow="Перед началом работы" title="Позиция зависит от роли в деле" />
      <div className="limit-split">
        <article><span className="folio">ДЛЯ РУКОВОДИТЕЛЯ</span><h3>Субсидиарная ответственность</h3><p>Обсуждаем полномочия, даты принятия решений и доступ к документам. Отдельно проверяем, какие требования предъявлены лично.</p></article>
        <article><span className="folio">ДЛЯ КРЕДИТОРА</span><h3>Требования к должнику</h3><p>Собираем документы по обязательству, сверяем стадию дела и разбираем, какие действия возможны в процедуре.</p></article>
      </div>
    </div></section>
    <Contact t={t} id={id} sub={s.end} />
  </>
}

function Argument({ t, id, first }) {
  const s = stories.argument
  return <>
    <section className="legal-hero argument-hero" data-enter>
      <Visual name="law" eager={first} className="hero-art" />
      <div className="legal-wrap argument-grid"><Credit t={t} /><Title t={t} id={id} /><HeroAction t={t} id={id} /><span className="argument-cut" aria-hidden="true" /></div>
    </section>
    <section className="edition-section argument-cases" id={id('resources')}><div className="legal-wrap">
      <Head eyebrow="Из судебной практики" title={t.moduleTitle} lead="Обезличенные примеры показывают, какие документы и события становятся центральными в споре." />
      <Cases t={t} />
    </div></section>
    <Trust t={t} />
    <section className="edition-section argument-practice" id={id('services')}><div className="legal-wrap side-editorial">
      <Head eyebrow="Специализация" title={s.first} /><Index items={s.situations} />
    </div></section>
    <section className="edition-section argument-evidence"><div className="legal-wrap">
      <Head eyebrow="Подготовка позиции" title="Из чего складывается дело" />
      <div className="evidence-grid"><Visual name="document" className="panel-photo" /><Stages items={s.phases} /></div>
    </div></section>
    <About t={t} id={id} kind="argument" />
    <section className="argument-banner"><div className="legal-wrap"><p>Событие, документ, аргумент.</p><span>Три опоры для позиции в суде</span></div></section>
    <Contact t={t} id={id} sub={s.end} />
  </>
}

function Meridian({ t, id, first }) {
  const s = stories.meridian
  return <>
    <section className="legal-hero meridian-hero" data-enter><div className="legal-wrap meridian-grid">
      <Title t={t} id={id} />
      <div className="meridian-media"><Visual name="columns" eager={first} className="hero-art" /><Visual name="facade2" eager={first} /></div>
      <div className="meridian-tag"><Credit t={t} /></div><HeroAction t={t} id={id} />
    </div></section>
    <Trust t={t} />
    <section className="edition-section meridian-route" id={id('services')}><div className="legal-wrap">
      <Head eyebrow="Трансграничная практика" title={s.first} lead="Четыре вопроса, которые согласуем со сторонами и местными консультантами до подписания." />
      <div className="route-grid">{s.situations.map(([title, detail], i) => <article key={title}><span className="route-node">{number(i)}</span><h3>{title}</h3><p>{detail}</p></article>)}</div>
      <Visual name="meeting2" className="meridian-route-image" />
    </div></section>
    <About t={t} id={id} kind="meridian" />
    <section className="edition-section meridian-calendar" id={id('resources')}><div className="legal-wrap side-editorial">
      <div><Head eyebrow={t.module} title="Календарь встреч" lead="Пример расписания. Выделенные даты показывают формат и время консультации." /><Visual name="desks" /></div>
      <Calendar t={t} />
    </div></section>
    <section className="edition-section meridian-formats"><div className="legal-wrap">
      <Head eyebrow="Форматы работы" title="От первого звонка до согласования" />
      <Index items={s.phases} />
    </div></section>
    <section className="edition-section meridian-spread"><div className="legal-wrap">
      <Head eyebrow="Документы сделки" title="Один договор на двух языках" lead="Перед подписанием сверяем, одинаково ли стороны понимают сроки, оплату и порядок исполнения." />
      <div className="language-spread">
        <article><span className="folio">RU / РУССКАЯ ВЕРСИЯ</span><h3>Условия исполнения</h3><p>Срок наступает после подтверждения согласованного комплекта документов.</p><span className="language-rule" aria-hidden="true" /></article>
        <article lang="en"><span className="folio">EN / ENGLISH VERSION</span><h3>Performance terms</h3><p>The period starts once the agreed set of documents has been confirmed.</p><span className="language-rule" aria-hidden="true" /></article>
      </div>
    </div></section>
    <Contact t={t} id={id} sub={s.end} />
  </>
}

function Smysl({ t, id, first }) {
  const s = stories.smysl
  return <>
    <section className="legal-hero smysl-hero" data-enter><div className="legal-wrap smysl-grid">
      <div className="smysl-intro"><Credit t={t} /><Title t={t} id={id} /></div>
      <Visual name="writing" eager={first} className="hero-art" />
      <HeroAction t={t} id={id} /><div className="smysl-hash" aria-hidden="true">§</div>
    </div></section>
    <Trust t={t} />
    <section className="edition-section smysl-stages" id={id('services')}><div className="legal-wrap">
      <Head eyebrow="Налоговая практика" title={s.first} />
      <div className="tax-grid">{s.situations.map(([title, detail], i) => <article key={title}><span className="tax-number">§ {number(i)}</span><div><h3>{title}</h3><p>{detail}</p></div></article>)}</div>
    </div></section>
    <section className="edition-section smysl-dossier"><div className="legal-wrap split-frame">
      <Visual name="document" className="panel-photo" /><div><Head eyebrow="Рабочее досье" title="Собрать дело по документам" /><Notes items={s.phases} /></div>
    </div></section>
    <section className="edition-section smysl-library" id={id('resources')}><div className="legal-wrap">
      <Head eyebrow={t.module} title={t.moduleTitle} lead={t.moduleLead} />
      <StaticCards items={t.items} images={['desk', 'meeting2', 'court']} />
      <Library initiallyOpen={false} items={[
        ['Что входит в подборку для руководителя?', 'Обзоры материалов проверки, памятки для первой встречи и записи открытых выступлений.'],
        ['Какой материал передать бухгалтерии?', 'Начните с памятки о рабочей папке. Она помогает собрать документы и переписку для проверки хронологии.'],
        ['С чего начать обсуждение с юристом?', 'Сообщите дату получения документа, налоговый период и какой вопрос поставила инспекция.'],
      ]} />
    </div></section>
    <About t={t} id={id} kind="smysl" photo="portrait5" />
    <section className="edition-section smysl-prep"><div className="legal-wrap side-editorial">
      <Head eyebrow="Первая встреча" title="Папка перед консультацией" />
      <ul className="tick-list"><li>Требование, акт или решение инспекции</li><li>Период и операции, которые появились в документе</li><li>Копии отправленных ответов и список приложений</li><li>Календарь ближайших процессуальных сроков</li></ul>
    </div></section>
    <Contact t={t} id={id} sub={s.end} />
  </>
}

const editions = { kontur: Kontur, lad: Lad, opora: Opora, takt: Takt, stoik: Stoik, glossa: Glossa, limit: Limit, argument: Argument, meridian: Meridian, smysl: Smysl }

export function Edition({ t, id, first }) {
  const Design = editions[t.id]
  return <Design t={t} id={id} first={first} />
}
