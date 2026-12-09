п»ї// =============================================
// ===== РљРћРќР¤РР“РЈР РђР¦РРЇ =====
// =============================================
const WORKER_URL = 'https://torgovchik-bot.ernest-chanel.workers.dev/';
const RECENTLY_VIEWED_KEY = 'torgovchik_recently_viewed';
const RECENTLY_VIEWED_MAX = 12;
const PROMO_KEY = 'torgovchik_promo';
const USER_CACHE_KEY = 'torgovchik_user_cache';

// =============================================
// ===== Р”РћРЎРўРЈРџРќР«Р• РђР’РђРўРђР РљР =====
// =============================================
const AVATARS = [
    { id: 1,  image: 'assets/avatars/1.png' },
    { id: 2,  image: 'assets/avatars/2.png' },
    { id: 3,  image: 'assets/avatars/3.png' },
    { id: 4,  image: 'assets/avatars/4.png' },
    { id: 5,  image: 'assets/avatars/5.png' },
    { id: 6,  image: 'assets/avatars/6.png' },
    { id: 7,  image: 'assets/avatars/7.png' },
    { id: 8,  image: 'assets/avatars/8.png' },
    { id: 9,  image: 'assets/avatars/9.png' },
    { id: 10, image: 'assets/avatars/10.png' },
    { id: 11, image: 'assets/avatars/11.png' },
    { id: 12, image: 'assets/avatars/12.png' },
    { id: 13, image: 'assets/avatars/13.png' },
    { id: 14, image: 'assets/avatars/14.png' },
    { id: 15, image: 'assets/avatars/15.png' },
    { id: 16, image: 'assets/avatars/16.png' },
    { id: 17, image: 'assets/avatars/17.png' },
    { id: 18, image: 'assets/avatars/18.png' },
    { id: 19, image: 'assets/avatars/19.png' },
    { id: 20, image: 'assets/avatars/20.png' }
];

const DEFAULT_AVATAR_ID = 6;

// =============================================
// ===== РЁРђРџРљР РџР РћР¤РР›РЇ (С‡РёСЃС‚С‹Р№ CSS, Р±РµР· РєР°СЂС‚РёРЅРѕРє) =====
// skin вЂ” РєР»Р°СЃСЃ РёР· modal.css (СЃРµРєС†РёСЏ В«CSS-РЁРђРџРљР РџР РћР¤РР›РЇВ»),
// РІРµС€Р°РµС‚СЃСЏ Рё РЅР° С€Р°РїРєСѓ РїСЂРѕС„РёР»СЏ, Рё РЅР° РїСЂРµРІСЊСЋ РІ СЃРµС‚РєРµ РІС‹Р±РѕСЂР°
// =============================================
const BANNERS = [
    { id: 1, name: 'Amber Glow', skin: 'banner-skin-amber' },
    { id: 2, name: 'Frost Blue', skin: 'banner-skin-frost' },
    { id: 3, name: 'Deep Noir', skin: 'banner-skin-noir' },
    { id: 4, name: 'Geometry', skin: 'banner-skin-geo' },
    { id: 5, name: 'Liquid Gold', skin: 'banner-skin-gold' },
    { id: 6, name: 'Smoke', skin: 'banner-skin-smoke' },
    { id: 7, name: 'Aurora', skin: 'banner-skin-aurora' },
    { id: 8, name: 'Frost Leaf', skin: 'banner-skin-leaf' }
];
const BANNER_SKINS = BANNERS.map(b => b.skin);

// =============================================
// ===== Р¤Р РђР—Р« РќРђ Р›РћР“РћРўРРџР• =====
// =============================================
const LOGO_PHRASES = [
    'РўРІРѕР№ РїРѕРґ СѓР¶Рµ СЃРєСѓС‡Р°РµС‚ рџ‘Ђ',
    'Р–РёР¶Р° СЃР°РјР° СЃРµР±СЏ РЅРµ РєСѓРїРёС‚...',
    'РџР°СЂР° Р·Р°С‚СЏР¶РµРє вЂ” Рё РјРёСЂ СЏСЂС‡Рµ',
    'РўС‹ Р·Р°С€С‘Р» вЂ” СѓР¶Рµ РїРѕР±РµРґР°',
    'РџСЃСЃ, РµСЃС‚СЊ РєРѕРµ-С‡С‚Рѕ РЅРѕРІРµРЅСЊРєРѕРµ',
    'РЎРєСѓС‡Р°Р»? Рђ РјС‹ С‚СѓС‚',
    'Р’РєСѓСЃ РґРЅСЏ РµС‰С‘ РЅРµ РїСЂРѕР±РѕРІР°Р»',
    'РћРґРёРЅ РєР»РёРє вЂ” Рё Р±Р°Р·Р° РїРѕРїРѕР»РЅРµРЅР°',
    'РњС‹ Р·РЅР°Р»Рё, С‡С‚Рѕ С‚С‹ РІРµСЂРЅС‘С€СЊСЃСЏ',
    'РўСѓС‚ РїР°С…РЅРµС‚ С‡РµРј-С‚Рѕ РІРєСѓСЃРЅС‹Рј',
    'РҐРѕС‡РµС€СЊ СЃР»Р°РґРєРёР№? РљРёСЃР»С‹Р№? Р•СЃС‚СЊ РѕР±Р°',
    'РќРµ РєР°Р¶РґС‹Р№ РґРµРЅСЊ С‚Р°РєРѕР№ РІРєСѓСЃ',
    'Р—РёРјРЅРёР№ РєРѕРєС‚РµР№Р»СЊ СѓР¶Рµ РІ РЅР°Р»РёС‡РёРё',
    'Р›СѓС‡С€РёР№ РІРєСѓСЃ вЂ” С‚РѕС‚, С‡С‚Рѕ СѓР¶Рµ РІ РєРѕСЂР·РёРЅРµ',
    'РўРІРѕСЏ Р¶РёР¶Р° РїРёС€РµС‚, С‡С‚Рѕ СЃРєСѓС‡Р°РµС‚',
    'РћСЃС‚РѕСЂРѕР¶РЅРѕ: Р·Р°С…РѕС‡РµС‚СЃСЏ РµС‰С‘',
    'Р”РµСЂР¶Рё СЂСѓРєСѓ РїРѕРґР°Р»СЊС€Рµ РѕС‚ РєРЅРѕРїРєРё рџЏ',
    'РЎРІРµР¶РёР№ СЂР°Р·Р»РёРІ С‚РѕР»СЊРєРѕ С‡С‚Рѕ Р·Р°РІРµР·Р»Рё'
];

// =============================================
// ===== SVG-РРљРћРќРљР (Lucide, stroke=currentColor) =====
// =============================================
// РСЃРїРѕР»СЊР·СѓСЋС‚СЃСЏ РІ С‚РѕСЃС‚Р°С…, РїРѕРґС‚РІРµСЂР¶РґРµРЅРёСЏС…, СЃС‚Р°С‚СѓСЃР°С… Р·Р°РєР°Р·РѕРІ Рё РїСѓСЃС‚С‹С… СЃРѕСЃС‚РѕСЏРЅРёСЏС….
// РђС‚СЂРёР±СѓС‚С‹ Р±Р°Р·РѕРІС‹Рµ, aria-hidden РЅРµ РЅСѓР¶РµРЅ вЂ” РёРєРѕРЅРєРё РґРµРєРѕСЂР°С‚РёРІРЅС‹Рµ РІРЅСѓС‚СЂРё role="status" Рё С‚.Рї.
const SVG_BASE = 'width="#SIZE#" height="#SIZE#" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="vertical-align: -3px;" aria-hidden="true"';

function svgIcon(paths, size) {
  return `<svg ${SVG_BASE.replace(/#SIZE#/g, size || 16)}>${paths}</svg>`;
}

const UI_ICONS = {
  info:   s => svgIcon('<circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>', s),
  success: s => svgIcon('<circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>', s),
  error:  s => svgIcon('<circle cx="12" cy="12" r="10"/><path d="m15 9-6 6"/><path d="m9 9 6 6"/>', s),
  warning: s => svgIcon('<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><path d="M12 9v4"/><path d="M12 17h.01"/>', s),
  trash:  s => svgIcon('<path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/><line x1="10" x2="10" y1="11" y2="17"/><line x1="14" x2="14" y1="11" y2="17"/>', s),
  heart:  s => svgIcon('<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>', s),
  heartCrack: s => svgIcon('<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/><path d="m12 13-1-1 2-2-3-3 2-2"/>', s),
  user:   s => svgIcon('<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>', s),
  users:  s => svgIcon('<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>', s),
  ticket: s => svgIcon('<path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z"/><path d="M13 5v2"/><path d="M13 17v2"/><path d="M13 11v2"/>', s),
  package: s => svgIcon('<path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/>', s),
  clock:  s => svgIcon('<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>', s)
};

// =============================================
// ===== Р“Р›РћР‘РђР›Р¬РќР«Р• РџР•Р Р•РњР•РќРќР«Р• =====
// =============================================
let products = [];
let productStats = {}; 
let promocodes = [];
let cart = [];
let favorites = [];
let appliedPromo = null;
let discountPercent = 0;
let currentUser = null;
let profileLoadedAt = 0;
let profileLoadPromise = null;
let profileLoadTelegram = null;
let profileOrdersDirty = false;
let referralCode = null;
let pendingAvatarId = null;
let pendingBannerId = null;
let currentAuthTab = 'login';
let currentCategory = 'liquids';
let orderIdempotencyKey = null;

let retryTimer = null;
let retryInterval = null;
let retryCountdown = 0;
let retryAttempts = 0;
let productsLoadPromise = null;

// =============================================
// ===== РЈРќРР’Р•Р РЎРђР›Р¬РќР«Р• Р¤РЈРќРљР¦РР Р”Р›РЇ РњРћР”РђР›РћРљ =====
// =============================================
function showModal(modal) {
  if (!modal) return;
  modal.classList.add('open', 'show');
  modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
  if (window.__torgovchikSnow) window.__torgovchikSnow.pause();
}

function hideModal(modal) {
  if (!modal) return;
  modal.classList.remove('open', 'show');
  modal.setAttribute('aria-hidden', 'true');
  const anyOpen = document.querySelector(
    '.login-modal.open, .profile-modal.open, .avatar-modal.open, .banner-modal.open, .order-modal.open, .announcement-modal.open, .favorites-modal.open, .confirm-modal.open, .changelog-modal.open, .age-gate-modal.open, .badge-modal.open'
  );
  if (!anyOpen) {
    document.body.style.overflow = '';
    if (window.__torgovchikSnow) window.__torgovchikSnow.resume();
  }
}

// =============================================
// ===== 18+ Р’Р РђРўРђ =====
// =============================================
function initAgeGate() {
  const isVerified = localStorage.getItem('torgovchik_age_verified') === 'true';
  const modal = document.getElementById('ageGateModal');
  if (!modal) return;

  if (isVerified) {
    hideModal(modal);
    return;
  }

  showModal(modal);

  const question = document.getElementById('ageGateQuestion');
  const deny = document.getElementById('ageGateDeny');

  document.getElementById('ageGateYes').addEventListener('click', () => {
    localStorage.setItem('torgovchik_age_verified', 'true');
    hideModal(modal);
  });

  document.getElementById('ageGateNo').addEventListener('click', () => {
    question.style.display = 'none';
    deny.classList.add('open', 'show');
  });
}

