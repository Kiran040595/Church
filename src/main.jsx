import React, { useState, useRef, useEffect, useId, useLayoutEffect } from 'react'
import { createRoot } from 'react-dom/client'
import {
  ArrowRight,
  ArrowUpRight,
  ArrowLeft,
  Globe,
  MapPin,
  Menu,
  X,
  ChevronRight,
  Compass,
  Users,
  Flame,
  ShieldCheck,
  Check,
  Send,
  Play,
  Pause,
  ExternalLink,
  Radio
} from 'lucide-react'
import '@fontsource-variable/dm-sans'
import '@fontsource/anton/latin-400.css'
import worship from './worship.webp'
import scripture from './bible.webp'
import community from './community.webp'
import stage from './stage.webp'
import './style.css'
import {
  liveConfig,
  ministry,
  founder,
  pillars,
  givingImpact,
  denverToday,
  dailyVerse
} from './content'
import { languages, translations } from './i18n'
import MediaSection, { useAudioPlayer } from './Sermon'
import { MinistryDiscovery, BibleExperience, PrayerCenter } from './CommunitySections'
import { Modal, useAccessibleValidation } from './Dialogs'
import { GlobalMissionsMap, Toast, usePointerEffects } from './Effects'

const storyTimeline = [
  { step: '01', title: 'Hyderabad Roots', text: 'Born in Hyderabad, India; wrestled with alcohol addiction from ages 13 to 17.' },
  { step: '02', title: 'Age 17 Crisis', text: 'Severely ill with chest pains and hearing voices urging him to visit church to be saved.' },
  { step: '03', title: 'Miraculous Healing', text: 'Heard the gospel, pledged his life to Jesus if healed, and encountered the Holy Spirit.' },
  { step: '04', title: 'Global Calling', text: 'Uniting churches, raising discipleship camps, and sending missionary teams to India and nations.' }
]

function Brand() {
  return (
    <a href="#home" className="brand" aria-label="Prakash Global Ministries home">
      <svg viewBox="0 0 48 48" width="40" height="40" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round">
        <circle cx="24" cy="24" r="18" />
        <path d="M24 6v36M6 24h36" />
        <path d="M24 6c-9 6-9 30 0 36M24 6c9 6 9 30 0 36" strokeWidth="2" opacity="0.72" />
      </svg>
      <span>{ministry.shortName}<small>{ministry.tagline}</small></span>
    </a>
  )
}

function LangSwitcher({ lang, setLang, compact = false }) {
  return (
    <div className={`lang-switch ${compact ? 'is-compact' : ''}`} role="group" aria-label="Language selector">
      {languages.map(item => (
        <button
          type="button"
          key={item.code}
          aria-pressed={lang === item.code}
          aria-label={item.full}
          onClick={() => setLang(item.code)}
        >
          {item.label}
        </button>
      ))}
    </div>
  )
}

