import React, { useState } from 'react'
import { arrow, number } from './visual'
import { Action, Arrows, Brand, Choice, ContactDetails, FileObject, Head, Icon, MockForm, Nav, NoteList, Photo, Roadmap, Silhouette, SiteFooter, Subscribe } from './reference-parts'
import { practices } from './reference-copy'
import { assetBase } from './data'
import { GlossaFeatures, LadFeatures, LimitFeatures, SmyslFeatures, TaktFeatures } from './features'

const fullFooter = [
  ['Практика', ['services', 'Направления'], ['scene', 'Примеры']],
  ['Информация', ['about', 'Обо мне'], ['resources', 'Материалы']],
  ['Встречи', ['contact', 'Контакты']],
]

function Phone({ label, lines, className = '' }) {
  return <div className={`r-phone ${className}`} aria-hidden="true">
    <i /><div className="r-phone-top">Такт<span>•••</span></div>
    <strong>{label}</strong>
    {lines.map(line => <span className="r-phone-line" key={line}>{line}</span>)}
    <span className="r-phone-bottom" />
  </div>
}

export function Takt({ t, id, first }) {
  const block = practices.takt
  const [active, setActive] = useState(0)
  return <>
    <Nav t={t} id={id} className="r-inner ta-nav" links={[[ 'about','Обо мне'],['services','Практика'],['scene','Как работаю'],['tools','Календарь'],['contact','Контакты']]} />
    <section className="ta-hero r-inner" data-motion>
      <Silhouette name="takt" />
      <Photo name="office" eager={first} className="ta-office" />
      <div className="ta-copy"><h1 id={id('title')}>Трудовой спор<br />по шагам</h1><p>{t.lead}</p><Action href={`#${id('scene')}`} kind="light">Смотреть порядок работы</Action></div>
      <Photo name="woman3" eager={first} className="ta-person" />
      <div className="ta-chips" aria-hidden="true">{['Хронология', 'Документы', 'Позиция'].map(chip => <span key={chip}><Icon index={2} />{chip}<i /></span>)}</div>
    </section>
    <section className="ta-about r-inner" id={id('about')}>
      <div className="ta-device"><Photo name="woman3" /><Phone label="Трудовой спор" lines={['Хронология событий', 'Копии документов', 'Даты и сроки', 'Вопросы к юристу']} /></div>
      <div id={id('services')}><Head title={<><em>Дарья Миронова.</em><br />Разберём трудовой спор</>} lead={t.bio} /><NoteList items={block.merits} /></div>
    </section>
    <section className="ta-network r-inner" id={id('resources')} data-motion>
      <div><Head title="Работаю с клиентами из разных городов" lead="Вы можете начать разбор трудового спора удалённо." /><NoteList items={block.remote} /></div>
      <div className="ta-diagram" aria-label="Схема удалённой работы">
        <div className="ta-map-wash" aria-hidden="true" />
        <svg className="ta-map" viewBox="0 0 460 340" role="presentation" aria-hidden="true">
          <path d="M56 113L98 85 115 56 160 60 196 37 249 56 276 46 298 69 344 62 384 85 412 117 400 151 423 169 405 206 384 214 355 253 324 263 296 298 255 306 226 322 201 285 178 266 148 265 121 234 76 212 84 179 56 153Z" />
          <path className="ta-map-lines" d="M98 85L131 123 115 162 150 193 121 234M160 60L173 104 131 123M196 37L197 101 173 104 208 145 185 183 150 193 178 266M249 56L252 119 208 145 243 187 220 225 226 322M298 69L293 113 316 144 290 185 243 187 254 234 296 298M344 62L356 115 316 144 350 164 336 203 290 185 303 230 324 263M384 85L374 140 350 164 389 180 384 214M56 153L115 162M185 183L220 225 254 234 303 230 355 253" />
          {[[109,142],[141,201],[165,96],[181,158],[208,220],[233,106],[247,175],[265,264],[299,112],[288,158],[324,204],[352,127],[375,157],[365,224],[221,285],[329,96]].map(([x,y])=><circle key={x} cx={x} cy={y} r="5" />)}
        </svg>
        <Photo name="man2" /><Photo name="woman" /><Photo name="mediator" /><Photo name="advisor" />
      </div>
    </section>
    <TaktFeatures id={id} />
    <section className="ta-steps r-inner" id={id('scene')} data-motion>
      <Head title="От первого сообщения до плана действий" />
      <div className="ta-step-grid">{block.process.map(([label, copy], i) => <button key={label} type="button" aria-pressed={i === active} onClick={() => setActive(i)}>
        <span className="ta-step-number">{i + 1}</span><b>{label}</b><Phone label={label} lines={[copy, 'Вопросы по делу', 'Следующий шаг']} />
      </button>)}</div>
      <div className="ta-contact" id={id('contact')}><span aria-live="polite">{block.process[active][1]}</span><ContactDetails t={t} /></div>
    </section>
  </>
}

