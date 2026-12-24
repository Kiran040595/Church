// All factual organization text sourced from https://www.prakashglobalministries.com/
// and public 501(c)(3) nonprofit filings. No photos or media were copied from the website.

export const liveConfig = {
  // Set enabled: true and provide your real YouTube Live URL during active broadcasts.
  enabled: false,
  label: 'Live worship & message',
  youtubeLiveUrl: ''
}

export const ministry = {
  name: 'Prakash Global Ministries',
  shortName: 'Prakash',
  tagline: 'Global Ministries',
  website: 'https://www.prakashglobalministries.com/',
  headquarters: 'Lakewood, Colorado, USA',
  roots: 'Hyderabad, India',
  nonprofit: '501(c)(3) Public Charity',
  ein: '81-4597216',
  rulingYear: '2017',
  giveUrl: 'https://www.givelify.com/givenow/1.0/MjE2Njk=/selection',
  facebookUrl: 'https://www.facebook.com/fedprakash/',
  instagramUrl: 'https://www.instagram.com/mallelafedrick/',
  giveNote: 'Thank you so much for partnering with Prakash Global Ministries. This Partnership gives us the ability to continue to travel, preach and share the Gospel.',
  contactGreeting: 'We would love to hear from you!'
}

export const founder = {
  initials: 'FP',
  name: 'Fedrick Sundar Prakash Mallela',
  shortName: 'Fedrick Prakash',
  role: 'Founder & Leader',
  birthplace: 'Hyderabad, India',
  bioParagraphs: [
    'Fedrick Sundar Prakash Mallela was born in Hyderabad, India. He was unsaved and addicted to alcohol from the ages of 13 to 17. At age 17, he was afflicted with serious chest pains and became severely ill.',
    'During a particularly ill period, he was hearing voices telling him that he was going to die as well as voices telling him if he went to church he would be saved. Upon going to church, Fedrick heard the gospel and pledged that if Jesus was real and would heal him, he would serve Him for the rest of his life.',
    'He was miraculously healed and experienced the power of the Holy Spirit. After that, he began to seek God through the Bible, church, and other Christians. The journey of being healed and the Holy Spirit working in Fedrick’s life has brought him to where he is today: serving the Lord.'
  ],
  pullQuote: 'If Jesus was real and would heal me, I pledged I would serve Him for the rest of my life—and He healed me.',
  vision: 'We envision international training camps and centers in various countries to raise up young men and women into discipleship as missionaries and ministers of Jesus Christ in various capacities, enabling them to reveal the call on their individual lives for His glory in reaching out and ministering to their own countries and heritages. We also envision taking these trained missionary teams to India and to various other nations to bring the gospel to the unsaved.',
  mission: 'Through Prakash Global Ministries, Fedrick networks diverse Christian churches with the goal of bringing unity between pastors of different denominations and doctrine in an effort to discover common theological ground upon which they all can stand—revealing the value of prophetic ministry in bringing the word of God to show the glory of the Lord to the body of the church, resulting in revival not only in the church, but in cities and nations of the world.'
}

export const pillars = [
  {
    icon: 'compass',
    title: 'Training Camps',
    text: 'International training camps and discipleship centers raising up young men and women as missionaries and ministers.'
  },
  {
    icon: 'globe',
    title: 'India & the Nations',
    text: 'Sending trained missionary teams to India and other nations to bring the gospel of Jesus Christ to the unsaved.'
  },
  {
    icon: 'users',
    title: 'Church Unity',
    text: 'Networking diverse Christian churches across denominations to stand together on common theological ground.'
  },
  {
    icon: 'flame',
    title: 'Prophetic Ministry',
    text: 'Bringing the word of God to show the glory of the Lord to the church—sparking revival in cities and nations.'
  }
]

