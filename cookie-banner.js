// ===== CMedia&Tech — Cookie Consent Banner =====
(function() {
  // Skip if already accepted
  if (localStorage.getItem('cmt-cookies') === 'accepted') return;

  // Create banner
  const banner = document.createElement('div');
  banner.id = 'cookieBanner';
  banner.innerHTML = `
    <div class="cookie-inner">
      <div class="cookie-text">
        <span data-en="We use cookies to improve your experience. By continuing to browse, you accept our use of cookies."
              data-it="Utilizziamo i cookie per migliorare la tua esperienza. Continuando la navigazione, accetti l'uso dei cookie.">
          We use cookies to improve your experience. By continuing to browse, you accept our use of cookies.
        </span>
        <a href="#" class="cookie-link" data-en="Privacy Policy" data-it="Privacy Policy">Privacy Policy</a>
      </div>
      <div class="cookie-actions">
        <button class="cookie-btn cookie-btn-reject" id="cookieReject"
                data-en="Reject" data-it="Rifiuta">Reject</button>
        <button class="cookie-btn cookie-btn-accept" id="cookieAccept"
                data-en="Accept" data-it="Accetta">Accept</button>
      </div>
    </div>
  `;

  // Styles
  const style = document.createElement('style');
  style.textContent = `
    #cookieBanner {
      position: fixed;
      bottom: 0;
      left: 0;
      right: 0;
      background: var(--primary, #0A1628);
      border-top: 1px solid rgba(0,212,170,0.2);
      padding: 16px 24px;
      z-index: 10000;
      animation: slideUp 0.3s ease;
    }
    @keyframes slideUp {
      from { transform: translateY(100%); opacity: 0; }
      to { transform: translateY(0); opacity: 1; }
    }
    .cookie-inner {
      max-width: 1200px;
      margin: 0 auto;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 24px;
    }
    .cookie-text {
      color: rgba(255,255,255,0.8);
      font-size: 14px;
      line-height: 1.5;
    }
    .cookie-link {
      color: var(--accent, #00D4AA);
      text-decoration: underline;
      margin-left: 8px;
      font-size: 14px;
    }
    .cookie-actions {
      display: flex;
      gap: 10px;
      flex-shrink: 0;
    }
    .cookie-btn {
      padding: 8px 20px;
      border-radius: 8px;
      font-size: 14px;
      font-weight: 600;
      cursor: pointer;
      border: none;
      transition: all 0.2s;
    }
    .cookie-btn-accept {
      background: var(--accent, #00D4AA);
      color: var(--primary, #0A1628);
    }
    .cookie-btn-accept:hover { opacity: 0.9; }
    .cookie-btn-reject {
      background: transparent;
      color: rgba(255,255,255,0.6);
      border: 1px solid rgba(255,255,255,0.2);
    }
    .cookie-btn-reject:hover {
      border-color: rgba(255,255,255,0.4);
      color: rgba(255,255,255,0.9);
    }
    @media (max-width: 600px) {
      .cookie-inner { flex-direction: column; text-align: center; }
      .cookie-actions { width: 100%; justify-content: center; }
    }
  `;

  document.head.appendChild(style);
  document.body.appendChild(banner);

  // Apply current language
  if (typeof lang !== 'undefined' && lang === 'it') {
    banner.querySelectorAll('[data-it]').forEach(el => {
      el.textContent = el.getAttribute('data-it');
    });
  }

  // Handlers
  document.getElementById('cookieAccept').addEventListener('click', () => {
    localStorage.setItem('cmt-cookies', 'accepted');
    banner.style.animation = 'none';
    banner.style.transform = 'translateY(100%)';
    banner.style.transition = 'transform 0.3s ease';
    setTimeout(() => banner.remove(), 300);
  });

  document.getElementById('cookieReject').addEventListener('click', () => {
    localStorage.setItem('cmt-cookies', 'rejected');
    banner.style.animation = 'none';
    banner.style.transform = 'translateY(100%)';
    banner.style.transition = 'transform 0.3s ease';
    setTimeout(() => banner.remove(), 300);
  });
})();
