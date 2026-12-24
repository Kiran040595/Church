import React, { useId, useRef, useState } from 'react'
import {
  ArrowUpRight,
  Bookmark,
  Share2,
  Check,
  Heart,
  Send,
  CalendarPlus,
  BookOpen,
  ShieldCheck
} from 'lucide-react'
import worship from './worship.webp'
import bible from './bible.webp'
import community from './community.webp'
import waters from './waters.webp'
import stage from './stage.webp'
import {
  ministryCards,
  readingPlan,
  localizedVerseSamples,
  prayers,
  createPrayerReminderIcs
} from './content'
import { useAccessibleValidation } from './Dialogs'

const photoMap = { worship, bible, community, waters, stage }

export function MinistryDiscovery({ open, t }) {
  return (
    <div className="ministry-discovery reveal">
      <div className="section-intro-row">
        <div>
          <div className="eyebrow">{t.eyebrow}</div>
          <h2>{t.headingStart} <em>{t.headingEm}</em></h2>
        </div>
        <p className="sermon-lead">{t.sub}</p>
      </div>
      <div className="photo-ministry-grid">
        {ministryCards.map(card => (
          <button
            type="button"
            key={card.id}
            className="photo-ministry-card"
            onClick={() => {
              if (card.id === 'prayer-care') {
                document.getElementById('prayer')?.scrollIntoView({ behavior: 'smooth' })
              } else {
                open({ mission: card })
              }
            }}
          >
            <img
              src={photoMap[card.imageKey] || worship}
              alt=""
              width="640"
              height="480"
              loading="lazy"
              decoding="async"
            />
            <div className="photo-card-content">
              <span className="tag-badge">{card.tag}</span>
              <h3>{card.title}</h3>
              <p>{card.summary}</p>
              <span className="photo-card-foot">
                {card.subtitle}
                <ArrowUpRight size={17} aria-hidden="true" />
              </span>
            </div>
          </button>
        ))}
      </div>
    </div>
  )
}