// 6 photographic ministry discovery cards mapped to Prakash Global Ministries' real calling.
// Uses local placeholder WebP assets (no external photos copied).
export const ministryCards = [
  {
    id: 'childrens-ministry',
    imageKey: 'community',
    tag: 'Next Generation',
    title: 'Prakash Global Children’s Ministry',
    subtitle: 'Care, joy & gospel outreach',
    summary: 'Reaching and encouraging children through missionary outreach, practical love, and foundational Bible teaching.',
    details: 'Explore highlights from Prakash Global Children’s Ministry on YouTube, or reach out to partner with ongoing children’s outreach efforts.',
    actionLabel: 'Support Children’s Ministry',
    inquiryTopic: 'Children’s Ministry',
    videos: [
      { label: 'Children’s Ministry Highlight 1', url: 'https://www.youtube.com/watch?v=azzp9fzSoDo' },
      { label: 'Children’s Ministry Highlight 2', url: 'https://www.youtube.com/watch?v=TRmWYhVpZKg' }
    ]
  },
  {
    id: 'india-missions',
    imageKey: 'waters',
    tag: 'Global Outreach',
    title: 'India Mission Teams',
    subtitle: 'Short-term & long-term teams',
    summary: 'Want to go to India? Join trained missionary teams bringing the gospel to the unsaved and strengthening local believers.',
    details: 'Prakash Global Ministries envisions taking trained missionary teams to India and various nations. Reach out to ask about upcoming mission windows and preparation.',
    actionLabel: 'Inquire about India trips',
    inquiryTopic: 'India Missions Trip'
  },
  {
    id: 'discipleship',
    imageKey: 'bible',
    tag: 'Equipping',
    title: 'Youth & Training Camps',
    subtitle: 'Raising future missionaries',
    summary: 'International training camps and discipleship centers equipping young men and women to serve their own nations.',
    details: 'Discipleship environments focused on Scripture, prayer, calling, and practical outreach so young leaders can minister within their own countries and heritages.',
    actionLabel: 'Ask about training',
    inquiryTopic: 'Training Camps & Discipleship'
  },
  {
    id: 'worship-prophetic',
    imageKey: 'worship',
    tag: 'Word & Spirit',
    title: 'Worship & Prophetic Ministry',
    subtitle: 'Edifying the body of Christ',
    summary: 'Bringing the word of God to reveal the glory of the Lord and ignite spiritual revival across churches and cities.',
    details: 'Watch official Prophetic Insights recordings from California, Mexico, and Spanish ministry contexts, or invite Fedrick to minister with your church.',
    actionLabel: 'Invite Fedrick to speak',
    inquiryTopic: 'Church / Speaking Invitation'
  },
  {
    id: 'church-network',
    imageKey: 'stage',
    tag: 'Unity',
    title: 'Pastor & Church Networking',
    subtitle: 'Across denominations',
    summary: 'Uniting pastors of diverse denominations and doctrines on common biblical ground for lasting revival.',
    details: 'Partner churches connect around shared prayer, theological common ground, and mutual encouragement across the U.S., India, and international regions.',
    actionLabel: 'Connect as a church',
    inquiryTopic: 'Church / Speaking Invitation'
  },
  {
    id: 'prayer-care',
    imageKey: 'bible',
    tag: 'Care & Hope',
    title: 'Families & Pastoral Care',
    subtitle: 'Prayer & encouragement',
    summary: 'Standing with families and believers walking through illness, hardship, or big decisions—rooting hope in Jesus.',
    details: 'Submit a private prayer request or request pastoral support through the Digital Prayer Center below. Optional anonymous submissions are welcomed.',
    actionLabel: 'Open Prayer Center',
    inquiryTopic: 'Prayer Request'
  }
]

// Backwards-compatible alias for Global Missions Map
export const missionInitiatives = ministryCards

