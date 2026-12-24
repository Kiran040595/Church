import React, { useEffect, useId, useRef, useState } from 'react'
import {
  X,
  Copy,
  Check,
  Share2,
  Download,
  ArrowRight,
  ExternalLink,
  Heart,
  Bookmark,
  ShieldCheck,
  Send,
  CalendarPlus,
  Video
} from 'lucide-react'
import {
  ministry,
  founder,
  prayers,
  verses,
  inquiryTopics,
  createPrayerReminderIcs
} from './content'

// Probe discrete display transition support (Firefox parses allow-discrete without transitioning display).
let cachedDisplayTransition
function canTransitionDisplay() {
  if (cachedDisplayTransition !== undefined) return cachedDisplayTransition
  if (!window.CSS?.supports?.('transition-behavior', 'allow-discrete') || !document.body) {
    return false
  }
  const probe = document.createElement('div')
  probe.style.cssText = 'transition: display 1s allow-discrete !important; display: block;'
  document.body.appendChild(probe)
  getComputedStyle(probe).display
  probe.style.display = 'none'
  cachedDisplayTransition = getComputedStyle(probe).display === 'block'
  probe.remove()
  return cachedDisplayTransition
}

function supportsTopLayerExit() {
  return Boolean(window.CSS?.supports?.('overlay', 'auto') && canTransitionDisplay())
}

// Single polite live region for announcing post-interaction form errors.
let pageAnnouncer
let announceTimer
let announcedField
function getAnnouncer() {
  if (pageAnnouncer && pageAnnouncer.isConnected) return pageAnnouncer
  pageAnnouncer = document.createElement('div')
  pageAnnouncer.setAttribute('aria-live', 'polite')
  pageAnnouncer.className = 'visually-hidden'
  document.body.appendChild(pageAnnouncer)
  return pageAnnouncer
}

function spokenText(node) {
  const copy = node.cloneNode(true)
  copy.querySelectorAll('[aria-hidden="true"]').forEach(n => n.remove())
  copy.querySelectorAll('[role="img"][aria-label]').forEach(n =>
    n.replaceWith(`${n.getAttribute('aria-label')}: `)
  )
  return copy.textContent.replace(/\s+/g, ' ').trim()
}

function linkError(el, shown) {
  const errorId = el.dataset.error
  if (!errorId) return
  const ids = (el.getAttribute('aria-describedby') || '')
    .split(/\s+/)
    .filter(id => id && id !== errorId)
  if (shown) ids.push(errorId)
  if (ids.length) el.setAttribute('aria-describedby', ids.join(' '))
  else el.removeAttribute('aria-describedby')
}