function Header({ open, lang, setLang, t }) {
  const navLinks = [
    { id: 'home', label: t.nav.home, href: '#home' },
    { id: 'media', label: t.nav.media, href: '#media' },
    { id: 'about', label: t.nav.about, href: '#about' },
    { id: 'ministries', label: t.nav.ministries, href: '#ministries' },
    { id: 'prayer', label: t.nav.prayer, href: '#prayer' },
    { id: 'give', label: t.nav.give, href: '#give' }
  ]

  const [expanded, toggle] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [overLight, setOverLight] = useState(false)
  const [active, setActive] = useState('home')
  const [indicator, setIndicator] = useState({ x: 0, w: 0, visible: false })
  const [bannerOpen, setBannerOpen] = useState(() => {
    try { return sessionStorage.getItem('pgm-banner-dismissed') !== '1' } catch { return true }
  })

  const navRef = useRef(null)
  const linkRefs = useRef({})

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40)
      const aboutEl = document.getElementById('about')
      if (aboutEl) {
        const r = aboutEl.getBoundingClientRect()
        setOverLight(r.top <= 76 && r.bottom >= 76)
      }
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return
    const observer = new IntersectionObserver(
      entries => {
        const visible = entries
          .filter(entry => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)
        if (visible[0]?.target?.id) setActive(visible[0].target.id)
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.35, 0.6] }
    )
    navLinks.forEach(item => {
      const node = document.getElementById(item.id)
      if (node) observer.observe(node)
    })
    return () => observer.disconnect()
  }, [lang])

  useLayoutEffect(() => {
    const measure = () => {
      const nav = navRef.current
      const el = linkRefs.current[active]
      if (!nav || !el || window.innerWidth <= 1120) {
        setIndicator(prev => ({ ...prev, visible: false }))
        return
      }
      const nr = nav.getBoundingClientRect()
      const er = el.getBoundingClientRect()
      setIndicator({ x: er.left - nr.left, w: er.width, visible: true })
    }
    measure()
    window.addEventListener('resize', measure)
    document.fonts?.ready?.then(measure)
    return () => window.removeEventListener('resize', measure)
  }, [active, scrolled, lang])

  function dismissBanner() {
    setBannerOpen(false)
    try { sessionStorage.setItem('pgm-banner-dismissed', '1') } catch {}
  }

  return (
    <>
      <header
        className={`${scrolled ? 'is-scrolled' : ''} ${overLight ? 'is-light' : ''} ${bannerOpen && !scrolled ? 'has-banner' : ''}`}
        onKeyDown={e => { if (e.key === 'Escape') toggle(false) }}
      >
        {bannerOpen && !scrolled && (
          <div className="announce-bar" role="region" aria-label="Announcement">
            <div className="wrap announce-inner">
              <button
                type="button"
                className="announce-link"
                onClick={() => open({ contact: 'India Missions Trip' })}
              >
                <span className="announce-dot" aria-hidden="true" />
                {t.announcement} <strong>{t.announcementAction}</strong>
                <ArrowRight size={13} aria-hidden="true" />
              </button>
              <button
                type="button"
                className="announce-close"
                aria-label="Dismiss announcement"
                onClick={dismissBanner}
              >
                <X size={14} />
              </button>
            </div>
          </div>
        )}

        <div className="wrap topbar">
          <Brand />
          <div className="nav-shell">
            <nav ref={navRef} aria-label="Main">
              {navLinks.map(item => (
                <a
                  key={item.id}
                  ref={node => { linkRefs.current[item.id] = node }}
                  className={active === item.id ? 'current' : ''}
                  href={item.href}
                >
                  {item.label}
                </a>
              ))}
              <span
                className="nav-indicator"
                aria-hidden="true"
                style={{
                  transform: `translateX(${indicator.x}px)`,
                  width: `${indicator.w}px`,
                  opacity: indicator.visible ? 1 : 0
                }}
              />
            </nav>
          </div>
          <div className="header-actions">
            <LangSwitcher lang={lang} setLang={setLang} compact />
            <button
              type="button"
              className="visit pill"
              data-magnetic
              onClick={() => open('contact')}
            >
              {t.contactCta} <ArrowUpRight size={17} />
            </button>
            <button
              type="button"
              className="menu"
              aria-label={expanded ? 'Close menu' : 'Open menu'}
              aria-expanded={expanded}
              aria-controls="mobile-drawer"
              onClick={() => toggle(!expanded)}
            >
              {expanded ? <X /> : <Menu />}
            </button>
          </div>
        </div>

        <span className="scroll-progress" aria-hidden="true" />
      </header>

      <div
        className={`drawer-backdrop ${expanded ? 'is-open' : ''}`}
        aria-hidden="true"
        onClick={() => toggle(false)}
      />
      <aside
        id="mobile-drawer"
        className={`mobile-drawer ${expanded ? 'is-open' : ''}`}
        aria-label="Mobile menu"
        hidden={!expanded}
        onKeyDown={e => { if (e.key === 'Escape') toggle(false) }}
      >
        <div className="drawer-top">
          <Brand />
          <button type="button" className="round" aria-label="Close menu" onClick={() => toggle(false)}>
            <X size={19} />
          </button>
        </div>
        <LangSwitcher lang={lang} setLang={setLang} />
        <nav aria-label="Drawer navigation" onClick={e => { if (e.target.closest('a,button')) toggle(false) }}>
          {navLinks.map((item, idx) => (
            <a
              key={item.id}
              href={item.href}
              className={active === item.id ? 'current' : ''}
              style={{ '--delay': `${idx * 40}ms` }}
            >
              {item.label}
              <ChevronRight size={18} aria-hidden="true" />
            </a>
          ))}
        </nav>
        <div className="drawer-foot">
          <a className="pill" href={ministry.giveUrl} target="_blank" rel="noreferrer">
            {t.give.giveBtn} <ExternalLink size={15} />
          </a>
          <button type="button" className="pill secondary" onClick={() => { toggle(false); open('contact') }}>
            {t.contactCta} <ArrowUpRight size={16} />
          </button>
          <div className="drawer-socials">
            <a href={ministry.facebookUrl} target="_blank" rel="noreferrer">Facebook <ArrowUpRight size={13} /></a>
            <a href={ministry.instagramUrl} target="_blank" rel="noreferrer">Instagram <ArrowUpRight size={13} /></a>
          </div>
        </div>
      </aside>
    </>
  )
}