// Video references discovered on prakashglobalministries.com/media & /missions (links only; no media fetched).
export const mediaItems = [
  {
    id: 'california-ministry',
    title: 'California Ministry',
    region: 'USA',
    shelf: 'prophetic',
    speaker: 'Fedrick Prakash',
    series: 'Prophetic Insights',
    imageKey: 'worship',
    summary: 'Recorded ministry moment from outreach and preaching in California.',
    url: 'https://www.youtube.com/watch?v=EiV_jgC15G8'
  },
  {
    id: 'mexico-1',
    title: 'Mexico Ministry',
    region: 'Mexico',
    shelf: 'prophetic',
    speaker: 'Fedrick Prakash',
    series: 'Prophetic Insights',
    imageKey: 'stage',
    summary: 'Gospel preaching and church encouragement recorded during ministry in Mexico.',
    url: 'https://www.youtube.com/watch?v=7yv0azOH8KQ'
  },
  {
    id: 'mexico-3',
    title: 'Mexico — Part 3',
    region: 'Mexico',
    shelf: 'prophetic',
    speaker: 'Fedrick Prakash',
    series: 'Prophetic Insights',
    imageKey: 'bible',
    summary: 'Continued highlights from international outreach and prophetic ministry in Mexico.',
    url: 'https://www.youtube.com/watch?v=moObrDjyr_o'
  },
  {
    id: 'palabra-en-accion',
    title: 'Palabra En Accion',
    region: 'Spanish',
    shelf: 'prophetic',
    speaker: 'Fedrick Prakash',
    series: 'Prophetic Insights',
    imageKey: 'waters',
    summary: 'Spanish-context ministry message bringing encouragement and the word of God.',
    url: 'https://www.youtube.com/watch?v=m9Y1TSaQh1k'
  },
  {
    id: 'children-highlight-1',
    title: 'Children’s Ministry Highlight 1',
    region: 'India',
    shelf: 'missions',
    speaker: 'PGM Missions',
    series: 'Children’s Ministry',
    imageKey: 'community',
    summary: 'Moments of joy, care, and gospel outreach through Prakash Global Children’s Ministry.',
    url: 'https://www.youtube.com/watch?v=azzp9fzSoDo'
  },
  {
    id: 'children-highlight-2',
    title: 'Children’s Ministry Highlight 2',
    region: 'India',
    shelf: 'missions',
    speaker: 'PGM Missions',
    series: 'Children’s Ministry',
    imageKey: 'waters',
    summary: 'Encouraging and serving children as part of Prakash Global Ministries’ outreach.',
    url: 'https://www.youtube.com/watch?v=TRmWYhVpZKg'
  }
]

export const sampleAudio = {
  title: 'Beside still waters',
  passage: 'Psalm 23',
  series: 'Audio Devotional Sample',
  summary: 'Sample devotional reflection included in this concept build. Replace with an approved audio message from Prakash Global Ministries before live launch.',
  reflection: 'Where do you need the Lord to restore your strength today? Take a quiet minute in prayer, and ask the Holy Spirit for fresh courage to serve others.',
  transcript: 'When was the last time you sat down with a friend and said nothing at all? Sometimes just knowing they’re beside you is enough. In Psalm twenty-three, the shepherd leads us beside still waters. Today, take a quiet minute with Jesus. You can come to him before you find the words.'
}

export const inquiryTopics = [
  'General Inquiry',
  'India Missions Trip',
  'Church / Speaking Invitation',
  'Children’s Ministry',
  'Training Camps & Discipleship',
  'Partnership & Giving',
  'Prayer Request'
]

export const prayers = {
  Revival: 'Lord Jesus, pour out your Spirit across churches, cities, and nations. Unite pastors around your truth, heal the brokenhearted, and let your glory shine through your people. Amen.',
  Missions: 'Father, raise up laborers for the harvest in India and around the world. Protect every missionary team, open doors for the gospel, and bless the children and families they serve. Amen.',
  Peace: 'Lord Jesus, I bring you every burden I have carried today. Restore my soul beside still waters, strengthen my faith, and lead me in your wisdom and peace. Amen.'
}