export function Lad({ t, id, first }) {
  const data = practices.lad
  const [service, setService] = useState(0)
  const [step, setStep] = useState(2)
  return <>
    <div className="la-top"><div className="r-inner"><span>{t.city}</span><span>{`hello@${t.id}.example`}</span></div></div>
    <div className="la-cover" data-motion>
      <Photo name="mediator" eager={first} />
      <Nav t={t} id={id} className="r-inner la-nav" />
      <section className="la-hero r-inner">
        <div><span className="r-cap">Семейный юрист · Медиация</span><h1 id={id('title')}>Решения<br />для <em>вашей семьи</em></h1><p>{t.lead}</p><Action href={`#${id('contact')}`} kind="light">Назначить встречу</Action><a href={`#${id('scene')}`} className="la-text-link">Посмотреть разборы ↗</a></div>
        <div className="la-hero-trio"><Photo name="meeting" /><div><Icon index={3} /><b>Спокойный разговор</b><span>Первичная консультация</span></div><div><b>Очно / онлайн</b><span>На ваш выбор</span></div></div>
      </section>
    </div>
    <section className="la-about r-inner" id={id('about')} data-motion>
      <div className="la-about-art"><Photo name="mediator" /><span><Icon />Семейные соглашения</span><span><Icon index={2} />Консультации онлайн</span></div>
      <div><Head tag="Обо мне" title="Анна Орлова. Семейное право и медиация." lead={t.bio} /><Action href={`#${id('contact')}`}>На консультацию</Action><div className="la-sign"><em>Анна Орлова</em><span>Семейный юрист</span></div></div>
    </section>
    <section className="la-pair r-inner" id={id('services')}>
      <div><Head tag="С чем работаю" title="Соглашения по детям и имуществу" lead="Помогаю сформулировать условия, которые можно обсудить и закрепить письменно." /><Action href={`#${id('contact')}`}>Обсудить ситуацию</Action>
        <div className="la-small-pair"><Photo name="meeting2" /><blockquote>Перед встречей определите вопросы, на которые вам нужен ответ.</blockquote></div>
      </div><div className="la-pair-art"><Photo name="interior" /><Photo name="woman3" /><i aria-hidden="true">↗</i></div>
    </section>
    <section className="la-band" data-motion><Photo name="meeting" /><div className="r-inner"><Head tag="Работа с семьёй" title="Обсудим то, что важно именно вам" lead="Выберите направление, чтобы увидеть, с чего начинается разговор." />
      <div className="la-band-options">{data.services.map(([title], i) => <button type="button" key={title} aria-pressed={service === i} onClick={() => setService(i)}><Icon index={i} /><b>{title}</b></button>)}</div>
      <p className="la-band-answer" aria-live="polite">{data.services[service][1]}</p>
    </div></section>
    <section className="la-quality r-inner">
      <div className="la-quality-art"><Photo name="facade2" /><Photo name="desk" /><span>Медиация<br />и право</span></div>
      <div><Head tag="Подход к работе" title="От разговора к конкретному соглашению" lead="Сначала определяем, где возможны переговоры. По остальным вопросам согласуем план действий." /><ul><li>Отдельные вопросы по детям и имуществу</li><li>Список документов перед встречей</li><li>Последовательность согласований</li></ul><div className="la-bar"><span>Переговоры</span><i /></div><div className="la-bar"><span>Подготовка соглашений</span><i /></div><Action href={`#${id('contact')}`}>Связаться</Action></div>
    </section>
    <section className="la-mosaic r-inner" id={id('scene')} data-motion>
      <Head tag="Типовые ситуации" title="Разборы семейных дел" />
      <div>{data.cases.map(([label, title, copy, image], i) => <React.Fragment key={label}><Photo name={image} /><article><Icon index={i} /><h3>{title}</h3><p>{copy}</p></article></React.Fragment>)}</div>
    </section>
    <section className="la-reasons"><div className="r-inner"><div><Head tag="Первая встреча" title="Почему стоит начать с разговора" lead="На встрече проверим, какие вопросы можно решить соглашением и какие потребуют отдельной работы." /><Action href={`#${id('contact')}`}>Назначить встречу</Action></div><Photo name="advisor" /><NoteList items={data.services} /></div></section>
    <section className="la-steps r-inner">
      <div><Head tag="Порядок работы" title="От первого разговора до результата" /><Photo name="discussion" /></div>
      <div>{data.preparation.map(([name, copy], i) => <button key={name} type="button" aria-pressed={step === i} onClick={() => setStep(i)}><span>{number(i)}</span><div><b>{name}</b><p>{copy}</p></div></button>)}</div>
    </section>
    <section className="la-view r-inner">
      <div><Head tag="Как проходит консультация" title="На встрече есть время на ваши вопросы" /><blockquote><p>«Сначала я выслушаю вашу историю. Затем вместе определим, какие решения сейчас важнее всего».</p><footer>{t.person}</footer></blockquote><Action href={`#${id('contact')}`}>Обсудить ситуацию</Action></div>
      <div><Photo name="woman3" /><Photo name="interior" /><Photo name="woman2" /></div>
    </section>
    <section className="la-articles r-inner" id={id('resources')}><Head tag="Материалы" title="Подготовьтесь к встрече" /><div>
      {data.articles.map(([label, title, copy, image]) => <article key={label}><Photo name={image} /><div><small>{label}</small><h3>{title}</h3><p>{copy}</p><Action href={`#${id('contact')}`}>Обсудить</Action></div></article>)}
    </div></section>
    <LadFeatures id={id} />
    <section className="la-contact" id={id('contact')}><div className="r-inner"><Head title={t.ending} /><ContactDetails t={t} /></div></section>
    <SiteFooter t={t} id={id} columns={fullFooter} />
  </>
}

