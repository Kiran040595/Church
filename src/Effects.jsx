import React, { useEffect, useState } from 'react'
import { ExternalLink, Video, ArrowUpRight, Check, MapPin } from 'lucide-react'
import { mediaItems, missionInitiatives } from './content'

// Equirectangular projection aligned with the map viewBox (1000 x 460).
// Longitude [-170, 175], Latitude [-50, 72].
const proj = ([lon, lat]) => [
  +(((lon + 170) / 345) * 1000).toFixed(1),
  +(((72 - lat) / 122) * 460).toFixed(1)
]

const toPath = rings =>
  rings
    .map(pts =>
      pts
        .map((pt, i) => {
          const [x, y] = proj(pt)
          return `${i === 0 ? 'M' : 'L'}${x} ${y}`
        })
        .join(' ') + ' Z'
    )
    .join(' ')

// Clean minimalist world landmass polygons (lon, lat) — 100% offline vector art.
const continents = [
  // North America
  [
    [-166, 65], [-150, 70], [-128, 69], [-110, 68], [-95, 63], [-82, 62],
    [-64, 59], [-55, 51], [-66, 44], [-71, 42], [-76, 35], [-81, 25],
    [-83, 29], [-90, 29], [-97, 26], [-97, 21], [-90, 21], [-87, 18],
    [-83, 14], [-80, 9], [-86, 11], [-92, 14], [-105, 19], [-110, 24],
    [-117, 32], [-124, 41], [-125, 49], [-136, 57], [-152, 60], [-162, 57]
  ],
  // Greenland
  [[-52, 60], [-42, 62], [-22, 70], [-36, 71], [-52, 70], [-56, 65]],
  // South America
  [
    [-79, 9], [-72, 11], [-61, 8], [-50, 0], [-35, -7], [-39, -15],
    [-43, -23], [-52, -33], [-64, -40], [-69, -49], [-73, -46],
    [-73, -32], [-71, -18], [-81, -5], [-78, 3]
  ],
  // Europe
  [
    [-9, 37], [-9, 43], [-2, 48], [6, 53], [10, 58], [5, 61], [16, 68],
    [30, 69], [36, 64], [32, 57], [38, 48], [29, 41], [23, 38], [16, 39],
    [13, 45], [5, 43], [0, 39], [-5, 36]
  ],
  // UK & Ireland
  [[-6, 50], [-2, 51], [-1, 55], [-5, 58], [-8, 54]],
  // Africa
  [
    [-17, 15], [-10, 31], [-5, 35], [10, 37], [15, 32], [32, 31],
    [35, 22], [43, 12], [51, 11], [41, -3], [40, -15], [33, -26],
    [25, -34], [18, -34], [13, -20], [9, -1], [0, 5], [-11, 6], [-16, 11]
  ],
  // Madagascar
  [[44, -25], [47, -15], [49, -13], [49, -20], [45, -25]],
  // Eurasia (Asia mainland)
  [
    [28, 41], [35, 42], [38, 48], [32, 57], [36, 64], [48, 67], [70, 69],
    [104, 71], [134, 68], [168, 66], [158, 56], [142, 54], [135, 44],
    [129, 36], [122, 38], [122, 31], [116, 22], [109, 20], [106, 11],
    [101, 13], [103, 2], [99, 10], [96, 17], [91, 22], [87, 21],
    [80, 13], [77, 8], [73, 15], [68, 23], [62, 25], [56, 26], [51, 29],
    [59, 22], [52, 15], [44, 13], [38, 20], [35, 29], [36, 36], [28, 36]
  ],
  // Sri Lanka
  [[80, 9.5], [81.8, 7.6], [80.3, 6], [79.8, 7.8]],
  // Japan
  [[130, 31], [135, 34], [141, 39], [145, 44], [140, 42], [136, 37], [130, 34]],
  // Indonesia / SE Asia islands
  [[96, 4], [105, -5], [116, -8], [115, -5], [104, 1]],
  [[110, 0], [118, 5], [119, -2], [112, -3]],
  // Australia
  [
    [114, -22], [122, -17], [131, -12], [136, -12], [142, -11], [150, -21],
    [153, -28], [149, -37], [139, -36], [129, -32], [115, -34], [113, -26]
  ],
  // New Zealand
  [[167, -45], [174, -41], [177, -37], [172, -39], [169, -46]]
]

