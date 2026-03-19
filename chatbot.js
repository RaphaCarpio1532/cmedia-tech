// ===== CMedia&Tech Chatbot — Knowledge Base & Logic =====
// This chatbot works offline with predefined responses.
// To connect to Claude API, replace the getResponse() function.

const KNOWLEDGE = {
  services: {
    en: `We offer a full range of digital services:\n\n🌐 **Web Development** — Custom websites with AI chatbots, WhatsApp & Telegram integrations ($800 - $5,000)\n📱 **Social Media Management** — Strategy, content, community management ($500 - $1,800/mo)\n🎬 **Video & YouTube** — Editing, reels, thumbnails, channel management ($800 - $2,500/mo)\n⭐ **Branding** — Logo, guidelines, visual identity ($500 - $5,000)\n📈 **Ads & Email Marketing** — Google/Meta Ads, funnels, automation ($300 - $3,000/mo)\n🤖 **AI Solutions** — Chatbots, automation, integrations ($1,500+ setup)\n\nWould you like details on any specific service?`,
    it: `Offriamo una gamma completa di servizi digitali:\n\n🌐 **Sviluppo Web** — Siti personalizzati con chatbot AI, integrazioni WhatsApp e Telegram ($800 - $5.000)\n📱 **Social Media Management** — Strategia, contenuti, gestione community ($500 - $1.800/mese)\n🎬 **Video & YouTube** — Editing, reels, thumbnails, gestione canale ($800 - $2.500/mese)\n⭐ **Branding** — Logo, linee guida, identità visiva ($500 - $5.000)\n📈 **Ads & Email Marketing** — Google/Meta Ads, funnel, automazione ($300 - $3.000/mese)\n🤖 **Soluzioni AI** — Chatbot, automazione, integrazioni ($1.500+ setup)\n\nVuoi dettagli su un servizio specifico?`
  },
  youtube: {
    en: `Our YouTube packages:\n\n📦 **Starter** ($800/mo) — 4 videos edited, 8 reels, thumbnails, channel management, basic SEO\n📦 **Growth** ($1,500/mo) — 8 videos, 16 reels, thumbnails, content strategy, monthly analytics\n📦 **Premium** ($2,500/mo) — 12 videos, 24 reels, thumbnails, strategy, analytics, scripts, shorts\n\nAll packages include bilingual support (IT/EN). Want to book a call to discuss your channel?`,
    it: `I nostri pacchetti YouTube:\n\n📦 **Starter** ($800/mese) — 4 video editati, 8 reels, thumbnails, gestione canale, SEO base\n📦 **Growth** ($1.500/mese) — 8 video, 16 reels, thumbnails, strategia contenuti, analytics mensile\n📦 **Premium** ($2.500/mese) — 12 video, 24 reels, thumbnails, strategia, analytics, script, shorts\n\nTutti i pacchetti includono supporto bilingue (IT/EN). Vuoi prenotare una chiamata per il tuo canale?`
  },
  pricing: {
    en: `Our pricing varies by service and scope. Here's a quick overview:\n\n• YouTube Management: from $800/mo\n• Social Media: from $500/mo\n• Websites: from $800 (project)\n• Branding: from $500\n• Ads Management: from $500/mo\n• Email Marketing: from $300/mo\n\nWe offer custom packages based on your needs. Would you like a personalized quote? Book a free call!`,
    it: `I nostri prezzi variano in base al servizio. Ecco un riepilogo:\n\n• Gestione YouTube: da $800/mese\n• Social Media: da $500/mese\n• Siti Web: da $800 (progetto)\n• Branding: da $500\n• Gestione Ads: da $500/mese\n• Email Marketing: da $300/mese\n\nOffriamo pacchetti personalizzati. Vuoi un preventivo su misura? Prenota una consulenza gratuita!`
  },
  booking: {
    en: `Great! Let's get you on our calendar. 📅\n\nYou can:\n1. **Book directly** — <a href="https://calendly.com/rapha-carpiojob/new-meeting" target="_blank" style="color:#00B890;text-decoration:underline;">Schedule on Calendly</a>\n2. **WhatsApp us** — <a href="https://wa.me/393440114712" target="_blank" style="color:#25D366;text-decoration:underline;">Chat on WhatsApp</a>\n3. **Email us** — contact@cmediatech.com\n\nOur free strategy calls are 30 minutes with no obligation. We'll discuss your goals and recommend the best approach.`,
    it: `Ottimo! Fissiamo un appuntamento. 📅\n\nPuoi:\n1. **Prenotare direttamente** — <a href="https://calendly.com/rapha-carpiojob/new-meeting" target="_blank" style="color:#00B890;text-decoration:underline;">Prenota su Calendly</a>\n2. **Scriverci su WhatsApp** — <a href="https://wa.me/393440114712" target="_blank" style="color:#25D366;text-decoration:underline;">Chatta su WhatsApp</a>\n3. **Email** — contact@cmediatech.com\n\nLe nostre consulenze gratuite durano 30 minuti senza impegno. Discuteremo i tuoi obiettivi e consiglieremo il miglior approccio.`
  },
  human: {
    en: `Of course! You can reach our team directly:\n\n💬 **WhatsApp** — <a href="https://wa.me/393440114712" target="_blank" style="color:#25D366;text-decoration:underline;">Chat now on WhatsApp</a> (fastest response)\n📧 **Email** — contact@cmediatech.com\n📞 **Call** — Book a time on our <a href="contact.html" style="color:#00B890;text-decoration:underline;">contact page</a>\n\nWe typically respond within 1-2 hours during business hours.`,
    it: `Certo! Puoi contattare il nostro team direttamente:\n\n💬 **WhatsApp** — <a href="https://wa.me/393440114712" target="_blank" style="color:#25D366;text-decoration:underline;">Chatta ora su WhatsApp</a> (risposta più veloce)\n📧 **Email** — contact@cmediatech.com\n📞 **Chiamata** — Prenota sulla nostra <a href="contact.html" style="color:#00B890;text-decoration:underline;">pagina contatti</a>\n\nRispondiamo normalmente entro 1-2 ore durante l'orario lavorativo.`
  },
  about: {
    en: `CMedia&Tech (CMT) is a bilingual digital agency (Italian/English) based in Italy, serving clients internationally.\n\nWe combine marketing expertise with technology — from social media and video editing to AI chatbots and web development. Our goal: be your single point of contact for everything digital.\n\nThe "C" in CMT stands for Carpio, Communication, Community, and Clarity.`,
    it: `CMedia&Tech (CMT) è un'agenzia digitale bilingue (italiano/inglese) con base in Italia, al servizio di clienti internazionali.\n\nCombiniamo competenza di marketing con tecnologia — dai social media e video editing ai chatbot AI e sviluppo web. Il nostro obiettivo: essere il tuo unico punto di contatto per tutto il digitale.\n\nLa "C" di CMT sta per Carpio, Comunicazione, Comunità e Chiarezza.`
  },
  web: {
    en: `Our web development services:\n\n🔹 **Landing Page** ($800 - $1,500) — Responsive design, bilingual copy, SEO, contact form\n🔹 **Full Website** ($2,000 - $5,000) — 5-10 pages, blog, integrations, SEO\n🔹 **AI Chatbot** ($1,500 setup + $200/mo) — Q&A bot trained on your info, schedules calls\n🔹 **Integrations** ($500 - $2,000) — WhatsApp, Telegram, CRM, email automation\n🔹 **Maintenance** ($150 - $300/mo) — Updates, security, hosting, support\n\nAll websites are mobile-first and optimized for conversions.`,
    it: `I nostri servizi di sviluppo web:\n\n🔹 **Landing Page** ($800 - $1.500) — Design responsive, copy bilingue, SEO, form di contatto\n🔹 **Sito Completo** ($2.000 - $5.000) — 5-10 pagine, blog, integrazioni, SEO\n🔹 **Chatbot AI** ($1.500 setup + $200/mese) — Bot Q&A addestrato sulle tue info, prenota chiamate\n🔹 **Integrazioni** ($500 - $2.000) — WhatsApp, Telegram, CRM, email automation\n🔹 **Manutenzione** ($150 - $300/mese) — Aggiornamenti, sicurezza, hosting, supporto\n\nTutti i siti sono mobile-first e ottimizzati per le conversioni.`
  },
  default: {
    en: `Thanks for your message! I can help you with:\n\n• Our services and pricing\n• Booking a free strategy call\n• Connecting with our team via WhatsApp\n\nCould you tell me more about what you're looking for? Or you can <a href="contact.html" style="color:#00B890;text-decoration:underline;">book a call</a> to discuss in detail.`,
    it: `Grazie per il tuo messaggio! Posso aiutarti con:\n\n• I nostri servizi e prezzi\n• Prenotare una consulenza gratuita\n• Metterti in contatto con il nostro team via WhatsApp\n\nPuoi dirmi di più su cosa cerchi? Oppure puoi <a href="contact.html" style="color:#00B890;text-decoration:underline;">prenotare una chiamata</a> per discuterne in dettaglio.`
  }
};

