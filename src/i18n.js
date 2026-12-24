// Lightweight offline trilingual dictionary (English | Telugu | Hindi)
// Telugu & Hindi translations should be reviewed by native speakers before live launch.

export const languages = [
  { code: 'en', label: 'EN', full: 'English' },
  { code: 'te', label: 'తెలుగు', full: 'Telugu' },
  { code: 'hi', label: 'हिन्दी', full: 'Hindi' }
]

export const translations = {
  en: {
    skip: 'Skip to main content',
    nav: { home: 'Home', media: 'Media', about: 'About', ministries: 'Ministries', bible: 'Bible', prayer: 'Prayer', give: 'Give' },
    contactCta: 'Contact us',
    announcement: 'Interested in joining a mission team to India?',
    announcementAction: 'Reach out',
    slides: [
      { label: 'Prakash Global Ministries', title: 'Unite for', end: 'revival', action: 'Partner with us' },
      { label: 'Prophetic Insights', title: 'Open the', end: 'Word', action: 'Explore media' },
      { label: 'Global Missions', title: 'Go to', end: 'India', action: 'See ministries' }
    ],
    watchMedia: 'Prophetic media',
    trust: {
      reachTitle: 'Global missions',
      reachSub: 'USA · India · Mexico',
      hqSub: '501(c)(3) · EIN 81-4597216',
      ctaLabel: 'Want to go to India?',
      ctaBtn: 'Reach out'
    },
    media: {
      eyebrow: 'Media & sermon library',
      title: 'Watch, listen & grow',
      searchPlaceholder: 'Search recordings, regions, or topics…',
      searchLabel: 'Search media library',
      shelfContinue: 'Continue & recently viewed',
      shelfFavorites: 'Your favorites',
      shelfProphetic: 'Prophetic Insights',
      shelfMissions: 'Missions & Children’s Ministry',
      emptySearch: 'No recordings match your search.',
      clearSearch: 'Clear search',
      openVideo: 'Watch on YouTube',
      saveFav: 'Save to favorites',
      removeFav: 'Remove from favorites'
    },
    about: {
      eyebrow: 'Our vision & calling',
      headingStart: 'Born in Hyderabad, sent to the',
      headingEm: 'nations',
      bioBtn: 'Read Fedrick’s bio',
      inviteBtn: 'Invite to speak'
    },
    ministries: {
      eyebrow: 'Ministry discovery',
      headingStart: 'Find where to grow &',
      headingEm: 'serve',
      sub: 'From Prakash Global Children’s Ministry to discipleship training camps and church unity gatherings across nations.'
    },
    bible: {
      eyebrow: 'Interactive Bible experience',
      headingStart: 'Daily Word &',
      headingEm: 'growth',
      vodLabel: 'Verse of the day',
      browseBtn: 'Browse verses',
      savedLabel: 'Saved',
      planTitle: '7-day reading plan · Peace & Missions',
      progressLabel: 'days completed',
      markDone: 'Mark read',
      doneLabel: 'Completed',
      devotionalLabel: 'Reflection'
    },
    prayer: {
      eyebrow: 'Digital prayer center',
      headingStart: 'How can we pray for',
      headingEm: 'you?',
      sub: 'Submit a private request, ask for pastoral support, share a testimony with consent, or pause with a guided prayer.',
      tabs: {
        request: 'Prayer request',
        pastoral: 'Pastoral support',
        testimony: 'Share testimony',
        guided: 'Guided prayers'
      },
      anonymousLabel: 'Submit anonymously',
      consentLabel: 'I consent to sharing this testimony with the ministry community (optional)',
      submitBtn: 'Submit securely (demo)',
      successTitle: 'Thank you for sharing.',
      successBody: 'Saved locally in this preview. Connect Supabase or your confidential email inbox before live launch.'
    },
    give: {
      eyebrow: 'Partner with us',
      heading: 'Fuel the Gospel globally',
      giveBtn: 'Give Online via Givelify',
      detailsBtn: '501(c)(3) details'
    }
  },
  te: {
    skip: 'ప్రధాన విషయానికి వెళ్ళండి',
    nav: { home: 'హోమ్', media: 'మీడియా', about: 'గురించి', ministries: 'పరిచర్యలు', bible: 'బైబిల్', prayer: 'ప్రార్థన', give: 'సహకారం' },
    contactCta: 'సంప్రదించండి',
    announcement: 'భారతదేశ మిషన్ బృందంలో చేరాలనుకుంటున్నారా?',
    announcementAction: 'మమ్మల్ని సంప్రదించండి',
    slides: [
      { label: 'ప్రకాష్ గ్లోబల్ మినిస్ట్రీస్', title: 'పునరుజ్జీవనం కోసం', end: 'ఏకమవుదాం', action: 'భాగస్వాములు అవ్వండి' },
      { label: 'ప్రవచనాత్మక బోధనలు', title: 'వాక్యాన్ని', end: 'తెరుద్దాం', action: 'మీడియా చూడండి' },
      { label: 'ప్రపంచ మిషన్లు', title: 'భారతదేశానికి', end: 'వెళ్దాం', action: 'పరిచర్యలు చూడండి' }
    ],
    watchMedia: 'మీడియా వినండి',
    trust: {
      reachTitle: 'ప్రపంచ మిషన్లు',
      reachSub: 'అమెరికా · భారతదేశం · మెక్సికో',
      hqSub: '501(c)(3) · EIN 81-4597216',
      ctaLabel: 'భారతదేశానికి వెళ్లాలనుకుంటున్నారా?',
      ctaBtn: 'సంప్రదించండి'
    },
    media: {
      eyebrow: 'మీడియా & ప్రసంగ గ్రంథాలయం',
      title: 'చూడండి, వినండి, ఎదగండి',
      searchPlaceholder: 'ప్రసంగాలు, ప్రాంతాలు వెతకండి…',
      searchLabel: 'మీడియా వెతకండి',
      shelfContinue: 'ఇటీవల చూసినవి',
      shelfFavorites: 'మీకు ఇష్టమైనవి',
      shelfProphetic: 'ప్రవచనాత్మక బోధనలు',
      shelfMissions: 'మిషన్లు & పిల్లల పరిచర్య',
      emptySearch: 'ఫలితాలు ఏమీ లేవు.',
      clearSearch: 'వెతుకులాట తొలగించండి',
      openVideo: 'YouTube లో చూడండి',
      saveFav: 'ఇష్టమైన వాటిలో చేర్చండి',
      removeFav: 'ఇష్టమైన వాటి నుండి తీసివేయండి'
    },
    about: {
      eyebrow: 'మా దృష్టి & పిలుపు',
      headingStart: 'హైదరాబాద్ నుండి ప్రపంచ',
      headingEm: 'దేశాలకు',
      bioBtn: 'ఫెడ్రిక్ జీవిత చరిత్ర',
      inviteBtn: 'ఆహ్వానించండి'
    },
    ministries: {
      eyebrow: 'పరిచర్యలు',
      headingStart: 'సేవ & ఆధ్యాత్మిక',
      headingEm: 'వృద్ధి',
      sub: 'పిల్లల పరిచర్య నుండి శిష్యత్వ శిక్షణా శిబిరాలు మరియు సంఘ ఐక్యత వరకు.'
    },
    bible: {
      eyebrow: 'బైబిల్ అనుభవం',
      headingStart: 'దినవచనం &',
      headingEm: 'వృద్ధి',
      vodLabel: 'ఈ రోజు వాక్యం',
      browseBtn: 'వచనాలు చూడండి',
      savedLabel: 'సేవ్ చేసినవి',
      planTitle: '7 రోజుల బైబిల్ పఠన ప్రణాళిక',
      progressLabel: 'రోజులు పూర్తయ్యాయి',
      markDone: 'చదివాను',
      doneLabel: 'పూర్తయింది',
      devotionalLabel: 'ఆలోచన'
    },
    prayer: {
      eyebrow: 'డిజిటల్ ప్రార్థన కేంద్రం',
      headingStart: 'మీ కోసం మేము ఎలా',
      headingEm: 'ప్రార్థించాలి?',
      sub: 'వ్యక్తిగత ప్రార్థన విన్నపం, పాస్టర్ సహాయం లేదా సాక్ష్యాన్ని ఇక్కడ పంచుకోండి.',
      tabs: {
        request: 'ప్రార్థన విన్నపం',
        pastoral: 'పాస్టర్ సహాయం',
        testimony: 'సాక్ష్యం పంచుకోండి',
        guided: 'మార్గదర్శక ప్రార్థనలు'
      },
      anonymousLabel: 'పేరు లేకుండా పంపండి',
      consentLabel: 'ఈ సాక్ష్యాన్ని సంఘంతో పంచుకోవడానికి నా అనుమతి ఉంది',
      submitBtn: 'పంపండి (డెమో)',
      successTitle: 'మీ విన్నపానికి ధన్యవాదాలు.',
      successBody: 'ఈ ప్రివ్యూలో మీ బ్రౌజర్‌లో మాత్రమే సేవ్ అయింది.'
    },
    give: {
      eyebrow: 'భాగస్వామ్యం',
      heading: 'సువార్త కోసం సహకరించండి',
      giveBtn: 'Givelify ద్వారా ఇవ్వండి',
      detailsBtn: '501(c)(3) వివరాలు'
    }
  },
  hi: {
    skip: 'मुख्य सामग्री पर जाएं',
    nav: { home: 'होम', media: 'मीडिया', about: 'परिचय', ministries: 'सेवकाई', bible: 'बाइबल', prayer: 'प्रार्थना', give: 'सहयोग' },
    contactCta: 'संपर्क करें',
    announcement: 'भारत मिशन टीम में शामिल होना चाहते हैं?',
    announcementAction: 'संपर्क करें',
    slides: [
      { label: 'प्रकाश ग्लोबल मिनिस्ट्रीज़', title: 'जागृति के लिए', end: 'एकता', action: 'साझेदारी करें' },
      { label: 'भविष्यवाणी संदेश', title: 'वचन को', end: 'खोलें', action: 'मीडिया देखें' },
      { label: 'वैश्विक मिशन', title: 'भारत', end: 'चलें', action: 'सेवकाई देखें' }
    ],
    watchMedia: 'मीडिया सुनें',
    trust: {
      reachTitle: 'वैश्विक मिशन',
      reachSub: 'अमेरिका · भारत · मेक्सिको',
      hqSub: '501(c)(3) · EIN 81-4597216',
      ctaLabel: 'भारत मिशन में रुचि है?',
      ctaBtn: 'संपर्क करें'
    },
    media: {
      eyebrow: 'मीडिया एवं संदेश पुस्तकालय',
      title: 'देखें, सुनें और बढ़ें',
      searchPlaceholder: 'संदेश, क्षेत्र या विषय खोजें…',
      searchLabel: 'मीडिया खोजें',
      shelfContinue: 'हाल ही में देखा गया',
      shelfFavorites: 'आपके पसंदीदा',
      shelfProphetic: 'भविष्यवाणी संदेश',
      shelfMissions: 'मिशन और बाल सेवकाई',
      emptySearch: 'कोई परिणाम नहीं मिला।',
      clearSearch: 'खोज साफ़ करें',
      openVideo: 'YouTube पर देखें',
      saveFav: 'पसंदीदा में सहेजें',
      removeFav: 'पसंदीदा से हटाएं'
    },
    about: {
      eyebrow: 'हमारा दर्शन और बुलाहट',
      headingStart: 'हैदराबाद से सभी',
      headingEm: 'देशों तक',
      bioBtn: 'फेड्रिक का परिचय',
      inviteBtn: 'बोलने के लिए आमंत्रित करें'
    },
    ministries: {
      eyebrow: 'सेवकाई खोज',
      headingStart: 'बढ़ने और सेवा की',
      headingEm: 'जगह',
      sub: 'बाल सेवकाई से लेकर शिष्यत्व प्रशिक्षण शिविर और कलीसिया एकता सभाएं।'
    },
    bible: {
      eyebrow: 'इंटरैक्टिव बाइबल अनुभव',
      headingStart: 'दैनिक वचन और',
      headingEm: 'वृद्धि',
      vodLabel: 'आज का वचन',
      browseBtn: 'वचन देखें',
      savedLabel: 'सहेजे गए',
      planTitle: '7-दिवसीय पठन योजना · शांति और मिशन',
      progressLabel: 'दिन पूरे हुए',
      markDone: 'पढ़ लिया',
      doneLabel: 'पूर्ण',
      devotionalLabel: 'मनन'
    },
    prayer: {
      eyebrow: 'डिजिटल प्रार्थना केंद्र',
      headingStart: 'हम आपके लिए कैसे',
      headingEm: 'प्रार्थना करें?',
      sub: 'निजी प्रार्थना निवेदन, पादरी सहयोग, गवाही या मार्गदर्शित प्रार्थना में भाग लें।',
      tabs: {
        request: 'प्रार्थना निवेदन',
        pastoral: 'पादरी सहयोग',
        testimony: 'गवाही साझा करें',
        guided: 'मार्गदर्शित प्रार्थना'
      },
      anonymousLabel: 'गुमनाम रूप से भेजें',
      consentLabel: 'मैं अपनी गवाही को समुदाय के साथ साझा करने की सहमति देता/देती हूँ',
      submitBtn: 'भेजें (डेमो)',
      successTitle: 'साझा करने के लिए धन्यवाद।',
      successBody: 'यह संदेश केवल आपके ब्राउज़र में सहेजा गया है।'
    },
    give: {
      eyebrow: 'साझेदारी',
      heading: 'सुसमाचार के लिए सहयोग करें',
      giveBtn: 'Givelify द्वारा सहयोग करें',
      detailsBtn: '501(c)(3) विवरण'
    }
  }
}