export function useAccessibleValidation(formRef) {
  useEffect(() => {
    const form = formRef.current
    if (!form) return
    const flagged = new WeakSet()
    const announced = new WeakSet()
    const dirtyFallback = new WeakMap()
    const hasUserInvalid = window.CSS?.supports?.('selector(:user-invalid)')

    const isFieldInvalid = el => {
      if (hasUserInvalid) return el.matches(':user-invalid')
      return el.classList.contains('user-invalid-fallback')
    }

    const syncAria = (el, announce = false) => {
      if (!el?.matches?.('input, select, textarea')) return
      const invalid = isFieldInvalid(el)
      if (invalid) {
        if (announce && !announced.has(el)) {
          const error = el.dataset.error ? document.getElementById(el.dataset.error) : null
          if (error) {
            const label = el.labels?.[0] ? `${spokenText(el.labels[0])}: ` : ''
            const announcer = getAnnouncer()
            clearTimeout(announceTimer)
            announcer.textContent = ''
            announcedField = el
            announceTimer = setTimeout(() => {
              announcer.textContent = label + spokenText(error)
            }, 500)
          }
          announced.add(el)
        }
        el.setAttribute('aria-invalid', 'true')
        linkError(el, true)
        flagged.add(el)
      } else if (flagged.has(el) || el.getAttribute('aria-invalid') !== 'true') {
        el.setAttribute('aria-invalid', 'false')
        linkError(el, false)
        flagged.delete(el)
        announced.delete(el)
        if (announcedField === el && pageAnnouncer) {
          clearTimeout(announceTimer)
          pageAnnouncer.textContent = ''
        }
      }
    }

    const updateFallback = (el, force = false) => {
      if (hasUserInvalid || !el?.checkValidity) return
      const state = dirtyFallback.get(el) || { interacted: false, blurred: false }
      if (force || (state.interacted && state.blurred)) {
        const valid = el.validity.valid
        el.classList.toggle('user-invalid-fallback', !valid)
        el.classList.toggle('user-valid-fallback', valid)
      }
    }

    form.querySelectorAll('input, select, textarea').forEach(el => syncAria(el))

    const onBlur = e => {
      if (!hasUserInvalid && e.target?.checkValidity) {
        const state = dirtyFallback.get(e.target) || { interacted: false, blurred: false }
        state.blurred = true
        dirtyFallback.set(e.target, state)
        updateFallback(e.target)
      }
      syncAria(e.target, true)
    }
    const onInput = e => {
      if (!hasUserInvalid && e.target?.checkValidity) {
        const state = dirtyFallback.get(e.target) || { interacted: false, blurred: false }
        state.interacted = true
        dirtyFallback.set(e.target, state)
        updateFallback(e.target)
      }
      if (e.target?.hasAttribute?.('aria-invalid')) syncAria(e.target)
    }
    const onChange = e => {
      if (!hasUserInvalid && e.target?.checkValidity) {
        const state = dirtyFallback.get(e.target) || { interacted: false, blurred: false }
        state.interacted = true
        dirtyFallback.set(e.target, state)
        updateFallback(e.target)
      }
      syncAria(e.target, true)
    }
    const onInvalid = e => {
      if (!hasUserInvalid && e.target?.checkValidity) {
        dirtyFallback.set(e.target, { interacted: true, blurred: true })
        updateFallback(e.target, true)
      }
      announced.add(e.target)
      syncAria(e.target)
    }
    const onReset = () => {
      setTimeout(() => {
        form.querySelectorAll('input, select, textarea').forEach(el => {
          el.classList.remove('user-invalid-fallback', 'user-valid-fallback')
          syncAria(el)
        })
      })
    }

    form.addEventListener('blur', onBlur, true)
    form.addEventListener('input', onInput)
    form.addEventListener('change', onChange, true)
    form.addEventListener('invalid', onInvalid, true)
    form.addEventListener('reset', onReset, true)
    return () => {
      form.removeEventListener('blur', onBlur, true)
      form.removeEventListener('input', onInput)
      form.removeEventListener('change', onChange, true)
      form.removeEventListener('invalid', onInvalid, true)
      form.removeEventListener('reset', onReset, true)
    }
  }, [formRef])
}

function downloadVerseCard(quote, ref) {
  const canvas = document.createElement('canvas')
  canvas.width = 1080
  canvas.height = 1080
  const ctx = canvas.getContext('2d')
  if (!ctx) return

  const grad = ctx.createLinearGradient(0, 0, 1080, 1080)
  grad.addColorStop(0, '#0a0b0d')
  grad.addColorStop(0.55, '#171210')
  grad.addColorStop(1, '#2a150b')
  ctx.fillStyle = grad
  ctx.fillRect(0, 0, 1080, 1080)

  ctx.strokeStyle = 'rgba(255, 105, 46, 0.35)'
  ctx.lineWidth = 3
  ctx.strokeRect(56, 56, 968, 968)

  ctx.fillStyle = '#ff692e'
  ctx.font = '700 22px "DM Sans", Arial, sans-serif'
  ctx.fillText('VERSE OF THE DAY', 110, 155)

  ctx.fillStyle = '#faf9f7'
  ctx.font = 'italic 52px Georgia, "Palatino Linotype", serif'
  const words = `“${quote}”`.split(' ')
  const lines = []
  let line = ''
  for (const word of words) {
    const test = line ? `${line} ${word}` : word
    if (ctx.measureText(test).width > 860) {
      lines.push(line)
      line = word
    } else {
      line = test
    }
  }
  if (line) lines.push(line)

  const lineHeight = 74
  let y = Math.max(280, 500 - ((lines.length - 1) * lineHeight) / 2)
  for (const item of lines) {
    ctx.fillText(item, 110, y)
    y += lineHeight
  }

  ctx.fillStyle = '#ff8552'
  ctx.font = '700 28px "DM Sans", Arial, sans-serif'
  ctx.fillText(`${ref}  •  KJV`, 110, y + 48)

  ctx.fillStyle = 'rgba(250, 249, 247, 0.78)'
  ctx.font = '700 20px "DM Sans", Arial, sans-serif'
  ctx.fillText('PRAKASH GLOBAL MINISTRIES', 110, 960)

  const link = document.createElement('a')
  link.download = `pgm-${ref.toLowerCase().replace(/[^a-z0-9]+/g, '-')}.png`
  link.href = canvas.toDataURL('image/png')
  link.click()
}