export function BibleExperience({ open, verse, saved, toggleSave, lang, t, notify }) {
  const [quote, ref] = verse
  const marked = saved.includes(ref)
  const localSample = lang !== 'en' ? localizedVerseSamples[ref]?.[lang] : null
  const [completed, setCompleted] = useState(() => {
    try { return JSON.parse(localStorage.getItem('pgm-reading-plan')) || [] } catch { return [] }
  })
  const [activeDay, setActiveDay] = useState(1)

  function toggleDay(day) {
    setCompleted(current => {
      const done = current.includes(day)
      const next = done ? current.filter(d => d !== day) : [...current, day]
      try { localStorage.setItem('pgm-reading-plan', JSON.stringify(next)) } catch {}
      notify?.(done ? `Day ${day} unchecked` : `Day ${day} completed`)
      return next
    })
  }

  const currentPlan = readingPlan.find(d => d.day === activeDay) || readingPlan[0]
  const pct = Math.round((completed.length / readingPlan.length) * 100)

  return (
    <section id="bible" className="bible-section">
      <div className="wrap reveal">
        <div className="bible-grid">
          <div className="bible-vod">
            <div className="label">{t.vodLabel}</div>
            <blockquote className="scripture">“{quote}”</blockquote>
            {localSample && (
              <p className="localized-verse">{localSample}</p>
            )}
            <cite>{ref} <span>•</span> KJV</cite>
            <div className="tools bible-tools">
              <button
                type="button"
                className="round"
                data-magnetic
                onClick={() => toggleSave(ref)}
                aria-label={marked ? 'Remove saved verse' : 'Save verse'}
                aria-pressed={marked}
              >
                <Bookmark size={19} fill={marked ? 'currentColor' : 'none'} />
              </button>
              <button
                type="button"
                className="round"
                data-magnetic
                onClick={() => open('share')}
                aria-label="Share verse"
              >
                <Share2 size={18} />
              </button>
              <button
                type="button"
                className="saved-pill"
                onClick={() => open({ saved: true })}
              >
                {saved.length ? `${t.savedLabel} (${saved.length})` : t.browseBtn}
              </button>
            </div>
          </div>

          <div className="reading-plan-card">
            <div className="plan-head">
              <div>
                <div className="eyebrow"><BookOpen size={13} aria-hidden="true" /> {t.planTitle}</div>
                <small>{completed.length} / {readingPlan.length} {t.progressLabel} ({pct}%)</small>
              </div>
              <div className="plan-meter" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100} aria-label="Reading plan progress">
                <i style={{ width: `${pct}%` }} />
              </div>
            </div>

            <div className="day-strip" role="group" aria-label="Reading plan days">
              {readingPlan.map(item => {
                const isDone = completed.includes(item.day)
                return (
                  <button
                    type="button"
                    key={item.day}
                    className={`day-chip ${activeDay === item.day ? 'is-active' : ''} ${isDone ? 'is-done' : ''}`}
                    aria-pressed={activeDay === item.day}
                    onClick={() => setActiveDay(item.day)}
                  >
                    {isDone ? <Check size={14} aria-hidden="true" /> : `D${item.day}`}
                  </button>
                )
              })}
            </div>

            <div className="plan-detail">
              <div className="plan-detail-top">
                <span className="tag-badge">Day {currentPlan.day} · {currentPlan.ref}</span>
                <button
                  type="button"
                  className={`pill plan-check ${completed.includes(currentPlan.day) ? 'is-done' : 'secondary'}`}
                  onClick={() => toggleDay(currentPlan.day)}
                >
                  <Check size={15} />
                  {completed.includes(currentPlan.day) ? t.doneLabel : t.markDone}
                </button>
              </div>
              <h3>{currentPlan.title}</h3>
              <p>{t.devotionalLabel}: {currentPlan.note}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export function PrayerCenter({ t, notify }) {
  const [tab, setTab] = useState('request')
  const [topic, setTopic] = useState('Revival')
  const [text, setText] = useState('')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [anonymous, setAnonymous] = useState(false)
  const [consent, setConsent] = useState(false)
  const [visibility, setVisibility] = useState('team')
  const [sent, setSent] = useState(false)

  const formRef = useRef(null)
  const msgId = useId()
  const nameId = useId()
  const emailId = useId()
  const msgErr = useId()
  const emailErr = useId()

  useAccessibleValidation(formRef)

  function switchTab(next) {
    setTab(next)
    setSent(false)
  }

  function handleSubmit(e) {
    e.preventDefault()
    if (!formRef.current.checkValidity()) return
    try {
      const list = JSON.parse(localStorage.getItem('pgm-prayer-center') || '[]')
      list.push({
        type: tab,
        name: anonymous ? 'Anonymous' : (name.trim() || 'Guest'),
        email: anonymous ? '' : email.trim(),
        visibility,
        consent: tab === 'testimony' ? consent : false,
        text: text.trim(),
        at: Date.now()
      })
      localStorage.setItem('pgm-prayer-center', JSON.stringify(list))
    } catch {}
    setSent(true)
    setText('')
    notify?.('Saved locally in Prayer Center')
  }

  return (
    <section id="prayer" className="prayer-center-section">
      <div className="wrap reveal">
        <div className="prayer-center-grid">
          <div className="prayer-center-copy">
            <div className="eyebrow">{t.eyebrow}</div>
            <h2>{t.headingStart} <em>{t.headingEm}</em></h2>
            <p className="sermon-lead">{t.sub}</p>
            <blockquote className="prayer-card-quote">
              “How beautiful are the feet of them that preach the gospel of peace.”
              <span>Romans 10:15 · KJV</span>
            </blockquote>
            <p className="privacy-chip">
              <ShieldCheck size={16} aria-hidden="true" />
              Optional anonymous submissions · Local preview storage (ready for Supabase)
            </p>
          </div>

          <div className="prayer-center-card">
            <div className="tab-row wrap-tabs" role="tablist" aria-label="Digital prayer center options">
              {Object.entries(t.tabs).map(([key, label]) => (
                <button
                  type="button"
                  role="tab"
                  key={key}
                  aria-selected={tab === key}
                  onClick={() => switchTab(key)}
                >
                  {label}
                </button>
              ))}
            </div>

            {tab === 'guided' ? (
              <div className="guided-box">
                <div className="options">
                  {Object.keys(prayers).map(item => (
                    <button type="button" key={item} aria-pressed={topic === item} onClick={() => setTopic(item)}>
                      {item}
                    </button>
                  ))}
                </div>
                <p className="prayer-display" aria-live="polite">{prayers[topic]}</p>
                <a
                  className="pill secondary"
                  download="pray-for-prakash-global-ministries.ics"
                  href={createPrayerReminderIcs()}
                >
                  <CalendarPlus size={16} /> Add prayer reminder (.ics)
                </a>
              </div>
            ) : sent ? (
              <div className="form-success" role="status">
                <Heart size={20} aria-hidden="true" />
                <div>
                  <strong>{t.successTitle}</strong>
                  <p>{t.successBody}</p>
                </div>
              </div>
            ) : (
              <form ref={formRef} className="stack-form" onSubmit={handleSubmit}>
                <div className="field">
                  <label htmlFor={msgId}>
                    {tab === 'testimony' ? 'Share what God has done' : tab === 'pastoral' ? 'How can our pastoral team support you?' : 'Your prayer request'}
                  </label>
                  <textarea
                    id={msgId}
                    className="form-area"
                    required
                    minLength={6}
                    value={text}
                    onChange={e => setText(e.target.value)}
                    data-error={msgErr}
                  />
                  <span id={msgErr} className="error-msg">Please share at least 6 characters.</span>
                </div>

                <label className="check-field">
                  <input type="checkbox" checked={anonymous} onChange={e => setAnonymous(e.target.checked)} />
                  <span>{t.anonymousLabel}</span>
                </label>

                {!anonymous && (
                  <div className="field-row">
                    <div className="field">
                      <label htmlFor={nameId}>Name (optional)</label>
                      <input id={nameId} type="text" autoComplete="name" value={name} onChange={e => setName(e.target.value)} />
                    </div>
                    <div className="field">
                      <label htmlFor={emailId}>Email (for follow-up, optional)</label>
                      <input
                        id={emailId}
                        type="email"
                        autoComplete="email"
                        value={email}
                        onChange={e => setEmail(e.target.value)}
                        data-error={emailErr}
                      />
                      <span id={emailErr} className="error-msg">Enter a valid email like you@example.com.</span>
                    </div>
                  </div>
                )}

                {tab === 'request' && (
                  <div className="options" role="group" aria-label="Privacy">
                    <button type="button" aria-pressed={visibility === 'team'} onClick={() => setVisibility('team')}>
                      Prayer team
                    </button>
                    <button type="button" aria-pressed={visibility === 'private'} onClick={() => setVisibility('private')}>
                      Pastors only
                    </button>
                  </div>
                )}

                {tab === 'testimony' && (
                  <label className="check-field">
                    <input type="checkbox" checked={consent} onChange={e => setConsent(e.target.checked)} />
                    <span>{t.consentLabel}</span>
                  </label>
                )}

                <button type="submit" className="pill" data-magnetic>
                  <Send size={16} /> {t.submitBtn}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