const landPath = toPath(continents)

const regionsData = [
  {
    id: 'usa',
    label: 'USA · HQ',
    title: 'Lakewood, Colorado & California',
    lonLat: [-105.08, 39.7],
    note: 'Home base of Prakash Global Ministries (501(c)(3), est. 2017). Networking partner churches across denominations and ministering across the U.S.',
    videos: mediaItems.filter(v => v.region === 'USA'),
    actionLabel: 'Invite Fedrick to speak',
    inquiryTopic: 'Church / Speaking Invitation'
  },
  {
    id: 'mexico',
    label: 'Mexico',
    title: 'International Outreach in Mexico',
    lonLat: [-99.13, 19.43],
    note: 'Recorded prophetic insights, gospel preaching, and Spanish-context encouragement (`Palabra En Accion`) serving local churches in Mexico.',
    videos: mediaItems.filter(v => v.region === 'Mexico' || v.region === 'Spanish'),
    actionLabel: 'Connect about outreach',
    inquiryTopic: 'General Inquiry'
  },
  {
    id: 'india',
    label: 'India',
    title: 'Hyderabad Roots & India Missions',
    lonLat: [78.49, 17.39],
    note: 'Where Fedrick Sundar Prakash Mallela was born and healed at 17. Home to Prakash Global Children’s Ministry and future international missionary teams.',
    videos: missionInitiatives.find(m => m.id === 'childrens-ministry')?.videos.map(v => ({
      id: v.url,
      title: v.label,
      url: v.url
    })) || [],
    actionLabel: 'Want to go to India?',
    inquiryTopic: 'India Missions Trip'
  }
]

const arcPath = (a, b, lift = 58) => {
  const [x1, y1] = proj(a)
  const [x2, y2] = proj(b)
  const cx = (x1 + x2) / 2
  const cy = Math.min(y1, y2) - lift
  return `M${x1} ${y1} Q${cx} ${cy} ${x2} ${y2}`
}