function ContactDialog({ titleId, initialTopic, notify }) {
  const [topic, setTopic] = useState(initialTopic || inquiryTopics[0])
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [submitted, setSubmitted] = useState(null)
  const formRef = useRef(null)
  const topicId = useId()
  const nameId = useId()
  const emailId = useId()
  const msgId = useId()
  const nameErr = useId()
  const emailErr = useId()
  const emailHint = useId()
  const msgErr = useId()

  useAccessibleValidation(formRef)

  function handleSubmit(e) {
    e.preventDefault()
    if (!formRef.current.checkValidity()) return
    const entry = { topic, name: name.trim(), email: email.trim(), message: message.trim(), at: Date.now() }
    try {
      const list = JSON.parse(localStorage.getItem('pgm-inquiries') || '[]')
      list.push(entry)
      localStorage.setItem('pgm-inquiries', JSON.stringify(list))
    } catch {}
    setSubmitted(entry)
    notify?.('Message saved locally')
  }

  return (
    <>
      <div className="label">Contact Prakash Global Ministries</div>
      <h1 id={titleId}>{ministry.contactGreeting}</h1>
      <p>
        Reach out regarding mission trips to India, church invitations, discipleship training, Children’s Ministry, or partnership.
      </p>

      {submitted ? (
        <div className="form-success" role="status">
          <Check size={20} aria-hidden="true" />
          <div>
            <strong>Thank you, {submitted.name}!</strong>
            <p>
              Your <strong>{submitted.topic}</strong> message is saved locally in this preview. Connect your email service (Formspree, Resend, or Squarespace) before live launch—or reach the team at{' '}
              <a href={`${ministry.website}contact`} target="_blank" rel="noreferrer" className="inline-link">
                prakashglobalministries.com/contact
              </a>.
            </p>
          </div>
        </div>
      ) : (
        <form ref={formRef} className="stack-form" onSubmit={handleSubmit}>
          <div className="field">
            <label htmlFor={topicId}>How can we connect?</label>
            <select id={topicId} value={topic} onChange={e => setTopic(e.target.value)}>
              {inquiryTopics.map(t => (
                <option key={t} value={t}>{t}</option>
              ))}
            </select>
          </div>
          <div className="field-row">
            <div className="field">
              <label htmlFor={nameId}>Your name</label>
              <span className="hint">First &amp; last name</span>
              <input
                id={nameId}
                name="name"
                type="text"
                autoComplete="name"
                required
                value={name}
                onChange={e => setName(e.target.value)}
                data-error={nameErr}
              />
              <span id={nameErr} className="error-msg">Please enter your name.</span>
            </div>
            <div className="field">
              <label htmlFor={emailId}>Email address</label>
              <span id={emailHint} className="hint">Format: you@example.com</span>
              <input
                id={emailId}
                name="email"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={e => setEmail(e.target.value)}
                aria-describedby={emailHint}
                data-error={emailErr}
              />
              <span id={emailErr} className="error-msg">Enter a valid email like you@example.com.</span>
            </div>
          </div>
          <div className="field">
            <label htmlFor={msgId}>Message</label>
            <textarea
              id={msgId}
              className="form-area"
              required
              minLength={8}
              value={message}
              onChange={e => setMessage(e.target.value)}
              data-error={msgErr}
            />
            <span id={msgErr} className="error-msg">Please share at least a short sentence (8+ characters).</span>
          </div>
          <button type="submit" className="pill">
            <Send size={16} /> Send message
          </button>
        </form>
      )}
      <small className="modal-note">
        Form submissions in this preview save locally in your browser.
      </small>
    </>
  )
}