const slideAssets = [
  { image: worship, alt: 'Congregation worshipping with raised hands in warm amber light before a glowing cross', target: 'give' },
  { image: scripture, alt: 'An open leather-bound Bible held in warm golden light', target: '#media' },
  { image: community, alt: 'Friends gathered around a sunlit table with open Bibles and coffee', target: '#ministries' }
]

function Hero({ open, playAudio, t }) {
  const [index, select] = useState(0)
  const [paused, setPaused] = useState(false)
  const [hovering, setHovering] = useState(false)
  const touch = useRef(null)
  const copy = t.slides[index]
  const asset = slideAssets[index]

  function change(step) {
    select(current => (current + step + slideAssets.length) % slideAssets.length)
  }

  useEffect(() => {
    if (paused || hovering) return
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return
    const timer = setInterval(() => {
      select(current => (current + 1) % slideAssets.length)
    }, 7500)
    return () => clearInterval(timer)
  }, [paused, hovering])

  return (
    <section
      id="home"
      className={`hero slide-${index}`}
      role="region"
      aria-roledescription="carousel"
      aria-label="Featured at Prakash Global Ministries"
      onMouseEnter={() => setHovering(true)}
      onMouseLeave={() => setHovering(false)}
      onFocus={() => setHovering(true)}
      onBlur={() => setHovering(false)}
      onKeyDown={e => {
        if (e.key === 'ArrowRight') change(1)
        if (e.key === 'ArrowLeft') change(-1)
      }}
      onTouchStart={e => { touch.current = e.touches[0] }}
      onTouchEnd={e => {
        if (!touch.current) return
        const dx = e.changedTouches[0].clientX - touch.current.clientX
        const dy = e.changedTouches[0].clientY - touch.current.clientY
        if (Math.abs(dx) > 55 && Math.abs(dy) < Math.abs(dx) / 2) change(dx < 0 ? 1 : -1)
        touch.current = null
      }}
    >
      <div className="scene-stack">
        {slideAssets.map((item, i) => (
          <img
            key={i}
            className={`scene scene-${i} ${i === index ? 'is-active' : ''}`}
            src={item.image}
            alt={i === index ? item.alt : ''}
            aria-hidden={i !== index}
            fetchPriority={i === 0 ? 'high' : 'low'}
            decoding={i === 0 ? 'sync' : 'async'}
          />
        ))}
      </div>
      <div className="hero-glow" aria-hidden="true" />
      <div className="film-grain" aria-hidden="true" />

      <div className="wrap hero-inner">
        <div className="intro" key={copy.title}>
          {liveConfig.enabled && (
            <a className="live-pill" href={liveConfig.youtubeLiveUrl || '#media'} target={liveConfig.youtubeLiveUrl ? '_blank' : undefined} rel="noreferrer">
              <Radio size={14} aria-hidden="true" /> LIVE NOW · {liveConfig.label}
            </a>
          )}
          <div className="eyebrow hero-enter">{copy.label}</div>
          <h1 id="main-heading" tabIndex={-1} className="hero-enter hero-enter-2">
            {copy.title}
            <br />
            <span className="hero-accent-word">
              {copy.end}
              <b>.</b>
              <svg viewBox="0 0 355 40" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
                <path fill="currentColor" d="M3 26Q92 3 260 4l-11 2 31-1-3 1 45 2-6 2 36 4-27 1 5 2Q169 11 7 38l9-4-14 1 7-4-9-1 12-3Z" />
                <path fill="currentColor" d="M32 38Q162 15 340 17 144 20 32 38M54 14Q143 1 227 1 140 4 54 14" />
              </svg>
            </span>
          </h1>
          <div className="actions hero-enter hero-enter-3">
            {asset.target.startsWith('#') ? (
              <a className="pill gold" data-magnetic href={asset.target}>
                {copy.action} <ArrowRight size={19} />
              </a>
            ) : (
              <button type="button" className="pill gold" data-magnetic onClick={() => open(asset.target)}>
                {copy.action} <ArrowUpRight size={20} />
              </button>
            )}
            <a
              className="listen"
              href="#media"
              onClick={e => {
                e.preventDefault()
                document.getElementById('media')?.scrollIntoView({ behavior: 'smooth' })
                playAudio()
              }}
            >
              <span><Play fill="currentColor" size={16} /></span>
              {t.watchMedia}
            </a>
          </div>
        </div>

        <div className="slider">
          <span className="slide-num">0{index + 1}</span>
          <div className="track" aria-hidden="true">
            <i style={{ left: (index * 100) / slideAssets.length + '%' }} />
          </div>
          <span className="slide-total">0{slideAssets.length}</span>
          <button
            type="button"
            className="round pause-btn"
            data-magnetic
            aria-label={paused ? 'Play slideshow' : 'Pause slideshow'}
            aria-pressed={paused}
            onClick={() => setPaused(!paused)}
          >
            {paused ? <Play size={15} fill="currentColor" /> : <Pause size={15} fill="currentColor" />}
          </button>
          <button type="button" className="round" data-magnetic aria-label="Previous slide" onClick={() => change(-1)}>
            <ArrowLeft size={19} />
          </button>
          <button type="button" className="round" data-magnetic aria-label="Next slide" onClick={() => change(1)}>
            <ArrowRight size={19} />
          </button>
        </div>
      </div>
    </section>
  )
}