export function GlobalMissionsMap({ open }) {
  const [selectedId, setSelectedId] = useState('india')
  const selected = regionsData.find(r => r.id === selectedId) || regionsData[2]

  const usa = regionsData[0].lonLat
  const mexico = regionsData[1].lonLat
  const india = regionsData[2].lonLat

  return (
    <div className="map-layout reveal">
      <div className="map-canvas" role="group" aria-label="Global missions footprint map">
        <svg viewBox="0 0 1000 460" aria-hidden="true" className="world-svg">
          <defs>
            <linearGradient id="arcGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#ff692e" stopOpacity="0.35" />
              <stop offset="50%" stopColor="#ffb380" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#ff692e" stopOpacity="0.9" />
            </linearGradient>
          </defs>
          {/* Subtle latitude / longitude grid */}
          {[92, 184, 276, 368].map(y => (
            <line key={`h${y}`} x1="0" y1={y} x2="1000" y2={y} className="map-grid-line" />
          ))}
          {[166, 333, 500, 666, 833].map(x => (
            <line key={`v${x}`} x1={x} y1="0" x2={x} y2="460" className="map-grid-line" />
          ))}
          <path d={landPath} className="map-land" />
          <path d={arcPath(usa, mexico, 22)} className="map-arc" />
          <path d={arcPath(usa, india, 92)} className="map-arc map-arc-main" />
          <path d={arcPath(mexico, india, 118)} className="map-arc" />
        </svg>

        {regionsData.map(pin => {
          const [x, y] = proj(pin.lonLat)
          const active = pin.id === selectedId
          return (
            <button
              type="button"
              key={pin.id}
              className={`map-pin ${active ? 'is-active' : ''}`}
              style={{ left: `${(x / 1000) * 100}%`, top: `${(y / 460) * 100}%` }}
              aria-pressed={active}
              onClick={() => setSelectedId(pin.id)}
            >
              <span className="pin-dot" aria-hidden="true" />
              <span className="pin-label">{pin.label}</span>
            </button>
          )
        })}
      </div>

      <aside className="map-detail" aria-live="polite">
        <div className="eyebrow">
          <MapPin size={13} aria-hidden="true" /> Global footprint
        </div>
        <h3>{selected.title}</h3>
        <p>{selected.note.replace(/`/g, '')}</p>

        {!!selected.videos.length && (
          <div className="map-links">
            {selected.videos.map(v => (
              <a key={v.id} href={v.url} target="_blank" rel="noreferrer" className="map-video-link">
                <Video size={14} aria-hidden="true" />
                <span>{v.title}</span>
                <ExternalLink size={13} aria-hidden="true" />
              </a>
            ))}
          </div>
        )}

        <button
          type="button"
          className="pill"
          data-magnetic
          onClick={() => open({ contact: selected.inquiryTopic })}
        >
          {selected.actionLabel} <ArrowUpRight size={16} />
        </button>
      </aside>
    </div>
  )
}

export function Toast({ message }) {
  if (!message) return null
  return (
    <div className="toast" role="status" aria-live="polite">
      <Check size={16} aria-hidden="true" />
      <span>{message}</span>
    </div>
  )
}

// Desktop-only, reduced-motion-safe subtle pointer choreography.
export function usePointerEffects() {
  useEffect(() => {
    if (typeof window === 'undefined') return
    const fine = window.matchMedia?.('(hover: hover) and (pointer: fine)').matches
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    if (!fine || reduced) return

    let activeMagnetic = null
    let activeTilt = null

    const onMove = e => {
      // 1. Ambient radial sheen on cards
      const card = e.target.closest?.('.sermon-card, .expect-card, .gp-card, .story-card, .map-detail')
      if (card) {
        const r = card.getBoundingClientRect()
        card.style.setProperty('--mx', `${e.clientX - r.left}px`)
        card.style.setProperty('--my', `${e.clientY - r.top}px`)
      }

      // 2. Hero ambient warm light drift
      const hero = e.target.closest?.('.hero')
      if (hero) {
        const r = hero.getBoundingClientRect()
        const px = ((e.clientX - r.left) / r.width) * 100
        const py = ((e.clientY - r.top) / r.height) * 100
        hero.style.setProperty('--hx', `${px.toFixed(1)}%`)
        hero.style.setProperty('--hy', `${py.toFixed(1)}%`)
      }

      // 3. Magnetic pull on select primary buttons & controls (max 5px)
      const mag = e.target.closest?.('[data-magnetic]')
      if (activeMagnetic && activeMagnetic !== mag) {
        activeMagnetic.style.removeProperty('--mag-x')
        activeMagnetic.style.removeProperty('--mag-y')
      }
      if (mag) {
        const r = mag.getBoundingClientRect()
        const dx = ((e.clientX - (r.left + r.width / 2)) / (r.width / 2)) * 5
        const dy = ((e.clientY - (r.top + r.height / 2)) / (r.height / 2)) * 4
        mag.style.setProperty('--mag-x', `${dx.toFixed(1)}px`)
        mag.style.setProperty('--mag-y', `${dy.toFixed(1)}px`)
      }
      activeMagnetic = mag || null

      // 4. Micro-3D tilt on featured media frame only (max 2.5 deg)
      const tilt = e.target.closest?.('[data-tilt]')
      if (activeTilt && activeTilt !== tilt) {
        activeTilt.style.removeProperty('--rx')
        activeTilt.style.removeProperty('--ry')
      }
      if (tilt) {
        const r = tilt.getBoundingClientRect()
        const nx = (e.clientX - r.left) / r.width - 0.5
        const ny = (e.clientY - r.top) / r.height - 0.5
        tilt.style.setProperty('--ry', `${(nx * 5).toFixed(2)}deg`)
        tilt.style.setProperty('--rx', `${(-ny * 4).toFixed(2)}deg`)
      }
      activeTilt = tilt || null
    }

    const onLeave = () => {
      if (activeMagnetic) {
        activeMagnetic.style.removeProperty('--mag-x')
        activeMagnetic.style.removeProperty('--mag-y')
        activeMagnetic = null
      }
      if (activeTilt) {
        activeTilt.style.removeProperty('--rx')
        activeTilt.style.removeProperty('--ry')
        activeTilt = null
      }
    }

    document.addEventListener('pointermove', onMove, { passive: true })
    document.addEventListener('pointerleave', onLeave)
    return () => {
      document.removeEventListener('pointermove', onMove)
      document.removeEventListener('pointerleave', onLeave)
    }
  }, [])
}