function ShareDialog({ verse, titleId, notify }) {
  const [status, setStatus] = useState('Copy verse')
  const [announce, setAnnounce] = useState('')
  const timerRef = useRef(null)
  const field = useRef(null)
  const quote = `“${verse[0]}” — ${verse[1]} (KJV)`
  const canWebShare = typeof navigator !== 'undefined' && typeof navigator.share === 'function'

  useEffect(() => () => clearTimeout(timerRef.current), [])

  async function copy() {
    clearTimeout(timerRef.current)
    try {
      await navigator.clipboard.writeText(quote)
      setStatus('Copied')
      setAnnounce('Verse copied to clipboard.')
      notify?.('Verse copied to clipboard')
      timerRef.current = setTimeout(() => {
        setStatus('Copy verse')
        setAnnounce('')
      }, 2500)
    } catch {
      field.current?.select()
      setStatus('Select and copy manually')
      setAnnounce('Press Ctrl+C or Command+C to copy the selected verse.')
    }
  }

  async function nativeShare() {
    try {
      await navigator.share({ title: `Verse of the day · ${verse[1]}`, text: quote })
    } catch {}
  }

  return (
    <>
      <div className="label">Share Scripture</div>
      <h1 id={titleId}>Share a verse</h1>
      <textarea aria-label="Verse to share" ref={field} readOnly value={quote} />
      <div className="modal-actions">
        <button type="button" className="pill" onClick={copy}>
          {status === 'Copied' ? <Check size={17} /> : <Copy size={17} />}
          {status}
        </button>
        <button
          type="button"
          className="pill secondary"
          onClick={() => {
            downloadVerseCard(verse[0], verse[1])
            notify?.('Verse card PNG downloaded')
          }}
        >
          <Download size={17} /> Save card PNG
        </button>
        {canWebShare && (
          <button type="button" className="pill secondary" onClick={nativeShare}>
            <Share2 size={17} /> Share
          </button>
        )}
      </div>
      <p className="visually-hidden" aria-live="polite">{announce}</p>
    </>
  )
}

function PrayerDialog({ titleId, initialTab = 'guided', notify }) {
  const [tab, setTab] = useState(initialTab)
  const [topic, choose] = useState('Revival')
  const [requestText, setRequestText] = useState('')
  const [name, setName] = useState('')
  const [sent, setSent] = useState(false)
  const formRef = useRef(null)
  const reqId = useId()
  const nameId = useId()
  const reqErr = useId()

  useAccessibleValidation(formRef)

  function submitRequest(e) {
    e.preventDefault()
    if (!formRef.current.checkValidity()) return
    try {
      const existing = JSON.parse(localStorage.getItem('pgm-prayer-requests') || '[]')
      existing.push({ name: name.trim() || 'Anonymous', text: requestText.trim(), at: Date.now() })
      localStorage.setItem('pgm-prayer-requests', JSON.stringify(existing))
    } catch {}
    setSent(true)
    notify?.('Prayer request saved locally')
  }

  return (
    <>
      <div className="label">Prayer</div>
      <h1 id={titleId}>Pray with us</h1>
      <div className="tab-row" role="tablist" aria-label="Prayer options">
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'guided'}
          onClick={() => setTab('guided')}
        >
          Guided prayers
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'request'}
          onClick={() => setTab('request')}
        >
          Prayer request
        </button>
      </div>

      {tab === 'guided' ? (
        <>
          <div className="options">
            {Object.keys(prayers).map(t => (
              <button type="button" aria-pressed={topic === t} key={t} onClick={() => choose(t)}>
                {t}
              </button>
            ))}
          </div>
          <p className="prayer" aria-live="polite">{prayers[topic]}</p>
          <div className="modal-actions">
            <a
              className="pill secondary"
              download="pray-for-prakash-global-ministries.ics"
              href={createPrayerReminderIcs()}
            >
              <CalendarPlus size={16} /> Add prayer reminder (.ics)
            </a>
          </div>
        </>
      ) : sent ? (
        <div className="form-success" role="status">
          <Heart size={20} aria-hidden="true" />
          <div>
            <strong>Thank you for sharing your prayer request.</strong>
            <p>
              Saved locally in this preview. Connect your confidential email inbox before going live.
            </p>
          </div>
        </div>
      ) : (
        <form ref={formRef} className="stack-form" onSubmit={submitRequest}>
          <div className="field">
            <label htmlFor={reqId}>How can we pray for you?</label>
            <textarea
              id={reqId}
              className="form-area"
              required
              minLength={5}
              value={requestText}
              onChange={e => setRequestText(e.target.value)}
              data-error={reqErr}
            />
            <span id={reqErr} className="error-msg">Please enter at least 5 characters.</span>
          </div>
          <div className="field">
            <label htmlFor={nameId}>Name (optional)</label>
            <input
              id={nameId}
              type="text"
              autoComplete="name"
              value={name}
              onChange={e => setName(e.target.value)}
              placeholder="Leave blank to stay anonymous"
            />
          </div>
          <button type="submit" className="pill">
            <Send size={16} /> Submit request
          </button>
        </form>
      )}
    </>
  )
}

