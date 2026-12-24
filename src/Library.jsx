import React, { useEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, Bookmark, ExternalLink, History, Play, Search, X } from 'lucide-react'
import { mediaItems } from './content'

const filters = ['All', ...new Set(mediaItems.map(item => item.region)), 'Saved', 'Recent']

function useLocalList(key) {
  const [ids, setIds] = useState(() => {
    try {
      const data = JSON.parse(localStorage.getItem(key))
      if (Array.isArray(data)) return data.filter(id => mediaItems.some(item => item.id === id))
    } catch {}
    return []
  })
  function update(next) {
    setIds(next)
    try { localStorage.setItem(key, JSON.stringify(next)) } catch {}
  }
  return [ids, update]
}

export default function Library({ audio }) {
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState('All')
  const [saved, setSaved] = useLocalList('pgm-recordings-saved')
  const [recent, setRecent] = useLocalList('pgm-recordings-opened')
  const [edges, setEdges] = useState({ start: true, end: false })
  const rail = useRef(null)
  const field = useRef(null)
  const words = query.trim().toLowerCase().split(/\s+/)
  const items = mediaItems.filter(item => {
    if (filter === 'Saved' && !saved.includes(item.id)) return false
    if (filter === 'Recent' && !recent.includes(item.id)) return false
    if (!['All', 'Recent', 'Saved', item.region].includes(filter)) return false
    const text = [item.title, item.speaker, item.region, item.series, item.summary].join(' ').toLowerCase()
    return words.every(word => text.includes(word))
  })
  if (filter === 'Recent') items.sort((a,b) => recent.indexOf(a.id) - recent.indexOf(b.id))
  const visibleIds = items.map(item => item.id).join('|')

  useEffect(() => {
    const el = rail.current
    const check = () => {
      const start = el.scrollLeft < 2
      const end = el.scrollLeft + el.clientWidth >= el.scrollWidth - 2
      setEdges(prev => prev.start === start && prev.end === end ? prev : { start, end })
    }
    el.scrollLeft = 0
    check()
    const observer = new ResizeObserver(check)
    observer.observe(el)
    el.addEventListener('scroll', check)
    return () => { observer.disconnect(); el.removeEventListener('scroll', check) }
  }, [visibleIds])

  function scroll(direction) {
    const el = rail.current
    const distance = el.firstElementChild.getBoundingClientRect().width + parseFloat(getComputedStyle(el).columnGap)
    el.scrollBy({ left: direction * distance, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' })
  }

  function markOpened(item) {
    audio.current?.pause()
    setRecent([item.id, ...recent.filter(id => id !== item.id)])
  }

  return <div className="sermon-archive">
    <div className="library-title reveal">
      <div><div className="eyebrow">Prophetic insights</div><h2>Message <em>library</em></h2></div>
      <div className="search-box">
        <Search size={19} aria-hidden="true"/>
        <input ref={field} type="search" value={query} aria-label="Search recordings"
          placeholder="Search messages, places, speakers" onChange={e => setQuery(e.target.value)}/>
        {query && <button aria-label="Clear search" onClick={() => {setQuery(''); field.current.focus()}}><X size={18}/></button>}
      </div>
    </div>
    <div className="library-controls">
      <div className="filter-pills" role="group" aria-label="Filter recordings">
        {filters.map(name => <button key={name} aria-pressed={filter === name} onClick={() => setFilter(name)}>
          {name === 'Saved' && <Bookmark size={14}/>}
          {name === 'Recent' && <History size={15}/>}
          {name}{name === 'Saved' && saved.length ? ' ('+saved.length+')' : ''}
        </button>)}
      </div>
      {!(edges.start && edges.end) && <div className="shelf-arrows">
        <button className="round" aria-label="Previous recording" disabled={edges.start} onClick={() => scroll(-1)}><ArrowLeft size={19}/></button>
        <button className="round" aria-label="Next recording" disabled={edges.end} onClick={() => scroll(1)}><ArrowRight size={19}/></button>
      </div>}
    </div>
    <div className="library-info" aria-live="polite">
      <span>{items.length} {items.length === 1 ? 'recording' : 'recordings'} · {filter === 'Recent' ? 'Recently opened on this device' : 'Watch on YouTube'}</span>
      {filter === 'Recent' && recent.length > 0 && <button onClick={() => setRecent([])}>Clear history</button>}
    </div>
    <div className="message-shelf" ref={rail}>
      {items.map((item,index) => {
        const marked = saved.includes(item.id)
        return <article key={item.id} className="sermon-card" style={{'--order':index}}>
          <a href={item.url} target="_blank" rel="noreferrer" onClick={() => markOpened(item)}
            onAuxClick={e => {if(e.button === 1) markOpened(item)}} aria-label={'Watch '+item.title+' on YouTube in a new tab'}>
            <div className="artwork">
              <div className={'cover-sheet tile-'+mediaItems.indexOf(item)} aria-hidden="true"/>
              <span className="country">{item.region}</span>
              <span className="video-play"><Play size={18} fill="currentColor"/></span>
            </div>
            <h3>{item.title} <ExternalLink size={16}/></h3>
            <p>{item.speaker}</p>
          </a>
          <button className="keep" aria-pressed={marked} aria-label={(marked ? 'Remove from saved: ' : 'Save recording: ')+item.title}
            onClick={() => setSaved(marked ? saved.filter(id => id !== item.id) : [...saved, item.id])}>
            <Bookmark size={18} fill={marked ? 'currentColor' : 'none'}/>
          </button>
        </article>
      })}
    </div>
    {!items.length && <div className="empty-library">
      <p>{query.trim() ? 'No messages match this search.' : filter === 'Saved' ? 'Choose a bookmark on any recording to save it here.' : 'Recordings you open on this device will appear here.'}</p>
      <button onClick={() => {setQuery('');setFilter('All')}}>Show all recordings <ArrowRight size={17}/></button>
    </div>}
  </div>
}