// =============================================
// ===== РљРќРћРџРљРђ "РќРђР’Р•Р РҐ" =====
// =============================================
function initScrollToTop() {
  const btn = document.getElementById('scrollToTop');
  if (!btn) return;

  let scrollable = 0;
  let ticking = false;

  const measure = () => {
    scrollable = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
  };

  const render = () => {
    ticking = false;
    const progress = scrollable > 0
      ? Math.min(100, Math.max(0, (window.scrollY / scrollable) * 100))
      : 0;
    btn.style.setProperty('--scroll-progress', progress.toFixed(2) + '%');
    btn.classList.toggle('visible', window.scrollY > 400);
  };

  const update = () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(render);
  };

  measure();
  render();
  window.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', () => { measure(); update(); }, { passive: true });

  if ('ResizeObserver' in window) {
    new ResizeObserver(() => { measure(); update(); }).observe(document.body);
  }

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// =============================================
// ===== CONFIRM-РњРћР”РђР›РљРђ =====
// =============================================
function showConfirm(options) {
  return new Promise((resolve) => {
    const modal = document.getElementById('confirmModal');
    const iconEl = document.getElementById('confirmIcon');
    const titleEl = document.getElementById('confirmTitle');
    const textEl = document.getElementById('confirmText');
    const okBtn = document.getElementById('confirmOkBtn');
    const cancelBtn = document.getElementById('confirmCancelBtn');

    iconEl.innerHTML = options.icon || UI_ICONS.warning(40);
    titleEl.textContent = options.title || 'РџРѕРґС‚РІРµСЂРґРёС‚Рµ РґРµР№СЃС‚РІРёРµ';
    textEl.textContent = options.text || '';
    okBtn.textContent = options.okText || 'РџРѕРґС‚РІРµСЂРґРёС‚СЊ';
    cancelBtn.textContent = options.cancelText || 'РћС‚РјРµРЅР°';
    
    okBtn.className = 'confirm-modal__btn ' + (options.danger ? 'confirm-modal__btn--danger' : 'confirm-modal__btn--primary');

    showModal(modal);
    okBtn.focus();

    const closeAndResolve = (result) => {
      hideModal(modal);
      okBtn.removeEventListener('click', onOk);
      cancelBtn.removeEventListener('click', onCancel);
      modal.removeEventListener('click', onOverlay);
      modal.removeEventListener('keydown', onKeydown);
      document.removeEventListener('keydown', onKeydown);
      resolve(result);
    };

    const onOk = () => closeAndResolve(true);
    const onCancel = () => closeAndResolve(false);
    const onOverlay = (e) => {
      if (e.target === modal) closeAndResolve(false);
    };
    // Esc Р·Р°РєСЂС‹РІР°РµС‚, Tab С†РёСЂРєСѓР»РёСЂСѓРµС‚ РІРЅСѓС‚СЂРё РјРѕРґР°Р»РєРё
    const onKeydown = (e) => {
      if (e.key === 'Escape') { e.preventDefault(); closeAndResolve(false); return; }
      if (e.key === 'Tab') {
        const focusable = getModalFocusable(modal);
        if (focusable.length === 0) { e.preventDefault(); return; }
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };

    okBtn.addEventListener('click', onOk);
    cancelBtn.addEventListener('click', onCancel);
    modal.addEventListener('click', onOverlay);
    document.addEventListener('keydown', onKeydown);
  });
}

// =============================================
// ===== РЈРўРР›РРўР« РњРћР”РђР›РћРљ (РґР»СЏ setupModal) =====
// =============================================
function updateBodyOverflow() {
  const anyOpen = document.querySelector(
    '.login-modal.open, .profile-modal.open, .avatar-modal.open, .banner-modal.open, .order-modal.open, .announcement-modal.open, .favorites-modal.open, .confirm-modal.open, .changelog-modal.open, .age-gate-modal.open, .badge-modal.open'
  );
  document.body.style.overflow = anyOpen ? 'hidden' : '';
}

// РџРѕРёСЃРє С„РѕРєСѓСЃРёСЂСѓРµРјС‹С… СЌР»РµРјРµРЅС‚РѕРІ РІРЅСѓС‚СЂРё РјРѕРґР°Р»РєРё (РёСЃРїРѕР»СЊР·СѓРµС‚СЃСЏ setupModal Рё showConfirm)
function getModalFocusable(modal) {
  return Array.from(modal.querySelectorAll(
    'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
  )).filter(el => el.offsetParent !== null);
}

function setupModal(modalId, onClose, opts) {
  const modal = document.getElementById(modalId);
  if (!modal) return null;
  const options = opts || {};
  const dismissible = options.dismissible !== false;

  const closeFn = () => {
    hideModal(modal);
    if (typeof onClose === 'function') onClose();
  };

  let lastFocused = null;
  let wasOpen = false;

  modal.addEventListener('keydown', (e) => {
    if (!modal.classList.contains('open') && !modal.classList.contains('show')) return;
    // Р’РѕР·СЂР°СЃС‚РЅС‹Рµ РІРѕСЂРѕС‚Р° РЅРµР»СЊР·СЏ Р·Р°РєСЂС‹С‚СЊ РїРѕ Esc/РєР»РёРєСѓ РІРЅРµ РѕРєРЅР° (СЋСЂРёРґРёС‡РµСЃРєРѕРµ С‚СЂРµР±РѕРІР°РЅРёРµ)
    if (dismissible && e.key === 'Escape') { e.preventDefault(); closeFn(); return; }

    if (e.key === 'Tab') {
      const focusable = getModalFocusable(modal);
      if (focusable.length === 0) { e.preventDefault(); return; }
      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  modal.addEventListener('click', (e) => {
    if (dismissible && e.target === modal) closeFn();
  });

  const observer = new MutationObserver(() => {
    const isOpen = modal.classList.contains('open') || modal.classList.contains('show');
    if (isOpen && !wasOpen) {
      lastFocused = document.activeElement;
      updateBodyOverflow();
      setTimeout(() => {
        const focusable = getModalFocusable(modal);
        if (focusable.length) focusable[0].focus();
      }, 60);
    } else if (!isOpen && wasOpen) {
      updateBodyOverflow();
      if (lastFocused && typeof lastFocused.focus === 'function') {
        try { lastFocused.focus(); } catch (e) {}
      }
    }
    wasOpen = isOpen;
  });
  observer.observe(modal, { attributes: true, attributeFilter: ['class'] });

  const openFn = () => showModal(modal);
  return { modal, closeFn, openFn };
}

// =============================================
// ===== РўРћРЎРўР« =====
// =============================================
const toastContainer = document.getElementById('toastContainer');

function showToast(message, type, action, image) {
  type = type || 'info';
  const toast = document.createElement('div');
  toast.className = `toast toast--${type}`;
  toast.setAttribute('role', 'status');
  
  const iconSvg = type === 'success' ? UI_ICONS.success(20) : type === 'error' ? UI_ICONS.error(20) : UI_ICONS.info(20);

  const iconEl = document.createElement('span');
  if (image) {
    iconEl.className = 'toast__icon toast__thumb';
    const img = document.createElement('img');
    img.src = image;
    img.alt = '';
    img.onerror = () => {
      iconEl.classList.remove('toast__thumb');
      iconEl.innerHTML = iconSvg;
    };
    iconEl.appendChild(img);
  } else {
    iconEl.className = 'toast__icon';
    iconEl.innerHTML = iconSvg;
  }
  const msgEl = document.createElement('span');
  msgEl.className = 'toast__message';
  // textContent вЂ” message РјРѕР¶РµС‚ СЃРѕРґРµСЂР¶Р°С‚СЊ С‚РµРєСЃС‚ РѕС€РёР±РєРё СЃ СЃРµСЂРІРµСЂР°
  msgEl.textContent = message;
  toast.appendChild(iconEl);
  toast.appendChild(msgEl);

  if (action) {
    const btn = document.createElement('button');
    btn.className = 'toast__action';
    btn.textContent = action.text;
    btn.style.cssText = 'background:var(--accent); color:#17191B; border:none; padding:4px 10px; border-radius:4px; font-weight:bold; margin-left:10px; cursor:pointer; font-size:12px;';
    btn.addEventListener('click', () => {
      action.onClick();
      toast.classList.add('hiding');
      setTimeout(() => toast.remove(), 300);
    });
    toast.appendChild(btn);
  }

  const closeBtn = document.createElement('button');
  closeBtn.className = 'toast__close';
  closeBtn.innerHTML = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>';
  closeBtn.addEventListener('click', () => {
    toast.classList.add('hiding');
    setTimeout(() => toast.remove(), 300);
  });
  toast.appendChild(closeBtn);

  toastContainer.appendChild(toast);
  
  const timeout = setTimeout(() => {
    if (toast.parentNode) {
      toast.classList.add('hiding');
      setTimeout(() => toast.remove(), 300);
    }
  }, action ? 5000 : 3500);

  if (action) {
    toast.addEventListener('mouseenter', () => clearTimeout(timeout), { once: true });
  }
}

// =============================================
// ===== Р—РђР“Р РЈР—РљРђ РўРћР’РђР РћР’ Р РџР РћРњРћРљРћР”РћР’ =====
// =============================================
function renderSkeletonCatalog() {
  const content = document.getElementById('categoryContent');
  if (!content) return;
  const skeletonCards = Array(6).fill(0).map(() => `
    <div class="product-card product-card--skeleton">
      <div class="skeleton skeleton-image"></div>
      <div class="skeleton skeleton-line skeleton-line--short"></div>
      <div class="skeleton skeleton-line skeleton-line--tiny"></div>
      <div class="skeleton skeleton-line skeleton-line--price"></div>
    </div>
  `).join('');
  content.innerHTML = `
    <div class="category-content active">
      <div class="catalog__grid">${skeletonCards}</div>
    </div>
  `;
}

function renderCatalogError() {
  const content = document.getElementById('categoryContent');
  if (!content) return;
  content.innerHTML = `
    <div class="placeholder">
      <h3>РќРµ СѓРґР°Р»РѕСЃСЊ Р·Р°РіСЂСѓР·РёС‚СЊ РєР°С‚Р°Р»РѕРі</h3>
      <p>РџСЂРѕРІРµСЂСЊС‚Рµ РёРЅС‚РµСЂРЅРµС‚-СЃРѕРµРґРёРЅРµРЅРёРµ</p>
      <button class="btn btn-primary" onclick="manualRetry()" style="margin-top:20px;">РџРѕРІС‚РѕСЂРёС‚СЊ</button>
      <p class="catalog-retry-notice" id="retryNotice" style="display:none;">
        РЎР»РµРґСѓСЋС‰Р°СЏ РїРѕРїС‹С‚РєР° С‡РµСЂРµР· <span class="catalog-retry-notice__count" id="retryCountdown">5</span> СЃРµРє...
      </p>
    </div>`;
}

function manualRetry() {
  clearTimeout(retryTimer);
  if (retryInterval) { clearInterval(retryInterval); retryInterval = null; }
  retryTimer = null;
  retryAttempts = 0;
  loadProducts();
}

function startAutoRetry() {
  if (retryTimer) clearTimeout(retryTimer);
  if (retryInterval) clearInterval(retryInterval);
  retryTimer = null;
  retryInterval = null;

  const notice = document.getElementById('retryNotice');
  if (retryAttempts >= 3) {
    if (notice) notice.style.display = 'none';
    return;
  }

  const delayMs = 5000 * Math.pow(2, retryAttempts);
  retryAttempts++;
  retryCountdown = Math.ceil(delayMs / 1000);
  const counter = document.getElementById('retryCountdown');
  if (notice) notice.style.display = 'block';
  if (counter) counter.textContent = retryCountdown;

  // РРЅС‚РµСЂРІР°Р» С‚РѕР»СЊРєРѕ РґР»СЏ РѕС‚СЃС‡С‘С‚Р° РЅР° СЌРєСЂР°РЅРµ; РµРґРёРЅСЃС‚РІРµРЅРЅС‹Р№ СЂРµР°Р»СЊРЅС‹Р№ РІС‹Р·РѕРІ вЂ” РїРѕ С‚Р°Р№РјРµСЂСѓ РЅРёР¶Рµ
  retryInterval = setInterval(() => {
    if (retryCountdown > 0) {
      retryCountdown--;
      if (counter) counter.textContent = retryCountdown;
    } else {
      clearInterval(retryInterval);
      retryInterval = null;
    }
  }, 1000);

  retryTimer = setTimeout(() => {
    if (retryInterval) { clearInterval(retryInterval); retryInterval = null; }
    loadProducts();
  }, delayMs);
}

async function loadProductStats() {
  if (!Object.keys(productStats).length) {
    const cached = Utils.readCache(Utils.CACHE_KEYS.stats);
    if (cached && typeof cached === 'object' && !Array.isArray(cached)) {
      productStats = cached;
      updateProductPopularity();
    }
  }

  try {
    const response = await fetch(WORKER_URL + 'product-stats');
    if (response.ok) {
      const data = await response.json();
      if (data && typeof data === 'object' && !Array.isArray(data)) {
        productStats = data;
        Utils.writeCache(Utils.CACHE_KEYS.stats, productStats);
        updateProductPopularity();
      }
    }
  } catch (e) {
    // РћСЃС‚Р°РІР»СЏРµРј Р·Р°РєСЌС€РёСЂРѕРІР°РЅРЅС‹Рµ РґР°РЅРЅС‹Рµ, РµСЃР»Рё СЃРµС‚СЊ РЅРµРґРѕСЃС‚СѓРїРЅР°
  }
}

function applyCachedCatalog() {
  let hasCached = false;
  const cachedProducts = Utils.readCache(Utils.CACHE_KEYS.products);
  if (Array.isArray(cachedProducts) && cachedProducts.length) {
    products = cachedProducts;
    hasCached = true;
  }

  const cachedStats = Utils.readCache(Utils.CACHE_KEYS.stats);
  if (cachedStats && typeof cachedStats === 'object' && !Array.isArray(cachedStats)) {
    productStats = cachedStats;
  }

  const cachedPromocodes = Utils.readCache(Utils.CACHE_KEYS.promocodes);
  if (Array.isArray(cachedPromocodes)) {
    promocodes = cachedPromocodes;
    restorePromo();
  }

  return hasCached;
}

function renderCatalogFromProducts() {
  switchCategory(currentCategory);
  renderRecentlyViewedOnIndex();
  loadCartFromStorage(true);
  updateProductPopularity();
}

async function loadProducts() {
  if (retryTimer) {
    clearTimeout(retryTimer);
    retryTimer = null;
  }
  if (retryInterval) {
    clearInterval(retryInterval);
    retryInterval = null;
  }

  if (productsLoadPromise) return productsLoadPromise;

  const hasCached = applyCachedCatalog();
  if (hasCached) {
    renderCatalogFromProducts();
  } else {
    renderSkeletonCatalog();
  }

  // РџСЂРѕРјРѕРєРѕРґС‹ Рё СЃС‚Р°С‚РёСЃС‚РёРєР° РЅРµ РґРѕР»Р¶РЅС‹ Р±Р»РѕРєРёСЂРѕРІР°С‚СЊ РїРѕРєР°Р· РєР°С‚Р°Р»РѕРіР°.
  loadPromocodes();
  loadProductStats();

  productsLoadPromise = (async () => {
    try {
      const response = await fetch(WORKER_URL + 'products');
      if (!response.ok) throw new Error('РћС€РёР±РєР° Р·Р°РіСЂСѓР·РєРё С‚РѕРІР°СЂРѕРІ');

      const data = await response.json();
      if (!Array.isArray(data)) throw new Error('РќРµРєРѕСЂСЂРµРєС‚РЅС‹Р№ РѕС‚РІРµС‚ СЃРµСЂРІРµСЂР°');

      products = data;
      retryAttempts = 0;
      Utils.writeCache(Utils.CACHE_KEYS.products, products);
      renderCatalogFromProducts();

    } catch (error) {
      console.error('РћС€РёР±РєР° Р·Р°РіСЂСѓР·РєРё С‚РѕРІР°СЂРѕРІ:', error);
      if (!hasCached && products.length === 0) {
        products = [];
        renderCatalogError();
        startAutoRetry();
      }
    } finally {
      productsLoadPromise = null;
    }
  })();

  return productsLoadPromise;
}

async function loadPromocodes() {
  if (!promocodes.length) {
    const cached = Utils.readCache(Utils.CACHE_KEYS.promocodes);
    if (Array.isArray(cached)) {
      promocodes = cached;
      restorePromo();
    }
  }

  try {
    const response = await fetch(WORKER_URL + 'promocodes');
    if (response.ok) {
      const data = await response.json();
      if (Array.isArray(data)) {
        promocodes = data;
        Utils.writeCache(Utils.CACHE_KEYS.promocodes, promocodes);
        restorePromo();
      }
    }
  } catch (error) {
    console.error('РћС€РёР±РєР° Р·Р°РіСЂСѓР·РєРё РїСЂРѕРјРѕРєРѕРґРѕРІ:', error);
  }
}

// Р’РѕСЃСЃС‚Р°РЅРѕРІР»РµРЅРёРµ РїСЂРѕРјРѕРєРѕРґР° РјРµР¶РґСѓ СЃРµСЃСЃРёСЏРјРё: РєРѕРґ С…СЂР°РЅРёС‚СЃСЏ РІ localStorage,
// СЃРєРёРґРєР° Р·Р°РЅРѕРІРѕ СЃРІРµСЂСЏРµС‚СЃСЏ СЃРѕ СЃРїРёСЃРєРѕРј СЃ СЃРµСЂРІРµСЂР° (СѓРґР°Р»РёР»Рё/РёР·РјРµРЅРёР»Рё вЂ” СЃР±СЂРѕСЃРёС‚СЃСЏ)
function restorePromo() {
  const saved = localStorage.getItem(PROMO_KEY);
  if (!saved) return;
  const promo = promocodes.find(p => p.code === saved);
  if (promo) {
    appliedPromo = promo.code;
    discountPercent = promo.discount;
    if (promoInput) promoInput.value = promo.code;
    if (promoInput) promoInput.disabled = true;
    if (applyPromoBtn) applyPromoBtn.disabled = true;
    if (promoMessage) {
      promoMessage.textContent = `РџСЂРѕРјРѕРєРѕРґ "${promo.code}" РїСЂРёРјРµРЅС‘РЅ! РЎРєРёРґРєР° ${discountPercent}%`;
      promoMessage.style.color = '#2ecc71';
    }
  } else {
    localStorage.removeItem(PROMO_KEY);
  }
}

function persistPromo(code) {
  if (code) localStorage.setItem(PROMO_KEY, code);
  else localStorage.removeItem(PROMO_KEY);
}

// =============================================
// ===== Р Р•Р¤Р•Р РђР›Р¬РќРђРЇ РЎРРЎРўР•РњРђ =====
// =============================================
function checkReferral() {
  const urlParams = new URLSearchParams(window.location.search);
  const ref = urlParams.get('ref');
  if (ref && !localStorage.getItem('user_telegram')) {
    localStorage.setItem('referralCode', ref);
  }
  referralCode = localStorage.getItem('referralCode') || null;
}

// =============================================
// ===== РќР•Р”РђР’РќРћ РџР РћРЎРњРћРўР Р•РќРќР«Р• =====
// =============================================
function loadRecentlyViewed() {
  try {
    const saved = localStorage.getItem(RECENTLY_VIEWED_KEY);
    if (saved) {
      const arr = JSON.parse(saved);
      return Array.isArray(arr) ? arr : [];
    }
  } catch (e) {}
  return [];
}

function renderRecentlyViewedOnIndex() {
  const section = document.getElementById('recentlyViewedSection');
  const grid = document.getElementById('recentlyViewedGrid');
  if (!section || !grid) return;

  const ids = loadRecentlyViewed();
  const items = ids
    .map(id => products.find(p => p.id === id))
    .filter(Boolean)
    .slice(0, RECENTLY_VIEWED_MAX);

  if (items.length === 0) {
    section.style.display = 'none';
    return;
  }

  section.style.display = 'block';
  grid.innerHTML = items.map(p => `
    <a href="product.html?id=${encodeURIComponent(String(p.id))}" class="recently-viewed__card">
      <img src="${Utils.escapeHtml(p.image)}" alt="${Utils.escapeHtml(p.name)}" class="recently-viewed__image" loading="lazy" decoding="async" onerror="this.src='assets/placeholder.svg'">
      <div class="recently-viewed__name">${Utils.escapeHtml(p.name)}</div>
      <div class="recently-viewed__brand">${Utils.escapeHtml(p.brand)}</div>
      <div class="recently-viewed__price">${Utils.escapeHtml(p.price)} BYN</div>
    </a>
  `).join('');
}

// =============================================
// ===== РР—Р‘Р РђРќРќРћР• =====
// =============================================
function loadFavoritesFromStorage() {
  try {
    const saved = localStorage.getItem('torgovchik_favorites');
    if (saved) {
      favorites = JSON.parse(saved);
      if (!Array.isArray(favorites)) favorites = [];
    }
  } catch (e) {
    console.error('РћС€РёР±РєР° Р·Р°РіСЂСѓР·РєРё РёР·Р±СЂР°РЅРЅРѕРіРѕ:', e);
    favorites = [];
  }
  updateFavoritesUI();
}

function saveFavoritesToStorage() {
  localStorage.setItem('torgovchik_favorites', JSON.stringify(favorites));
}

function toggleFavorite(productId) {
  const product = products.find(p => p.id === productId);
  const result = Utils.toggleFavoriteInList(favorites, productId);
  favorites = result.list;
  saveFavoritesToStorage();
  updateFavoritesUI();
  refreshFavoriteIcons();

  if (result.added) {
    showToast(`${product ? product.name : 'РўРѕРІР°СЂ'} РґРѕР±Р°РІР»РµРЅ РІ РёР·Р±СЂР°РЅРЅРѕРµ`, 'success');
  } else {
    showToast(`${product ? product.name : 'РўРѕРІР°СЂ'} СѓР±СЂР°РЅ РёР· РёР·Р±СЂР°РЅРЅРѕРіРѕ`, 'info');
  }
}

function updateFavoritesUI() {
  const countEl = document.getElementById('favoritesCount');
  if (countEl) countEl.textContent = favorites.length;

  const toggleBtn = document.getElementById('favoritesToggle');
  if (toggleBtn) {
    const icon = toggleBtn.querySelector('.favorites-icon');
    if (icon) icon.innerHTML = favorites.length > 0 ? '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>' : '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>';
  }

  const grid = document.getElementById('favoritesGrid');
  if (grid) renderFavoritesModal();
}

function refreshFavoriteIcons() {
  document.querySelectorAll('.product-card').forEach(card => {
    const id = parseInt(card.dataset.id);
    const heart = card.querySelector('.product-card__fav');
    if (heart) {
      const active = Utils.isFavorite(favorites, id);
      heart.classList.toggle('active', active);
      heart.innerHTML = active ? '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>' : '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>';
      heart.setAttribute('aria-label', active ? 'РЈР±СЂР°С‚СЊ РёР· РёР·Р±СЂР°РЅРЅРѕРіРѕ' : 'Р”РѕР±Р°РІРёС‚СЊ РІ РёР·Р±СЂР°РЅРЅРѕРµ');
      heart.setAttribute('aria-pressed', active ? 'true' : 'false');
    }
  });
}

function renderFavoritesModal() {
  const grid = document.getElementById('favoritesGrid');
  if (!grid) return;

  const favProducts = favorites
    .map(id => products.find(p => p.id === id))
    .filter(Boolean);

  if (favProducts.length === 0) {
    grid.innerHTML = `
      <div class="favorites-empty">
        <div class="favorites-empty__icon" style="color:var(--accent); margin-bottom:16px;">${UI_ICONS.heartCrack(48)}</div>
        <div class="favorites-empty__title" style="font-family:'Bitter', serif; font-size:20px; margin-bottom:8px;">РџРѕРєР° РЅРёС‡РµРіРѕ РЅРµС‚</div>
        <div class="favorites-empty__text" style="color:var(--text-secondary); margin-bottom:20px;">Р”РѕР±Р°РІР»СЏР№С‚Рµ С‚РѕРІР°СЂС‹ СЃРµСЂРґРµС‡РєРѕРј вЂ” РѕРЅРё РїРѕСЏРІСЏС‚СЃСЏ Р·РґРµСЃСЊ</div>
        <button class="btn btn-primary favorites-empty__btn" id="favoritesGoCatalog">Р’ РєР°С‚Р°Р»РѕРі</button>
      </div>
    `;
    const goBtn = document.getElementById('favoritesGoCatalog');
    if (goBtn) {
      goBtn.addEventListener('click', () => {
        favoritesModalCtrl.closeFn();
        document.getElementById('catalog').scrollIntoView({ behavior: 'smooth' });
      });
    }
    return;
  }

  grid.innerHTML = favProducts.map(p => `
    <div class="favorites-card" data-id="${Utils.escapeHtml(p.id)}">
      <button class="favorites-card__fav" data-id="${Utils.escapeHtml(p.id)}" aria-label="РЈР±СЂР°С‚СЊ РёР· РёР·Р±СЂР°РЅРЅРѕРіРѕ" aria-pressed="true"><svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg></button>
      <a href="product.html?id=${encodeURIComponent(String(p.id))}" class="favorites-card__link" style="text-decoration:none; color:inherit; display:flex; flex-direction:column; flex:1;">
        <img src="${Utils.escapeHtml(p.image)}" alt="${Utils.escapeHtml(p.name)}" class="favorites-card__image" loading="lazy" decoding="async" onerror="this.src='assets/placeholder.svg'">
        <div class="favorites-card__name">${Utils.escapeHtml(p.name)}</div>
        <div class="favorites-card__brand">${Utils.escapeHtml(p.brand)}</div>
        <div class="favorites-card__price">${Utils.escapeHtml(p.price)} BYN</div>
      </a>
      <button class="favorites-card__btn" data-id="${Utils.escapeHtml(p.id)}">Р’ РєРѕСЂР·РёРЅСѓ</button>
    </div>
  `).join('');

  grid.querySelectorAll('.favorites-card__fav').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      toggleFavorite(parseInt(btn.dataset.id));
    });
  });

  grid.querySelectorAll('.favorites-card__btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      addToCart(parseInt(btn.dataset.id));
    });
  });
}

function openFavoritesModal() {
  renderFavoritesModal();
  showModal(document.getElementById('favoritesModal'));
}

// =============================================
// ===== РћР‘РЄРЇР’Р›Р•РќРР• =====
// =============================================
async function checkAnnouncement() {
  try {
    const response = await fetch(WORKER_URL + 'announcement');
    if (!response.ok) return;
    const data = await response.json();

    if (!data || !data.enabled) return;
    if (!data.title && !data.text && !data.image) return;

    const version = data.updatedAt || 'default';
    const seenKey = 'announcement_seen_' + version;
    if (localStorage.getItem(seenKey)) return;

    setTimeout(() => showAnnouncement(data, seenKey), 2000);
  } catch (error) {
    console.error('Announcement error:', error);
  }
}

function showAnnouncement(data, seenKey) {
  const modal = document.getElementById('announcementModal');
  const titleEl = document.getElementById('announcementTitle');
  const img = document.getElementById('announcementImage');
  const text = document.getElementById('announcementText');
  if (!modal) return;

  if (data.title) { titleEl.textContent = data.title; titleEl.style.display = 'block'; }
  else { titleEl.textContent = ''; titleEl.style.display = 'none'; }

  if (data.image) { img.src = data.image; img.style.display = 'block'; }
  else { img.removeAttribute('src'); img.style.display = 'none'; }

  if (data.text) { text.textContent = data.text; text.style.display = 'block'; }
  else { text.textContent = ''; text.style.display = 'none'; }

  showModal(modal);
  localStorage.setItem(seenKey, '1');
}

// =============================================
// ===== РџР РћР¤РР›Р¬ =====
// =============================================
// ===== РЎРќРђРџРЁРћРў РџРћР›Р¬Р—РћР’РђРўР•Р›РЇ (Р°РЅС‚Рё-FOUC) =====
// РњРёРЅРё-РєСЌС€ РґР»СЏ РјРіРЅРѕРІРµРЅРЅРѕР№ РѕС‚СЂРёСЃРѕРІРєРё РєРЅРѕРїРєРё РїСЂРѕС„РёР»СЏ РґРѕ РїРµСЂРІРѕРіРѕ РєР°РґСЂР°:
// РµРіРѕ С‡РёС‚Р°РµС‚ inline-СЃРєСЂРёРїС‚ РІ <head> Рё СЃСЂР°Р·Сѓ РїРѕСЃР»Рµ С…РµРґРµСЂР° (index/product).
// РћР±РЅРѕРІР»СЏРµС‚СЃСЏ РїСЂРё РєР°Р¶РґРѕРј updateProfileUI, С‡РёСЃС‚РёС‚СЃСЏ РїСЂРё РІС‹С…РѕРґРµ.
// =============================================
function saveUserSnapshot(user) {
  try {
    if (!user || !user.telegram) { localStorage.removeItem(USER_CACHE_KEY); return; }
    localStorage.setItem(USER_CACHE_KEY, JSON.stringify({
      telegram: user.telegram,
      avatarId: user.avatar || DEFAULT_AVATAR_ID,
      bannerId: user.banner || null,
      tickets: user.totalTickets || 0
    }));
  } catch (e) { /* РїСЂРёРІР°С‚РЅС‹Р№ СЂРµР¶РёРј / РїРµСЂРµРїРѕР»РЅРµРЅРёРµ вЂ” РЅРµ РєСЂРёС‚РёС‡РЅРѕ */ }
}