function GiveDialog({ titleId }) {
  return (
    <>
      <div className="label">Partner with us</div>
      <h1 id={titleId}>Give online</h1>
      <p>{ministry.giveNote}</p>
      <p className="detail">
        <ShieldCheck size={18} aria-hidden="true" />
        U.S. {ministry.nonprofit} · EIN {ministry.ein} (tax-deductible as allowed by law)
      </p>
      <p className="detail">
        Contributions are processed securely through Prakash Global Ministries’ official Givelify page.
      </p>
      <div className="modal-actions">
        <a className="pill" href={ministry.giveUrl} target="_blank" rel="noreferrer">
          Give Online via Givelify <ExternalLink size={16} />
        </a>
      </div>
      <small className="modal-note">
        Link verified directly from prakashglobalministries.com/give.
      </small>
    </>
  )
}

function SavedVersesDialog({ saved, toggleSave, titleId }) {
  const [tab, setTab] = useState(saved.length ? 'saved' : 'all')
  const items = tab === 'saved' ? verses.filter(([, ref]) => saved.includes(ref)) : verses
  return (
    <>
      <div className="label">Scripture library</div>
      <h1 id={titleId}>{tab === 'saved' ? 'Saved verses' : 'Browse verses'}</h1>
      <div className="tab-row" role="tablist" aria-label="Verse views">
        <button type="button" role="tab" aria-selected={tab === 'saved'} onClick={() => setTab('saved')}>
          Saved ({saved.length})
        </button>
        <button type="button" role="tab" aria-selected={tab === 'all'} onClick={() => setTab('all')}>
          All {verses.length} verses
        </button>
      </div>
      <div className="verse-list">
        {items.length ? items.map(([q, r]) => {
          const isSaved = saved.includes(r)
          return (
            <div className="verse-item" key={r}>
              <div>
                <p className="verse-item-quote">“{q}”</p>
                <strong>{r} · KJV</strong>
              </div>
              <button
                type="button"
                className="round"
                aria-label={isSaved ? `Remove ${r}` : `Save ${r}`}
                aria-pressed={isSaved}
                onClick={() => toggleSave(r)}
              >
                <Bookmark size={17} fill={isSaved ? 'currentColor' : 'none'} />
              </button>
            </div>
          )
        }) : (
          <p>No verses saved yet. Switch to “All verses” to bookmark your favorites.</p>
        )}
      </div>
    </>
  )
}