function TrustBar({ open, t }) {
  return (
    <section className="services" aria-label="Ministry overview">
      <div className="wrap service-row">
        <button type="button" onClick={() => open('about')}>
          <Globe aria-hidden="true" />
          <span>{t.trust.reachTitle}<small>{t.trust.reachSub}</small></span>
        </button>
        <button type="button" onClick={() => open('about')}>
          <MapPin aria-hidden="true" />
          <span>{ministry.headquarters}<small>{t.trust.hqSub}</small></span>
        </button>
        <div className="countdown trust-cta">
          <span className="next">{t.trust.ctaLabel}</span>
          <button type="button" className="pill live-btn" data-magnetic onClick={() => open({ contact: 'India Missions Trip' })}>
            {t.trust.ctaBtn} <ArrowUpRight size={16} />
          </button>
        </div>
      </div>
    </section>
  )
}

const pillarIcons = { compass: Compass, globe: Globe, users: Users, flame: Flame }

function AboutAndVision({ open, t }) {
  return (
    <section id="about" className="warm-band">
      <div className="wrap">
        <div className="warm-head reveal">
          <div>
            <div className="eyebrow">{t.eyebrow}</div>
            <h2>{t.headingStart} <em>{t.headingEm}</em></h2>
          </div>
          <p className="warm-intro">{founder.vision}</p>
        </div>

        <div className="expect-grid reveal">
          {pillars.map(item => {
            const Icon = pillarIcons[item.icon]
            return (
              <article className="expect-card" key={item.title}>
                <span className="expect-icon"><Icon size={22} aria-hidden="true" /></span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            )
          })}
        </div>

        <ol className="story-timeline reveal" aria-label="Fedrick Prakash testimony timeline">
          {storyTimeline.map(item => (
            <li key={item.step}>
              <span className="timeline-step">{item.step}</span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </li>
          ))}
        </ol>

        <div className="access-strip reveal">
          <p>
            <ShieldCheck size={19} aria-hidden="true" />
            <span>
              <strong>Registered {ministry.nonprofit}</strong> (est. {ministry.rulingYear} · EIN {ministry.ein}) — uniting churches across denominations and sending trained missionary teams.
            </span>
          </p>
          <div className="warm-actions">
            <button type="button" className="pill" data-magnetic onClick={() => open('about')}>
              {t.bioBtn} <ArrowUpRight size={17} />
            </button>
            <button type="button" className="warm-link" onClick={() => open({ contact: 'Church / Speaking Invitation' })}>
              {t.inviteBtn} <ArrowRight size={16} />
            </button>
          </div>
        </div>

        <div className="pastor-row reveal">
          <div className="pastor-note">
            <div className="avatar" aria-hidden="true">{founder.initials}</div>
            <div>
              <blockquote>“{founder.pullQuote}”</blockquote>
              <cite>{founder.name} <span>·</span> {founder.role}</cite>
            </div>
          </div>
          <div className="stories-col">
            <figure className="story-card">
              <blockquote>
                “Miraculously healed at 17 from serious chest pains and addiction to alcohol after hearing the gospel in church.”
              </blockquote>
              <figcaption><strong>Testimony</strong> · {founder.birthplace}</figcaption>
            </figure>
            <figure className="story-card">
              <blockquote>
                “Bringing unity between pastors of different denominations and doctrine to stand on common theological ground.”
              </blockquote>
              <figcaption><strong>The Ministry</strong> · Revival for churches, cities &amp; nations</figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  )
}