// 7-day devotional reading plan (uses public-domain KJV references & original short reflections).
export const readingPlan = [
  { day: 1, title: 'Rest beside still waters', ref: 'Psalm 23:1–3', note: 'Before doing anything for God today, pause long enough to remember you are cared for as His child.' },
  { day: 2, title: 'Light in the darkness', ref: 'John 1:1–5', note: 'Ask Jesus to bring quiet clarity to one place in your home, work, or city that feels heavy.' },
  { day: 3, title: 'Called to unity', ref: 'Psalm 133:1', note: 'Pray by name for two local churches or pastors outside your own circle—ask God to bless them.' },
  { day: 4, title: 'Sent to the nations', ref: 'Matthew 28:18–20', note: 'Pray for missionary teams preparing to serve in India, Mexico, and beyond.' },
  { day: 5, title: 'Strength when afraid', ref: 'Psalm 56:3–4', note: 'Honest fear and steady trust can sit in the same prayer. Hand one worry over to Christ.' },
  { day: 6, title: 'Healing & hope', ref: 'Jeremiah 17:14', note: 'Lift up anyone you know facing illness or addiction today, trusting the Lord who still heals.' },
  { day: 7, title: 'Goodness & mercy', ref: 'Psalm 23:6', note: 'End the week in gratitude. Write down three quiet ways God met you over the last seven days.' }
]

// 30-verse KJV collection with localized samples for core verses (review te/hi before live launch).
export const verses = [
  ['Go ye therefore, and teach all nations, baptizing them in the name of the Father, and of the Son, and of the Holy Ghost.', 'Matthew 28:19'],
  ['The Lord is my shepherd; I shall not want.', 'Psalm 23:1'],
  ['The light shineth in darkness; and the darkness comprehended it not.', 'John 1:5'],
  ['For with God nothing shall be impossible.', 'Luke 1:37'],
  ['Thy word is a lamp unto my feet, and a light unto my path.', 'Psalm 119:105'],
  ['We love him, because he first loved us.', '1 John 4:19'],
  ['What time I am afraid, I will trust in thee.', 'Psalm 56:3'],
  ['Heal me, O Lord, and I shall be healed; save me, and I shall be saved.', 'Jeremiah 17:14'],
  ['Be still, and know that I am God.', 'Psalm 46:10'],
  ['How beautiful are the feet of them that preach the gospel of peace.', 'Romans 10:15'],
  ['Trust in the Lord with all thine heart; and lean not unto thine own understanding.', 'Proverbs 3:5'],
  ['Behold, how good and how pleasant it is for brethren to dwell together in unity!', 'Psalm 133:1'],
  ['Come unto me, all ye that labour and are heavy laden, and I will give you rest.', 'Matthew 11:28'],
  ['Let your light so shine before men, that they may see your good works.', 'Matthew 5:16'],
  ['Cast thy burden upon the Lord, and he shall sustain thee.', 'Psalm 55:22'],
  ['I will lift up mine eyes unto the hills, from whence cometh my help.', 'Psalm 121:1'],
  ['The Lord is nigh unto them that are of a broken heart.', 'Psalm 34:18'],
  ['A new commandment I give unto you, That ye love one another.', 'John 13:34'],
  ['Wait on the Lord: be of good courage, and he shall strengthen thine heart.', 'Psalm 27:14'],
  ['Be strong and of a good courage; be not afraid, neither be thou dismayed.', 'Joshua 1:9'],
  ['My grace is sufficient for thee: for my strength is made perfect in weakness.', '2 Corinthians 12:9'],
  ['Thou wilt keep him in perfect peace, whose mind is stayed on thee.', 'Isaiah 26:3'],
  ['Create in me a clean heart, O God; and renew a right spirit within me.', 'Psalm 51:10'],
  ['For where two or three are gathered together in my name, there am I in the midst of them.', 'Matthew 18:20'],
  ['Peace I leave with you, my peace I give unto you.', 'John 14:27'],
  ['The joy of the Lord is your strength.', 'Nehemiah 8:10'],
  ['Let all your things be done with charity.', '1 Corinthians 16:14'],
  ['The Lord is good to all: and his tender mercies are over all his works.', 'Psalm 145:9'],
  ['Let every thing that hath breath praise the Lord. Praise ye the Lord.', 'Psalm 150:6'],
  ['Surely goodness and mercy shall follow me all the days of my life.', 'Psalm 23:6']
]