export function Modal({ panel, close, open, verse, saved, toggleSave, notify }) {
  const ref = useRef(null)
  const titleId = useId()
  const closingRef = useRef(false)

  const animateAndClose = async () => {
    const dialog = ref.current
    if (!dialog || closingRef.current) return
    if (!supportsTopLayerExit()) {
      closingRef.current = true
      dialog.setAttribute('data-closing', '')
      const animations = dialog.getAnimations?.({ subtree: true }) || []
      if (animations.length) {
        await Promise.race([
          Promise.allSettled(animations.map(a => a.finished)),
          new Promise(r => setTimeout(r, 350))
        ])
      }
      dialog.removeAttribute('data-closing')
      closingRef.current = false
    }
    dialog.close()
    close()
  }

  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    dialog.showModal()

    const onCancel = e => {
      e.preventDefault()
      animateAndClose()
    }
    dialog.addEventListener('cancel', onCancel)

    let cleanupPointer = () => {}
    if (!('closedBy' in HTMLDialogElement.prototype)) {
      const outside = e => {
        const r = dialog.getBoundingClientRect()
        return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom
      }
      let pressedOutside = false
      const onDown = e => {
        pressedOutside = outside(e)
      }
      const onUp = e => {
        if (pressedOutside && outside(e)) animateAndClose()
      }
      dialog.addEventListener('pointerdown', onDown)
      dialog.addEventListener('pointerup', onUp)
      cleanupPointer = () => {
        dialog.removeEventListener('pointerdown', onDown)
        dialog.removeEventListener('pointerup', onUp)
      }
    }

    return () => {
      dialog.removeEventListener('cancel', onCancel)
      cleanupPointer()
      if (dialog.open) dialog.close()
    }
  }, [])

  return (
    <dialog
      ref={ref}
      aria-labelledby={titleId}
      closedby="any"
      onClick={e => {
        if (e.target === ref.current) animateAndClose()
      }}
    >
      <div className="panel">
        <button
          type="button"
          className="close round"
          aria-label="Close"
          onClick={animateAndClose}
        >
          <X size={19} />
        </button>

        {panel === 'about' && (
          <>
            <div className="label">Founder Bio · {founder.birthplace}</div>
            <h1 id={titleId}>{founder.shortName}</h1>
            <div className="bio-scroll">
              {founder.bioParagraphs.map((para, i) => <p key={i}>{para}</p>)}
              <h3>Our Vision</h3>
              <p>{founder.vision}</p>
              <h3>The Ministry</h3>
              <p>{founder.mission}</p>
            </div>
            <div className="modal-actions">
              <button
                type="button"
                className="pill"
                onClick={() => open({ contact: 'Church / Speaking Invitation' })}
              >
                Invite {founder.shortName} <ArrowRight size={17} />
              </button>
            </div>
          </>
        )}

        {panel === 'contact' && <ContactDialog titleId={titleId} notify={notify} />}
        {panel?.contact && <ContactDialog titleId={titleId} initialTopic={panel.contact} notify={notify} />}
        {panel === 'prayer' && <PrayerDialog titleId={titleId} initialTab="guided" notify={notify} />}
        {panel === 'prayer-request' && <PrayerDialog titleId={titleId} initialTab="request" notify={notify} />}
        {panel === 'share' && <ShareDialog verse={verse} titleId={titleId} notify={notify} />}
        {panel === 'give' && <GiveDialog titleId={titleId} />}

        {panel?.saved && (
          <SavedVersesDialog saved={saved} toggleSave={toggleSave} titleId={titleId} />
        )}

        {panel?.mission && (
          <>
            <div className="label">{panel.mission.tag} · {panel.mission.subtitle}</div>
            <h1 id={titleId}>{panel.mission.title}</h1>
            <p>{panel.mission.summary}</p>
            <p>{panel.mission.details}</p>
            {panel.mission.videos && (
              <div className="video-links">
                {panel.mission.videos.map(v => (
                  <a key={v.url} href={v.url} target="_blank" rel="noreferrer" className="video-link">
                    <Video size={16} aria-hidden="true" />
                    <span>{v.label}</span>
                    <ExternalLink size={14} aria-hidden="true" />
                  </a>
                ))}
              </div>
            )}
            <div className="modal-actions">
              <button
                type="button"
                className="pill"
                onClick={() => open({ contact: panel.mission.inquiryTopic })}
              >
                {panel.mission.actionLabel} <ArrowRight size={17} />
              </button>
            </div>
          </>
        )}

        {panel === 'privacy' && (
          <>
            <div className="label">Transparency &amp; accessibility</div>
            <h1 id={titleId}>Privacy &amp; credits</h1>
            <p>
              All ministry details, founder biography, vision, mission focus, social links, and the official Givelify giving link are sourced from{' '}
              <code>prakashglobalministries.com</code> and public 501(c)(3) records (EIN {ministry.ein}).
            </p>
            <p>
              No photographs or video files were copied from the client’s site—the hero photos and 25-second devotional audio sample are local placeholder assets ready to be swapped with approved ministry media.
            </p>
            <p>
              Form submissions and saved verses in this preview stay strictly inside your browser’s <code>localStorage</code>. Accessibility features include keyboard-operable dialogs, skip-to-content navigation, transcripts, reduced-motion support, and accessible form validation announcements.
            </p>
          </>
        )}
      </div>
    </dialog>
  )
}
