# Prakash Global Ministries — Website Concept

Open [the offline site](dist/index.html) directly in a browser, or run `npm run build:web` to generate the cached, hashed production bundle in `dist-web/`.

All factual ministry text, founder biography, vision, mission focus, official video links, social profiles, and the official Givelify giving link are sourced from [prakashglobalministries.com](https://www.prakashglobalministries.com/) and public U.S. 501(c)(3) records (EIN `81-4597216`). **No photographs or video media were copied from the client’s site**—the local WebP images and 25-second audio excerpt remain placeholders to swap before live launch.

## Features

| Feature | Implementation | Source |
| --- | --- | --- |
| Multilingual UI (`EN` · `తెలుగు` · `हिन्दी`) | Offline trilingual dictionary, dynamic `<html lang>`, saved preference, native Telugu/Devanagari font stacks | `src/i18n.js`, `src/main.jsx`, `src/style.css` |
| Cinematic hero + Live hook | Crossfading slides, staggered typography, ambient light drift, film grain, pause/play + keyboard + swipe, configurable `liveConfig` | `src/main.jsx`, `src/content.js` |
| Adaptive navbar, sliding indicator & drawer | Announcement strip, floating glass pill nav, CSS `scroll()` progress hairline, adaptive light header over `#about`, slide-in mobile drawer | `src/main.jsx`, `src/style.css` |
| Netflix-style Media Library | Horizontal scroll-snap shelves, live search, favorites & recently-viewed history (`localStorage`), waveform player with hover timestamp preview & mini-player | `src/Sermon.jsx`, `src/peaks.json` |
| Interactive Bible Experience | Daily KJV verse (with Telugu/Hindi sample lines), 7-day reading plan with saved progress bar, 30-verse library, offline PNG Verse Card export | `src/CommunitySections.jsx`, `src/Dialogs.jsx` |
| Ministry Discovery & Global Map | 6 photographic ministry cards + offline equirectangular inline SVG world map (`USA ↔ Mexico ↔ India`) | `src/CommunitySections.jsx`, `src/Effects.jsx` |
| Digital Prayer Center | Full on-page section for Prayer Requests (optional anonymous / Pastors-only), Pastoral Support, Testimonies (with consent checkbox), and Guided Prayers with UTC `.ics` reminder | `src/CommunitySections.jsx` |
| Founder story & testimony timeline | Warm alabaster editorial contrast band, 4-step testimony timeline, full bio modal | `src/main.jsx`, `src/Dialogs.jsx` |
| Giving & Contact | Official Givelify link, 501(c)(3) trust badge, validated contact/invitation modal with hash deep-links (`#modal/*`) | `src/Dialogs.jsx`, `src/content.js` |

## Ready for Production Upgrades

- **Backend / Database (Supabase)**: Replace `localStorage` calls (`pgm-media-favs`, `pgm-media-history`, `pgm-reading-plan`, `pgm-prayer-center`, `pgm-inquiries`, `pgm-newsletter`) with protected Supabase tables & Row Level Security.
- **YouTube Live & API**: Toggle `liveConfig.enabled` and set `liveConfig.youtubeLiveUrl` in `src/content.js` during broadcasts; feed `mediaItems` from the YouTube Data API when ready.
- **Licensed Bible API**: Replace the sample localized verses in `localizedVerseSamples` (`src/content.js`) with approved Telugu/Hindi Bible translations after native-speaker review.
- **Client Media**: Replace placeholder `src/*.webp` images and `src/still-waters.mp3` with approved Prakash Global Ministries photography, video background, and audio messages.

## Local Development

- `npm ci` — install dependencies
- `npm run dev` — start local dev server
- `npm run build` — build offline single-file `dist/index.html`
- `npm run build:web` — build cached multi-asset `dist-web/` for web hosting
- `npm test` — run Playwright verification across `1440`, `1280`, `1024`, `768`, `390`, and `320` viewports and regenerate screenshots in `previews/`