export function Glossa({ t, id, first }) {
  const data = practices.glossa
  const topics = ['Дизайн', 'Публикации', 'Медиа']
  const [topic, setTopic] = useState(0)
  return <>
    <Nav t={t} id={id} className="r-inner gl-nav" links={[[ 'services','Темы'],['scene','Разборы'],['tools','Статьи'],['about','Обо мне'],['contact','Контакты']]} />
    <section className="gl-hero r-wide" data-motion>
      <Silhouette name="glossa" />
      <div><span className="gl-tag">Право для авторов и команд</span><h1 id={id('title')}>Защищаю то,<br />что вы создаёте</h1><p>{t.lead}</p><a className="gl-search" href={`#${id('scene')}`}><span>Найти тему</span><Icon index={2} /></a></div>
      <Photo name="client" eager={first} />
    </section>
    <section className="gl-trust r-inner">
      <div><b>14 лет</b><span>в авторском праве</span></div><div><b>34</b><span>публикации и лекции</span></div>
      <div><h2>Право для авторов, издателей и продуктовых команд</h2><p>Названия · Иллюстрации · Код</p></div>
    </section>
    <section className="gl-process r-inner" id={id('services')} data-motion><Head title="Как подготовиться к консультации" /><Roadmap items={data.process} /></section>
    <section className="gl-lessons r-inner" id={id('scene')} data-motion>
      <Head title="Популярные темы" lead="Откройте краткие разборы документов по творческим проектам." />
      <div>{data.lessons.map(([tag, name, copy, image], i) => <details key={tag}><summary><Photo name={image} /><div><span>{tag}</span><h3>{name}</h3><p>Материал для первого разбора</p><b aria-hidden="true">{number(i)} {arrow}</b></div></summary><p>{copy}</p></details>)}</div>
    </section>
    <section className="gl-video r-inner" id={id('about')} data-motion>
      <Head title="Встреча с юристом по видеосвязи" />
      <Action href={`#${id('contact')}`} kind="outline">Выбрать встречу</Action>
      <Choice items={topics} active={topic} onChange={setTopic} />
      <div className="gl-video-frame"><Photo name={['calls','discussion','woman2'][topic]} /><span>ПРИМЕР ВИДЕОВСТРЕЧИ</span><footer><Photo name="client" /><span>{t.person}</span><Icon index={2} /></footer></div>
      <p>{t.bio}</p>
    </section>
    <section className="gl-alert r-inner" id={id('resources')} data-motion>
      <div><Photo name="client" /><aside><Icon index={4} /><div><b>Новый материал</b><p>Лицензия на публикацию</p></div></aside></div>
      <div><Head tag="Журнал об авторстве" title="Короткие заметки о правах" lead="Публикации о лицензиях, договорах с подрядчиками и использовании изображений." /><a className="gl-search" href={`#${id('scene')}`}><span>Перейти к разбору</span><Icon /></a></div>
    </section>
    <GlossaFeatures id={id} />
    <div className="gl-sub r-inner"><Subscribe title="Заметки для творческих команд" text="Об авторстве и договорах простыми словами." /></div>
    <section className="gl-contact r-inner" id={id('contact')}><Head title="Обсудим ваш проект?" /><ContactDetails t={t} /></section>
    <SiteFooter t={t} id={id} columns={fullFooter} />
  </>
}

