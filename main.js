// ===== CMedia&Tech — Main JS =====

// ===== CURRENCY =====
const USD_TO_EUR = 0.92;
function getCurrency() { return lang === 'it' ? '€' : '$'; }
function convertPrice(usd) { return lang === 'it' ? Math.round(usd * USD_TO_EUR) : usd; }
function formatPrice(usd) {
  const val = convertPrice(usd);
  const sym = getCurrency();
  return sym + val.toLocaleString();
}

// ===== LANGUAGE TOGGLE =====
let lang = localStorage.getItem('cmt-lang') || 'en';

function setLang(l) {
  lang = l;
  localStorage.setItem('cmt-lang', l);

  // Update flag and label
  const flag = document.getElementById('langFlag');
  const label = document.getElementById('langLabel');
  if (flag) flag.textContent = l === 'en' ? '🇬🇧' : '🇮🇹';
  if (label) label.textContent = l === 'en' ? 'EN' : 'IT';

  // Update all translatable elements
  document.querySelectorAll('[data-en]').forEach(el => {
    const text = el.getAttribute(`data-${l}`);
    if (text) {
      if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
        // handled separately
      } else {
        el.innerHTML = text.replace(/\n/g, '<br>');
      }
    }
  });

  // Update placeholders
  document.querySelectorAll('[data-en-ph]').forEach(el => {
    const ph = el.getAttribute(`data-${l}-ph`);
    if (ph) el.placeholder = ph;
  });

  // Update chatbot language
  if (typeof currentLang !== 'undefined') {
    currentLang = l;
  }

  // Convert prices USD ↔ EUR
  updatePriceCurrency();
}

function parseFirstPrice(text) {
  // Extract first dollar/euro amount from text like "$500", "$500 - $1,500", "~$1,150"
  const match = text.match(/[\$€~]?\s*([\d,]+)/);
  return match ? parseInt(match[1].replace(/,/g, '')) : 0;
}

function updatePriceCurrency() {
  // Pricing cards — store original USD in data-usd on first run
  document.querySelectorAll('.pricing-price').forEach(el => {
    if (!el.dataset.usd) {
      el.dataset.usd = parseFirstPrice(el.textContent);
    }
    const usd = parseInt(el.dataset.usd);
    if (!isNaN(usd) && usd > 0) el.textContent = formatPrice(usd);
  });

  // Calculator tier prices
  document.querySelectorAll('.calc-tier-price').forEach(el => {
    if (!el.dataset.usd) {
      el.dataset.usd = parseFirstPrice(el.textContent);
    }
    const usd = parseInt(el.dataset.usd);
    const suffix = el.querySelector('span');
    if (!isNaN(usd) && suffix) {
      el.textContent = '';
      el.textContent = formatPrice(usd);
      el.appendChild(suffix);
      // re-apply suffix translation
      const text = suffix.getAttribute('data-' + lang);
      if (text) suffix.textContent = text;
    }
  });

  // Calculator header prices & total — re-render from calcState (USD)
  if (typeof calcState !== 'undefined') {
    Object.keys(calcState).forEach(k => {
      const el = document.getElementById('price-' + k);
      if (el) el.textContent = formatPrice(calcState[k]);
    });
    if (typeof updateTotal === 'function') updateTotal();
  }
}

function toggleLang() {
  setLang(lang === 'en' ? 'it' : 'en');
}

// Initialize language on load
document.addEventListener('DOMContentLoaded', () => {
  setLang(lang);
});

// ===== MOBILE NAV =====
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');

if (navToggle) {
  navToggle.addEventListener('click', () => {
    navLinks.classList.toggle('open');
  });

  // Close menu on link click
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
    });
  });
}

// ===== SCROLL ANIMATIONS =====
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -40px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, observerOptions);

document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.service-card, .why-card, .pricing-card, .about-value').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'all 0.5s ease';
    observer.observe(el);
  });
});

// ===== NAV SCROLL EFFECT =====
window.addEventListener('scroll', () => {
  const nav = document.getElementById('nav');
  if (nav) {
    if (window.scrollY > 50) {
      nav.style.background = 'rgba(10,22,40,0.98)';
    } else {
      nav.style.background = 'rgba(10,22,40,0.95)';
    }
  }
});