// Keyword matching
function matchTopic(msg) {
  const m = msg.toLowerCase();
  if (/servic|serviz|what do you|cosa (fate|offr)|offer/.test(m)) return 'services';
  if (/youtube|video|reel|thumbnail|edit|canal/.test(m)) return 'youtube';
  if (/pric|cost|prez|quanto|how much|package|pacch/.test(m)) return 'pricing';
  if (/book|call|appoint|schedul|prenot|chiama|consulen|meeting|agenda/.test(m)) return 'booking';
  if (/human|person|real|talk|speak|parl|contatt|whatsapp|team/.test(m)) return 'human';
  if (/about|who|chi (siete|sei)|storia|company|aziend/.test(m)) return 'about';
  if (/web|site|sito|landing|chatbot|integra|telegram|whatsapp.*(api|bot)/.test(m)) return 'web';
  if (/social|instagram|facebook|linkedin|tiktok|post/.test(m)) return 'services';
  if (/brand|logo|identit|design/.test(m)) return 'services';
  if (/ads|advertis|pubblicit|email|funnel|market/.test(m)) return 'services';
  return 'default';
}

let currentLang = 'en';

function getResponse(userMsg) {
  const topic = matchTopic(userMsg);
  const response = KNOWLEDGE[topic][currentLang] || KNOWLEDGE.default[currentLang];
  // Format markdown-like bold and newlines
  return response
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    .replace(/\n/g, '<br>');
}