function hydrateProfileFromCache() {
  if (currentUser && currentUser.telegram) return;
  try {
    const cached = JSON.parse(localStorage.getItem(USER_CACHE_KEY) || 'null');
    if (!cached || !cached.telegram) return;
    currentUser = {
      telegram: cached.telegram,
      avatar: cached.avatarId || DEFAULT_AVATAR_ID,
      banner: cached.bannerId || null,
      totalTickets: cached.tickets || 0,
      orders: [],
      _partial: true
    };
    updateProfileUI();
  } catch (e) { /* Р±РёС‚С‹Р№ РєСЌС€ вЂ” РїСЂРѕС„РёР»СЊ Р·Р°РіСЂСѓР·РёС‚СЃСЏ СЃ СЃРµСЂРІРµСЂР° */ }
}

async function loadUserProfile(telegram, options) {
  const silent = !!(options && options.silent);
  if (profileLoadPromise && profileLoadTelegram === telegram) return profileLoadPromise;

  profileLoadTelegram = telegram;
  profileLoadPromise = (async () => {
    try {
      const response = await fetch(WORKER_URL + 'user/' + encodeURIComponent(telegram));
      if (!response.ok) throw new Error('РћС€РёР±РєР° Р·Р°РіСЂСѓР·РєРё РїСЂРѕС„РёР»СЏ');
      const data = await response.json();
      currentUser = data;
      profileLoadedAt = Date.now();
      updateProfileUI();
      return data;
    } catch (error) {
      console.error('РћС€РёР±РєР° Р·Р°РіСЂСѓР·РєРё РїСЂРѕС„РёР»СЏ:', error);
      if (!silent) showToast('РќРµ СѓРґР°Р»РѕСЃСЊ Р·Р°РіСЂСѓР·РёС‚СЊ РїСЂРѕС„РёР»СЊ', 'error');
      return null;
    } finally {
      profileLoadPromise = null;
      profileLoadTelegram = null;
    }
  })();

  return profileLoadPromise;
}

function applyAvatar(el, avatarId, fallbackText) {
  if (!el) return;

  const avatar = AVATARS.find(a => a.id === avatarId);
  if (avatar && avatar.image) {
    const existing = el.querySelector('img[data-avatar-id]');
    if (existing && existing.dataset.avatarId === String(avatarId)) return;
    el.innerHTML = '';
    const img = document.createElement('img');
    img.src = avatar.image;
    img.alt = 'avatar';
    img.dataset.avatarId = String(avatarId);
    img.decoding = 'async';
    img.style.cssText = 'width:100%; height:100%; object-fit:cover; display:block; border-radius:50%;';
    el.appendChild(img);
  } else {
    el.innerHTML = fallbackText
      ? Utils.escapeHtml(fallbackText.charAt(0).toUpperCase())
      : UI_ICONS.user(28);
  }
}

let lastBadgeTrigger = null;

const USER_BADGES = {
  'spodzh': {
    id: 'creator',
    tone: 'gold',
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 7.5 7.5 11 12 4l4.5 7L21 7.5 19 18H5L3 7.5Z"/><path d="M5 21h14"/></svg>',
    title: 'РЎРѕР·РґР°С‚РµР»СЊ СЃР°Р№С‚Р°',
    description: 'Р­С‚РѕС‚ Р·РЅР°С‡РѕРє РІСЂСѓС‡С‘РЅ Р·Р° СЂР°Р·СЂР°Р±РѕС‚РєСѓ Рё РїРѕРґРґРµСЂР¶РєСѓ СЃР°Р№С‚Р° Torgovchik.'
  },
  'donitssa': {
    id: 'pepsi',
    tone: 'blue',
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 2h4v3l1 2v12a2 2 0 0 1-2 2h-2a2 2 0 0 1-2-2V7l1-2V2Z"/><path d="M10 2h4"/><path d="M9 11h6"/><path d="M9 15h6"/></svg>',
    title: 'Р›СЋР±РёС‚РµР»СЊ Pepsi',
    description: 'РћС„РёС†РёР°Р»СЊРЅС‹Р№ С„Р°РЅР°С‚ Pepsi РЅР° СЌС‚РѕРј СЃР°Р№С‚Рµ. Р’СЃРµРіРґР° РІС‹Р±РёСЂР°РµС‚ С‚РѕР»СЊРєРѕ РµС‘!'
  },
  'Txqqle': {
    id: 'boss',
    tone: 'silver',
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><path d="M3 12h18"/><path d="M10 12v2h4v-2"/></svg>',
    title: 'Р‘РѕСЃСЃ',
    description: 'Р“Р»Р°РІРЅС‹Р№ РїРѕ С‚РѕРІР°СЂР°Рј Рё РїСЂРѕРґР°Р¶Р°Рј. РЈРїСЂР°РІР»СЏРµС‚ РІСЃРµРј Р°СЃСЃРѕСЂС‚РёРјРµРЅС‚РѕРј РјР°РіР°Р·РёРЅР°.'
  },
  'gamer': {
    id: 'gamer',
    tone: 'ice',
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 12h4m-2-2v4m8-4h.01M16 16h.01"/><rect x="2" y="6" width="20" height="12" rx="2"/></svg>',
    title: 'РРіСЂРѕРјР°РЅ',
    description: 'РќР°Р±СЂР°Р» 50 РѕС‡РєРѕРІ РІ РёРіСЂРµ Flappy Slush!'
  }
};

function getUserBadge(username) {
  const key = String(username || '').replace(/^@/, '').trim().toLowerCase();
  if (!key) return null;
  const badgeName = Object.keys(USER_BADGES).find(name => name.toLowerCase() === key);
  return badgeName ? USER_BADGES[badgeName] : null;
}

function getBadgeById(badgeId) {
  const key = String(badgeId || '').replace(/^@/, '').trim().toLowerCase();
  if (!key) return null;
  const badgeName = Object.keys(USER_BADGES).find(name =>
    name.toLowerCase() === key || String(USER_BADGES[name].id).toLowerCase() === key
  );
  return badgeName ? USER_BADGES[badgeName] : null;
}

function getServerBadgeIds(badges) {
  if (!badges) return [];
  if (Array.isArray(badges)) {
    return badges.map(item => {
      if (typeof item === 'string') return item;
      if (item && typeof item === 'object') return item.id || item.badge || item.name || '';
      return '';
    });
  }
  if (typeof badges === 'object') {
    return Object.keys(badges).filter(key => badges[key]);
  }
  if (typeof badges === 'string') {
    return badges.split(/[\s,]+/);
  }
  return [];
}

function getProfileBadges(username) {
  const badges = [];
  const ownedIds = new Set();
  const nicknameBadge = getUserBadge(username);
  if (nicknameBadge) {
    badges.push(nicknameBadge);
    ownedIds.add(nicknameBadge.id);
  }
  const serverBadges = currentUser && currentUser.badges;
  getServerBadgeIds(serverBadges).forEach(rawId => {
    const badge = getBadgeById(rawId);
    if (badge && !ownedIds.has(badge.id)) {
      badges.push(badge);
      ownedIds.add(badge.id);
    }
  });
  return badges;
}

function closeBadgeTooltips() {
  document.querySelectorAll('.profile-badge.is-open').forEach(badge => {
    badge.classList.remove('is-open');
    badge.setAttribute('aria-expanded', 'false');
  });
}

function openBadgeModal(badge, trigger) {
  const modal = document.getElementById('badgeModal');
  const content = document.getElementById('badgeModalContent');
  const icon = document.getElementById('badgeModalIcon');
  const title = document.getElementById('badgeModalTitle');
  const description = document.getElementById('badgeModalDescription');
  if (!modal || !content || !icon || !title || !description) return;

  content.dataset.badgeTone = badge.tone || 'ice';
  icon.innerHTML = badge.icon;
  title.textContent = badge.title;
  description.textContent = badge.description;
  // Р—Р°РїРѕРјРёРЅР°РµРј РєРЅРѕРїРєСѓ-Р·РЅР°С‡РѕРє РєР°Рє С‚РѕС‡РєСѓ РІРѕР·РІСЂР°С‚Р° С„РѕРєСѓСЃР° РїРѕСЃР»Рµ Р·Р°РєСЂС‹С‚РёСЏ
  const focusTarget = trigger || document.querySelector('.profile-badge');
  lastBadgeTrigger = focusTarget;
  if (focusTarget && typeof focusTarget.focus === 'function') focusTarget.focus();
  showModal(modal);
}

function renderProfileBadge(username) {
  const container = document.getElementById('profileBadges');
  if (!container) return;

  const badges = getProfileBadges(username);
  container.innerHTML = '';
  if (!badges.length) {
    container.hidden = true;
    return;
  }

  container.hidden = false;
  container.innerHTML = badges.map((badge, index) => {
    const tone = Utils.escapeHtml(badge.tone || 'ice');
    const badgeTitle = Utils.escapeHtml(badge.title);
    const badgeDescription = Utils.escapeHtml(badge.description);
    const tooltipId = 'profileBadgeTooltip' + index;
    return `
      <button class="profile-badge" type="button" data-badge-tone="${tone}" aria-label="${badgeTitle}" aria-describedby="${tooltipId}" aria-expanded="false">
        ${badge.icon}
        <span class="profile-badge__tooltip" id="${tooltipId}" role="tooltip">
          <strong class="profile-badge__tooltip-title">${badgeTitle}</strong>
          <span class="profile-badge__tooltip-text">${badgeDescription}</span>
        </span>
      </button>
    `;
  }).join('');

  container.querySelectorAll('.profile-badge').forEach((badgeBtn, index) => {
    const badge = badges[index];
    badgeBtn.addEventListener('click', event => {
      event.stopPropagation();
      if (window.matchMedia('(max-width: 768px), (hover: none)').matches) {
        closeBadgeTooltips();
        openBadgeModal(badge, badgeBtn);
        return;
      }
      const wasOpen = badgeBtn.classList.contains('is-open');
      closeBadgeTooltips();
      if (wasOpen) return;
      badgeBtn.classList.add('is-open');
      badgeBtn.setAttribute('aria-expanded', 'true');
    });
  });
}

document.addEventListener('click', event => {
  const target = event.target;
  if (target instanceof Element && target.closest('.profile-badge')) return;
  closeBadgeTooltips();
});

document.addEventListener('keydown', event => {
  if (event.key !== 'Escape') return;
  const openBadge = document.querySelector('.profile-badge.is-open');
  if (!openBadge) return;
  event.stopPropagation();
  closeBadgeTooltips();
  openBadge.focus();
}, true);

