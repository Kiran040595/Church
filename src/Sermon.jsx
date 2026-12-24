import React, { useEffect, useRef, useState } from 'react'
import {
  Play,
  Pause,
  RotateCcw,
  X,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Video,
  Heart,
  Search
} from 'lucide-react'
import cover from './waters.webp'
import worship from './worship.webp'
import bible from './bible.webp'
import community from './community.webp'
import stage from './stage.webp'
import recording from './still-waters.mp3'
import peaks from './peaks.json'
import { mediaItems, sampleAudio } from './content'

const mediaImages = { waters: cover, worship, bible, community, stage }

const timestamp = seconds => {
  const safe = Number.isFinite(seconds) && seconds > 0 ? seconds : 0
  return Math.floor(safe / 60) + ':' + String(Math.floor(safe % 60)).padStart(2, '0')
}

export function useAudioPlayer() {
  const audio = useRef(null)
  const [playing, setPlaying] = useState(false)
  const [error, setError] = useState(false)

  function toggle() {
    const player = audio.current
    if (!player) return
    if (!player.paused) {
      player.pause()
      return
    }
    setError(false)
    player.play().catch(err => {
      if (err.name !== 'AbortError') {
        setError(true)
        document.getElementById('media')?.scrollIntoView({ behavior: 'smooth' })
      }
    })
  }

  function playFromStart() {
    const player = audio.current
    if (!player) return
    setError(false)
    if (player.ended) player.currentTime = 0
    player.play().catch(err => {
      if (err.name !== 'AbortError') setError(true)
    })
  }

  return { audio, playing, setPlaying, toggle, playFromStart, error }
}

function ShelfRow({ title, items, favorites, onToggleFav, onRecordView, t }) {
  const rowRef = useRef(null)
  const scrollBy = dir => {
    const el = rowRef.current
    if (!el) return
    el.scrollBy({ left: dir * Math.max(280, el.clientWidth * 0.72), behavior: 'smooth' })
  }

  if (!items.length) return null

  return (
    <div className="media-shelf">
      <div className="shelf-head">
        <h3>{title}</h3>
        <div className="shelf-arrows">
          <button type="button" className="round shelf-btn" aria-label={`Scroll ${title} left`} onClick={() => scrollBy(-1)}>
            <ChevronLeft size={18} />
          </button>
          <button type="button" className="round shelf-btn" aria-label={`Scroll ${title} right`} onClick={() => scrollBy(1)}>
            <ChevronRight size={18} />
          </button>
        </div>
      </div>

      <div className="shelf-track" ref={rowRef}>
        {items.map(item => {
          const isFav = favorites.includes(item.id)
          const thumb = mediaImages[item.imageKey] || cover
          return (
            <article className="shelf-card" key={item.id}>
              <div className="shelf-thumb">
                <img src={thumb} alt="" width="640" height="360" loading="lazy" decoding="async" />
                <span className="tag-badge shelf-badge">{item.region}</span>
                <button
                  type="button"
                  className={`fav-btn ${isFav ? 'is-active' : ''}`}
                  aria-label={isFav ? `${t.removeFav}: ${item.title}` : `${t.saveFav}: ${item.title}`}
                  aria-pressed={isFav}
                  onClick={() => onToggleFav(item.id, item.title)}
                >
                  <Heart size={16} fill={isFav ? 'currentColor' : 'none'} />
                </button>
              </div>
              <div className="shelf-body">
                <span className="sermon-meta">
                  <Video size={14} aria-hidden="true" /> {item.series}
                </span>
                <h4>{item.title}</h4>
                <p>{item.summary}</p>
                <a
                  href={item.url}
                  target="_blank"
                  rel="noreferrer"
                  className="shelf-link"
                  onClick={() => onRecordView(item.id)}
                >
                  {t.openVideo} <ExternalLink size={14} aria-hidden="true" />
                </a>
              </div>
            </article>
          )
        })}
      </div>
    </div>
  )
}