export function Limit({ t, id }) {
  const data = practices.limit
  const [active, setActive] = useState(1)
  const item = data.cards[active]
  const move = (step) => setActive((active + step + data.cards.length) % data.cards.length)
  return <>
    <Nav t={t} id={id} className="r-inner li-nav" links={[[ 'about','Обо мне'],['services','Практика'],['tools','Кабинет'],['contact','Контакты']]} />
    <section className="li-hero r-inner" data-motion>
      <div className="li-hero-copy"><span>АНТИКРИЗИСНАЯ ПРАКТИКА</span><h1 id={id('title')}>У бизнеса есть<br /><em>следующий шаг</em></h1><div aria-live="polite"><h2>{item[1]}</h2><p>{item[2]}</p></div><Action href={`#${id('services')}`} kind="light">Смотреть сценарии</Action></div>
      <div className="li-hero-art"><b aria-hidden="true">БАНКРОТСТВО</b><img className="generated-art li-generated" src={`${assetBase}illustrations/limit.webp`} alt="Иллюстрация антикризисного досье" width="900" height="900" /><i aria-hidden="true" /><i aria-hidden="true" /></div>
      <div className="li-picker">{data.cards.map(([label, , , short], i) => <button key={label} aria-label={label} aria-pressed={i === active} type="button" onClick={() => setActive(i)}><FileObject title={short} label="ЛИМИТ" variant={i} /></button>)}</div>
    </section>
    <section className="li-services r-inner" id={id('services')} data-motion>
      <Choice items={data.cards.map(([label]) => label)} active={active} onChange={setActive} />
      <div className="li-catalog" id={id('scene')}>
        <Arrows onPrev={() => move(-1)} onNext={() => move(1)} />
        {data.cards.map(([label, title, copy, short], i) => <article key={label} className={active === i ? 'li-selected' : ''}>
          <FileObject title={short} label="Досье" variant={i} /><h3>{title}</h3><p>{copy}</p><button type="button" aria-pressed={active === i} onClick={() => setActive(i)}>Открыть {arrow}</button>
        </article>)}
      </div>
    </section>
    <section className="li-statement" id={id('about')} data-motion><div className="r-inner">
      <h2>Дело<br />в документах</h2><img className="generated-art li-statement-art" src={`${assetBase}illustrations/limit.webp`} alt="" loading="lazy" width="900" height="900" /><p>{t.bio}</p><span>Никита Рощин · Юрист по банкротству</span>
    </div><div className="li-tape"><span>РИСКИ</span><span>ДОКУМЕНТЫ</span><span>ПОЗИЦИЯ</span><span>ЗАЩИТА</span><span>ПЛАН</span></div></section>
    <section className="li-formats r-inner" id={id('resources')} data-motion><Head title="Популярные форматы" /><div>{data.formats.map(([label,title], i) => <article key={label}><FileObject label={label} title={title} variant={i + 1} /><h3>{title}</h3><Action href={`#${id('contact')}`}>Обсудить</Action></article>)}</div></section>
    <section className="li-meet r-inner"><Head title="Форматы встреч" /><div>{data.meetings.map(([label,title], i) => <article key={label}><Icon index={i} /><div><b>{label}</b><p>{title}</p></div></article>)}</div></section>
    <div className="li-second-tape" aria-hidden="true">ЛИМИТ · АНТИКРИЗИСНАЯ ПРАКТИКА · ЛИМИТ · АНТИКРИЗИСНАЯ ПРАКТИКА</div>
    <LimitFeatures id={id} />
    <section className="li-contact r-inner" id={id('contact')}><MockForm fields={['Имя','Почта','Стадия дела']} /><div><Head title="Связаться" lead="Укажите стадию дела и кто предъявляет требования." /><ContactDetails t={t} /></div></section>
    <SiteFooter t={t} id={id} className="li-footer" columns={[[ 'Материалы',['resources','Форматы работы']], ['Консультация',['contact','Первый разговор']]]} />
  </>
}

