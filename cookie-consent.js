// ===== CMedia&Tech — GDPR Cookie Consent + Google Consent Mode v2 =====
// Reemplaza cookie-banner.js — bloqueo real de scripts, consentimiento granular
(function() {
  'use strict';

  // ===== CONFIG =====
  const CONFIG = {
    GA_MEASUREMENT_ID: 'G-XXXXXXXXXX', // ← Reemplazar con tu GA4 ID
    GTM_ID: '',                         // ← Opcional: tu GTM container ID (GTM-XXXXXX)
    META_PIXEL_ID: '',                  // ← Opcional: tu Meta Pixel ID
    CONSENT_KEY: 'cmt-consent-v2',
    CONSENT_LOG_KEY: 'cmt-consent-log',
    COOKIE_MAX_AGE: 365,               // días
  };

  // ===== CONSENT MODE v2 — Default denied ANTES de cargar cualquier tag =====
  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }

  gtag('consent', 'default', {
    'analytics_storage': 'denied',
    'ad_storage': 'denied',
    'ad_user_data': 'denied',
    'ad_personalization': 'denied',
    'functionality_storage': 'granted',
    'security_storage': 'granted'
  });

  // ===== STATE =====
  function getConsent() {
    try {
      const raw = localStorage.getItem(CONFIG.CONSENT_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch { return null; }
  }

  function saveConsent(consent) {
    localStorage.setItem(CONFIG.CONSENT_KEY, JSON.stringify(consent));

    // Log de consentimiento (prueba para GDPR)
    const log = {
      timestamp: new Date().toISOString(),
      consent: consent,
      url: window.location.href,
      userAgent: navigator.userAgent
    };
    try {
      const logs = JSON.parse(localStorage.getItem(CONFIG.CONSENT_LOG_KEY) || '[]');
      logs.push(log);
      // Mantener solo últimos 10 registros
      if (logs.length > 10) logs.shift();
      localStorage.setItem(CONFIG.CONSENT_LOG_KEY, JSON.stringify(logs));
    } catch {}
  }

  // ===== ACTIVAR SCRIPTS SEGÚN CONSENTIMIENTO =====
  function applyConsent(consent) {
    // Update Consent Mode v2
    if (consent.analytics) {
      gtag('consent', 'update', { 'analytics_storage': 'granted' });
      loadGA4();
    }

    if (consent.marketing) {
      gtag('consent', 'update', {
        'ad_storage': 'granted',
        'ad_user_data': 'granted',
        'ad_personalization': 'granted'
      });
      loadMetaPixel();
    }

    // Cargar GTM si está configurado (GTM respeta Consent Mode)
    if (CONFIG.GTM_ID && (consent.analytics || consent.marketing)) {
      loadGTM();
    }
  }

  // ===== LOADERS — solo se ejecutan tras consentimiento =====

  let ga4Loaded = false;
  function loadGA4() {
    if (ga4Loaded || !CONFIG.GA_MEASUREMENT_ID || CONFIG.GA_MEASUREMENT_ID === 'G-XXXXXXXXXX') return;
    ga4Loaded = true;

    const script = document.createElement('script');
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${CONFIG.GA_MEASUREMENT_ID}`;
    document.head.appendChild(script);

    gtag('js', new Date());
    gtag('config', CONFIG.GA_MEASUREMENT_ID, {
      send_page_view: true,
      // Privacy: no enviar PII
      anonymize_ip: true
    });
  }

  let gtmLoaded = false;
  function loadGTM() {
    if (gtmLoaded || !CONFIG.GTM_ID) return;
    gtmLoaded = true;

    (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
    new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
    j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
    'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
    })(window,document,'script','dataLayer', CONFIG.GTM_ID);
  }

  let metaLoaded = false;
  function loadMetaPixel() {
    if (metaLoaded || !CONFIG.META_PIXEL_ID) return;
    metaLoaded = true;

    !function(f,b,e,v,n,t,s)
    {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
    n.callMethod.apply(n,arguments):n.queue.push(arguments)};
    if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
    n.queue=[];t=b.createElement(e);t.async=!0;
    t.src=v;s=b.getElementsByTagName(e)[0];
    s.parentNode.insertBefore(t,s)}(window, document,'script',
    'https://connect.facebook.net/en_US/fbevents.js');

    fbq('init', CONFIG.META_PIXEL_ID);
    fbq('track', 'PageView');
  }

  // ===== TRACKING DE CTAs (solo si analytics aceptado) =====
  document.addEventListener('click', function(e) {
    const cta = e.target.closest('[data-cta]') ||
                e.target.closest('.btn-whatsapp') ||
                e.target.closest('.btn-primary[href*="calendly"]') ||
                e.target.closest('a[href^="mailto:"]') ||
                e.target.closest('a[href^="tel:"]');

    if (!cta) return;

    const consent = getConsent();
    if (!consent || !consent.analytics) return;

    let ctaType = 'unknown';
    if (cta.href) {
      if (cta.href.includes('wa.me')) ctaType = 'whatsapp';
      else if (cta.href.includes('calendly')) ctaType = 'calendly';
      else if (cta.href.includes('mailto:')) ctaType = 'email';
      else if (cta.href.includes('tel:')) ctaType = 'phone';
      else if (cta.href.includes('t.me')) ctaType = 'telegram';
    }
    if (cta.dataset && cta.dataset.cta) ctaType = cta.dataset.cta;

    // GA4 event
    if (typeof gtag === 'function') {
      gtag('event', 'cta_click', {
        cta_type: ctaType,
        page_path: window.location.pathname,
        cta_text: cta.textContent.trim().substring(0, 50)
      });
    }

    // DataLayer para GTM
    window.dataLayer.push({
      event: 'cta_click',
      cta_type: ctaType,
      cta_page: window.location.pathname
    });
  });

  // ===== UI DEL BANNER =====

  // Textos bilingües
  function t(en, it) {
    return (typeof lang !== 'undefined' && lang === 'it') ? it : en;
  }

  function createBanner() {
    const banner = document.createElement('div');
    banner.id = 'consentBanner';
    banner.setAttribute('role', 'dialog');
    banner.setAttribute('aria-label', 'Cookie consent');

    banner.innerHTML = `
      <div class="cb-overlay" id="cbOverlay"></div>
      <div class="cb-modal">
        <div class="cb-main" id="cbMain">
          <div class="cb-text">
            <strong>${t('We value your privacy', 'Rispettiamo la tua privacy')}</strong>
            <p>${t(
              'We use cookies and similar technologies. Analytics cookies help us understand how you use our site. Marketing cookies are used for advertising. You choose which to accept.',
              'Utilizziamo cookie e tecnologie simili. I cookie analitici ci aiutano a capire come usi il sito. I cookie di marketing sono usati per la pubblicità. Scegli tu quali accettare.'
            )}</p>
          </div>
          <div class="cb-actions">
            <button class="cb-btn cb-btn-accept" id="cbAcceptAll">${t('Accept all', 'Accetta tutti')}</button>
            <button class="cb-btn cb-btn-reject" id="cbRejectAll">${t('Reject all', 'Rifiuta tutti')}</button>
            <button class="cb-btn cb-btn-settings" id="cbSettings">${t('Preferences', 'Preferenze')}</button>
          </div>
        </div>
        <div class="cb-detail" id="cbDetail" style="display:none;">
          <div class="cb-text">
            <strong>${t('Cookie preferences', 'Preferenze cookie')}</strong>
          </div>
          <div class="cb-categories">
            <label class="cb-cat">
              <input type="checkbox" checked disabled>
              <div>
                <strong>${t('Necessary', 'Necessari')}</strong>
                <p>${t('Essential for the site to work. Always active.', 'Essenziali per il funzionamento del sito. Sempre attivi.')}</p>
              </div>
            </label>
            <label class="cb-cat">
              <input type="checkbox" id="cbAnalytics">
              <div>
                <strong>${t('Analytics', 'Analitici')}</strong>
                <p>${t('Help us understand how visitors use the site (Google Analytics).', 'Ci aiutano a capire come i visitatori usano il sito (Google Analytics).')}</p>
              </div>
            </label>
            <label class="cb-cat">
              <input type="checkbox" id="cbMarketing">
              <div>
                <strong>Marketing</strong>
                <p>${t('Used for advertising and remarketing (Meta Pixel).', 'Usati per pubblicità e remarketing (Meta Pixel).')}</p>
              </div>
            </label>
          </div>
          <div class="cb-actions">
            <button class="cb-btn cb-btn-accept" id="cbSavePrefs">${t('Save preferences', 'Salva preferenze')}</button>
            <button class="cb-btn cb-btn-reject" id="cbBackMain">${t('Back', 'Indietro')}</button>
          </div>
        </div>
      </div>
    `;

    // Styles
    const style = document.createElement('style');
    style.textContent = `
      #consentBanner { position:fixed; inset:0; z-index:10000; display:flex; align-items:flex-end; justify-content:center; }
      .cb-overlay { position:fixed; inset:0; background:rgba(0,0,0,0.5); }
      .cb-modal {
        position:relative; z-index:1;
        width:min(100% - 2rem, 640px);
        margin-bottom: 1rem;
        background: var(--primary, #0A1628);
        border: 1px solid rgba(0,212,170,0.2);
        border-radius: 16px;
        padding: 24px;
        color: #fff;
        font-family: 'Inter', sans-serif;
        font-size: 14px;
        animation: cbSlideUp 0.3s ease;
      }
      @keyframes cbSlideUp {
        from { transform:translateY(20px); opacity:0; }
        to { transform:translateY(0); opacity:1; }
      }
      .cb-text strong { font-size:16px; display:block; margin-bottom:8px; }
      .cb-text p { color:rgba(255,255,255,0.7); line-height:1.5; margin:0; }
      .cb-actions { display:flex; gap:10px; margin-top:16px; flex-wrap:wrap; }
      .cb-btn {
        padding:10px 20px; border-radius:8px; font-size:14px; font-weight:600;
        cursor:pointer; border:none; transition:all 0.2s;
      }
      .cb-btn-accept { background:var(--accent, #00D4AA); color:var(--primary, #0A1628); }
      .cb-btn-accept:hover { opacity:0.9; }
      .cb-btn-reject {
        background:transparent; color:rgba(255,255,255,0.7);
        border:1px solid rgba(255,255,255,0.2);
      }
      .cb-btn-reject:hover { border-color:rgba(255,255,255,0.4); color:#fff; }
      .cb-btn-settings {
        background:transparent; color:var(--accent, #00D4AA);
        border:1px solid rgba(0,212,170,0.3);
      }
      .cb-btn-settings:hover { border-color:var(--accent, #00D4AA); }
      .cb-categories { margin-top:12px; }
      .cb-cat {
        display:flex; gap:12px; align-items:flex-start;
        padding:12px 0; border-bottom:1px solid rgba(255,255,255,0.1);
        cursor:pointer;
      }
      .cb-cat:last-child { border-bottom:none; }
      .cb-cat input[type="checkbox"] {
        width:18px; height:18px; margin-top:2px; accent-color:var(--accent, #00D4AA);
        flex-shrink:0;
      }
      .cb-cat strong { font-size:14px; display:block; }
      .cb-cat p { font-size:12px; color:rgba(255,255,255,0.5); margin:2px 0 0; }
      @media (max-width:480px) {
        .cb-actions { flex-direction:column; }
        .cb-btn { width:100%; text-align:center; }
      }
    `;

    document.head.appendChild(style);
    document.body.appendChild(banner);

    // ===== EVENT HANDLERS =====
    const main = document.getElementById('cbMain');
    const detail = document.getElementById('cbDetail');

    document.getElementById('cbAcceptAll').addEventListener('click', function() {
      const consent = { necessary: true, analytics: true, marketing: true };
      saveConsent(consent);
      applyConsent(consent);
      removeBanner();
    });

    document.getElementById('cbRejectAll').addEventListener('click', function() {
      const consent = { necessary: true, analytics: false, marketing: false };
      saveConsent(consent);
      // No se carga nada
      removeBanner();
    });

    document.getElementById('cbSettings').addEventListener('click', function() {
      main.style.display = 'none';
      detail.style.display = 'block';
    });

    document.getElementById('cbBackMain').addEventListener('click', function() {
      detail.style.display = 'none';
      main.style.display = 'block';
    });

    document.getElementById('cbSavePrefs').addEventListener('click', function() {
      const consent = {
        necessary: true,
        analytics: document.getElementById('cbAnalytics').checked,
        marketing: document.getElementById('cbMarketing').checked
      };
      saveConsent(consent);
      applyConsent(consent);
      removeBanner();
    });
  }

  function removeBanner() {
    const banner = document.getElementById('consentBanner');
    if (banner) {
      banner.style.opacity = '0';
      banner.style.transition = 'opacity 0.3s';
      setTimeout(function() { banner.remove(); }, 300);
    }
  }

  // ===== CAMBIAR PREFERENCIAS (enlace en footer) =====
  window.openCookiePreferences = function() {
    // Eliminar consentimiento previo y mostrar banner de nuevo
    localStorage.removeItem(CONFIG.CONSENT_KEY);
    ga4Loaded = false;
    gtmLoaded = false;
    metaLoaded = false;
    createBanner();
    // Ir directo a preferencias
    document.getElementById('cbMain').style.display = 'none';
    document.getElementById('cbDetail').style.display = 'block';
    // Pre-marcar según consentimiento anterior
    const prev = getConsent();
    if (prev) {
      document.getElementById('cbAnalytics').checked = prev.analytics || false;
      document.getElementById('cbMarketing').checked = prev.marketing || false;
    }
  };

  // ===== INIT =====
  const existing = getConsent();
  if (existing) {
    // Ya hay consentimiento guardado — aplicar sin mostrar banner
    applyConsent(existing);
  } else {
    // Primera visita — mostrar banner
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', createBanner);
    } else {
      createBanner();
    }
  }

})();