export const localizedVerseSamples = {
  'Psalm 23:1': {
    te: 'యెహోవా నా కాపరి; నాకు లేమి కలుగదు. (కీర్తన 23:1)',
    hi: 'यहोवा मेरा चरवाहा है, मुझे कुछ घटी न होगी। (भजन संहिता 23:1)'
  },
  'John 1:5': {
    te: 'ఆ వెలుగు చీకటిలో ప్రకాశించుచున్నది. (యోహాను 1:5)',
    hi: 'ज्योति अन्धकार में चमकती है, और अन्धकार ने उसे ग्रहण न किया। (यूहन्ना 1:5)'
  },
  'Matthew 28:19': {
    te: 'కాబట్టి మీరు వెళ్లి, సమస్త జనులను శిష్యులనుగా చేయుడి. (మత్తయి 28:19)',
    hi: 'इसलिये तुम जाकर सब जातियों के लोगों को चेला बनाओ। (मत्ती 28:19)'
  },
  'Psalm 145:9': {
    te: 'యెహోవా అందరికి ఉపకారి; ఆయన కనికరములు ఆయన సమస్త కార్యములమీద నున్నవి. (కీర్తన 145:9)',
    hi: 'यहोवा सभों के लिये भला है, और उसकी दया उसकी सारी सृष्टि पर है। (भजन संहिता 145:9)'
  }
}

export const givingImpact = [
  { id: 'travel', title: 'Travel & Preaching', note: 'Enabling Fedrick Prakash to travel, preach, and unite partner churches.' },
  { id: 'india', title: 'India & Global Missions', note: 'Equipping trained missionary teams reaching communities with the gospel.' },
  { id: 'children', title: 'Children’s Ministry', note: 'Supporting Prakash Global Children’s Ministry outreach efforts.' }
]

const mountainPartsFmt = new Intl.DateTimeFormat('en-US', {
  timeZone: 'America/Denver',
  year: 'numeric',
  month: 'numeric',
  day: 'numeric'
})

export function denverToday() {
  const parts = mountainPartsFmt.formatToParts()
  const { year, month, day } = Object.fromEntries(parts.map(p => [p.type, +p.value]))
  return new Date(Date.UTC(year, month - 1, day))
}

export function dailyVerse(today = denverToday()) {
  const start = Date.UTC(today.getUTCFullYear(), 0, 1)
  const dayOfYear = Math.floor((today - start) / 86400000)
  return verses[Math.abs(dayOfYear) % verses.length]
}

export function createPrayerReminderIcs(title = 'Pray for Prakash Global Ministries') {
  const tomorrow = denverToday()
  tomorrow.setUTCDate(tomorrow.getUTCDate() + 1)
  tomorrow.setUTCHours(15, 0, 0, 0)
  const stamp = d => d.toISOString().replace(/[-:]/g, '').slice(0, 15) + 'Z'
  const end = new Date(+tomorrow + 900000)
  const body = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Prakash Global Ministries//Prayer//EN',
    'CALSCALE:GREGORIAN',
    'BEGIN:VEVENT',
    `UID:${stamp(tomorrow)}-pgm-prayer@prakashglobalministries.com`,
    `DTSTAMP:${stamp(new Date())}`,
    `DTSTART:${stamp(tomorrow)}`,
    `DTEND:${stamp(end)}`,
    `SUMMARY:${title}`,
    'DESCRIPTION:Pray for church unity, discipleship training camps, India mission teams, and Prakash Global Children’s Ministry.',
    'END:VEVENT',
    'END:VCALENDAR',
    ''
  ].join('\r\n')
  return 'data:text/calendar;charset=utf-8,' + encodeURIComponent(body)
}