// ===== Chat UI Logic =====
const chatToggle = document.getElementById('chatToggle');
const chatbot = document.getElementById('chatbot');
const chatClose = document.getElementById('chatClose');
const chatMessages = document.getElementById('chatMessages');
const chatInput = document.getElementById('chatInput');
const chatSend = document.getElementById('chatSend');
const chatQuick = document.getElementById('chatQuick');

chatToggle.addEventListener('click', () => {
  chatbot.classList.toggle('open');
});

chatClose.addEventListener('click', () => {
  chatbot.classList.remove('open');
});

function addMessage(text, type) {
  const div = document.createElement('div');
  div.className = `chat-msg ${type}`;
  div.innerHTML = `<div class="chat-bubble">${text}</div>`;
  chatMessages.appendChild(div);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

function handleSend() {
  const msg = chatInput.value.trim();
  if (!msg) return;

  addMessage(msg, 'user');
  chatInput.value = '';

  // Hide quick buttons after first interaction
  if (chatQuick) chatQuick.style.display = 'none';

  // Simulate typing delay
  setTimeout(() => {
    const response = getResponse(msg);
    addMessage(response, 'bot');
  }, 600);
}

chatSend.addEventListener('click', handleSend);
chatInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') handleSend();
});

function sendQuick(btn) {
  const text = btn.textContent;
  chatInput.value = text;
  handleSend();
}

// ===== CLAUDE API INTEGRATION (FUTURE) =====
// To connect to Claude API, replace getResponse() with:
/*
async function getResponseFromClaude(userMsg) {
  const systemPrompt = `You are the CMedia&Tech assistant. Answer questions about our services, pricing, and help schedule calls. Be helpful, professional, and bilingual (IT/EN). Current language: ${currentLang}.`;

  const response = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': 'YOUR_CLAUDE_API_KEY', // Use a backend proxy in production!
      'anthropic-version': '2023-06-01'
    },
    body: JSON.stringify({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 500,
      system: systemPrompt,
      messages: [{ role: 'user', content: userMsg }]
    })
  });

  const data = await response.json();
  return data.content[0].text;
}
*/
// IMPORTANT: In production, NEVER expose API keys in frontend code.
// Use a backend endpoint (Node.js, Python, etc.) as a proxy.