function MissionsSection({ open, t }) {
  return (
    <section id="ministries" className="ministries-section">
      <div className="wrap">
        <MinistryDiscovery open={open} t={t} />
        <GlobalMissionsMap open={open} />

        <div className="ministry-banner parallax-frame reveal">
          <img
            className="parallax-img"
            src={stage}
            alt="Worshipper lifting both hands amid golden beams of light"
            width="1600"
            height="760"
            loading="lazy"
            decoding="async"
          />
          <div className="ministry-banner-copy">
            <div className="eyebrow">Want to go to India?</div>
            <h2>Raise up laborers for the harvest</h2>
            <p>
              Reach out to learn how your church, small group, or family can pray, partner, or step into international mission training.
            </p>
            <button
              type="button"
              className="pill"
              data-magnetic
              style={{ marginTop: 22 }}
              onClick={() => open({ contact: 'India Missions Trip' })}
            >
              Ask about missions <ArrowUpRight size={17} />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

function PartnerSection({ open, t }) {
  const [focus, setFocus] = useState(givingImpact[0].id)
  const selected = givingImpact.find(item => item.id === focus) || givingImpact[0]

  return (
    <section id="give" className="give-prayer-section">
      <div className="wrap reveal">
        <div className="partner-wide-card gp-card">
          <div>
            <div className="eyebrow">{t.eyebrow}</div>
            <h2>{t.heading}</h2>
            <p>{ministry.giveNote}</p>
            <div className="fund-chips" role="group" aria-label="Areas of ministry impact" style={{ marginTop: 18 }}>
              {givingImpact.map(item => (
                <button type="button" key={item.id} aria-pressed={focus === item.id} onClick={() => setFocus(item.id)}>
                  {item.title}
                </button>
              ))}
            </div>
            <p className="impact-note" style={{ marginTop: 14 }}>{selected.note}</p>
          </div>
          <div className="partner-cta-col">
            <a className="pill" data-magnetic href={ministry.giveUrl} target="_blank" rel="noreferrer">
              {t.giveBtn} <ExternalLink size={16} />
            </a>
            <button type="button" className="pill secondary" onClick={() => open('give')}>
              {t.detailsBtn}
            </button>
            <small className="sample-note">
              {ministry.nonprofit} · EIN {ministry.ein}
            </small>
          </div>
        </div>
      </div>
    </section>
  )
}

function Footer({ open, notify }) {
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)
  const formRef = useRef(null)
  const emailId = useId()
  const errId = useId()
  useAccessibleValidation(formRef)

  function onSubscribe(e) {
    e.preventDefault()
    if (!formRef.current.checkValidity()) return
    try { localStorage.setItem('pgm-newsletter', email.trim()) } catch {}
    setSubscribed(true)
    notify('Subscribed to updates locally')
  }

  return (
    <footer className="site-footer">
      <div className="wrap footer-grid">
        <div className="footer-brand">
          <Brand />
          <p>
            Founded by {founder.name}. Uniting churches across denominations, equipping missionaries, and sharing the gospel across the nations.
          </p>
          {subscribed ? (
            <p className="newsletter-done" role="status">
              <Check size={16} aria-hidden="true" /> Subscribed to ministry updates (saved locally).
            </p>
          ) : (
            <form ref={formRef} className="newsletter-form" onSubmit={onSubscribe}>
              <label htmlFor={emailId}>Ministry &amp; mission updates</label>
              <div className="newsletter-row">
                <input
                  id={emailId}
                  type="email"
                  name="newsletter-email"
                  autoComplete="email"
                  required
                  placeholder="you@example.com"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  data-error={errId}
                />
                <button type="submit" className="pill" aria-label="Subscribe">
                  <Send size={15} /> Join
                </button>
              </div>
              <span id={errId} className="error-msg">Enter a valid email address like you@example.com.</span>
            </form>
          )}
        </div>

        <nav aria-label="Explore" className="footer-col">
          <h3>Explore</h3>
          <a href="#home">Home</a>
          <a href="#bible">Bible</a>
          <a href="#media">Media</a>
          <a href="#about">About &amp; Vision</a>
          <a href="#ministries">Ministries</a>
          <a href="#prayer">Prayer Center</a>
          <a href="#give">Give</a>
        </nav>

        <div className="footer-col">
          <h3>Ministry</h3>
          <p>{ministry.headquarters}<br />Roots in {ministry.roots}</p>
          <p>{ministry.nonprofit}<br />EIN {ministry.ein}</p>
          <a href={ministry.giveUrl} target="_blank" rel="noreferrer">
            Give via Givelify <ExternalLink size={14} />
          </a>
        </div>

        <div className="footer-col">
          <h3>Connect</h3>
          <a href={ministry.facebookUrl} target="_blank" rel="noreferrer">Facebook <ArrowUpRight size={14} /></a>
          <a href={ministry.instagramUrl} target="_blank" rel="noreferrer">Instagram <ArrowUpRight size={14} /></a>
          <a href={ministry.website} target="_blank" rel="noreferrer">Official Site <ArrowUpRight size={14} /></a>
          <button type="button" onClick={() => open('contact')}>Contact &amp; invite</button>
          <button type="button" onClick={() => open('privacy')}>Privacy &amp; credits</button>
        </div>
      </div>

      <div className="wrap footer-bottom">
        <span>Text info sourced from prakashglobalministries.com • Local placeholder photos &amp; sample audio</span>
        <span>© {new Date().getFullYear()} {ministry.name}</span>
      </div>
    </footer>
  )
}

const hashMap = new Set(['about', 'contact', 'prayer', 'prayer-request', 'give', 'privacy', 'share'])

function App() {
  const [lang, setLangState] = useState(() => {
    try {
      const saved = localStorage.getItem('pgm-lang')
      return saved && translations[saved] ? saved : 'en'
    } catch {
      return 'en'
    }
  })
  const [panel, setPanel] = useState(null)
  const [today, setToday] = useState(denverToday)
  const [toast, setToast] = useState('')
  const toastTimer = useRef(null)
  const [saved, setSaved] = useState(() => {
    try { return JSON.parse(localStorage.getItem('pgm-v1-saved')) || [] } catch { return [] }
  })
  const audioPlayer = useAudioPlayer()

  usePointerEffects()

  const setLang = code => {
    if (!translations[code]) return
    setLangState(code)
    try { localStorage.setItem('pgm-lang', code) } catch {}
    document.documentElement.lang = code
  }

  useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])

  const notify = msg => {
    clearTimeout(toastTimer.current)
    setToast(msg)
    toastTimer.current = setTimeout(() => setToast(''), 2800)
  }

  useEffect(() => () => clearTimeout(toastTimer.current), [])

  const open = value => {
    setPanel(value)
    if (typeof value === 'string' && hashMap.has(value)) {
      window.history.replaceState(null, '', `#modal/${value}`)
    }
  }

  const close = () => {
    setPanel(null)
    if (window.location.hash.startsWith('#modal/')) {
      window.history.replaceState(null, '', window.location.pathname + window.location.search)
    }
  }

  function toggleSave(ref) {
    setSaved(current => {
      const removing = current.includes(ref)
      const next = removing ? current.filter(item => item !== ref) : [...current, ref]
      try { localStorage.setItem('pgm-v1-saved', JSON.stringify(next)) } catch {}
      notify(removing ? `Removed ${ref}` : `Saved ${ref}`)
      return next
    })
  }

  useEffect(() => {
    const syncFromHash = () => {
      const match = window.location.hash.match(/^#modal\/([a-z-]+)$/)
      if (match && hashMap.has(match[1])) setPanel(match[1])
    }
    syncFromHash()
    window.addEventListener('hashchange', syncFromHash)
    return () => window.removeEventListener('hashchange', syncFromHash)
  }, [])

  useEffect(() => {
    const ticker = setInterval(() => setToday(denverToday()), 3600000)
    return () => clearInterval(ticker)
  }, [])

  const t = translations[lang]
  const verse = dailyVerse(today)

  return (
    <>
      <a href="#main-heading" className="skip-link visually-hidden">{t.skip}</a>
      <Header open={open} lang={lang} setLang={setLang} t={t} />
      <main id="main-content">
        <Hero open={open} playAudio={audioPlayer.playFromStart} t={t} />
        <TrustBar open={open} t={t} />
        <BibleExperience
          open={open}
          verse={verse}
          saved={saved}
          toggleSave={toggleSave}
          lang={lang}
          t={t.bible}
          notify={notify}
        />
        <MediaSection player={audioPlayer} t={t.media} notify={notify} />
        <AboutAndVision open={open} t={t.about} />
        <MissionsSection open={open} t={t.ministries} />
        <PrayerCenter t={t.prayer} notify={notify} />
        <PartnerSection open={open} t={t.give} />
      </main>
      <Footer open={open} notify={notify} />
      <Toast message={toast} />
      {panel && (
        <Modal
          panel={panel}
          close={close}
          open={open}
          verse={verse}
          saved={saved}
          toggleSave={toggleSave}
          notify={notify}
        />
      )}
    </>
  )
}

createRoot(document.getElementById('root')).render(<App />)