export default function MediaSection({ player, t, notify }) {
  const { audio, playing, setPlaying, toggle, error } = player
  const [position, seek] = useState(0)
  const [length, setLength] = useState(25)
  const [speed, setSpeed] = useState(1)
  const [inView, setInView] = useState(true)
  const [panel, setPanel] = useState(null)
  const [query, setQuery] = useState('')
  const [hoverTime, setHoverTime] = useState(null)
  const [hoverPct, setHoverPct] = useState(0)
  const [favorites, setFavorites] = useState(() => {
    try { return JSON.parse(localStorage.getItem('pgm-media-favs')) || [] } catch { return [] }
  })
  const [history, setHistory] = useState(() => {
    try { return JSON.parse(localStorage.getItem('pgm-media-history')) || [] } catch { return [] }
  })
  const controls = useRef(null)

  useEffect(() => {
    const el = controls.current
    if (!el || typeof IntersectionObserver === 'undefined') return
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting))
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  function jump(seconds) {
    const next = Math.max(0, Math.min(length, seconds))
    if (audio.current) audio.current.currentTime = next
    seek(next)
  }

  function toggleFav(id, label) {
    setFavorites(current => {
      const removing = current.includes(id)
      const next = removing ? current.filter(x => x !== id) : [...current, id]
      try { localStorage.setItem('pgm-media-favs', JSON.stringify(next)) } catch {}
      notify?.(removing ? `Removed ${label}` : `Favorited ${label}`)
      return next
    })
  }

  function recordView(id) {
    setHistory(current => {
      const next = [id, ...current.filter(x => x !== id)].slice(0, 6)
      try { localStorage.setItem('pgm-media-history', JSON.stringify(next)) } catch {}
      return next
    })
  }

  const normalized = query.trim().toLowerCase()
  const matches = item =>
    !normalized ||
    `${item.title} ${item.region} ${item.series} ${item.speaker} ${item.summary}`
      .toLowerCase()
      .includes(normalized)

  const filteredAll = mediaItems.filter(matches)
  const propheticShelf = mediaItems.filter(item => item.shelf === 'prophetic' && matches(item))
  const missionsShelf = mediaItems.filter(item => item.shelf === 'missions' && matches(item))
  const favoriteShelf = mediaItems.filter(item => favorites.includes(item.id) && matches(item))
  const continueShelf = history
    .map(id => mediaItems.find(item => item.id === id))
    .filter(item => item && matches(item))

  const progress = length > 0 ? (position / length) * 100 : 0

  const toggleButton = (
    <button
      type="button"
      className="playback"
      data-magnetic
      aria-label={playing ? 'Pause devotional audio' : 'Play devotional audio'}
      onClick={toggle}
    >
      {playing ? <Pause size={21} fill="currentColor" /> : <Play size={21} fill="currentColor" />}
    </button>
  )

  return (
    <section id="media" className="sermon-section">
      <div className="wrap">
        <div className="split reveal">
          <div className="cover-frame parallax-frame" data-tilt onClick={toggle} role="presentation">
            <img
              className="cover parallax-img"
              src={cover}
              alt="Wooden cross overlooking a misty mountain lake at sunrise"
              width="1200"
              height="560"
              loading="lazy"
              decoding="async"
            />
            <span className="cover-tag">{sampleAudio.series}</span>
            <span className="media-hover-chip" aria-hidden="true">
              {playing ? <Pause size={13} fill="currentColor" /> : <Play size={13} fill="currentColor" />}
              {playing ? 'Pause' : 'Play'}
            </span>
          </div>
          <div className="sermon-copy">
            <div className="eyebrow">{t.eyebrow} · {sampleAudio.passage}</div>
            <h2>{sampleAudio.title}</h2>
            <p className="sermon-lead">{sampleAudio.summary}</p>
            <audio
              ref={audio}
              preload="metadata"
              src={recording}
              onLoadedMetadata={e => {
                if (Number.isFinite(e.currentTarget.duration)) setLength(e.currentTarget.duration)
              }}
              onTimeUpdate={e => seek(e.currentTarget.currentTime)}
              onPlay={() => setPlaying(true)}
              onPause={() => setPlaying(false)}
              onEnded={() => setPlaying(false)}
            />
            <div className="audio-row" ref={controls}>
              {toggleButton}
              <button
                type="button"
                className="rewind"
                onClick={() => jump(position - 10)}
                aria-label="Back 10 seconds"
              >
                <RotateCcw size={22} />
                <span>10</span>
              </button>
              <div
                className="wave"
                onPointerMove={e => {
                  const r = e.currentTarget.getBoundingClientRect()
                  const ratio = Math.max(0, Math.min(1, (e.clientX - r.left) / r.width))
                  setHoverPct(ratio * 100)
                  setHoverTime(ratio * length)
                }}
                onPointerLeave={() => setHoverTime(null)}
              >
                {hoverTime !== null && (
                  <span
                    className="wave-tooltip"
                    style={{ left: `clamp(24px, ${hoverPct}%, calc(100% - 24px))` }}
                    aria-hidden="true"
                  >
                    {timestamp(hoverTime)}
                  </span>
                )}
                {peaks.map((height, i) => {
                  const ratio = i / peaks.length
                  const played = ratio < position / length
                  const preview = hoverTime !== null && !played && ratio <= hoverPct / 100
                  return (
                    <i
                      key={i}
                      style={{ height: height + '%' }}
                      className={played ? 'played' : preview ? 'preview' : ''}
                      aria-hidden="true"
                    />
                  )
                })}
                <input
                  type="range"
                  aria-label="Audio position"
                  min={0}
                  step={0.1}
                  max={length}
                  value={position}
                  aria-valuetext={`${timestamp(position)} of ${timestamp(length)}`}
                  onChange={e => jump(+e.target.value)}
                />
              </div>
              <span className="timecode">{timestamp(position)} / {timestamp(length)}</span>
              <button
                type="button"
                className="speed"
                aria-label={`Playback speed ${speed}×`}
                onClick={() => {
                  const rates = [1, 1.25, 1.5, 2, 0.75]
                  const next = rates[(rates.indexOf(speed) + 1) % rates.length]
                  if (audio.current) audio.current.playbackRate = next
                  setSpeed(next)
                }}
              >
                {speed}×
              </button>
            </div>
            {error && (
              <p className="audio-error" role="alert">
                Audio is unavailable right now. You can still read the transcript below.
              </p>
            )}
            <small className="sample-note">25-second placeholder sample · Replace with Fedrick Prakash audio before launch</small>
            <div className="reading">
              {['Transcript', 'Reflection'].map(name => (
                <button
                  type="button"
                  key={name}
                  aria-expanded={panel === name}
                  onClick={() => setPanel(panel === name ? null : name)}
                >
                  {name}
                  <ChevronDown size={16} className={panel === name ? 'rotated' : ''} />
                </button>
              ))}
            </div>
            {panel === 'Transcript' && <p className="notes">{sampleAudio.transcript}</p>}
            {panel === 'Reflection' && <p className="notes">{sampleAudio.reflection}</p>}
          </div>
        </div>

        {/* Netflix-style horizontal scrolling shelves + Search + Favorites + History */}
        <div className="library-block reveal">
          <div className="library-toolbar">
            <div>
              <h3>{t.title}</h3>
              <p className="archive-sub">
                Official links from prakashglobalministries.com — favorites &amp; history save locally.
              </p>
            </div>
            <div className="search-box">
              <Search size={17} aria-hidden="true" />
              <label htmlFor="media-search" className="visually-hidden">{t.searchLabel}</label>
              <input
                id="media-search"
                type="search"
                placeholder={t.searchPlaceholder}
                value={query}
                onChange={e => setQuery(e.target.value)}
              />
              {query && (
                <button type="button" className="search-clear" aria-label={t.clearSearch} onClick={() => setQuery('')}>
                  <X size={15} />
                </button>
              )}
            </div>
          </div>

          {!filteredAll.length ? (
            <div className="library-empty">
              <p>{t.emptySearch}</p>
              <button type="button" className="pill secondary" onClick={() => setQuery('')}>
                {t.clearSearch}
              </button>
            </div>
          ) : (
            <div className="shelves-stack">
              <ShelfRow
                title={t.shelfContinue}
                items={continueShelf}
                favorites={favorites}
                onToggleFav={toggleFav}
                onRecordView={recordView}
                t={t}
              />
              <ShelfRow
                title={t.shelfFavorites}
                items={favoriteShelf}
                favorites={favorites}
                onToggleFav={toggleFav}
                onRecordView={recordView}
                t={t}
              />
              <ShelfRow
                title={t.shelfProphetic}
                items={propheticShelf}
                favorites={favorites}
                onToggleFav={toggleFav}
                onRecordView={recordView}
                t={t}
              />
              <ShelfRow
                title={t.shelfMissions}
                items={missionsShelf}
                favorites={favorites}
                onToggleFav={toggleFav}
                onRecordView={recordView}
                t={t}
              />
            </div>
          )}
        </div>
      </div>

      {!inView && (playing || (position > 0 && position < length)) && (
        <aside className="mini" aria-label="Now playing">
          {toggleButton}
          <a href="#media" className="mini-meta">
            <strong>{sampleAudio.title}</strong>
            <small>{timestamp(position)} / {timestamp(length)} · Sample excerpt</small>
          </a>
          <button
            type="button"
            className="mini-close"
            aria-label="Stop audio"
            onClick={() => {
              audio.current?.pause()
              jump(0)
            }}
          >
            <X size={18} />
          </button>
          <i className="mini-bar" style={{ width: progress + '%' }} aria-hidden="true" />
        </aside>
      )}
    </section>
  )
}