export function Smysl({ t, id }) {
  const data = practices.smysl
  const [active, setActive] = useState(1)
  const selected = data.covers[active]
  const advance = () => setActive((active + 1) % data.covers.length)
  return <>
    <div className="sm-shell r-wide">
      <Nav t={t} id={id} className="sm-nav" action={false} centerBrand links={[[ 'about','Обо мне'],['services','Практика'],['tools','Офисы']]} />
      <section className="sm-hero" data-motion>
        <div className="sm-hero-text"><button type="button" onClick={advance} aria-label="Следующий формат"><span>{number(active)}</span><i />→</button><h1 id={id('title')}>Налоговый разбор</h1></div>
        <div className="sm-hero-object"><span className="sm-bloom" aria-hidden="true" /><img className="generated-art sm-generated" src={`${assetBase}illustrations/smysl.webp`} alt="Иллюстрация налогового досье" width="900" height="900" /><span className="sm-orb orb-one" aria-hidden="true" /><span className="sm-orb orb-two" aria-hidden="true" /></div>
        <p>{t.lead}</p><div className="sm-actions"><Action href={`#${id('services')}`} kind="outline">Подробнее</Action><Action href={`#${id('contact')}`}>{t.cta}</Action></div>
        <div className="sm-picker">{data.covers.map(([label, , , short], i) => <button type="button" key={label} aria-pressed={i === active} aria-label={label} onClick={() => setActive(i)}><FileObject label="Смысл" title={short} variant={i} /></button>)}</div>
      </section>
      <section className="sm-about r-inner" id={id('about')} data-motion><div><Head title="Обо мне" lead={t.bio} /></div><div>
        {data.traits.map(([title, copy], i) => <article key={title} className={`sm-trait sm-trait-${i}`}><Icon index={i} /><h3>{title}</h3><p>{copy}</p></article>)}
      </div></section>
      <section className="sm-collection r-inner" id={id('services')} data-motion><Head title="Направления работы" />
        <div id={id('scene')}>{data.covers.map(([label,title, , short], i) => <button key={label} aria-pressed={i === active} type="button" onClick={() => setActive(i)}><span className="sm-card-glow" aria-hidden="true" /><FileObject label={label} title={short} variant={i} /><strong>{title} {arrow}</strong></button>)}</div>
        <p aria-live="polite" id={id('resources')}>{selected[2]}</p>
      </section>
      <SmyslFeatures id={id} />
      <section className="sm-contact" id={id('contact')} data-motion>
        <div><Head title="Обсудим вашу ситуацию" lead="Укажите документ инспекции, дату его получения и налоговый период." /><ContactDetails t={t} /></div>
        <div className="sm-contact-object"><img className="generated-art" src={`${assetBase}illustrations/smysl.webp`} alt="" loading="lazy" width="900" height="900" /></div>
        <MockForm label="Первое обращение" fields={['Имя','Документ от инспекции','Комментарий']} />
      </section>
      <SiteFooter t={t} id={id} />
    </div>
  </>
}