function getProfileSerial(value) {
  const source = String(value || 'winter');
  let hash = 2166136261;
  for (let i = 0; i < source.length; i++) {
    hash ^= source.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  const code = (hash >>> 0).toString(36).toUpperCase();
  return 'W26-' + ('0000000' + code).slice(-7);
}

function getOrderStatus(order) {
  return order && order.approved === true ? 'approved' : (order && order.approved === false ? 'rejected' : 'pending');
}

function renderProfileOrdersSummary(orders) {
  const summary = document.getElementById('profileOrdersSummary');
  if (!summary) return;

  const list = Array.isArray(orders) ? orders : [];
  const counts = { approved: 0, pending: 0, rejected: 0 };
  list.forEach(order => { counts[getOrderStatus(order)] += 1; });

  if (!list.length) {
    summary.innerHTML = '';
    summary.setAttribute('aria-label', 'Р—Р°РєР°Р·РѕРІ РїРѕРєР° РЅРµС‚');
    return;
  }

  const labels = { approved: 'РћРґРѕР±СЂРµРЅРѕ', pending: 'РћР¶РёРґР°РµС‚', rejected: 'РћС‚РєР»РѕРЅРµРЅРѕ' };
  summary.innerHTML = ['approved', 'pending', 'rejected'].map(key => `
    <span class="orders-summary__item orders-summary__item--${key}">
      <span class="orders-summary__led" aria-hidden="true"></span>
      <span>${labels[key]}</span>
      <strong>${counts[key]}</strong>
    </span>
  `).join('');
  summary.setAttribute('aria-label', `Р—Р°РєР°Р·РѕРІ: ${list.length}. РћРґРѕР±СЂРµРЅРѕ: ${counts.approved}, РѕР¶РёРґР°РµС‚: ${counts.pending}, РѕС‚РєР»РѕРЅРµРЅРѕ: ${counts.rejected}`);
}

function renderProfileOrders(orders) {
  const ordersDiv = document.getElementById('profileOrders');
  if (!ordersDiv) return;

  profileOrdersDirty = false;
  const list = Array.isArray(orders) ? orders : [];

  if (currentUser && currentUser._partial && list.length === 0) {
    ordersDiv.innerHTML = `<div class="orders-empty" style="text-align:center; padding:20px; color:var(--text-muted);"><div class="orders-empty__title">Р—Р°РіСЂСѓР¶Р°РµРј Р·Р°РєР°Р·С‹вЂ¦</div></div>`;
    return;
  }

  if (list.length > 0) {
    let html = '';
    list.slice().reverse().forEach(order => {
      const status = getOrderStatus(order);
      const statusLabel = status === 'approved' ? 'РћРґРѕР±СЂРµРЅ' : (status === 'rejected' ? 'РћС‚РєР»РѕРЅС‘РЅ' : 'РћР¶РёРґР°РµС‚');
      const orderDate = new Date(order.date);
      const date = isNaN(orderDate.getTime())
        ? 'вЂ”'
        : orderDate.toLocaleDateString('ru-RU', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' });
      const total = Number(order.total) || 0;
      const orderTickets = Number(order.tickets) || 0;
      html += `
        <div class="profile-order-row profile-order-row--${status}">
          <div class="profile-order-row__main">
            <span class="profile-order-row__id">Р—Р°РєР°Р· #${order.id ? Utils.escapeHtml(String(order.id).slice(-6)) : 'вЂ”'}</span>
            <span class="profile-order-row__meta">
              <span>${date}</span>
              ${orderTickets ? `<span class="profile-order-row__tickets">${UI_ICONS.ticket(11)} ${orderTickets} Р±РёР».</span>` : ''}
            </span>
          </div>
          <div class="profile-order-row__aside">
            <span class="profile-order-row__total">${Utils.formatPrice(total)} BYN</span>
            <span class="profile-order-row__status profile-order-row__status--${status}">
              <span class="profile-order-row__led" aria-hidden="true"></span>${statusLabel}
            </span>
          </div>
        </div>
      `;
    });
    ordersDiv.innerHTML = html;
  } else {
    ordersDiv.innerHTML = `<div class="orders-empty" style="text-align:center; padding:20px; color:var(--text-muted);"><div class="orders-empty__icon" style="color:var(--text-muted); margin-bottom:10px;">${UI_ICONS.package(32)}</div><div class="orders-empty__title">РџРѕРєР° Р·РґРµСЃСЊ РїСѓСЃС‚Рѕ</div></div>`;
  }
}

function updateProfileUI() {
  saveUserSnapshot(currentUser);
  const userBtn = document.getElementById('userBtn');
  if (currentUser && currentUser.telegram) {
    const tickets = currentUser.totalTickets || 0;
    const avatarId = currentUser.avatar || DEFAULT_AVATAR_ID;

    userBtn.innerHTML = `
      <span class="user-btn__avatar"></span>
      <span class="user-btn__name">${Utils.escapeHtml(currentUser.telegram)}</span>
      <span class="user-btn__tickets"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="vertical-align: -2px; margin-right: 2px;"><path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z"/><path d="M13 5v14"/></svg>${Utils.escapeHtml(tickets)}</span>
    `;
    applyAvatar(userBtn.querySelector('.user-btn__avatar'), avatarId, currentUser.telegram);

    document.getElementById('profileName').textContent = currentUser.telegram;
    renderProfileBadge(currentUser.telegram);
    document.getElementById('profileTickets').textContent = tickets;
    const orders = currentUser.orders || [];
    document.getElementById('profileOrdersCount').textContent = orders.length;
    renderProfileOrdersSummary(orders);

    applyAvatar(document.getElementById('profileAvatar'), avatarId, currentUser.telegram);

    const profileBanner = document.getElementById('profileHeader');
    if (profileBanner) {
      profileBanner.classList.remove(...BANNER_SKINS);
      const banner = BANNERS.find(b => b.id === currentUser.banner);
      if (banner) profileBanner.classList.add(banner.skin);
    }

    const referralLink = `${window.location.origin}${window.location.pathname}?ref=${currentUser.telegram}`;
    const referralDiv = document.getElementById('profileReferral');
    if (referralDiv) {
      const profileSerial = getProfileSerial(currentUser.telegram);
      const referralCount = Number(currentUser.referralCount) || 0;
      referralDiv.innerHTML = `
        <div class="profile-ticket">
          <div class="profile-ticket__stub">
            <span class="profile-ticket__season">Winter 2026</span>
            <span class="profile-ticket__serial">${profileSerial}</span>
            <span class="profile-ticket__stub-label">Pass</span>
          </div>
          <div class="profile-ticket__body">
            <div class="profile-ticket__head">
              <span class="profile-ticket__title">РџСЂРёРіР»Р°СЃРёС‚РµР»СЊРЅС‹Р№ Р±РёР»РµС‚</span>
              <span class="profile-ticket__count">${UI_ICONS.users(12)} ${referralCount}</span>
            </div>
            <div class="profile-ticket__link-row">
              <span class="profile-ticket__link" title="${Utils.escapeHtml(referralLink)}">${Utils.escapeHtml(referralLink)}</span>
              <button class="profile-ticket__copy" id="copyReferralBtn" type="button">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>
                <span class="profile-ticket__copy-text">РљРѕРїРёСЂРѕРІР°С‚СЊ</span>
              </button>
            </div>
            <p class="profile-ticket__hint">РџСЂРёРіР»Р°С€РµРЅРѕ: <strong>${referralCount}</strong> С‡РµР»РѕРІРµРє</p>
          </div>
        </div>
      `;

      const copyBtn = document.getElementById('copyReferralBtn');
      if (copyBtn) {
        copyBtn.addEventListener('click', function() {
          navigator.clipboard.writeText(referralLink).then(() => {
            const copyText = this.querySelector('.profile-ticket__copy-text');
            if (copyText) copyText.textContent = 'РЎРєРѕРїРёСЂРѕРІР°РЅРѕ';
            this.classList.add('copied');
            showToast('Р РµС„РµСЂР°Р»СЊРЅР°СЏ СЃСЃС‹Р»РєР° СЃРєРѕРїРёСЂРѕРІР°РЅР°!', 'success');
            setTimeout(() => {
              if (copyText) copyText.textContent = 'РљРѕРїРёСЂРѕРІР°С‚СЊ';
              this.classList.remove('copied');
            }, 2000);
          }).catch(() => showToast('РќРµ СѓРґР°Р»РѕСЃСЊ СЃРєРѕРїРёСЂРѕРІР°С‚СЊ', 'error'));
        });
      }
    }

    profileOrdersDirty = true;
    const profileModal = document.getElementById('profileModal');
    if (profileModal && profileModal.classList.contains('open')) {
      renderProfileOrders(orders);
    }
  } else {
    userBtn.innerHTML = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="vertical-align: -3px; margin-right: 6px;"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg> Р’РѕР№С‚Рё`;
    document.getElementById('profileName').textContent = 'РџРѕР»СЊР·РѕРІР°С‚РµР»СЊ';
    document.getElementById('profileTickets').textContent = '0';
    document.getElementById('profileOrdersCount').textContent = '0';
    profileOrdersDirty = false;
    renderProfileOrdersSummary([]);
    applyAvatar(document.getElementById('profileAvatar'), null, null);
    const profileBanner = document.getElementById('profileHeader');
    if (profileBanner) profileBanner.classList.remove(...BANNER_SKINS);
    const ordersDiv = document.getElementById('profileOrders');
    if (ordersDiv) ordersDiv.innerHTML = `<div class="orders-empty" style="text-align:center; padding:20px; color:var(--text-muted);"><div class="orders-empty__icon" style="color:var(--text-muted); margin-bottom:10px;">${UI_ICONS.package(32)}</div><div class="orders-empty__title">РџРѕРєР° Р·РґРµСЃСЊ РїСѓСЃС‚Рѕ</div></div>`;
    const referralDiv = document.getElementById('profileReferral');
    if (referralDiv) referralDiv.innerHTML = '';
  }
}

// =============================================
// ===== РђР’РђРўРђР РљРђ =====
// =============================================
function openAvatarModal() {
  pendingAvatarId = (currentUser && currentUser.avatar) ? currentUser.avatar : DEFAULT_AVATAR_ID;
  renderAvatarGrid();
  showModal(document.getElementById('avatarModal'));
}

function renderAvatarGrid() {
  const grid = document.getElementById('avatarGrid');
  grid.innerHTML = AVATARS.map(a => `
    <div class="avatar-item ${pendingAvatarId === a.id ? 'active' : ''}" data-avatar-id="${a.id}" title="РђРІР°С‚Р°СЂРєР° ${a.id}" role="button" tabindex="0" aria-label="РђРІР°С‚Р°СЂРєР° ${a.id}" aria-pressed="${pendingAvatarId === a.id ? 'true' : 'false'}">
      <img src="${a.image}" alt="РђРІР°С‚Р°СЂРєР° ${a.id}" style="width:100%; height:100%; object-fit:cover; border-radius:50%;" loading="lazy">
    </div>
  `).join('');

  grid.querySelectorAll('.avatar-item').forEach(el => {
    const select = () => {
      pendingAvatarId = parseInt(el.dataset.avatarId);
      grid.querySelectorAll('.avatar-item').forEach(o => { o.classList.remove('active'); o.setAttribute('aria-pressed', 'false'); });
      el.classList.add('active');
      el.setAttribute('aria-pressed', 'true');
    };
    el.addEventListener('click', select);
    el.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); select(); } });
  });
}

async function saveAvatar() {
  if (!currentUser || !currentUser.telegram) return showToast('Р’РѕР№РґРёС‚Рµ РІ РїСЂРѕС„РёР»СЊ', 'error');
  if (!pendingAvatarId) return showToast('Р’С‹Р±РµСЂРёС‚Рµ Р°РІР°С‚Р°СЂРєСѓ', 'error');
  const saveBtn = document.getElementById('avatarSaveBtn');
  saveBtn.disabled = true; saveBtn.textContent = 'РЎРѕС…СЂР°РЅРµРЅРёРµ...';
  try {
    const response = await fetch(WORKER_URL + 'update-avatar', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ telegram: currentUser.telegram, avatar: pendingAvatarId })
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || 'РћС€РёР±РєР° СЃРѕС…СЂР°РЅРµРЅРёСЏ');
    currentUser.avatar = pendingAvatarId;
    updateProfileUI(); avatarModalCtrl.closeFn();
    showToast('РђРІР°С‚Р°СЂРєР° РѕР±РЅРѕРІР»РµРЅР°!', 'success');
  } catch (err) {
    showToast(`${err.message}`, 'error');
  } finally {
    saveBtn.disabled = false; saveBtn.textContent = 'РЎРѕС…СЂР°РЅРёС‚СЊ';
  }
}

// =============================================
// ===== РЁРђРџРљРђ =====
// =============================================
function openBannerModal() {
  pendingBannerId = (currentUser && currentUser.banner) ? currentUser.banner : null;
  renderBannerGrid();
  showModal(document.getElementById('bannerModal'));
}

function renderBannerGrid() {
  const grid = document.getElementById('bannerGrid');
  grid.innerHTML = BANNERS.map(b => `
    <div class="banner-item ${b.skin} ${pendingBannerId === b.id ? 'active' : ''}" data-banner-id="${b.id}" title="РЁР°РїРєР° В«${b.name}В»" role="button" tabindex="0" aria-label="РЁР°РїРєР° В«${b.name}В»" aria-pressed="${pendingBannerId === b.id ? 'true' : 'false'}">
      <span class="banner-item__label">${Utils.escapeHtml(b.name)}</span>
    </div>
  `).join('');

  grid.querySelectorAll('.banner-item').forEach(el => {
    const select = () => {
      pendingBannerId = parseInt(el.dataset.bannerId);
      grid.querySelectorAll('.banner-item').forEach(o => { o.classList.remove('active'); o.setAttribute('aria-pressed', 'false'); });
      el.classList.add('active'); el.setAttribute('aria-pressed', 'true');
    };
    el.addEventListener('click', select);
    el.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); select(); } });
  });
}

async function saveBanner() {
  if (!currentUser || !currentUser.telegram) return showToast('Р’РѕР№РґРёС‚Рµ РІ РїСЂРѕС„РёР»СЊ', 'error');
  const saveBtn = document.getElementById('bannerSaveBtn');
  saveBtn.disabled = true; saveBtn.textContent = 'РЎРѕС…СЂР°РЅРµРЅРёРµ...';
  try {
    const response = await fetch(WORKER_URL + 'update-banner', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ telegram: currentUser.telegram, banner: pendingBannerId })
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || 'РћС€РёР±РєР° СЃРѕС…СЂР°РЅРµРЅРёСЏ');
    currentUser.banner = pendingBannerId;
    updateProfileUI(); bannerModalCtrl.closeFn();
    showToast(pendingBannerId ? 'РЁР°РїРєР° РѕР±РЅРѕРІР»РµРЅР°!' : 'РЁР°РїРєР° СѓР±СЂР°РЅР°', 'success');
  } catch (err) {
    showToast(`${err.message}`, 'error');
  } finally {
    saveBtn.disabled = false; saveBtn.textContent = 'РЎРѕС…СЂР°РЅРёС‚СЊ';
  }
}

function removeBanner() {
  pendingBannerId = null;
  document.querySelectorAll('.banner-item').forEach(o => { o.classList.remove('active'); o.setAttribute('aria-pressed', 'false'); });
}

// =============================================
// ===== РђР’РўРћР РР—РђР¦РРЇ =====
// =============================================
function switchAuthTab(tab) {
  currentAuthTab = tab;
  document.querySelectorAll('.auth-tab').forEach(t => {
    t.classList.toggle('active', t.dataset.tab === tab);
    t.setAttribute('aria-selected', t.dataset.tab === tab ? 'true' : 'false');
  });

  const title = document.getElementById('authTitle');
  const subtitle = document.getElementById('authSubtitle');
  const submitText = document.getElementById('authSubmitText');
  const forgot = document.getElementById('authForgot');
  const passwordInput = document.getElementById('loginPassword');
  const consentWrap = document.getElementById('authConsentWrap');

  if (tab === 'register') {
    title.textContent = 'РЎРѕР·РґР°С‚СЊ Р°РєРєР°СѓРЅС‚';
    subtitle.textContent = 'Р—Р°СЂРµРіРёСЃС‚СЂРёСЂСѓР№С‚РµСЃСЊ, С‡С‚РѕР±С‹ РїРѕР»СѓС‡Р°С‚СЊ Р±РёР»РµС‚РёРєРё';
    submitText.textContent = 'Р—Р°СЂРµРіРёСЃС‚СЂРёСЂРѕРІР°С‚СЊСЃСЏ';
    if (forgot) forgot.style.display = 'none';
    passwordInput.setAttribute('autocomplete', 'new-password');
    if (consentWrap) consentWrap.style.display = 'block';
  } else {
    title.textContent = 'РЎ РІРѕР·РІСЂР°С‰РµРЅРёРµРј';
    subtitle.textContent = 'Р’РѕР№РґРёС‚Рµ, С‡С‚РѕР±С‹ РїСЂРѕРґРѕР»Р¶РёС‚СЊ РїРѕРєСѓРїРєРё';
    submitText.textContent = 'Р’РѕР№С‚Рё';
    if (forgot) forgot.style.display = 'block';
    passwordInput.setAttribute('autocomplete', 'current-password');
    if (consentWrap) consentWrap.style.display = 'none';
  }

  clearAuthErrors();
}

function clearAuthErrors() {
  document.querySelectorAll('.auth-error').forEach(el => { el.textContent = ''; el.classList.remove('visible'); });
  document.querySelectorAll('.auth-field').forEach(el => el.classList.remove('error'));
}

function showFieldError(fieldId, errorId, message) {
  const field = document.getElementById(fieldId);
  const error = document.getElementById(errorId);
  if (field) { field.closest('.auth-field').classList.add('error'); field.setAttribute('aria-invalid', 'true'); field.setAttribute('aria-describedby', errorId); }
  if (error) { error.textContent = message; error.classList.add('visible'); }
}

function resetAuthForm() {
  document.getElementById('loginInput').value = '';
  document.getElementById('loginPassword').value = '';
  document.getElementById('loginPassword').type = 'password';
  document.getElementById('togglePassword').innerHTML = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>';
  clearAuthErrors(); switchAuthTab('login');
}

async function login() {
  clearAuthErrors();
  const username = Utils.normalizeTelegramUsername(document.getElementById('loginInput').value);
  const password = document.getElementById('loginPassword').value.trim();
  const userErr = Utils.validateTelegramUsername(username);
  
  if (userErr) return showFieldError('loginInput', 'usernameError', userErr);
  if (!password) return showFieldError('loginPassword', 'passwordError', 'Р’РІРµРґРёС‚Рµ РїР°СЂРѕР»СЊ');

  const submitBtn = document.getElementById('authSubmitBtn');
  submitBtn.disabled = true;

  try {
    const response = await fetch(WORKER_URL + 'login', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ telegram: username, password })
    });
    const data = await response.json();

    if (!response.ok) {
      const errMsg = data.error || 'РћС€РёР±РєР° РІС…РѕРґР°';
      if (errMsg.toLowerCase().includes('РЅРµ РЅР°Р№РґРµРЅ')) showFieldError('loginInput', 'usernameError', 'РџРѕР»СЊР·РѕРІР°С‚РµР»СЊ РЅРµ РЅР°Р№РґРµРЅ');
      else if (errMsg.toLowerCase().includes('РїР°СЂРѕР»СЊ')) showFieldError('loginPassword', 'passwordError', 'РќРµРІРµСЂРЅС‹Р№ РїР°СЂРѕР»СЊ');
      else showFieldError('loginPassword', 'passwordError', errMsg);
      return;
    }

    localStorage.setItem('user_telegram', username);
    currentUser = data;
    profileLoadedAt = Date.now();
    updateProfileUI();
    loginModalCtrl.closeFn();
    showToast(`Р”РѕР±СЂРѕ РїРѕР¶Р°Р»РѕРІР°С‚СЊ, ${username}!`, 'success');
    resetAuthForm();
  } catch (err) {
    showFieldError('loginPassword', 'passwordError', err.message || 'РћС€РёР±РєР° СЃРµС‚Рё');
  } finally {
    submitBtn.disabled = false;
  }
}

async function register() {
  clearAuthErrors();
  
  const consentCheckbox = document.getElementById('authConsent');
  if (consentCheckbox && !consentCheckbox.checked) {
    const err = document.getElementById('consentError');
    if (err) {
      err.textContent = 'РќРµРѕР±С…РѕРґРёРјРѕ СЃРѕРіР»Р°СЃРёРµ РЅР° РѕР±СЂР°Р±РѕС‚РєСѓ РґР°РЅРЅС‹С…';
      err.classList.add('visible');
    }
    return;
  }
  
  const input = document.getElementById('loginInput');
  const username = Utils.normalizeTelegramUsername(document.getElementById('loginInput').value);
  const password = document.getElementById('loginPassword').value.trim();
  const userErr = Utils.validateTelegramUsername(username);

  if (userErr) return showFieldError('loginInput', 'usernameError', userErr);
  if (!password) return showFieldError('loginPassword', 'passwordError', 'Р’РІРµРґРёС‚Рµ РїР°СЂРѕР»СЊ');
  if (password.length < 4) return showFieldError('loginPassword', 'passwordError', 'РџР°СЂРѕР»СЊ РґРѕР»Р¶РµРЅ СЃРѕРґРµСЂР¶Р°С‚СЊ РјРёРЅРёРјСѓРј 4 СЃРёРјРІРѕР»Р°');

  const submitBtn = document.getElementById('authSubmitBtn');
  submitBtn.disabled = true;

  try {
    const response = await fetch(WORKER_URL + 'register', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ telegram: username, password, ref: referralCode || null })
    });
    const data = await response.json();

    if (!response.ok) {
      const errMsg = data.error || 'РћС€РёР±РєР° СЂРµРіРёСЃС‚СЂР°С†РёРё';
      if (errMsg.toLowerCase().includes('СЃСѓС‰РµСЃС‚РІСѓРµС‚')) showFieldError('loginInput', 'usernameError', 'РўР°РєРѕР№ РїРѕР»СЊР·РѕРІР°С‚РµР»СЊ СѓР¶Рµ СЃСѓС‰РµСЃС‚РІСѓРµС‚');
      else showFieldError('loginInput', 'usernameError', errMsg);
      return;
    }

    showToast('Р РµРіРёСЃС‚СЂР°С†РёСЏ СѓСЃРїРµС€РЅР°! РўРµРїРµСЂСЊ РІРѕР№РґРёС‚Рµ.', 'success');
    localStorage.removeItem('referralCode');
    await login();
  } catch (err) {
    showFieldError('loginPassword', 'passwordError', err.message || 'РћС€РёР±РєР° СЃРµС‚Рё');
  } finally {
    submitBtn.disabled = false;
  }
}

function initProfile() {
  hydrateProfileFromCache();
  const saved = localStorage.getItem('user_telegram');
  if (saved) loadUserProfile(saved, { silent: true });
}

// =============================================
// ===== РљРћР Р—РРќРђ =====
// =============================================
const cartCount = document.getElementById('cartCount');
const cartPanel = document.getElementById('cartPanel');
const cartItems = document.getElementById('cartItems');
const cartTotal = document.getElementById('cartTotal');
const overlay = document.getElementById('overlay');

// syncWithProducts=true: РїРѕРґРјРµРЅРёС‚СЊ С†РµРЅС‹ С‚РѕРІР°СЂРѕРІ СЃРІРµР¶РёРјРё РґР°РЅРЅС‹РјРё РєР°С‚Р°Р»РѕРіР°
// (РІС‹Р·С‹РІР°РµС‚СЃСЏ РїРѕСЃР»Рµ Р·Р°РіСЂСѓР·РєРё products). false: С‚РѕР»СЊРєРѕ РІРѕСЃСЃС‚Р°РЅРѕРІРёС‚СЊ РєРѕСЂР·РёРЅСѓ РґР»СЏ Р±РµР№РґР¶Р°.
function loadCartFromStorage(syncWithProducts) {
  try {
    const saved = localStorage.getItem('torgovchik_cart');
    if (saved) {
      cart = JSON.parse(saved);
      if (Array.isArray(cart)) {
        if (syncWithProducts) {
          cart = cart.map(item => {
            const actual = products.find(p => p.id === item.id);
            return actual ? { ...actual, quantity: item.quantity } : item;
          });
        }
      } else {
        cart = [];
      }
    }
  } catch (e) {
    console.error('РћС€РёР±РєР° Р·Р°РіСЂСѓР·РєРё РєРѕСЂР·РёРЅС‹:', e);
    cart = [];
  }
  updateCartUI();
}

function saveCartToStorage() {
  localStorage.setItem('torgovchik_cart', JSON.stringify(cart));
}

function flyToCart(sourceEl, imageSrc) {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  if (!sourceEl) return;

  const cartBtn = document.getElementById('cartToggle');
  if (!cartBtn) return;

  const startRect = sourceEl.getBoundingClientRect();
  const endRect = cartBtn.getBoundingClientRect();

  const img = document.createElement('img');
  img.src = imageSrc;
  img.className = 'fly-to-cart';
  img.style.left = startRect.left + 'px';
  img.style.top = startRect.top + 'px';
  img.style.width = startRect.width + 'px';
  img.style.height = startRect.height + 'px';
  document.body.appendChild(img);

  img.getBoundingClientRect();

  requestAnimationFrame(() => {
    img.style.left = (endRect.left + endRect.width / 2 - 20) + 'px';
    img.style.top = (endRect.top + endRect.height / 2 - 20) + 'px';
    img.style.width = '40px';
    img.style.height = '40px';
    img.style.opacity = '0';
    img.style.transform = 'rotate(360deg)';
  });

  setTimeout(() => {
    img.remove();
    cartBtn.classList.add('cart-btn--bump');
    setTimeout(() => cartBtn.classList.remove('cart-btn--bump'), 400);
  }, 700);
}

function addToCart(productId, event) {
  const product = products.find(p => p.id === productId);
  if (!product) return;

  const existing = cart.find(item => item.id === productId);
  if (existing) existing.quantity += 1;
  else cart.push({ ...product, quantity: 1 });
  
  saveCartToStorage();
  updateCartUI();
  
  if (event) {
    const btn = event.currentTarget || event.target;
    flyToCart(btn, product.image);

    if (btn && btn.tagName === 'BUTTON') {
      if (!btn.dataset.originalCartText) btn.dataset.originalCartText = btn.textContent;
      btn.textContent = 'Р”РѕР±Р°РІР»РµРЅРѕ вњ“';
      if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) btn.classList.add('btn-added');
      clearTimeout(btn._cartAddedTimer);
      btn._cartAddedTimer = setTimeout(() => {
        btn.textContent = btn.dataset.originalCartText || btn.textContent;
        delete btn.dataset.originalCartText;
        btn.classList.remove('btn-added');
      }, 900);
    }
  }

  showToast(`${product.name} РґРѕР±Р°РІР»РµРЅ`, 'success', {
    text: 'РћС‚РєСЂС‹С‚СЊ РєРѕСЂР·РёРЅСѓ',
    onClick: () => {
      openCart();
      document.querySelectorAll('.toast').forEach(t => t.classList.add('hiding'));
    }
  }, product.image);
}

function changeQuantity(productId, delta) {
  const item = cart.find(i => i.id === productId);
  if (!item) return;
  item.quantity += delta;
  if (item.quantity <= 0) cart = cart.filter(i => i.id !== productId);
  saveCartToStorage(); updateCartUI();
}

function removeFromCart(productId) {
  cart = cart.filter(item => item.id !== productId);
  saveCartToStorage(); updateCartUI();
}

async function clearCart() {
  if (cart.length === 0) return;
  
  const confirmed = await showConfirm({
    icon: UI_ICONS.trash(40),
    title: 'РћС‡РёСЃС‚РёС‚СЊ РєРѕСЂР·РёРЅСѓ?',
    text: 'Р’СЃРµ С‚РѕРІР°СЂС‹ Р±СѓРґСѓС‚ СѓРґР°Р»РµРЅС‹. Р­С‚Рѕ РґРµР№СЃС‚РІРёРµ РЅРµР»СЊР·СЏ РѕС‚РјРµРЅРёС‚СЊ.',
    okText: 'РћС‡РёСЃС‚РёС‚СЊ',
    cancelText: 'РћС‚РјРµРЅР°',
    danger: true
  });

  if (!confirmed) return;

  cart = [];
  appliedPromo = null;
  discountPercent = 0;
  persistPromo(null);
  saveCartToStorage();
  updateCartUI();
  showToast('РљРѕСЂР·РёРЅР° РѕС‡РёС‰РµРЅР°', 'info');
}

function getCartTotal() {
  return Utils.calculateCartTotal(cart, discountPercent);
}

function updateCartUI() {
  const totalItems = Utils.countCartItems(cart);
  if (cartCount) cartCount.textContent = totalItems;

  const clearBtn = document.getElementById('clearCartBtn');
  if (clearBtn) clearBtn.style.display = cart.length > 0 ? 'block' : 'none';

  if (cart.length === 0) {
    if (cartItems) cartItems.innerHTML = `
      <div class="cart-empty">
          <svg class="cart-empty__icon" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>
          <p>РљРѕСЂР·РёРЅР° РїСѓСЃС‚Р°</p>
          <span>Р”РѕР±Р°РІСЊС‚Рµ С‚РѕРІР°СЂС‹ РёР· РєР°С‚Р°Р»РѕРіР°</span>
      </div>
    `;
    if (cartTotal) cartTotal.textContent = Utils.formatPrice(0);
    return;
  }

  if (cartItems) {
    cartItems.innerHTML = cart.map(item => {
      // id С‚РѕР»СЊРєРѕ С‡РёСЃР»Рѕ: onclick-Р°С‚СЂРёР±СѓС‚ РЅРµ РґРѕР»Р¶РµРЅ РёРЅС‚РµСЂРїРѕР»РёСЂРѕРІР°С‚СЊ РїСЂРѕРёР·РІРѕР»СЊРЅС‹Рµ РґР°РЅРЅС‹Рµ
      const iid = parseInt(item.id, 10);
      if (isNaN(iid)) return '';
      return `
      <div class="cart-item">
        <div class="cart-item__info">
          <span class="cart-item__name">
            <span style="display:block; font-size:12px; color:var(--text-muted); text-transform:uppercase; letter-spacing:0.5px; margin-bottom:4px;">${Utils.escapeHtml(item.brand)}</span>
            ${Utils.escapeHtml(item.name)}
          </span>
          <span class="cart-item__price">${Utils.escapeHtml(item.price)} BYN</span>
        </div>
        <div class="cart-item__controls">
          <button class="cart-qty-btn" onclick="changeQuantity(${iid}, -1)" aria-label="РЈРјРµРЅСЊС€РёС‚СЊ РєРѕР»РёС‡РµСЃС‚РІРѕ">в€’</button>
          <span class="cart-qty-val">${item.quantity}</span>
          <button class="cart-qty-btn" onclick="changeQuantity(${iid}, 1)" aria-label="РЈРІРµР»РёС‡РёС‚СЊ РєРѕР»РёС‡РµСЃС‚РІРѕ">+</button>
          <button class="cart-item__remove" onclick="removeFromCart(${iid})" aria-label="РЈРґР°Р»РёС‚СЊ С‚РѕРІР°СЂ"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg></button>
        </div>
      </div>
    `;
    }).join('');
  }

  if (cartTotal) cartTotal.textContent = Utils.formatPrice(getCartTotal());
}

function openCart() {
  cartPanel.classList.add('open');
  overlay.classList.add('show');
  cartPanel.setAttribute('aria-hidden', 'false');
}

function closeCart() {
  cartPanel.classList.remove('open');
  overlay.classList.remove('show');
  cartPanel.setAttribute('aria-hidden', 'true');
}

// =============================================
// ===== РџР РћРњРћРљРћР”Р« =====
// =============================================
const promoInput = document.getElementById('promoCode');
const applyPromoBtn = document.getElementById('applyPromoBtn');
const promoMessage = document.getElementById('promoMessage');

function applyPromo() {
  const code = promoInput.value.trim().toUpperCase();
  if (!code) { promoMessage.textContent = 'Р’РІРµРґРёС‚Рµ РїСЂРѕРјРѕРєРѕРґ'; promoMessage.style.color = '#e74c3c'; return; }
  if (appliedPromo === code) { promoMessage.textContent = 'Р­С‚РѕС‚ РїСЂРѕРјРѕРєРѕРґ СѓР¶Рµ РїСЂРёРјРµРЅС‘РЅ'; promoMessage.style.color = 'var(--text-secondary)'; return; }
  const promo = promocodes.find(p => p.code === code);
  if (promo) {
    discountPercent = promo.discount;
    appliedPromo = code;
    persistPromo(code);
    promoMessage.textContent = `РџСЂРѕРјРѕРєРѕРґ "${code}" РїСЂРёРјРµРЅС‘РЅ! РЎРєРёРґРєР° ${discountPercent}%`;
    promoMessage.style.color = '#2ecc71';
    promoInput.disabled = true; applyPromoBtn.disabled = true;
    updateCartUI(); showToast(`РџСЂРѕРјРѕРєРѕРґ "${code}" РїСЂРёРјРµРЅС‘РЅ!`, 'success');
  } else {
    promoMessage.textContent = `РџСЂРѕРјРѕРєРѕРґ "${code}" РЅРµ РЅР°Р№РґРµРЅ`;
    promoMessage.style.color = '#e74c3c';
  }
}

// =============================================
// ===== Р¤РР›Р¬РўР Р« =====
// =============================================
function initFilters(category) {
  const container = document.getElementById('filterContainer');
  if (!container) return;
  const catProducts = products.filter(p => p.category === category);
  const brands = [...new Set(catProducts.map(p => p.brand))];
  
  brands.sort((a, b) => {
    const maxIdA = Math.max(...catProducts.filter(p => p.brand === a).map(p => p.id));
    const maxIdB = Math.max(...catProducts.filter(p => p.brand === b).map(p => p.id));
    return maxIdB - maxIdA;
  });

  container.innerHTML = brands.map(b => `<button class="filter-btn" data-filter="${b}">${b}</button>`).join('');

  const firstBtn = container.querySelector('.filter-btn');
  if (firstBtn) {
    firstBtn.classList.add('active'); firstBtn.setAttribute('aria-pressed', 'true');
    renderProducts(category, firstBtn.dataset.filter);
  } else {
    renderProducts(category, 'Р’СЃРµ');
  }

  container.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      container.querySelectorAll('.filter-btn').forEach(b => { b.classList.remove('active'); b.setAttribute('aria-pressed', 'false'); });
      btn.classList.add('active'); btn.setAttribute('aria-pressed', 'true');
      renderProducts(category, btn.dataset.filter);
    });
  });
}

// =============================================
// ===== РћРўР РРЎРћР’РљРђ РўРћР’РђР РћР’ =====
// =============================================
function updateProductPopularity() {
  const grid = document.getElementById('productGrid');
  if (!grid) return;

  grid.querySelectorAll('.product-card[data-id]').forEach(card => {
    const id = card.dataset.id;
    const count = Number(productStats[id]) || 0;
    const link = card.querySelector('.product-card__link');
    if (!link) return;

    let popularity = card.querySelector('.product-card__popularity');
    if (count > 0) {
      if (!popularity) {
        popularity = document.createElement('div');
        popularity.className = 'product-card__popularity';
        const name = link.querySelector('.product-card__name');
        if (name) link.insertBefore(popularity, name); else link.appendChild(popularity);
      }
      popularity.textContent = 'РљСѓРїРёР»Рё ' + count + ' СЂР°Р·';
    } else if (popularity) {
      popularity.remove();
    }
  });
}

function renderProducts(category, filter = 'Р’СЃРµ') {
  const grid = document.getElementById('productGrid');
  if (!grid) return;

  let filtered = products.filter(p => p.category === category);
  if (filter !== 'Р’СЃРµ') filtered = filtered.filter(p => p.brand === filter);

  if (filtered.length === 0) {
    grid.innerHTML = `<div class="placeholder"><p>Р’ СЌС‚РѕР№ РєР°С‚РµРіРѕСЂРёРё РїРѕРєР° РЅРµС‚ С‚РѕРІР°СЂРѕРІ</p></div>`;
    return;
  }

  const newestIds = new Set(
    [...products]
      .map(item => parseInt(item.id, 10))
      .filter(n => !Number.isNaN(n))
      .sort((a, b) => b - a)
      .slice(0, 5)
  );
  const isNewProduct = (p) => {
    const rawDate = p.createdAt || p.created_at || p.dateAdded || p.date;
    if (rawDate) {
      const t = new Date(rawDate).getTime();
      if (!Number.isNaN(t)) return (Date.now() - t) <= 7 * 24 * 60 * 60 * 1000;
    }
    const pidNum = parseInt(p.id, 10);
    return newestIds.has(pidNum);
  };

  grid.innerHTML = filtered.map((p) => {
    const fav = Utils.isFavorite(favorites, p.id);
    const count = productStats[p.id] || 0;
    const popularity = count > 0 ? `<div class="product-card__popularity">РљСѓРїРёР»Рё ${count} СЂР°Р·</div>` : '';
    // id С‚РѕР»СЊРєРѕ С‡РёСЃР»Рѕ: Р·Р°С‰РёС‚Р° РѕС‚ onclick/href РїСЂРё РѕР±СЉРµРєС‚Р°С… С‡РµСЂРµР· API
    const pid = parseInt(p.id, 10);
    if (isNaN(pid)) return '';
    const nameEsc = Utils.escapeHtml(p.name);
    const showNew = isNewProduct(p);
    const badges = showNew ? `<div class="product-card__badges"><span class="product-card__badge">РќРѕРІРёРЅРєР°</span></div>` : '';

    return `
      <div class="product-card reveal" data-id="${pid}">
        ${badges}
        <button class="product-card__fav ${fav ? 'active' : ''}" data-id="${pid}" aria-label="${fav ? 'РЈР±СЂР°С‚СЊ РёР· РёР·Р±СЂР°РЅРЅРѕРіРѕ' : 'Р”РѕР±Р°РІРёС‚СЊ РІ РёР·Р±СЂР°РЅРЅРѕРµ'}" aria-pressed="${fav ? 'true' : 'false'}">${fav ? '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>' : '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>'}</button>
        <a href="product.html?id=${pid}" class="product-card__link" aria-label="РћС‚РєСЂС‹С‚СЊ ${nameEsc}">
          <img src="${Utils.escapeHtml(p.image)}" alt="${nameEsc}" class="product-card__image" loading="lazy" decoding="async" onerror="this.src='assets/placeholder.svg'">
          ${popularity}
          <div class="product-card__name">${nameEsc}</div>
          <div class="product-card__brand">${Utils.escapeHtml(p.brand)}</div>
        </a>
        <div class="product-card__meta">
          <div class="product-card__price">${Utils.escapeHtml(p.price)} BYN</div>
          <button class="product-card__btn" onclick="addToCart(${pid}, event)" aria-label="Р”РѕР±Р°РІРёС‚СЊ ${nameEsc} РІ РєРѕСЂР·РёРЅСѓ">Р’ РєРѕСЂР·РёРЅСѓ</button>
        </div>
      </div>
    `;
  }).join('');

  grid.querySelectorAll('.product-card__fav').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation(); e.preventDefault();
      toggleFavorite(parseInt(btn.dataset.id));
    });
  });

  // РџРѕСЏРІР»РµРЅРёРµ РєР°СЂС‚РѕС‡РµРє РїСЂРё СЃРєСЂРѕР»Р»Рµ (СЃРєРµР»РµС‚РѕРЅС‹ РЅРµ С‚СЂРѕРіР°РµРј вЂ” РёС… РїРµСЂРµСЂРёСЃРѕРІРєР°)
  observeReveals(grid);
}

// =============================================
// ===== РљРђРўР•Р“РћР РР =====
// =============================================
const categoryBtns = document.querySelectorAll('.category-btn');
const categoryBtnsMobile = document.querySelectorAll('.category-btn-mobile');
const categoryContent = document.getElementById('categoryContent');

function switchCategory(category) {
  currentCategory = category;
  categoryBtns.forEach(btn => btn.classList.toggle('active', btn.dataset.category === category));
  categoryBtnsMobile.forEach(btn => btn.classList.toggle('active', btn.dataset.category === category));
  document.querySelectorAll('.home-cat-card[data-category]').forEach(card => {
    card.classList.toggle('is-active', card.dataset.category === category);
  });
  const catCounter = document.getElementById('homeCatsCounter');
  if (catCounter) {
    const catMap = { liquids: '01', coils: '02', snus: '03', disposables: '04' };
    const idx = catMap[category] || '01';
    catCounter.textContent = idx + ' / 04';
  }

  if (category === 'liquids' || category === 'snus') {
    categoryContent.innerHTML = `<div class="category-content active"><div class="catalog__filters" id="filterContainer"></div><div class="catalog__grid" id="productGrid"></div></div>`;
    initFilters(category);
  } else if (category === 'coils' || category === 'disposables') {
    categoryContent.innerHTML = `<div class="category-content active"><div class="catalog__grid" id="productGrid"></div></div>`;
    renderProducts(category, 'Р’СЃРµ');
  } else {
    categoryContent.innerHTML = `<div class="category-content active"><div class="placeholder"><h3>РЎРєРѕСЂРѕ РїРѕСЏРІРёС‚СЃСЏ!</h3></div></div>`;
  }
}

// =============================================
// ===== РРќРР¦РРђР›РР—РђР¦РРЇ РњРћР”РђР›РћРљ =====
// =============================================
// Р’РѕР·СЂР°СЃС‚РЅС‹Рµ РІРѕСЂРѕС‚Р°: Р·Р°РєСЂС‹С‚РёРµ С‚РѕР»СЊРєРѕ РїРѕ РєРЅРѕРїРєР°Рј РІРЅСѓС‚СЂРё, Р±РµР· Esc Рё Р±СЌРєРґСЂРѕРїР°
const ageGateCtrl = setupModal('ageGateModal', null, { dismissible: false });
const loginModalCtrl = setupModal('loginModal');
const profileModalCtrl = setupModal('profileModal', resetProfileTilt);
const avatarModalCtrl = setupModal('avatarModal', () => { pendingAvatarId = null; });
const bannerModalCtrl = setupModal('bannerModal', () => { pendingBannerId = null; });
const orderModalCtrl = setupModal('orderModal');
const announcementCtrl = setupModal('announcementModal');
const favoritesModalCtrl = setupModal('favoritesModal');
const ticketsModalCtrl = setupModal('ticketsModal');
const changelogCtrl = setupModal('changelogModal', () => resetChangelogReveal());
const badgeModalCtrl = setupModal('badgeModal', () => {
  const trigger = lastBadgeTrigger || document.querySelector('.profile-badge');
  if (trigger && typeof trigger.focus === 'function') {
    try { trigger.focus(); } catch (e) {}
  }
  lastBadgeTrigger = null;
});

document.getElementById('loginModalClose').addEventListener('click', () => loginModalCtrl.closeFn());
document.getElementById('profileModalClose').addEventListener('click', () => profileModalCtrl.closeFn());
document.getElementById('badgeModalClose').addEventListener('click', () => badgeModalCtrl.closeFn());
document.getElementById('avatarModalClose').addEventListener('click', () => avatarModalCtrl.closeFn());
document.getElementById('avatarCancelBtn').addEventListener('click', () => avatarModalCtrl.closeFn());
document.getElementById('bannerModalClose').addEventListener('click', () => bannerModalCtrl.closeFn());
document.getElementById('orderModalClose').addEventListener('click', () => orderModalCtrl.closeFn());
document.getElementById('announcementClose').addEventListener('click', () => announcementCtrl.closeFn());
document.getElementById('announcementOk').addEventListener('click', () => announcementCtrl.closeFn());
document.getElementById('favoritesModalClose').addEventListener('click', () => favoritesModalCtrl.closeFn());
document.getElementById('ticketsModalClose').addEventListener('click', () => ticketsModalCtrl.closeFn());
document.getElementById('ticketsModalAction').addEventListener('click', () => {
  ticketsModalCtrl.closeFn();
  const userBtn = document.getElementById('userBtn');
  if (userBtn) userBtn.click();
});
document.getElementById('changelogModalClose').addEventListener('click', () => changelogCtrl.closeFn());

// =============================================
// ===== пїЅпїЅпїЅпїЅпїЅпїЅпїЅ пїЅпїЅпїЅпїЅпїЅпїЅпїЅпїЅпїЅпїЅ (CHANGELOG) =====
// =============================================
const CHANGELOG = [
  {
    version: 'v1.9.1',
    title: 'QA-дЁЄпїЅпїЅ пїЅпїЅпїЅпїЅпїЅпїЅпїЅпїЅпїЅпїЅ пїЅпїЅпїЅпїЅпїЅпїЅпїЅ',
    date: '2026-12-09',
    items: [
      'пїЅпїЅпїЅа ўпїЅпїЅпїЅпїЅ пїЅпїЅпїЅпїЅпїЅв­®пїЅпїЅпїЅ пїЅпїЅпїЅпїЅ пїЅ пїЅпїЅпїЅпїЅб­®пїЅ пїЅпїЅпїЅпїЅпїЅпїЅ',
      'пїЅпїЅпїЅпїЅбЄ  бў пїЅпїЅпїЅ вҐЇпїЅпїЅпїЅ пїЅпїЅзЁ§пїЅпїЅпїЅ пїЅаҐ§ 3 бҐЄпїЅпїЅпїЅпїЅ пїЅ пїЅпїЅ пїЅпїЅпїЅпїЅпїЅпїЅ пїЅпїЅпїЅжЁЁ',
      'пїЅпїЅпїЅпїЅ бЁ­пїЅпїЅпїЅ пїЅпїЅпїЅпїЅпїЅ пїЅпїЅпїЅпїЅпїЅпїЅпїЅпїЅ пїЅ в®­пїЅпїЅ пїЅпїЅпїЅпїЅбҐ«пїЅ',
      'пїЅпїЅпїЅа ўпїЅпїЅпїЅпїЅ пїЅв®Ўа ¦пїЅпїЅпїЅпїЅ пїЅпїЅпїЅпїЅпїЅ пїЅпїЅпїЅпїЅпїЅпїЅпїЅпїЅ пїЅ пїЅпїЅаҐ®пїЅпїЅв ­пїЅпїЅ пїЅпїЅпїЅпїЅпїЅпїЅпїЅ пїЅпїЅвҐЈпїЅаЁ© пїЅ в®ўпїЅа®ў',
      'пїЅв®­зҐ­пїЅ пїЅпїЅпїЅг¦ҐпїЅпїЅпїЅ пїЅпїЅ пїЅпїЅпїЅпїЅв ­пїЅпїЅ пїЅпїЅпїЅпїЅпїЅпїЅ пїЅпїЅпїЅпїЅпїЅпїЅ пїЅ пїЅпїЅпїЅпїЅпїЅпїЅ пїЅпїЅпїЅпїЅпїЅпїЅ'
    ]
  },
  {
    version: 'v1.9.0',
    title: 'пїЅпїЅпїЅпїЅпїЅпїЅм­®пїЅ пїЅпїЅпїЅпїЅпїЅпїЅпїЅпїЅпїЅпїЅ пїЅпїЅпїЅпїЅпїЅпїЅпїЅ',
    date: '2026-12-06',
    items: [
      'пїЅпїЅпїЅпїЅпїЅпїЅпїЅпїЅ аҐ¤пїЅпїЅпїЅпїЅпїЅ пїЅпїЅпїЅпїЅпїЅпїЅпїЅ пїЅпїЅа ­пїЅпїЅпїЅ',
      'пїЅпїЅпїЅпїЅ пїЅпїЅпїЅпїЅзЄЁ пїЅпїЅвҐЈпїЅаЁ© пїЅпїЅпїЅ пїЅпїЅпїЅпїЅа®ЈпїЅ пїЅпїЅпїЅе®¤пїЅ',
      'пїЅпїЅпїЅпїЅ пїЅ пїЅпїЅпїЅпїЅвЁЄпїЅпїЅпїЅ пїЅ Telegram-б®®пїЅпїЅпїЅвў®пїЅ',
      'пїЅпїЅпїЅпїЅпїЅпїЅпїЅпїЅпїЅпїЅ пїЅвЄЁ в®ўпїЅа®ў пїЅпїЅ пїЅпїЅпїЅпїЅпїЅпїЅпїЅ',
      'пїЅа®§пїЅз­ пїЅ и ЇпїЅпїЅ пїЅпїЅ пїЅпїЅпїЅпїЅпїЅпїЅпїЅ'
    ]
  },
  {
    version: 'v1.8.1',
    title: 'Р—РёРјРЅРёР№ РїР°С‚С‡ Рё Р·РЅР°С‡РєРё',
    date: '2026-12-02',
    items: [
      'Р’ РїСЂРѕС„РёР»СЏС… РїРѕСЏРІРёР»РёСЃСЊ РїРµСЂСЃРѕРЅР°Р»СЊРЅС‹Рµ Р·РЅР°С‡РєРё РґР»СЏ РѕСЃРѕР±С‹С… РїРѕР»СЊР·РѕРІР°С‚РµР»РµР№',
      'РџСЂРѕРІРµРґС‘РЅ РїРѕР»РЅС‹Р№ Р°СѓРґРёС‚ Рё РёСЃРїСЂР°РІР»РµРЅС‹ РІРёР·СѓР°Р»СЊРЅС‹Рµ Р±Р°РіРё РЅР° РјРѕР±РёР»СЊРЅС‹С… Рё РєРѕРјРїСЊСЋС‚РµСЂР°С…',
      'Р’СЃРµ РєРЅРѕРїРєРё СЃС‚Р°Р»Рё СѓРґРѕР±РЅРµРµ РґР»СЏ РЅР°Р¶Р°С‚РёСЏ РїР°Р»СЊС†РµРј',
      'РЈР»СѓС‡С€РµРЅР° СЂР°Р±РѕС‚Р° РјРѕРґР°Р»СЊРЅС‹С… РѕРєРѕРЅ Рё РїРѕСЂСЏРґРѕРє РЅР°Р»РѕР¶РµРЅРёСЏ СЃР»РѕС‘РІ',
      'РџРѕР»РЅРѕСЃС‚СЊСЋ Р·Р°РІРµСЂС€С‘РЅ РїРµСЂРµС…РѕРґ РЅР° Р·РёРјРЅСЋСЋ РїР°Р»РёС‚СЂСѓ вЂ” СЃС‚Р°СЂС‹Рµ РЅРµРѕРЅРѕРІС‹Рµ С†РІРµС‚Р° СѓР±СЂР°РЅС‹',
      'РџРѕРІС‹С€РµРЅС‹ РїСЂРѕРёР·РІРѕРґРёС‚РµР»СЊРЅРѕСЃС‚СЊ Рё СЃС‚Р°Р±РёР»СЊРЅРѕСЃС‚СЊ СЃР°Р№С‚Р°'
    ]
  },
  {
    version: 'v1.8.0',
    title: 'Р—РёРјРЅСЏСЏ РєРѕР»Р»РµРєС†РёСЏ',
    date: '2026-11-30',
    items: [
      'Р—РёРјРЅРёР№ СЂРµРґРёР·Р°Р№РЅ: Р»РµРґСЏРЅР°СЏ РїР°Р»РёС‚СЂР°, СЃРЅРµР¶РЅС‹Рµ С„РѕРЅС‹ Рё С‡Р°СЃС‚РёС†С‹',
      'РќРѕРІР°СЏ РјРѕР±РёР»СЊРЅР°СЏ РЅР°РІРёРіР°С†РёСЏ РІРЅРёР·Сѓ СЌРєСЂР°РЅР°',
      'РћР±РЅРѕРІР»РµРЅС‹ СЃРІРµС‡РµРЅРёСЏ Рё Р°РєС†РµРЅС‚С‹ РІРѕ РІСЃРµС… РєРѕРјРїРѕРЅРµРЅС‚Р°С…',
      'РЈР±СЂР°РЅС‹ РѕС‚РґРµР»СЊРЅС‹Рµ РїСЂРѕРјРѕ-СЂР°Р·РґРµР»С‹ Рё Р»РёС€РЅРёРµ СЌР»РµРјРµРЅС‚С‹'
    ]
  },
  {
    version: 'v1.7.0',
    title: 'GTA 6 Edition',
    date: '2026-11-17',
    items: [
      'РџРѕР»РЅС‹Р№ СЂРµРґРёР·Р°Р№РЅ РІ СЃС‚РёР»Рµ Vice City (GTA 6)',
      'РќРµРѕРЅРѕРІС‹Рµ С†РІРµС‚Р° Рё СЃРІРµС‡РµРЅРёСЏ',
      'РќРѕРІС‹Рµ С„РѕРЅС‹ Рё С‡Р°СЃС‚РёС†С‹',
      'РџРµСЂРµРєСЂР°С€РµРЅР° РёРіСЂР° Flappy Slush',
      'РћР±РЅРѕРІР»РµРЅ С€СЂРёС„С‚ Р·Р°РіРѕР»РѕРІРєРѕРІ'
    ]
  },
  {
    version: 'v1.6.0',
    title: 'РћСЃРµРЅСЊ: РЅРѕРІС‹Рµ С„РёС€РєРё',
    date: '2026-11-14',
    items: [
      'Р“РµРЅРµСЂР°С‚РѕСЂ РєР°СЂС‚РѕС‡РµРє С‚РѕРІР°СЂРѕРІ РґР»СЏ Telegram вЂ” РєСЂР°СЃРёРІС‹Рµ РїРѕСЃС‚С‹ Рѕ РЅРѕРІРёРЅРєР°С…',
      'Р‘РѕС‚-СѓРІРµРґРѕРјР»РµРЅРёСЏ Рѕ СЃС‚Р°С‚СѓСЃР°С… Р·Р°РєР°Р·РѕРІ РІ Telegram',
      'РЈР±СЂР°РЅ РєРІРёР· РїРѕ РІРєСѓСЃР°Рј вЂ” РєР°С‚Р°Р»РѕРі СЃС‚Р°Р» Р±С‹СЃС‚СЂРµРµ Рё РїРѕРЅСЏС‚РЅРµРµ',
      'РќРѕРІС‹Р№ С„СѓС‚РµСЂ: РєРЅРѕРїРєР° РјРёРЅРё-РёРіСЂС‹ Рё СЋСЂРёРґРёС‡РµСЃРєРёРµ СЃСЃС‹Р»РєРё',
      'РњРµР»РєРёРµ РїСЂР°РІРєРё РІС‘СЂСЃС‚РєРё Рё РѕС‚СЃС‚СѓРїРѕРІ',
      'РЈР»СѓС‡С€РµРЅС‹ С‚РµРєСЃС‚С‹ Рё РїРѕРґСЃРєР°Р·РєРё РІ РёРЅС‚РµСЂС„РµР№СЃРµ',
      'РџРѕРІС‹С€РµРЅР° СЃС‚Р°Р±РёР»СЊРЅРѕСЃС‚СЊ СЂР°Р±РѕС‚С‹ СЃР°Р№С‚Р°'
    ]
  },
  {
    version: 'v1.5.0',
    title: 'РџСЂРµРјРёСѓРј-РїРѕР»РёСЂРѕРІРєР°',
    date: '2026-11-12',
    items: [
      'Р¤РёРЅР°Р»СЊРЅС‹Рµ РїСЂРµРјРёСѓРј-РѕР±РЅРѕРІР»РµРЅРёСЏ РёРЅС‚РµСЂС„РµР№СЃР°',
      'РњРѕР±РёР»СЊРЅР°СЏ С€Р°РїРєР° Рё Р°РЅРёРјРёСЂРѕРІР°РЅРЅС‹Р№ Р±СѓСЂРіРµСЂ-РјРµРЅСЋ',
      'Р¦РµРЅС‚СЂРёСЂРѕРІР°РЅРЅС‹Р№ hero-Р±Р°РЅРЅРµСЂ',
      'РџРѕРґСЃРІРµС‚РєР° РєРЅРѕРїРєРё РїРѕРєСѓРїРєРё РїСЂРё РЅР°РІРµРґРµРЅРёРё РЅР° РєР°СЂС‚РѕС‡РєСѓ',
      'РЎРµСЂРёСЏ РґРѕСЂР°Р±РѕС‚РѕРє РєР°СЂС‚РѕС‡РµРє Рё РІРёС‚СЂРёРЅС‹ РєР°С‚Р°Р»РѕРіР°',
      'РћР±РЅРѕРІР»РµРЅС‹ С€Р°РїРєР° РїСЂРѕС„РёР»СЏ Рё Р»РёС‡РЅС‹Р№ РєР°Р±РёРЅРµС‚',
      'РњРµР»РєРёРµ РёСЃРїСЂР°РІР»РµРЅРёСЏ РІС‘СЂСЃС‚РєРё РЅР° РјРѕР±РёР»СЊРЅС‹С…'
    ]
  },
  {
    version: 'v1.4.1',
    title: 'РўРѕС‡РµС‡РЅС‹Рµ СѓР»СѓС‡С€РµРЅРёСЏ',
    date: '2026-11-10',
    items: [
      'РћР±РЅРѕРІР»РµРЅС‹ РєР°СЂС‚РѕС‡РєРё С‚РѕРІР°СЂРѕРІ Рё РІРёС‚СЂРёРЅР° РєР°С‚Р°Р»РѕРіР°',
      'РћРїС‚РёРјРёР·РёСЂРѕРІР°РЅР° Р·Р°РіСЂСѓР·РєР° РёР·РѕР±СЂР°Р¶РµРЅРёР№ С‚РѕРІР°СЂРѕРІ',
      'РЈР»СѓС‡С€РµРЅС‹ РѕС‚СЃС‚СѓРїС‹ Рё РІС‹СЂР°РІРЅРёРІР°РЅРёРµ РІ РІС‘СЂСЃС‚РєРµ',
      'РЎРіР»Р°Р¶РµРЅС‹ Р°РЅРёРјР°С†РёРё РЅР°РІРµРґРµРЅРёСЏ РЅР° СЌР»РµРјРµРЅС‚С‹',
      'РСЃРїСЂР°РІР»РµРЅС‹ РјРµР»РєРёРµ Р±Р°РіРё РѕС‚РѕР±СЂР°Р¶РµРЅРёСЏ РЅР° РјРѕР±РёР»СЊРЅС‹С…'
    ]
  },
  {
    version: 'v1.4.0',
    title: 'Р РµРґРёР·Р°Р№РЅ Glass Noir В«РџРµСЂРІС‹Р№ РёРЅРµР№В»',
    date: '2026-11-05',
    items: [
      'РќРѕРІР°СЏ С‚РµРјР°: СЃС‚РµРєР»СЏРЅРЅС‹Рµ РїРѕРІРµСЂС…РЅРѕСЃС‚Рё, СЏРЅС‚Р°СЂРЅС‹Р№ Р°РєС†РµРЅС‚, cold-blue',
      'РђС‚РјРѕСЃС„РµСЂР°: РёСЃРєСЂС‹ Рё СЃРЅРµР¶РёРЅРєРё РЅР° Canvas',
      'РџРѕР»РЅРѕСЃС‚СЊСЋ РѕР±РЅРѕРІР»РµРЅС‹ РІСЃРµ СЃС‚РёР»Рё РєРѕРјРїРѕРЅРµРЅС‚РѕРІ (base, header, catalog, cart, modal, toast, responsive)',
      'Р Р°Р·РґРµР»СЊРЅС‹Рµ СЃС‚РёР»Рё РїРѕ РєРѕРјРїРѕРЅРµРЅС‚Р°Рј (css/ РїРѕ Р±Р»РѕРєР°Рј)',
      'РЎС‚СЂР°РЅРёС†С‹ РґРѕРєСѓРјРµРЅС‚РѕРІ: СЃРѕРіР»Р°С€РµРЅРёРµ, РїРѕР»РёС‚РёРєР°, СЃРѕРіР»Р°СЃРёРµ',
      'РџРµСЂРµСЂР°Р±РѕС‚Р°РЅР° С€Р°РїРєР° СЃР°Р№С‚Р° Рё РЅР°РІРёРіР°С†РёСЏ',
      'РћР±РЅРѕРІР»РµРЅС‹ РјРѕРґР°Р»СЊРЅС‹Рµ РѕРєРЅР°: Р°РЅРёРјР°С†РёРё Рё Р·Р°С‚РµРјРЅРµРЅРёСЏ'
    ]
  },
  {
    version: 'v1.3.0',
    title: 'РРіСЂР° Рё РїР°СЃС…Р°Р»РєРё',
    date: '2026-10-27',
    items: [
      'РњРёРЅРё-РёРіСЂР° Flappy Slush (canvas, СЃР°РјРѕРґРѕСЃС‚Р°С‚РѕС‡РЅР°СЏ СЃС‚СЂР°РЅРёС†Р°)',
      'РЎРµРєСЂРµС‚РЅР°СЏ РєРЅРѕРїРєР° РІ С„СѓС‚РµСЂРµ: С‚СЂРё РєР»РёРєР° вЂ” Рё С‚С‹ РІ РёРіСЂРµ',
      'РўРёР·РµСЂС‹ Р°РЅРѕРЅСЃРѕРІ С‡РµСЂРµР· РјРѕРґР°Р»СЊРЅРѕРµ РѕРєРЅРѕ',
      'РЎС‚СЂР°РЅРёС†Р° С‚РѕРІР°СЂР° РІС‹РґРµР»РµРЅР° РІ РѕС‚РґРµР»СЊРЅС‹Р№ С„Р°Р№Р» вЂ” Р±С‹СЃС‚СЂРµРµ РѕС‚РєСЂС‹С‚РёРµ',
      'РћРїС‚РёРјРёР·Р°С†РёСЏ Р·Р°РіСЂСѓР·РєРё РєР°С‚Р°Р»РѕРіР°'
    ]
  },
  {
    version: 'v1.2.0',
    title: 'РџРѕР»РёСЂРѕРІРєР° РєР°С‚Р°Р»РѕРіР°',
    date: '2026-10-05',
    items: [
      'РћР±РЅРѕРІР»РµРЅС‹ СЃС‚РёР»Рё РІСЃРµС… Р±Р»РѕРєРѕРІ: РєР°С‚Р°Р»РѕРі, РєРѕСЂР·РёРЅР°, РјРѕРґР°Р»РєРё, С‚РѕСЃС‚С‹',
      'Р РµС„Р°РєС‚РѕСЂ С‚СѓР»С‚РёРїР° Р»РѕРіРѕС‚РёРїР°: СЃС‚РёР»Рё Рё РїРѕР·РёС†РёРѕРЅРёСЂРѕРІР°РЅРёРµ',
      'РЈР»СѓС‡С€РµРЅС‹ С„РёР»СЊС‚СЂС‹ Рё СЃРѕСЂС‚РёСЂРѕРІРєР° РІ РєР°С‚Р°Р»РѕРіРµ',
      'РСЃРїСЂР°РІР»РµРЅС‹ Р±Р°РіРё РѕС‚РѕР±СЂР°Р¶РµРЅРёСЏ С†РµРЅ РІ РєРѕСЂР·РёРЅРµ',
      'Р”РѕСЂР°Р±РѕС‚Р°РЅР° С€Р°РїРєР° СЃР°Р№С‚Р° Рё РЅР°РІРёРіР°С†РёСЏ',
      'РџР»Р°РІРЅС‹Рµ РїРѕСЏРІР»РµРЅРёСЏ РјРѕРґР°Р»СЊРЅС‹С… РѕРєРѕРЅ',
      'РџСЂР°РІРєРё Р°РґР°РїС‚РёРІР° РґР»СЏ РїР»Р°РЅС€РµС‚РѕРІ',
      'РЈСЃРєРѕСЂРµРЅР° РѕС‚СЂРёСЃРѕРІРєР° СЃРїРёСЃРєР° С‚РѕРІР°СЂРѕРІ'
    ]
  },
  {
    version: 'v1.1.0',
    title: 'РџСЂРѕС„РёР»СЊ Рё РґРѕРєСѓРјРµРЅС‚С‹',
    date: '2026-08-03',
    items: [
      'РџСЂРѕС„РёР»СЊ РїРѕРєСѓРїР°С‚РµР»СЏ: Р°РІР°С‚Р°СЂРєРё, С€Р°РїРєР° РїСЂРѕС„РёР»СЏ, РІС‹Р±РѕСЂ Р±Р°РЅРЅРµСЂР°',
      'Р РµС„РµСЂР°Р»СЊРЅР°СЏ СЃРёСЃС‚РµРјР°',
      'РљР°С‚Р°Р»РѕРі С‚РѕРІР°СЂРѕРІ СЃ СЃРµСЂРІРµСЂР°: РєР°С‚РµРіРѕСЂРёРё Рё С„РёР»СЊС‚СЂС‹',
      'РР·Р±СЂР°РЅРЅРѕРµ Рё РЅРµРґР°РІРЅРёРµ РїСЂРѕСЃРјРѕС‚СЂС‹',
      'Р”РѕСЂР°Р±РѕС‚РєР° РјРѕРґР°Р»СЊРЅС‹С… РѕРєРѕРЅ Рё С€Р°РїРєРё СЃР°Р№С‚Р°',
      'РЈР»СѓС‡С€РµРЅРёСЏ РІС…РѕРґР° РїРѕ Telegram Рё С…СЂР°РЅРµРЅРёСЏ РїСЂРѕС„РёР»СЏ',
      'РџСЂР°РІРєРё С‚РµРєСЃС‚РѕРІ Рё РѕРїРёСЃР°РЅРёР№ РІ РёРЅС‚РµСЂС„РµР№СЃРµ'
    ]
  },
  {
    version: 'v1.0.2',
    title: 'РџСѓР±Р»РёРєР°С†РёСЏ РЅР° РґРѕРјРµРЅРµ',
    date: '2026-07-15',
    items: [
      'РќР°СЃС‚СЂРѕР№РєР° РїСѓР±Р»РёРєР°С†РёРё РЅР° GitHub Pages',
      'РџРѕРґРєР»СЋС‡РµРЅРёРµ РґРѕРјРµРЅР° СЃР°Р№С‚Р°',
      'Р¤РёРЅР°Р»СЊРЅС‹Рµ РїСЂР°РІРєРё СЃС‚РёР»РµР№ Рё СЃРєСЂРёРїС‚РѕРІ',
      'РџСЂРѕРІРµСЂРєР° РєРѕСЂР·РёРЅС‹ Рё Р·Р°РєР°Р·Р° РїРѕСЃР»Рµ СЂРµР»РёР·Р°',
      'РћР±РЅРѕРІР»РµРЅРёРµ С‚РµРєСЃС‚РѕРІ Рё РѕРїРёСЃР°РЅРёР№'
    ]
  },
  {
    version: 'v1.0.1',
    title: 'РЎС‚Р°Р±РёР»РёР·Р°С†РёСЏ СЂРµР»РёР·Р°',
    date: '2026-07-14',
    items: [
      'РСЃРїСЂР°РІР»РµРЅРёСЏ РІ РєРѕСЂР·РёРЅРµ Рё РѕС„РѕСЂРјР»РµРЅРёРё Р·Р°РєР°Р·Р°',
      'РџРѕР»РёСЂРѕРІРєР° Р°РЅРёРјР°С†РёР№ Рё РїРµСЂРµС…РѕРґРѕРІ',
      'РџСЂР°РІРєРё Р°РґР°РїС‚РёРІР° РЅР° РјРѕР±РёР»СЊРЅС‹С…',
      'РСЃРїСЂР°РІР»РµРЅС‹ Р±Р°РіРё РєР°С‚Р°Р»РѕРіР° Рё РєР°СЂС‚РѕС‡РµРє',
      'РЈСЃРєРѕСЂРµРЅРёРµ Р·Р°РіСЂСѓР·РєРё СЃС‚СЂР°РЅРёС†С‹',
      'РЈР»СѓС‡С€РµРЅРёРµ С‚РµРєСЃС‚РѕРІ РёРЅС‚РµСЂС„РµР№СЃР°'
    ]
  },
  {
    version: 'v1.0.0',
    title: 'Р—Р°РїСѓСЃРє РјР°РіР°Р·РёРЅР°',
    date: '2026-07-13',
    items: [
      'РџРµСЂРІС‹Р№ СЂРµР»РёР· РІРёС‚СЂРёРЅС‹: РєР°С‚Р°Р»РѕРі, РєР°СЂС‚РѕС‡РєРё С‚РѕРІР°СЂРѕРІ, РєРѕСЂР·РёРЅР°',
      'РћС„РѕСЂРјР»РµРЅРёРµ Р·Р°РєР°Р·Р° РѕРЅР»Р°Р№РЅ РІ РїР°СЂСѓ РєР»РёРєРѕРІ',
      'Р’РѕР·СЂР°СЃС‚РЅС‹Рµ РІРѕСЂРѕС‚Р° 18+ РЅР° РІСЃРµС… СЃС‚СЂР°РЅРёС†Р°С…',
      'РџСЂРѕРјРѕРєРѕРґС‹ Рё С‚РѕСЃС‚С‹-СѓРІРµРґРѕРјР»РµРЅРёСЏ',
      'CSS-Р°СЂС…РёС‚РµРєС‚СѓСЂР°: СЃС‚РёР»Рё СЂР°Р·Р±РёС‚С‹ РїРѕ РєРѕРјРїРѕРЅРµРЅС‚Р°Рј (base, header, catalog, cart, modal, toast, responsive)',
      'РђРґР°РїС‚РёРІРЅР°СЏ РІС‘СЂСЃС‚РєР° Рё РјРѕР±РёР»СЊРЅРѕРµ Р±СѓСЂРіРµСЂ-РјРµРЅСЋ',
      'РЎС‚СЂР°РЅРёС†Р° РїРѕР»СЊР·РѕРІР°С‚РµР»СЊСЃРєРѕРіРѕ СЃРѕРіР»Р°С€РµРЅРёСЏ',
      'Р—Р°РіСЂСѓР·РєР° С‚РѕРІР°СЂРѕРІ Рё С†РµРЅ РЅР°РїСЂСЏРјСѓСЋ СЃ СЃРµСЂРІРµСЂР°'
    ]
  }
];

const changelogModal = document.getElementById('changelogModal');
const changelogTimeline = document.getElementById('changelogTimeline');
let changelogObserver = null;

function renderChangelog() {
  const currentVersion = CHANGELOG[0].version;
  changelogTimeline.innerHTML = CHANGELOG.map(function (entry, i) {
    const isCurrent = entry.version === currentVersion;
    const badge = isCurrent ? '<span class="changelog-item__badge">С‚РµРєСѓС‰Р°СЏ РІРµСЂСЃРёСЏ</span>' : '';
    const items = entry.items.map(function (it) { return '<li>' + it + '</li>'; }).join('');
    return (
      '<article class="changelog-item' + (isCurrent ? ' changelog-item--current' : '') + '" style="--reveal-delay:' + (i * 90) + 'ms">' +
        '<span class="changelog-item__dot" aria-hidden="true"></span>' +
        '<div class="changelog-item__body">' +
          '<h3 class="changelog-item__version">' + entry.version + ' вЂ” ' + entry.title + badge + '</h3>' +
          '<time class="changelog-item__date" datetime="' + entry.date + '">' + entry.date + '</time>' +
          '<ul class="changelog-item__list">' + items + '</ul>' +
        '</div>' +
      '</article>'
    );
  }).join('');
}

// РџР»Р°РІРЅРѕРµ РїРѕСЏРІР»РµРЅРёРµ Р·Р°РїРёСЃРµР№ РїСЂРё РїСЂРѕРєСЂСѓС‚РєРµ РІРЅСѓС‚СЂРё РјРѕРґР°Р»РєРё
function initChangelogReveal() {
  if (changelogObserver) changelogObserver.disconnect();
  const items = changelogTimeline.querySelectorAll('.changelog-item');
  if (!('IntersectionObserver' in window)) {
    items.forEach(function (el) { el.classList.add('is-visible'); });
    return;
  }
  changelogObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        changelogObserver.unobserve(entry.target);
      }
    });
  }, { root: changelogModal, rootMargin: '0px 0px -8% 0px', threshold: 0.1 });
  items.forEach(function (el) { changelogObserver.observe(el); });
}

// РџСЂРё РєР°Р¶РґРѕРј РѕС‚РєСЂС‹С‚РёРё вЂ” РїСЂРѕРёРіСЂС‹РІР°РµРј Р°РЅРёРјР°С†РёРё Р·Р°РЅРѕРІРѕ
function resetChangelogReveal() {
  changelogTimeline.querySelectorAll('.changelog-item').forEach(function (el) {
    el.classList.remove('is-visible');
  });
}

const footerVersionLabel = document.getElementById('footerVersionLabel');
if (footerVersionLabel) {
  footerVersionLabel.textContent = 'Р’РµСЂСЃРёСЏ ' + CHANGELOG[0].version.replace(/^v/, '') + ' В· РСЃС‚РѕСЂРёСЏ РѕР±РЅРѕРІР»РµРЅРёР№';
}

document.getElementById('changelogBtn').addEventListener('click', function () {
  if (!changelogTimeline.dataset.rendered) {
    renderChangelog();
    changelogTimeline.dataset.rendered = '1';
  }
  initChangelogReveal();
  showModal(changelogModal);
});

document.getElementById('userBtn').addEventListener('click', () => {
  if (!currentUser || !currentUser.telegram) {
    const saved = localStorage.getItem('user_telegram');
    if (saved) hydrateProfileFromCache();
  }

  if (currentUser && currentUser.telegram) {
    if (profileOrdersDirty) renderProfileOrders(currentUser.orders || []);
    showModal(document.getElementById('profileModal'));

    const saved = localStorage.getItem('user_telegram') || currentUser.telegram;
    if (!profileLoadedAt || Date.now() - profileLoadedAt > 60000) {
      loadUserProfile(saved, { silent: true });
    }
  } else {
    resetAuthForm(); showModal(document.getElementById('loginModal'));
  }
});

document.querySelectorAll('.auth-tab').forEach(tab => tab.addEventListener('click', () => switchAuthTab(tab.dataset.tab)));
document.getElementById('authForm').addEventListener('submit', (e) => { e.preventDefault(); if (currentAuthTab === 'register') register(); else login(); });

document.getElementById('togglePassword').addEventListener('click', function() {
  const input = document.getElementById('loginPassword');
  const isPassword = input.type === 'password';
  input.type = isPassword ? 'text' : 'password';
  this.innerHTML = isPassword ? '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/></svg>' : '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>';
  this.setAttribute('aria-label', isPassword ? 'РЎРєСЂС‹С‚СЊ РїР°СЂРѕР»СЊ' : 'РџРѕРєР°Р·Р°С‚СЊ РїР°СЂРѕР»СЊ');
});

document.querySelectorAll('.auth-field input').forEach(input => {
  input.addEventListener('focus', () => input.closest('.auth-field').classList.add('focused'));
  input.addEventListener('blur', () => input.closest('.auth-field').classList.remove('focused'));
  input.addEventListener('input', () => { input.closest('.auth-field').classList.remove('error'); input.removeAttribute('aria-invalid'); });
});

document.getElementById('forgotPasswordLink').addEventListener('click', (e) => { e.preventDefault(); showToast('РќР°РїРёС€РёС‚Рµ РІ РЅР°С€ Telegram вЂ” РїРѕРјРѕР¶РµРј РІРѕСЃСЃС‚Р°РЅРѕРІРёС‚СЊ РїР°СЂРѕР»СЊ', 'info'); });

document.getElementById('profileLogout').addEventListener('click', () => {
  localStorage.removeItem('user_telegram'); localStorage.removeItem(USER_CACHE_KEY);
  currentUser = null;
  profileLoadedAt = 0;
  profileOrdersDirty = false;
  updateProfileUI();
  profileModalCtrl.closeFn(); showToast('Р’С‹ РІС‹С€Р»Рё РёР· РїСЂРѕС„РёР»СЏ', 'info');
});

document.getElementById('avatarEditBtn').addEventListener('click', openAvatarModal);
document.getElementById('avatarSaveBtn').addEventListener('click', saveAvatar);
document.getElementById('bannerEditBtn').addEventListener('click', openBannerModal);
document.getElementById('bannerRemoveBtn').addEventListener('click', removeBanner);
document.getElementById('bannerSaveBtn').addEventListener('click', saveBanner);

document.getElementById('cartToggle').addEventListener('click', openCart);
document.getElementById('cartClose').addEventListener('click', closeCart);
overlay.addEventListener('click', closeCart);
document.getElementById('favoritesToggle').addEventListener('click', openFavoritesModal);
document.getElementById('clearCartBtn').addEventListener('click', clearCart);

// =============================================
// ===== Р¤РћР РњРђ Р—РђРљРђР—Рђ =====
// =============================================
const orderForm = document.getElementById('orderForm');
const orderMessage = document.getElementById('orderMessage');

document.getElementById('checkoutBtn').addEventListener('click', () => {
  if (cart.length === 0) return showToast('РљРѕСЂР·РёРЅР° РїСѓСЃС‚Р°. Р”РѕР±Р°РІСЊС‚Рµ С‚РѕРІР°СЂС‹.', 'error');
  if (currentUser && currentUser.telegram) document.getElementById('orderTelegram').value = '@' + currentUser.telegram;
  orderIdempotencyKey = null;
  showModal(document.getElementById('orderModal'));
  orderMessage.style.display = 'none'; orderMessage.textContent = '';
});

orderForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  
  const orderConsent = document.getElementById('orderConsent');
  if (orderConsent && !orderConsent.checked) {
    orderMessage.style.display = 'block';
    orderMessage.textContent = 'РќРµРѕР±С…РѕРґРёРјРѕ СЃРѕРіР»Р°СЃРёРµ РЅР° РѕР±СЂР°Р±РѕС‚РєСѓ РїРµСЂСЃРѕРЅР°Р»СЊРЅС‹С… РґР°РЅРЅС‹С….';
    orderMessage.style.color = '#e74c3c';
    return;
  }
  
  const name = document.getElementById('orderName').value.trim();
  const telegramRaw = document.getElementById('orderTelegram').value.trim();
  const comment = document.getElementById('orderComment').value.trim();

  if (!name) { orderMessage.style.display = 'block'; orderMessage.textContent = 'РџРѕР¶Р°Р»СѓР№СЃС‚Р°, СѓРєР°Р¶РёС‚Рµ РёРјСЏ.'; orderMessage.style.color = '#e74c3c'; return; }
  
  const telegramClean = Utils.normalizeTelegramUsername(telegramRaw);
  const telegramErr = Utils.validateTelegramUsername(telegramClean);
  if (telegramErr) { orderMessage.style.display = 'block'; orderMessage.textContent = telegramErr; orderMessage.style.color = '#e74c3c'; return; }
  
  const telegramForServer = '@' + telegramClean;
  const submitBtn = document.getElementById('orderSubmit');
  submitBtn.disabled = true; submitBtn.textContent = 'РћС‚РїСЂР°РІРєР°...';

  if (!orderIdempotencyKey) orderIdempotencyKey = Utils.generateUUID();

  const orderData = {
    name, telegram: telegramForServer, comment, items: cart,
    subtotal: cart.reduce((sum, item) => sum + item.price * item.quantity, 0),
    total: getCartTotal(), promo: appliedPromo, discount: discountPercent, idempotencyKey: orderIdempotencyKey
  };

  try {
    const response = await fetch(WORKER_URL, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ order: orderData }) });
    if (!response.ok) { const errData = await response.json(); throw new Error(errData.error || 'РћС€РёР±РєР° РѕС‚РїСЂР°РІРєРё Р·Р°РєР°Р·Р°'); }

    orderMessage.style.display = 'block'; orderMessage.textContent = 'Р—Р°РєР°Р· СѓСЃРїРµС€РЅРѕ РѕС‚РїСЂР°РІР»РµРЅ! РњС‹ СЃРІСЏР¶РµРјСЃСЏ СЃ РІР°РјРё РІ Telegram.'; orderMessage.style.color = '#2ecc71';

    setTimeout(() => {
      cart = []; appliedPromo = null; discountPercent = 0; orderIdempotencyKey = null;
      persistPromo(null);
      saveCartToStorage(); updateCartUI(); closeCart(); orderModalCtrl.closeFn(); orderForm.reset();
      orderMessage.style.display = 'none'; promoInput.value = ''; promoInput.disabled = false;
      applyPromoBtn.disabled = false; promoMessage.textContent = '';
      showToast('Р—Р°РєР°Р· РѕС„РѕСЂРјР»РµРЅ! РЎРїР°СЃРёР±Рѕ!', 'success');
      if (currentUser && currentUser.telegram) loadUserProfile(currentUser.telegram);
    }, 2000);
  } catch (error) {
    orderMessage.style.display = 'block'; orderMessage.textContent = `РћС€РёР±РєР°: ${error.message || 'РќРµРёР·РІРµСЃС‚РЅР°СЏ РѕС€РёР±РєР°'}. РџРѕРїСЂРѕР±СѓР№С‚Рµ РїРѕР·Р¶Рµ.`; orderMessage.style.color = '#e74c3c';
  } finally {
    submitBtn.disabled = false; submitBtn.textContent = 'РћС‚РїСЂР°РІРёС‚СЊ Р·Р°РєР°Р·';
  }
});

applyPromoBtn.addEventListener('click', applyPromo);
promoInput.addEventListener('keypress', e => { if (e.key === 'Enter') applyPromo(); });

// =============================================
// ===== Р‘РЈР Р“Р•Р  =====
// =============================================
const burger = document.getElementById('burgerBtn');
const mobileMenu = document.getElementById('mobileMenu');

if (burger) {
  burger.setAttribute('aria-expanded', 'false');
  burger.addEventListener('click', () => {
    const isOpen = burger.classList.toggle('active');
    mobileMenu.classList.toggle('open');
    burger.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
  });

  document.addEventListener('click', e => {
    if (!e.target.closest('.header__inner')) {
      burger.classList.remove('active'); mobileMenu.classList.remove('open'); burger.setAttribute('aria-expanded', 'false');
    }
  });
}

categoryBtns.forEach(btn => btn.addEventListener('click', () => switchCategory(btn.dataset.category)));
categoryBtnsMobile.forEach(btn => {
  btn.addEventListener('click', () => {
    switchCategory(btn.dataset.category); 
    if (burger) {
      burger.classList.remove('active'); 
      mobileMenu.classList.remove('open'); 
      burger.setAttribute('aria-expanded', 'false');
    }
  });
});

// =============================================
// ===== FAQ =====
// =============================================
document.querySelectorAll('.faq__question').forEach(question => {
  question.setAttribute('role', 'button'); question.setAttribute('tabindex', '0'); question.setAttribute('aria-expanded', 'false');
  const toggle = () => {
    const parent = question.closest('.faq__item'); if (!parent) return;
    const isOpen = parent.classList.toggle('open');
    question.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
  };
  question.addEventListener('click', toggle);
  question.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(); } });
});

// =============================================
// ===== РџРђРЎРҐРђР›РљРђ РќРђ Р›РћР“РћРўРРџР• =====
// =============================================
document.addEventListener('DOMContentLoaded', function() {
  const logo = document.querySelector('.logo'); if (!logo) return;
  let tooltipTimeout = null;
  logo.addEventListener('click', function(e) {
    e.preventDefault();
    const oldTooltip = logo.querySelector('.logo-tooltip'); if (oldTooltip) oldTooltip.remove();
    if (tooltipTimeout) clearTimeout(tooltipTimeout);
    const phrase = LOGO_PHRASES[Math.floor(Math.random() * LOGO_PHRASES.length)];
    const tooltip = document.createElement('div'); tooltip.className = 'logo-tooltip'; tooltip.textContent = phrase; tooltip.setAttribute('role', 'status');
    logo.appendChild(tooltip); requestAnimationFrame(() => tooltip.classList.add('show'));
    tooltipTimeout = setTimeout(() => { tooltip.classList.remove('show'); setTimeout(() => tooltip.remove(), 300); }, 2500);
  });
});

// =============================================
// ===== РђРўРњРћРЎР¤Р•Р Рђ: Р—РРњРќРР• Р§РђРЎРўРР¦Р« =====
// =============================================
// В«Р—РёРјРЅСЏСЏ РєРѕР»Р»РµРєС†РёСЏВ»: СЃРІРµС‚Р»С‹Рµ Р»РµРґСЏРЅС‹Рµ РёСЃРєСЂС‹ РїРѕРґРЅРёРјР°СЋС‚СЃСЏ,
// СЃРЅРµР¶РёРЅРєРё РѕСЃРµРґР°СЋС‚. РџСЂРµРєРѕРјРїРёР»РёСЂРѕРІР°РЅРЅС‹Рµ СЃРїСЂР°Р№С‚С‹
// (РіСЂР°РґРёРµРЅС‚ СЂРёСЃСѓРµС‚СЃСЏ РѕРґРёРЅ СЂР°Р·), DPR <= 2, РїР°СѓР·Р° РЅР° СЃРєСЂС‹С‚РѕР№ РІРєР»Р°РґРєРµ.
(function () {
  if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  var canvas = document.createElement('canvas');
  canvas.setAttribute('aria-hidden', 'true');
  canvas.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:-1;';
  document.body.appendChild(canvas);
  var ctx = canvas.getContext('2d');
  if (!ctx) return;

  var dpr = 1, w = 0, h = 0, particles = [], rafId = null, lastT = 0, sizeDirty = true;

  // РЎРїСЂР°Р№С‚: СЂР°РґРёР°Р»СЊРЅС‹Р№ РіСЂР°РґРёРµРЅС‚ РѕРґРЅРѕРіРѕ С†РІРµС‚Р° (С‚С‘РїР»Р°СЏ РёСЃРєСЂР° / С…РѕР»РѕРґРЅР°СЏ СЃРЅРµР¶РёРЅРєР°)
  function makeSprite(r, g, b) {
    var s = document.createElement('canvas');
    s.width = s.height = 28;
    var c = s.getContext('2d');
    var grad = c.createRadialGradient(14, 14, 0, 14, 14, 14);
    grad.addColorStop(0, 'rgba(' + r + ',' + g + ',' + b + ',0.85)');
    grad.addColorStop(0.45, 'rgba(' + r + ',' + g + ',' + b + ',0.25)');
    grad.addColorStop(1, 'rgba(' + r + ',' + g + ',' + b + ',0)');
    c.fillStyle = grad;
    c.fillRect(0, 0, 28, 28);
    return s;
  }
  // Р—РёРјРЅСЏСЏ РјРµС‚РµР»СЊ: Р»РµРґСЏРЅС‹Рµ РёСЃРєСЂС‹ вЂ” РІРІРµСЂС…, СЃРЅРµР¶РёРЅРєРё вЂ” РІРЅРёР·
  var sparkSprite = makeSprite(199, 232, 245);
  var snowSprite = makeSprite(240, 250, 255);

  function spawn(spawnAnywhere) {
    var isSnow = Math.random() < 0.62;
    return {
      type: isSnow ? snowSprite : sparkSprite,
      x: Math.random() * w,
      y: spawnAnywhere ? Math.random() * h : (isSnow ? -16 : h + 16),
      size: 5 + Math.random() * 9,
      baseAlpha: 0.14 + Math.random() * 0.3,
      phase: Math.random() * Math.PI * 2,
      twinkle: 0.5 + Math.random() * 1.4,
      // СЃРєРѕСЂРѕСЃС‚СЊ px/c; СЃРЅРµРі РїР°РґР°РµС‚, РёСЃРєСЂС‹ РїРѕРґРЅРёРјР°СЋС‚СЃСЏ
      vy: isSnow ? 10 + Math.random() * 16 : -(7 + Math.random() * 12),
      vx: isSnow ? (Math.random() - 0.5) * 7 : (Math.random() - 0.5) * 5
    };
  }

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = window.innerWidth;
    h = window.innerHeight;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    var target = Math.min(Math.round((w * h) / 30000), 36); // СЂРµРґРєРѕ вЂ” С‚РѕР»СЊРєРѕ Р°С‚РјРѕСЃС„РµСЂР°
    particles.length = 0;
    for (var i = 0; i < target; i++) particles.push(spawn(true));
  }

  function tick(t) {
    rafId = null;
    if (sizeDirty) { resize(); sizeDirty = false; }
    if (!lastT) lastT = t;
    var dt = Math.min((t - lastT) / 1000, 0.05); // РїСЂС‹Р¶РєРё С„РѕРєСѓСЃР° РІРєР»Р°РґРєРё РЅРµ СЃРЅРѕСЃРёС‚ С‡Р°СЃС‚РёС†С‹ РІ РѕС‚СЂС‹РІ
    lastT = t;

    ctx.clearRect(0, 0, w, h);
    for (var i = 0; i < particles.length; i++) {
      var p = particles[i];
      p.y += p.vy * dt;
      p.x += p.vx * dt + Math.sin(p.phase += p.twinkle * dt) * 6 * dt;
      // РїРµСЂРµСЂРѕР¶РґРµРЅРёРµ Р·Р° РєР°РґСЂРѕРј СЌРєСЂР°РЅР°
      if (p.y < -20 || p.y > h + 20) {
        particles[i] = spawn(false);
        continue;
      }
      ctx.globalAlpha = p.baseAlpha * (0.7 + 0.3 * Math.sin(p.phase * 2.1));
      var s = p.size;
      ctx.drawImage(p.type, p.x - s / 2, p.y - s / 2, s, s);
    }
    ctx.globalAlpha = 1;
    rafId = requestAnimationFrame(tick);
  }

  function stopAnimation() {
    if (rafId) { cancelAnimationFrame(rafId); rafId = null; }
  }

  function startAnimation() {
    if (rafId || document.hidden) return;
    lastT = 0;
    rafId = requestAnimationFrame(tick);
  }

  window.__torgovchikSnow = { pause: stopAnimation, resume: startAnimation };

  window.addEventListener('resize', function () { sizeDirty = true; }, { passive: true });

  document.addEventListener('visibilitychange', function () {
    if (document.hidden) stopAnimation();
    else startAnimation();
  });

  resize();
  startAnimation();
})();

// =============================================
// ===== РЎРџOTLIGHT + 3D-TILT РљРђР РўРћР§Р•Рљ (Glass Noir) =====
// =============================================
// РћР±РЅРѕРІР»СЏРµС‚ --mx/--my РґР»СЏ РїРѕРґСЃРІРµС‚РєРё, СЃР»РµРґСѓСЋС‰РµР№ Р·Р° РєСѓСЂСЃРѕСЂРѕРј,
// Рё --tilt-x/--tilt-y РґР»СЏ Р»С‘РіРєРѕРіРѕ 3D-РЅР°РєР»РѕРЅР° РєР°СЂС‚РѕС‡РєРё.
// Р”РµР»РµРіРёСЂРѕРІР°РЅРёРµ вЂ” СЂР°Р±РѕС‚Р°РµС‚ Рё РґР»СЏ РґРёРЅР°РјРёС‡РµСЃРєРё СЃРѕР·РґР°РЅРЅС‹С… РєР°СЂС‚РѕС‡РµРє.
// РќР°РєР»РѕРЅ РІРєР»СЋС‡Р°РµС‚СЃСЏ С‚РѕР»СЊРєРѕ РґР»СЏ С‚РѕС‡РЅРѕРіРѕ СѓРєР°Р·Р°С‚РµР»СЏ (РјС‹С€СЊ/С‚СЂРµРєРїР°Рґ)
// Рё РѕС‚РєР»СЋС‡Р°РµС‚СЃСЏ РїСЂРё prefers-reduced-motion: reduce.
const TILT_MAX_DEG = 7;
const tiltAllowed = window.matchMedia('(hover: hover) and (pointer: fine)').matches &&
  !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
let tiltActiveCard = null;

function resetCardTilt(card) {
  if (!card) return;
  card.style.setProperty('--tilt-x', '0deg');
  card.style.setProperty('--tilt-y', '0deg');
}

document.addEventListener('pointermove', function (e) {
    var card = e.target.closest ? e.target.closest('.product-card') : null;
    if (!card || card.classList.contains('product-card--skeleton')) return;
    var rect = card.getBoundingClientRect();
    var px = e.clientX - rect.left;
    var py = e.clientY - rect.top;
    card.style.setProperty('--mx', px + 'px');
    card.style.setProperty('--my', py + 'px');
    if (!tiltAllowed) return;
    if (tiltActiveCard && tiltActiveCard !== card) resetCardTilt(tiltActiveCard);
    tiltActiveCard = card;
    // РљСѓСЂСЃРѕСЂ РІ С†РµРЅС‚СЂРµ в†’ 0deg, Сѓ РєСЂР°С‘РІ в†’ РґРѕ В±TILT_MAX_DEG.
    // Р—РЅР°РєРё РїРѕРґРѕР±СЂР°РЅС‹ С‚Р°Рє, С‡С‚Рѕ РєР°СЂС‚РѕС‡РєР° РЅР°РєР»РѕРЅСЏРµС‚СЃСЏ В«РїРѕРґВ» РєСѓСЂСЃРѕСЂ.
    var nx = (px / rect.width) - 0.5;
    var ny = (py / rect.height) - 0.5;
    card.style.setProperty('--tilt-x', (-ny * TILT_MAX_DEG * 2).toFixed(2) + 'deg');
    card.style.setProperty('--tilt-y', (nx * TILT_MAX_DEG * 2).toFixed(2) + 'deg');
}, { passive: true });

// РЈС…РѕРґ РєСѓСЂСЃРѕСЂР° СЃ РєР°СЂС‚РѕС‡РєРё вЂ” РїР»Р°РІРЅРѕ РІРѕР·РІСЂР°С‰Р°РµРј СЂРѕРІРЅСѓСЋ РїР»РѕСЃРєРѕСЃС‚СЊ
document.addEventListener('pointerout', function (e) {
    var card = e.target.closest ? e.target.closest('.product-card') : null;
    if (!card || (e.relatedTarget && card.contains(e.relatedTarget))) return;
    if (tiltActiveCard === card) tiltActiveCard = null;
    resetCardTilt(card);
});

// =============================================
// ===== 3D-TILT РџР РћР¤РР›Р¬РќРћР“Рћ РџРђРЎРџРћР РўРђ =====
// =============================================
const PROFILE_TILT_MAX_DEG = 2.5;
const profileTiltAllowed = window.matchMedia('(hover: hover) and (pointer: fine)').matches &&
  !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const profileModalEl = document.getElementById('profileModal');
const profileContentEl = profileModalEl ? profileModalEl.querySelector('.profile-modal__content') : null;

function resetProfileTilt() {
  const content = document.querySelector('#profileModal .profile-modal__content');
  if (!content) return;
  content.style.setProperty('--profile-tilt-x', '0deg');
  content.style.setProperty('--profile-tilt-y', '0deg');
}

if (profileModalEl && profileContentEl && profileTiltAllowed) {
  profileModalEl.addEventListener('pointermove', function (e) {
    if (!profileModalEl.classList.contains('show')) return;
    const rect = profileContentEl.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const nx = ((e.clientX - rect.left) / rect.width) - 0.5;
    const ny = ((e.clientY - rect.top) / rect.height) - 0.5;
    profileContentEl.style.setProperty('--profile-tilt-x', (-ny * PROFILE_TILT_MAX_DEG * 2).toFixed(2) + 'deg');
    profileContentEl.style.setProperty('--profile-tilt-y', (nx * PROFILE_TILT_MAX_DEG * 2).toFixed(2) + 'deg');
  }, { passive: true });

  profileModalEl.addEventListener('pointerleave', resetProfileTilt);
}

// =============================================
// ===== SCROLL REVEAL (РїРѕСЏРІР»РµРЅРёРµ РїСЂРё СЃРєСЂРѕР»Р»Рµ) =====
// =============================================
// РљР°СЂС‚РѕС‡РєРё С‚РѕРІР°СЂРѕРІ, Р±Р»РѕРєРё В«Рћ РЅР°СЃВ» Рё Р·Р°РіРѕР»РѕРІРєРё СЃРµРєС†РёР№ РїР»Р°РІРЅРѕ РїСЂРѕСЏРІР»СЏСЋС‚СЃСЏ,
// РєРѕРіРґР° РїРѕРїР°РґР°СЋС‚ РІ СЌРєСЂР°РЅ (IntersectionObserver), СЃ РєР°СЃРєР°РґРЅРѕР№ Р·Р°РґРµСЂР¶РєРѕР№
// РІРЅСѓС‚СЂРё СЂСЏРґР°. РџСЂРё prefers-reduced-motion РІСЃС‘ РѕСЃС‚Р°С‘С‚СЃСЏ РІРёРґРёРјС‹Рј Р±РµР· Р°РЅРёРјР°С†РёР№.
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const revealObserver = ('IntersectionObserver' in window) && !prefersReducedMotion
  ? new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        revealElement(entry.target);
        revealObserver.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' })
  : null;

function revealElement(el) {
  // РљР°СЃРєР°Рґ: РёРЅРґРµРєСЃ СЃСЂРµРґРё .reveal-СЃРѕСЃРµРґРµР№ РґР°С‘С‚ Р·Р°РґРµСЂР¶РєСѓ РїРѕСЏРІР»РµРЅРёСЏ
  const siblings = el.parentElement
    ? Array.prototype.filter.call(el.parentElement.children, c => c.classList && c.classList.contains('reveal'))
    : [];
  const idx = siblings.indexOf(el);
  if (idx > 0) el.style.transitionDelay = Math.min(idx * 70, 350) + 'ms';
  el.classList.add('reveal--visible');
  // РџРѕСЃР»Рµ Р°РЅРёРјР°С†РёРё СЃРЅРёРјР°РµРј reveal-РєР»Р°СЃСЃС‹: РІРѕР·РІСЂР°С‰Р°РµРј СЌР»РµРјРµРЅС‚Сѓ РµРіРѕ
  // СЃРѕР±СЃС‚РІРµРЅРЅС‹Рµ transition (С…РѕРІРµСЂС‹ РєР°СЂС‚РѕС‡РµРє Рё С‚.Рї.)
  let done = false;
  const finish = () => {
    if (done) return; done = true;
    el.classList.remove('reveal', 'reveal--visible');
    el.style.transitionDelay = '';
  };
  el.addEventListener('transitionend', finish, { once: true });
  setTimeout(finish, 900); // С„РѕР»Р±СЌРє, РµСЃР»Рё transitionend РЅРµ СЃСЂР°Р±РѕС‚Р°Р»
}

// РќР°РІРµС€РёРІР°РµС‚ РЅР°Р±Р»СЋРґРµРЅРёРµ РЅР° РІСЃРµ СЃРєСЂС‹С‚С‹Рµ .reveal РІ РѕР±Р»Р°СЃС‚Рё (РёР»Рё РІ РґРѕРєСѓРјРµРЅС‚Рµ).
// Р’С‹Р·С‹РІР°РµС‚СЃСЏ РЅР° СЃС‚Р°СЂС‚Рµ Рё РїРѕСЃР»Рµ РєР°Р¶РґРѕР№ РїРµСЂРµСЂРёСЃРѕРІРєРё РєР°С‚Р°Р»РѕРіР°.
function observeReveals(root) {
  const scope = root || document;
  if (!revealObserver) {
    scope.querySelectorAll('.reveal').forEach(el => el.classList.add('reveal--visible'));
    return;
  }
  scope.querySelectorAll('.reveal:not(.reveal--visible)').forEach(el => revealObserver.observe(el));
}

function initScrollReveal() {
  if (prefersReducedMotion) return; // Р±РµР· РґРІРёР¶РµРЅРёСЏ вЂ” РЅРёС‡РµРіРѕ РЅРµ РїСЂСЏС‡РµРј
  document.querySelectorAll('.about__card, .section-title').forEach(el => el.classList.add('reveal'));
  observeReveals();
}

// =============================================
// ===== РћР¦Р•РќРљРђ РњРђР“РђР—РРќРђ =====
// =============================================
const RATING_KEY = 'torgovchik_rated';
const ratingStarsWrap = document.getElementById('ratingStars');
const ratingValueEl = document.getElementById('ratingValue');
const ratingVotesEl = document.getElementById('ratingVotes');
const ratingThanksEl = document.getElementById('ratingThanks');
let ratingLocked = false;

function ratingVotesWord(n) {
  const mod10 = n % 10, mod100 = n % 100;
  if (mod10 === 1 && mod100 !== 11) return 'РіРѕР»РѕСЃ';
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return 'РіРѕР»РѕСЃР°';
  return 'РіРѕР»РѕСЃРѕРІ';
}

// РћС‚РІРµС‚ РІРѕСЂРєРµСЂР° РїР°СЂСЃРёРј С‚РµСЂРїРµР»РёРІРѕ: average/avg/score Рё count/votes/total
function parseRatingData(data) {
  if (!data || typeof data !== 'object') return null;
  const rawAvg = data.average !== undefined ? data.average : (data.avg !== undefined ? data.avg : (data.rating !== undefined ? data.rating : data.score));
  const rawCount = data.count !== undefined ? data.count : (data.votes !== undefined ? data.votes : data.total);
  if (rawAvg === undefined && rawCount === undefined) return null;
  return {
    average: rawAvg == null ? null : Math.round(parseFloat(rawAvg) * 10) / 10,
    count: rawCount == null ? 0 : parseInt(rawCount, 10) || 0
  };
}

function renderRatingAverage(data) {
  if (!data) return;
  if (data.count === 0) {
    ratingValueEl.textContent = 'вЂ”';
    ratingVotesEl.textContent = 'РЎС‚Р°РЅСЊС‚Рµ РїРµСЂРІС‹Рј!';
  } else {
    if (data.average != null) {
      ratingValueEl.textContent = data.average;
      ratingValueEl.classList.remove('rating__score--pulse');
      void ratingValueEl.offsetWidth; // РїРµСЂРµР·Р°РїСѓСЃРє Р°РЅРёРјР°С†РёРё РїСЂРё РёР·РјРµРЅРµРЅРёРё
      ratingValueEl.classList.add('rating__score--pulse');
    }
    ratingVotesEl.textContent = '(' + data.count + ' ' + ratingVotesWord(data.count) + ')';
  }
}

function applySelectedStars(value) {
  ratingStarsWrap.querySelectorAll('.rating__star').forEach(function (btn, i) {
    const n = i + 1;
    btn.classList.toggle('is-selected', n <= value);
    if (n === 1 && value === 1) btn.classList.add('rating__star--broken');
  });
}

function setStarPreview(value) {
  ratingStarsWrap.querySelectorAll('.rating__star').forEach(function (btn, i) {
    btn.classList.toggle('is-preview', i + 1 <= value);
  });
}

function clearStarPreview() {
  ratingStarsWrap.querySelectorAll('.rating__star').forEach(function (btn) { btn.classList.remove('is-preview'); });
}

function showRatingThanks(value) {
  ratingThanksEl.hidden = false;
  requestAnimationFrame(function () {
    ratingThanksEl.classList.add('is-visible');
  });
  if (value && value >= 1 && value <= 10) {
    ratingThanksEl.textContent = 'РЎРїР°СЃРёР±Рѕ Р·Р° РІР°С€Сѓ РѕС†РµРЅРєСѓ! Р’С‹ РїРѕСЃС‚Р°РІРёР»Рё ' + value + ' РёР· 10';
  } else {
    ratingThanksEl.textContent = 'РЎРїР°СЃРёР±Рѕ Р·Р° РІР°С€Сѓ РѕС†РµРЅРєСѓ!';
  }
}

async function fetchShopRating() {
  try {
    const response = await fetch(WORKER_URL + 'api/rating');
    if (!response.ok) return null;
    return parseRatingData(await response.json());
  } catch (e) {
    return null;
  }
}

async function submitShopRating(value) {
  const response = await fetch(WORKER_URL + 'api/rate', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ rating: value })
  });
  if (!response.ok) throw new Error('rate failed');
  const data = await response.json().catch(function () { return null; });
  return parseRatingData(data);
}

function buildRatingStars() {
  const starPath = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5l2.83 5.9 6.17.83-4.53 4.3 1.15 6.47L12 16.9l-5.62 3.1 1.15-6.47L3 9.23l6.17-.83L12 2.5z"/></svg>';
  let html = '';
  for (let i = 1; i <= 10; i++) {
    html += '<button class="rating__star" type="button" data-value="' + i + '" aria-label="РћС†РµРЅРёС‚СЊ РЅР° ' + i + ' РёР· 10">' + starPath + '</button>';
  }
  ratingStarsWrap.innerHTML = html;

  ratingStarsWrap.addEventListener('mouseover', function (e) {
    if (ratingLocked) return;
    const star = e.target.closest('.rating__star');
    if (star) setStarPreview(parseInt(star.dataset.value, 10));
  });
  ratingStarsWrap.addEventListener('mouseleave', function () {
    if (ratingLocked) return;
    clearStarPreview();
  });

  ratingStarsWrap.addEventListener('click', async function (e) {
    if (ratingLocked) return;
    const star = e.target.closest('.rating__star');
    if (!star) return;
    const value = parseInt(star.dataset.value, 10);
    ratingLocked = true;
    clearStarPreview();
    applySelectedStars(value);
    ratingStarsWrap.classList.add('is-locked');
    try {
      const updated = await submitShopRating(value);
      localStorage.setItem(RATING_KEY, String(value));
      if (updated) renderRatingAverage(updated); else fetchShopRating().then(renderRatingAverage);
      setTimeout(function () {
        ratingStarsWrap.classList.add('is-fading');
        setTimeout(function () {
          ratingStarsWrap.style.display = 'none';
          showRatingThanks(value);
        }, 500);
      }, 450);
    } catch (err) {
      ratingLocked = false;
      ratingStarsWrap.classList.remove('is-locked');
      ratingStarsWrap.querySelectorAll('.rating__star').forEach(function (btn) {
        btn.classList.remove('is-selected', 'rating__star--broken');
      });
      showToast('РќРµ СѓРґР°Р»РѕСЃСЊ РѕС‚РїСЂР°РІРёС‚СЊ РѕС†РµРЅРєСѓ. РџРѕРїСЂРѕР±СѓР№С‚Рµ РµС‰С‘ СЂР°Р·.', 'error');
    }
  });
}

function initShopRating() {
  if (!ratingStarsWrap) return;
  buildRatingStars();

  // РЈР¶Рµ РіРѕР»РѕСЃРѕРІР°Р» вЂ” Р·РІС‘Р·РґС‹ РЅРµ РїРѕРєР°Р·С‹РІР°РµРј, СЃСЂР°Р·Сѓ Р±Р»Р°РіРѕРґР°СЂРЅРѕСЃС‚СЊ
  const rated = localStorage.getItem(RATING_KEY);
  if (rated) {
    const value = parseInt(rated, 10);
    if (value >= 1 && value <= 10) showRatingThanks(value); else showRatingThanks(null);
    ratingStarsWrap.style.display = 'none';
  }

  fetchShopRating().then(function (data) {
    if (data) renderRatingAverage(data); else ratingValueEl.textContent = 'вЂ”';
  });
}

// =============================================
// ===== РњРћР‘РР›Р¬РќРђРЇ РџРђРќР•Р›Р¬ Р’РљР›РђР”РћРљ =====
// =============================================
function initMobileTabbar() {
  const tabbar = document.querySelector('.mobile-tabbar');
  if (!tabbar) return;
  const buttons = tabbar.querySelectorAll('.mobile-tabbar__btn');

  buttons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      const tab = btn.dataset.tab;
      buttons.forEach(function (b) { b.classList.toggle('is-active', b === btn); });

      if (tab === 'home') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else if (tab === 'catalog') {
        const catalog = document.getElementById('catalog');
        if (catalog) catalog.scrollIntoView({ behavior: 'smooth', block: 'start' });
      } else if (tab === 'cart') {
        openCart();
      } else if (tab === 'tickets') {
        openTicketsModal();
      } else if (tab === 'profile') {
        const userBtn = document.getElementById('userBtn');
        if (userBtn) userBtn.click();
      }
    });
  });
}

function openTicketsModal() {
  const countEl = document.getElementById('ticketsModalCount');
  const noteEl = document.getElementById('ticketsModalNote');
  const actionEl = document.getElementById('ticketsModalAction');
  const loggedIn = !!(currentUser && currentUser.telegram);
  const tickets = loggedIn ? (Number(currentUser.totalTickets) || 0) : 0;

  if (countEl) countEl.textContent = String(tickets);
  if (noteEl) {
    noteEl.textContent = loggedIn
      ? '1 РїРѕРєСѓРїРєР° = 1 Р±РёР»РµС‚. Р§РµРј Р±РѕР»СЊС€Рµ Р±РёР»РµС‚РѕРІ, С‚РµРј РІС‹С€Рµ С€Р°РЅСЃ РІ СЂРѕР·С‹РіСЂС‹С€Рµ.'
      : 'Р’РѕР№РґРё РІ РїСЂРѕС„РёР»СЊ, С‡С‚РѕР±С‹ РІРёРґРµС‚СЊ СЃРІРѕР№ Р±Р°Р»Р°РЅСЃ Р±РёР»РµС‚РёРєРѕРІ.';
  }
  if (actionEl) actionEl.textContent = loggedIn ? 'РћС‚РєСЂС‹С‚СЊ РїСЂРѕС„РёР»СЊ' : 'Р’РѕР№С‚Рё РІ РїСЂРѕС„РёР»СЊ';

  ticketsModalCtrl.openFn();
}


function initBonusCarousel() {
  const viewport = document.getElementById('bonusCarousel');
  if (!viewport) return;
  const track = viewport.querySelector('.tickets-promo__track');
  const slides = Array.from(viewport.querySelectorAll('.tickets-promo__slide'));
  const dots = Array.from(document.querySelectorAll('[data-bonus-dot]'));
  const hint = viewport.closest('.tickets-promo__shell')?.querySelector('.tickets-promo__swipe-hint');
  if (!track || slides.length === 0) return;

  const getIndex = () => {
    const w = viewport.clientWidth || 1;
    return Math.max(0, Math.min(slides.length - 1, Math.round(viewport.scrollLeft / w)));
  };
  const setDots = (i) => dots.forEach((d, idx) => d.classList.toggle('is-active', idx === i));
  const goTo = (i) => {
    const clamped = Math.max(0, Math.min(slides.length - 1, i));
    viewport.scrollTo({ left: clamped * viewport.clientWidth, behavior: 'smooth' });
    setDots(clamped);
  };

  dots.forEach((dot) => dot.addEventListener('click', () => goTo(parseInt(dot.dataset.bonusDot, 10) || 0)));

  let raf = 0;
  viewport.addEventListener('scroll', () => {
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(() => setDots(getIndex()));
  }, { passive: true });
  window.addEventListener('resize', () => {
    const i = getIndex();
    viewport.scrollLeft = i * viewport.clientWidth;
    setDots(i);
  });

  if (hint) {
    const hideHint = () => hint.classList.add('is-hidden');
    window.setTimeout(hideHint, 3000);
    viewport.addEventListener('scroll', hideHint, { passive: true, once: true });
    viewport.addEventListener('pointerdown', hideHint, { once: true });
    viewport.addEventListener('touchstart', hideHint, { passive: true, once: true });
  }

  setDots(0);
}
function initHomeCategoryCards() {
  const cards = document.querySelectorAll('.home-cat-card[data-category]');
  if (!cards.length) return;

  function syncHomeCats(cat) {
    cards.forEach(function (card) {
      card.classList.toggle('is-active', card.dataset.category === cat);
    });
  }

  cards.forEach(function (card) {
    card.addEventListener('click', function () {
      const cat = card.dataset.category;
      if (cat) {
        switchCategory(cat);
        syncHomeCats(cat);
        const catalog = document.getElementById('catalog');
        if (catalog) catalog.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  syncHomeCats(currentCategory);
}

// =============================================
// ===== Р—РђРџРЈРЎРљ =====
// =============================================
function scheduleIdle(callback, timeout) {
  if ('requestIdleCallback' in window) {
    requestIdleCallback(callback, { timeout: timeout || 2000 });
  } else {
    setTimeout(callback, Math.min(timeout || 1200, 1500));
  }
}

initAgeGate();
initScrollReveal();
initScrollToTop();
initMobileTabbar();
initHomeCategoryCards();
  initBonusCarousel();
checkReferral();
initProfile();
loadFavoritesFromStorage();
loadCartFromStorage(false);
loadProducts();
scheduleIdle(initShopRating, 1500);
scheduleIdle(checkAnnouncement, 2500);
