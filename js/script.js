// =============================================
// ===== КОНФИГУРАЦИЯ =====
// =============================================
const WORKER_URL = 'https://torgovchik-bot.ernest-chanel.workers.dev/';
const RECENTLY_VIEWED_KEY = 'torgovchik_recently_viewed';
const RECENTLY_VIEWED_MAX = 12;
const PROMO_KEY = 'torgovchik_promo';
const USER_CACHE_KEY = 'torgovchik_user_cache';

// =============================================
// ===== ДОСТУПНЫЕ АВАТАРКИ =====
// =============================================
const AVATARS = Array.from({ length: 20 }, (_, index) => ({
    id: index + 1,
    image: 'assets/avatars/' + (index + 1) + '-hd.png',
    mobile: 'assets/avatars/' + (index + 1) + '-mobile.png'
}));

const DEFAULT_AVATAR_ID = 6;

// =============================================
// ===== ШАПКИ ПРОФИЛЯ (чистый CSS, без картинок) =====
// skin — класс из modal.css (секция «CSS-ШАПКИ ПРОФИЛЯ»),
// вешается и на шапку профиля, и на превью в сетке выбора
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
// ===== ФРАЗЫ НА ЛОГОТИПЕ =====
// =============================================
const LOGO_PHRASES = [
    'Твой под уже скучает 👀',
    'Жижа сама себя не купит...',
    'Пара затяжек — и мир ярче',
    'Ты зашёл — уже победа',
    'Псс, есть кое-что новенькое',
    'Скучал? А мы тут',
    'Вкус дня ещё не пробовал',
    'Один клик — и база пополнена',
    'Мы знали, что ты вернёшься',
    'Тут пахнет чем-то вкусным',
    'Хочешь сладкий? Кислый? Есть оба',
    'Не каждый день такой вкус',
    'Зимний коктейль уже в наличии',
    'Лучший вкус — тот, что уже в корзине',
    'Твоя жижа пишет, что скучает',
    'Осторожно: захочется ещё',
    'Держи руку подальше от кнопки 😏',
    'Свежий разлив только что завезли'
];

// =============================================
// ===== SVG-ИКОНКИ (Lucide, stroke=currentColor) =====
// =============================================
// Используются в тостах, подтверждениях, статусах заказов и пустых состояниях.
// Атрибуты базовые, aria-hidden не нужен — иконки декоративные внутри role="status" и т.п.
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
// ===== ГЛОБАЛЬНЫЕ ПЕРЕМЕННЫЕ =====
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
let catalogSearchQuery = '';
let catalogSearchTimer = null;
let orderIdempotencyKey = null;

let retryTimer = null;
let retryInterval = null;
let retryCountdown = 0;
let retryAttempts = 0;
let productsLoadPromise = null;

const NY_LIGHTS_KEY = 'torgovchik_ny_lights';
const NY_GIFTS_KEY = 'torgovchik_ny_gifts';
const NY_GIFTS_DONE_KEY = 'torgovchik_ny_gifts_done';
const NY_GIFT_TOTAL = 5;

// =============================================
// ===== УНИВЕРСАЛЬНЫЕ ФУНКЦИИ ДЛЯ МОДАЛОК =====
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
  const anyOpen = document.querySelector(OPEN_MODAL_SELECTOR);
  if (!anyOpen) {
    document.body.style.overflow = '';
    if (window.__torgovchikSnow) window.__torgovchikSnow.resume();
  }
}

// =============================================
// ===== 18+ ВРАТА =====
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
    deny.setAttribute('tabindex', '-1');
    deny.focus();
  });
}

// =============================================
// ===== КНОПКА "НАВЕРХ" =====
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
// ===== CONFIRM-МОДАЛКА =====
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
    titleEl.textContent = options.title || 'Подтвердите действие';
    textEl.textContent = options.text || '';
    okBtn.textContent = options.okText || 'Подтвердить';
    cancelBtn.textContent = options.cancelText || 'Отмена';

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
    // Esc закрывает, Tab циркулирует внутри модалки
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
// ===== УТИЛИТЫ МОДАЛОК (для setupModal) =====
// =============================================
const OPEN_MODAL_SELECTOR = '.login-modal.open, .profile-modal.open, .avatar-modal.open, .banner-modal.open, .order-modal.open, .announcement-modal.open, .favorites-modal.open, .confirm-modal.open, .changelog-modal.open, .age-gate-modal.open, .badge-modal.open, .settings-modal.open, .tickets-modal.open, .search-modal.open, .search-modal.show';

function isTopmostOpenModal(modal) {
  const open = Array.from(document.querySelectorAll(OPEN_MODAL_SELECTOR))
    .filter(el => el.classList.contains('open') || el.classList.contains('show'));
  if (open.length <= 1) return true;
  const z = el => parseInt(getComputedStyle(el).zIndex, 10) || 0;
  const max = Math.max(...open.map(z));
  const top = open.filter(el => z(el) === max);
  return top.includes(modal) && top[top.length - 1] === modal;
}

function updateBodyOverflow() {
  const anyOpen = document.querySelector(OPEN_MODAL_SELECTOR);
  document.body.style.overflow = anyOpen ? 'hidden' : '';
}

// Поиск фокусируемых элементов внутри модалки (используется setupModal и showConfirm)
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

  const onKeydown = (e) => {
    if (!modal.classList.contains('open') && !modal.classList.contains('show')) return;
    if (!isTopmostOpenModal(modal)) return;
    // Возрастные ворота нельзя закрыть по Esc/клику вне окна (юридическое требование)
    if (dismissible && e.key === 'Escape') { e.preventDefault(); closeFn(); return; }

    if (e.key === 'Tab') {
      const focusable = getModalFocusable(modal);
      if (focusable.length === 0) { e.preventDefault(); modal.focus(); return; }
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement;

      if (e.shiftKey && (active === first || !modal.contains(active))) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && (active === last || !modal.contains(active))) { e.preventDefault(); first.focus(); }
    }
  };

  modal.addEventListener('keydown', onKeydown);
  document.addEventListener('keydown', onKeydown);
  modal.setAttribute('tabindex', '-1');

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
// ===== ТОСТЫ =====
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
  // textContent — message может содержать текст ошибки с сервера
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
// ===== ЗАГРУЗКА ТОВАРОВ И ПРОМОКОДОВ =====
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
      <h3>Не удалось загрузить каталог</h3>
      <p>Проверьте интернет-соединение</p>
      <button class="btn btn-primary" onclick="manualRetry()" style="margin-top:20px;">Повторить</button>
      <p class="catalog-retry-notice" id="retryNotice" style="display:none;">
        Следующая попытка через <span class="catalog-retry-notice__count" id="retryCountdown">5</span> сек...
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

  // Интервал только для отсчёта на экране; единственный реальный вызов — по таймеру ниже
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
    // Оставляем закэшированные данные, если сеть недоступна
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

  // Промокоды и статистика не должны блокировать показ каталога.
  loadPromocodes();
  loadProductStats();

  productsLoadPromise = (async () => {
    try {
      const response = await fetch(WORKER_URL + 'products');
      if (!response.ok) throw new Error('Ошибка загрузки товаров');

      const data = await response.json();
      if (!Array.isArray(data)) throw new Error('Некорректный ответ сервера');

      products = data;
      retryAttempts = 0;
      Utils.writeCache(Utils.CACHE_KEYS.products, products);
      renderCatalogFromProducts();

    } catch (error) {
      console.error('Ошибка загрузки товаров:', error);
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
    console.error('Ошибка загрузки промокодов:', error);
  }
}

// Восстановление промокода между сессиями: код хранится в localStorage,
// скидка заново сверяется со списком с сервера (удалили/изменили — сбросится)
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
      promoMessage.textContent = `Промокод "${promo.code}" применён! Скидка ${discountPercent}%`;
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
// ===== РЕФЕРАЛЬНАЯ СИСТЕМА =====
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
// ===== НЕДАВНО ПРОСМОТРЕННЫЕ =====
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
      ${Utils.createProductImage(p.image, p.name, 'recently-viewed__image', { loading: 'lazy', decoding: 'async' })}
      <div class="recently-viewed__name">${Utils.escapeHtml(p.name)}</div>
      <div class="recently-viewed__brand">${Utils.escapeHtml(p.brand)}</div>
      <div class="recently-viewed__price">${Utils.escapeHtml(p.price)} BYN</div>
    </a>
  `).join('');
}

// =============================================
// ===== ИЗБРАННОЕ =====
// =============================================
function loadFavoritesFromStorage() {
  try {
    const saved = localStorage.getItem('torgovchik_favorites');
    if (saved) {
      favorites = JSON.parse(saved);
      if (!Array.isArray(favorites)) favorites = [];
    }
  } catch (e) {
    console.error('Ошибка загрузки избранного:', e);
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
    showToast(`${product ? product.name : 'Товар'} добавлен в избранное ❄️`, 'success');
  } else {
    showToast(`${product ? product.name : 'Товар'} убран из избранного`, 'info');
  }
}

function updateFavoritesUI() {
  const countEl = document.getElementById('favoritesCount');
  if (countEl) countEl.textContent = favorites.length;

  const toggleBtn = document.getElementById('favoritesToggle');
  if (toggleBtn) {
    const icon = toggleBtn.querySelector('.favorites-icon');
    if (icon) icon.innerHTML = favorites.length > 0 ? '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="2"><line x1="12" x2="12" y1="2" y2="22"/><line x1="2" x2="22" y1="12" y2="12"/><path d="m20 16-4-4 4-4"/><path d="m4 8 4 4-4 4"/><path d="m16 4-4 4-4-4"/><path d="m8 20 4-4 4 4"/></svg>' : '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" x2="12" y1="2" y2="22"/><line x1="2" x2="22" y1="12" y2="12"/><path d="m20 16-4-4 4-4"/><path d="m4 8 4 4-4 4"/><path d="m16 4-4 4-4-4"/><path d="m8 20 4-4 4 4"/></svg>';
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
      heart.innerHTML = active ? '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="2"><line x1="12" x2="12" y1="2" y2="22"/><line x1="2" x2="22" y1="12" y2="12"/><path d="m20 16-4-4 4-4"/><path d="m4 8 4 4-4 4"/><path d="m16 4-4 4-4-4"/><path d="m8 20 4-4 4 4"/></svg>' : '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" x2="12" y1="2" y2="22"/><line x1="2" x2="22" y1="12" y2="12"/><path d="m20 16-4-4 4-4"/><path d="m4 8 4 4-4 4"/><path d="m16 4-4 4-4-4"/><path d="m8 20 4-4 4 4"/></svg>';
      heart.setAttribute('aria-label', active ? 'Убрать из избранного' : 'Добавить в избранное');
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
        <div class="favorites-empty__title" style="font-family:'Bitter', serif; font-size:20px; margin-bottom:8px;">Пока ничего нет</div>
        <div class="favorites-empty__text" style="color:var(--text-secondary); margin-bottom:20px;">Добавляйте товары снежинкой — они появятся здесь</div>
        <button class="btn btn-primary favorites-empty__btn" id="favoritesGoCatalog">В каталог</button>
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
      <button class="favorites-card__fav" data-id="${Utils.escapeHtml(p.id)}" aria-label="Убрать из избранного" aria-pressed="true"><svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="2"><line x1="12" x2="12" y1="2" y2="22"/><line x1="2" x2="22" y1="12" y2="12"/><path d="m20 16-4-4 4-4"/><path d="m4 8 4 4-4 4"/><path d="m16 4-4 4-4-4"/><path d="m8 20 4-4 4 4"/></svg></button>
      <a href="product.html?id=${encodeURIComponent(String(p.id))}" class="favorites-card__link" style="text-decoration:none; color:inherit; display:flex; flex-direction:column; flex:1;">
        ${Utils.createProductImage(p.image, p.name, 'favorites-card__image', { loading: 'lazy', decoding: 'async' })}
        <div class="favorites-card__name">${Utils.escapeHtml(p.name)}</div>
        <div class="favorites-card__brand">${Utils.escapeHtml(p.brand)}</div>
        <div class="favorites-card__price">${Utils.escapeHtml(p.price)} BYN</div>
      </a>
      <button class="favorites-card__btn" data-id="${Utils.escapeHtml(p.id)}">В корзину</button>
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
// ===== ОБЪЯВЛЕНИЕ =====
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
// ===== ПРОФИЛЬ =====
// =============================================
// ===== СНАПШОТ ПОЛЬЗОВАТЕЛЯ (анти-FOUC) =====
// Мини-кэш для мгновенной отрисовки кнопки профиля до первого кадра:
// его читает inline-скрипт в <head> и сразу после хедера (index/product).
// Обновляется при каждом updateProfileUI, чистится при выходе.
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
  } catch (e) { /* приватный режим / переполнение — не критично */ }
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
  } catch (e) { /* битый кэш — профиль загрузится с сервера */ }
}

async function loadUserProfile(telegram, options) {
  const silent = !!(options && options.silent);
  if (profileLoadPromise && profileLoadTelegram === telegram) return profileLoadPromise;

  profileLoadTelegram = telegram;
  profileLoadPromise = (async () => {
    try {
      const response = await fetch(WORKER_URL + 'user/' + encodeURIComponent(telegram));
      if (!response.ok) throw new Error('Ошибка загрузки профиля');
      const data = await response.json();
      currentUser = data;
      profileLoadedAt = Date.now();
      updateProfileUI();
      return data;
    } catch (error) {
      console.error('Ошибка загрузки профиля:', error);
      if (!silent) showToast('Не удалось загрузить профиль', 'error');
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
    const picture = document.createElement('picture');
    const source = document.createElement('source');
    source.media = '(max-width: 768px)';
    source.srcset = avatar.mobile;
    const img = document.createElement('img');
    img.src = avatar.image;
    img.alt = 'avatar';
    img.dataset.avatarId = String(avatarId);
    img.decoding = 'async';
    img.style.cssText = 'width:100%; height:100%; object-fit:cover; display:block; border-radius:50%;';
    picture.appendChild(source);
    picture.appendChild(img);
    el.appendChild(picture);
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
    title: 'Создатель сайта',
    description: 'Этот значок вручён за разработку и поддержку сайта Torgovchik.'
  },
  'donitssa': {
    id: 'pepsi',
    tone: 'blue',
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 2h4v3l1 2v12a2 2 0 0 1-2 2h-2a2 2 0 0 1-2-2V7l1-2V2Z"/><path d="M10 2h4"/><path d="M9 11h6"/><path d="M9 15h6"/></svg>',
    title: 'Любитель Pepsi',
    description: 'Официальный фанат Pepsi на этом сайте. Всегда выбирает только её!'
  },
  'Txqqle': {
    id: 'boss',
    tone: 'silver',
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><path d="M3 12h18"/><path d="M10 12v2h4v-2"/></svg>',
    title: 'Босс',
    description: 'Главный по товарам и продажам. Управляет всем ассортиментом магазина.'
  },
  'gamer': {
    id: 'gamer',
    tone: 'ice',
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 12h4m-2-2v4m8-4h.01M16 16h.01"/><rect x="2" y="6" width="20" height="12" rx="2"/></svg>',
    title: 'Игроман',
    description: 'Набрал 50 очков в игре Flappy Slush!'
  }
};

const NY_HUNTER_BADGE = {
  id: 'ny_gift_hunter',
  tone: 'gold',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="8" width="18" height="13" rx="2"/><path d="M12 8v13"/><path d="M3 12h18"/><path d="M12 8H7.5a2.5 2.5 0 1 1 0-5C10 3 12 8 12 8Z"/><path d="M12 8h4.5a2.5 2.5 0 1 0 0-5C14 3 12 8 12 8Z"/></svg>',
  title: 'Охотник за подарками',
  description: 'Нашёл все 5 новогодних подарков, спрятанных на сайте!'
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
  try {
    if (localStorage.getItem(NY_GIFTS_DONE_KEY) === '1' && !ownedIds.has(NY_HUNTER_BADGE.id)) {
      badges.push(NY_HUNTER_BADGE);
      ownedIds.add(NY_HUNTER_BADGE.id);
    }
  } catch (e) {}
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
  // Запоминаем кнопку-значок как точку возврата фокуса после закрытия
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

function getProfileRegYear(user, orders) {
  if (user) {
    const raw = user.createdAt || user.created_at || user.registeredAt || user.registered_at ||
      user.registrationDate || user.registered || user.joinedAt || user.created;
    if (raw != null && raw !== '') {
      if (typeof raw === 'number' && raw >= 1900 && raw <= 3000) return raw;
      const parsed = new Date(raw);
      if (!isNaN(parsed.getTime())) return parsed.getFullYear();
    }
  }
  const list = Array.isArray(orders) ? orders : [];
  const dates = list
    .map(order => new Date(order && order.date))
    .filter(date => !isNaN(date.getTime()))
    .sort((a, b) => a - b);
  if (dates.length) return dates[0].getFullYear();
  return new Date().getFullYear();
}


function getLoyaltyInfo(spent) {
  const s = Number(spent) || 0;
  if (s >= 150) return { name: 'Gold', key: 'gold', min: 150, next: null, nextName: null };
  if (s >= 50) return { name: 'Silver', key: 'silver', min: 50, next: 150, nextName: 'Gold' };
  return { name: 'Bronze', key: 'bronze', min: 0, next: 50, nextName: 'Silver' };
}

function renderLoyalty(spent) {
  const info = getLoyaltyInfo(spent);
  const badge = document.getElementById('profileLoyaltyBadge');
  const fill = document.getElementById('profileLoyaltyFill');
  const text = document.getElementById('profileLoyaltyText');
  const hint = document.getElementById('profileLoyaltyHint');
  if (badge) {
    badge.textContent = info.name;
    badge.className = 'loyalty-badge loyalty-badge--' + info.key;
  }
  let pct = 100;
  let hintText = 'Максимальный уровень достигнут';
  if (info.next !== null) {
    const range = info.next - info.min;
    pct = Math.max(0, Math.min(100, ((spent - info.min) / range) * 100));
    const left = Math.max(0, info.next - spent);
    hintText = 'До ' + info.nextName + ': ' + Utils.formatPrice(left) + ' BYN';
  }
  if (fill) fill.style.width = pct + '%';
  if (text) text.textContent = info.next ? (Utils.formatPrice(spent) + ' / ' + Utils.formatPrice(info.next) + ' BYN') : (Utils.formatPrice(spent) + ' BYN');
  if (hint) hint.textContent = hintText;

  try {
    const seen = localStorage.getItem('torgovchik_level_seen') || 'bronze';
    const rank = { bronze: 0, silver: 1, gold: 2 };
    if ((rank[info.key] || 0) > (rank[seen] || 0)) {
      localStorage.setItem('torgovchik_level_seen', info.key);
      showToast('Поздравляем! Вы достигли уровня ' + info.name, 'success');
    } else if (!(seen in rank)) {
      localStorage.setItem('torgovchik_level_seen', info.key);
    }
  } catch (e) {}
}
function renderProfileOrdersSummary(orders) {
  const summary = document.getElementById('profileOrdersSummary');
  if (!summary) return;

  const list = Array.isArray(orders) ? orders : [];
  const counts = { approved: 0, pending: 0, rejected: 0 };
  list.forEach(order => { counts[getOrderStatus(order)] += 1; });

  if (!list.length) {
    summary.innerHTML = '';
    summary.setAttribute('aria-label', 'Заказов пока нет');
    return;
  }

  const labels = { approved: 'Одобрено', pending: 'Ожидает', rejected: 'Отклонено' };
  summary.innerHTML = ['approved', 'pending', 'rejected'].map(key => `
    <span class="orders-summary__item orders-summary__item--${key}">
      <span class="orders-summary__led" aria-hidden="true"></span>
      <span>${labels[key]}</span>
      <strong>${counts[key]}</strong>
    </span>
  `).join('');
  summary.setAttribute('aria-label', `Заказов: ${list.length}. Одобрено: ${counts.approved}, ожидает: ${counts.pending}, отклонено: ${counts.rejected}`);
}

let profileOrdersRenderList = [];

function repeatOrder(orderIndex) {
  const order = profileOrdersRenderList[orderIndex];
  if (!order || !Array.isArray(order.items) || order.items.length === 0) {
    showToast('Не удалось повторить заказ', 'error');
    return;
  }

  let added = 0;
  let missing = 0;

  order.items.forEach(item => {
    const id = Number(item.id);
    const qty = Math.max(1, parseInt(item.quantity, 10) || 1);
    const product = products.find(p => p.id === id);
    if (!product) {
      missing++;
      return;
    }
    const existing = cart.find(c => c.id === id);
    if (existing) existing.quantity += qty;
    else cart.push({ ...product, quantity: qty });
    added += qty;
  });

  if (added > 0) {
    saveCartToStorage();
    updateCartUI();
    showToast('Заказ добавлен в корзину 🎁', 'success');
  }

  if (missing > 0) {
    showToast('Некоторые товары недоступны', 'info');
  }

  if (added === 0 && missing === 0) {
    showToast('Не удалось повторить заказ', 'error');
  }
}

function renderProfileOrders(orders) {
  const ordersDiv = document.getElementById('profileOrders');
  if (!ordersDiv) return;

  profileOrdersDirty = false;
  const list = Array.isArray(orders) ? orders : [];

  if (currentUser && currentUser._partial && list.length === 0) {
    ordersDiv.innerHTML = `<div class="orders-empty" style="text-align:center; padding:20px; color:var(--text-muted);"><div class="orders-empty__title">Загружаем заказы…</div></div>`;
    return;
  }

  if (list.length > 0) {
    let html = '';
    profileOrdersRenderList = list.slice().reverse();
    profileOrdersRenderList.forEach((order, index) => {
      const status = getOrderStatus(order);
      const statusLabel = status === 'approved' ? 'Одобрен' : (status === 'rejected' ? 'Отклонён' : 'Ожидает');
      const orderDate = new Date(order.date);
      const date = isNaN(orderDate.getTime())
        ? '—'
        : orderDate.toLocaleDateString('ru-RU', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' });
      const total = Number(order.total) || 0;
      const orderTickets = Number(order.tickets) || 0;
      const canRepeat = Array.isArray(order.items) && order.items.length > 0;
      html += `
        <div class="profile-order-row profile-order-row--${status}">
          <div class="profile-order-row__main">
            <span class="profile-order-row__id">Заказ #${order.id ? Utils.escapeHtml(String(order.id).slice(-6)) : '—'}</span>
            <span class="profile-order-row__meta">
              <span>${date}</span>
              ${orderTickets ? `<span class="profile-order-row__tickets">${UI_ICONS.ticket(11)} ${orderTickets} бил.</span>` : ''}
            </span>
          </div>
          <div class="profile-order-row__aside">
            <span class="profile-order-row__total">${Utils.formatPrice(total)} BYN</span>
            <span class="profile-order-row__status profile-order-row__status--${status}">
              <span class="profile-order-row__led" aria-hidden="true"></span>${statusLabel}
            </span>
            ${canRepeat ? `<button class="profile-order-row__repeat" type="button" data-repeat-order="${index}" aria-label="Повторить заказ">Повторить</button>` : ''}
          </div>
        </div>
      `;
    });
    ordersDiv.innerHTML = html;
    ordersDiv.querySelectorAll('[data-repeat-order]').forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.getAttribute('data-repeat-order'));
        repeatOrder(idx);
      });
    });
  } else {
    profileOrdersRenderList = [];
    ordersDiv.innerHTML = `<div class="orders-empty" style="text-align:center; padding:20px; color:var(--text-muted);"><div class="orders-empty__icon" style="color:var(--text-muted); margin-bottom:10px;">${UI_ICONS.package(32)}</div><div class="orders-empty__title">Пока здесь пусто</div></div>`;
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
    const totalSpentEl = document.getElementById('profileTotalSpent');
    const approvedSpent = orders.filter(order => order && order.approved === true).reduce((sum, order) => sum + (Number(order.total) || 0), 0);
    if (totalSpentEl) totalSpentEl.textContent = Utils.formatPrice(approvedSpent);
    const regYearEl = document.getElementById('profileRegYear');
    if (regYearEl) regYearEl.textContent = String(getProfileRegYear(currentUser, orders));
    renderLoyalty(approvedSpent);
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
            <span class="profile-ticket__season">Зима 2026 · Новый год</span>
            <span class="profile-ticket__serial">${profileSerial}</span>
            <span class="profile-ticket__stub-label">Pass</span>
          </div>
          <div class="profile-ticket__body">
            <div class="profile-ticket__head">
              <span class="profile-ticket__title">Пригласительный билет</span>
              <span class="profile-ticket__count">${UI_ICONS.users(12)} ${referralCount}</span>
            </div>
            <div class="profile-ticket__link-row">
              <span class="profile-ticket__link" title="${Utils.escapeHtml(referralLink)}">${Utils.escapeHtml(referralLink)}</span>
              <button class="profile-ticket__copy" id="copyReferralBtn" type="button">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>
                <span class="profile-ticket__copy-text">Копировать</span>
              </button>
            </div>
            <p class="profile-ticket__hint">Приглашено: <strong>${referralCount}</strong> человек</p>
          </div>
        </div>
      `;

      const copyBtn = document.getElementById('copyReferralBtn');
      if (copyBtn) {
        copyBtn.addEventListener('click', function() {
          navigator.clipboard.writeText(referralLink).then(() => {
            const copyText = this.querySelector('.profile-ticket__copy-text');
            if (copyText) copyText.textContent = 'Скопировано';
            this.classList.add('copied');
            showToast('Реферальная ссылка скопирована!', 'success');
            setTimeout(() => {
              if (copyText) copyText.textContent = 'Копировать';
              this.classList.remove('copied');
            }, 2000);
          }).catch(() => showToast('Не удалось скопировать', 'error'));
        });
      }
    }

    profileOrdersDirty = true;
    const profileModal = document.getElementById('profileModal');
    if (profileModal && profileModal.classList.contains('open')) {
      renderProfileOrders(orders);
    }
  } else {
    userBtn.innerHTML = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="vertical-align: -3px; margin-right: 6px;"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg> Войти`;
    document.getElementById('profileName').textContent = 'Пользователь';
    document.getElementById('profileTickets').textContent = '0';
    document.getElementById('profileOrdersCount').textContent = '0';
    const totalSpentEl = document.getElementById('profileTotalSpent');
    if (totalSpentEl) totalSpentEl.textContent = Utils.formatPrice(0);
    const regYearEl = document.getElementById('profileRegYear');
    if (regYearEl) regYearEl.textContent = String(new Date().getFullYear());
    profileOrdersDirty = false;
    renderProfileOrdersSummary([]);
    applyAvatar(document.getElementById('profileAvatar'), null, null);
    const profileBanner = document.getElementById('profileHeader');
    if (profileBanner) profileBanner.classList.remove(...BANNER_SKINS);
    const ordersDiv = document.getElementById('profileOrders');
    if (ordersDiv) ordersDiv.innerHTML = `<div class="orders-empty" style="text-align:center; padding:20px; color:var(--text-muted);"><div class="orders-empty__icon" style="color:var(--text-muted); margin-bottom:10px;">${UI_ICONS.package(32)}</div><div class="orders-empty__title">Пока здесь пусто</div></div>`;
    const referralDiv = document.getElementById('profileReferral');
    if (referralDiv) referralDiv.innerHTML = '';
  }
}

// =============================================
// ===== АВАТАРКА =====
// =============================================
function openAvatarModal() {
  pendingAvatarId = (currentUser && currentUser.avatar) ? currentUser.avatar : DEFAULT_AVATAR_ID;
  renderAvatarGrid();
  showModal(document.getElementById('avatarModal'));
}

function renderAvatarGrid() {
  const grid = document.getElementById('avatarGrid');
  grid.innerHTML = AVATARS.map(a => `
    <div class="avatar-item ${pendingAvatarId === a.id ? 'active' : ''}" data-avatar-id="${a.id}" title="Аватарка ${a.id}" role="button" tabindex="0" aria-label="Аватарка ${a.id}" aria-pressed="${pendingAvatarId === a.id ? 'true' : 'false'}">
      <picture><source media="(max-width: 768px)" srcset="${a.mobile}"><img src="${a.image}" alt="Аватарка ${a.id}" style="width:100%; height:100%; object-fit:cover; border-radius:50%;" loading="lazy"></picture>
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
  if (!currentUser || !currentUser.telegram) return showToast('Войдите в профиль', 'error');
  if (!pendingAvatarId) return showToast('Выберите аватарку', 'error');
  const saveBtn = document.getElementById('avatarSaveBtn');
  saveBtn.disabled = true; saveBtn.textContent = 'Сохранение...';
  try {
    const response = await fetch(WORKER_URL + 'update-avatar', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ telegram: currentUser.telegram, avatar: pendingAvatarId })
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || 'Ошибка сохранения');
    currentUser.avatar = pendingAvatarId;
    updateProfileUI(); avatarModalCtrl.closeFn();
    showToast('Аватарка обновлена!', 'success');
  } catch (err) {
    showToast(`${err.message}`, 'error');
  } finally {
    saveBtn.disabled = false; saveBtn.textContent = 'Сохранить';
  }
}

// =============================================
// ===== ШАПКА =====
// =============================================
function openBannerModal() {
  pendingBannerId = (currentUser && currentUser.banner) ? currentUser.banner : null;
  renderBannerGrid();
  showModal(document.getElementById('bannerModal'));
}

function renderBannerGrid() {
  const grid = document.getElementById('bannerGrid');
  grid.innerHTML = BANNERS.map(b => `
    <div class="banner-item ${b.skin} ${pendingBannerId === b.id ? 'active' : ''}" data-banner-id="${b.id}" title="Шапка «${b.name}»" role="button" tabindex="0" aria-label="Шапка «${b.name}»" aria-pressed="${pendingBannerId === b.id ? 'true' : 'false'}">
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
  if (!currentUser || !currentUser.telegram) return showToast('Войдите в профиль', 'error');
  const saveBtn = document.getElementById('bannerSaveBtn');
  saveBtn.disabled = true; saveBtn.textContent = 'Сохранение...';
  try {
    const response = await fetch(WORKER_URL + 'update-banner', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ telegram: currentUser.telegram, banner: pendingBannerId })
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || 'Ошибка сохранения');
    currentUser.banner = pendingBannerId;
    updateProfileUI(); bannerModalCtrl.closeFn();
    showToast(pendingBannerId ? 'Шапка обновлена!' : 'Шапка убрана', 'success');
  } catch (err) {
    showToast(`${err.message}`, 'error');
  } finally {
    saveBtn.disabled = false; saveBtn.textContent = 'Сохранить';
  }
}

function removeBanner() {
  pendingBannerId = null;
  document.querySelectorAll('.banner-item').forEach(o => { o.classList.remove('active'); o.setAttribute('aria-pressed', 'false'); });
}

// =============================================
// ===== АВТОРИЗАЦИЯ =====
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
    title.textContent = 'Создать аккаунт';
    subtitle.textContent = 'Зарегистрируйтесь, чтобы получать билетики';
    submitText.textContent = 'Зарегистрироваться';
    if (forgot) forgot.style.display = 'none';
    passwordInput.setAttribute('autocomplete', 'new-password');
    if (consentWrap) consentWrap.style.display = 'block';
  } else {
    title.textContent = 'С возвращением';
    subtitle.textContent = 'Войдите, чтобы продолжить покупки';
    submitText.textContent = 'Войти';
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
  if (!password) return showFieldError('loginPassword', 'passwordError', 'Введите пароль');

  const submitBtn = document.getElementById('authSubmitBtn');
  submitBtn.disabled = true;

  try {
    const response = await fetch(WORKER_URL + 'login', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ telegram: username, password })
    });
    const data = await response.json();

    if (!response.ok) {
      const errMsg = data.error || 'Ошибка входа';
      if (errMsg.toLowerCase().includes('не найден')) showFieldError('loginInput', 'usernameError', 'Пользователь не найден');
      else if (errMsg.toLowerCase().includes('пароль')) showFieldError('loginPassword', 'passwordError', 'Неверный пароль');
      else showFieldError('loginPassword', 'passwordError', errMsg);
      return;
    }

    localStorage.setItem('user_telegram', username);
    currentUser = data;
    profileLoadedAt = Date.now();
    updateProfileUI();
    loginModalCtrl.closeFn();
    showToast(`Добро пожаловать, ${username}! ❄️`, 'success');
    resetAuthForm();
  } catch (err) {
    showFieldError('loginPassword', 'passwordError', err.message || 'Ошибка сети');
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
      err.textContent = 'Необходимо согласие на обработку данных';
      err.classList.add('visible');
    }
    return;
  }

  const input = document.getElementById('loginInput');
  const username = Utils.normalizeTelegramUsername(document.getElementById('loginInput').value);
  const password = document.getElementById('loginPassword').value.trim();
  const userErr = Utils.validateTelegramUsername(username);

  if (userErr) return showFieldError('loginInput', 'usernameError', userErr);
  if (!password) return showFieldError('loginPassword', 'passwordError', 'Введите пароль');
  if (password.length < 4) return showFieldError('loginPassword', 'passwordError', 'Пароль должен содержать минимум 4 символа');

  const submitBtn = document.getElementById('authSubmitBtn');
  submitBtn.disabled = true;

  try {
    const response = await fetch(WORKER_URL + 'register', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ telegram: username, password, ref: referralCode || null })
    });
    const data = await response.json();

    if (!response.ok) {
      const errMsg = data.error || 'Ошибка регистрации';
      if (errMsg.toLowerCase().includes('существует')) showFieldError('loginInput', 'usernameError', 'Такой пользователь уже существует');
      else showFieldError('loginInput', 'usernameError', errMsg);
      return;
    }

    showToast('Регистрация успешна! Теперь войдите.', 'success');
    localStorage.removeItem('referralCode');
    await login();
  } catch (err) {
    showFieldError('loginPassword', 'passwordError', err.message || 'Ошибка сети');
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
// ===== КОРЗИНА =====
// =============================================
const cartCount = document.getElementById('cartCount');
const cartPanel = document.getElementById('cartPanel');
const cartItems = document.getElementById('cartItems');
const cartTotal = document.getElementById('cartTotal');
const overlay = document.getElementById('overlay');

// syncWithProducts=true: подменить цены товаров свежими данными каталога
// (вызывается после загрузки products). false: только восстановить корзину для бейджа.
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
    console.error('Ошибка загрузки корзины:', e);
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
  img.referrerPolicy = 'no-referrer';
  img.crossOrigin = 'anonymous';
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
  if (window.__torgovchikSnow && window.__torgovchikSnow.burst) window.__torgovchikSnow.burst(2500, 2.2);

  if (event) {
    const btn = event.currentTarget || event.target;
    flyToCart(btn, product.image);

    if (btn && btn.tagName === 'BUTTON') {
      if (!btn.dataset.originalCartText) btn.dataset.originalCartText = btn.textContent;
      btn.textContent = 'Добавлено ✓';
      if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) btn.classList.add('btn-added');
      clearTimeout(btn._cartAddedTimer);
      btn._cartAddedTimer = setTimeout(() => {
        btn.textContent = btn.dataset.originalCartText || btn.textContent;
        delete btn.dataset.originalCartText;
        btn.classList.remove('btn-added');
      }, 900);
    }
  }

    showToast(`${product.name} добавлен в корзину 🎁`, 'success', {
    text: 'Открыть корзину',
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
    title: 'Очистить корзину?',
    text: 'Все товары будут удалены. Это действие нельзя отменить.',
    okText: 'Очистить',
    cancelText: 'Отмена',
    danger: true
  });

  if (!confirmed) return;

  cart = [];
  appliedPromo = null;
  discountPercent = 0;
  persistPromo(null);
  saveCartToStorage();
  updateCartUI();
  showToast('Корзина очищена', 'info');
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
          <p>Корзина пуста</p>
          <span>Добавьте товары из каталога</span>
      </div>
    `;
    if (cartTotal) cartTotal.textContent = Utils.formatPrice(0);
    return;
  }

  if (cartItems) {
    cartItems.innerHTML = cart.map(item => {
      // id только число: onclick-атрибут не должен интерполировать произвольные данные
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
          <button class="cart-qty-btn" onclick="changeQuantity(${iid}, -1)" aria-label="Уменьшить количество">−</button>
          <span class="cart-qty-val">${item.quantity}</span>
          <button class="cart-qty-btn" onclick="changeQuantity(${iid}, 1)" aria-label="Увеличить количество">+</button>
          <button class="cart-item__remove" onclick="removeFromCart(${iid})" aria-label="Удалить товар"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg></button>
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
  if (window.__torgovchikSnow && window.__torgovchikSnow.burst) window.__torgovchikSnow.burst(2000, 1.8);
}

function closeCart() {
  cartPanel.classList.remove('open');
  overlay.classList.remove('show');
  cartPanel.setAttribute('aria-hidden', 'true');
}

// =============================================
// ===== ПРОМОКОДЫ =====
// =============================================
const promoInput = document.getElementById('promoCode');
const applyPromoBtn = document.getElementById('applyPromoBtn');
const promoMessage = document.getElementById('promoMessage');

function applyPromo() {
  const code = promoInput.value.trim().toUpperCase();
  if (!code) { promoMessage.textContent = 'Введите промокод'; promoMessage.style.color = '#e74c3c'; return; }
  if (appliedPromo === code) { promoMessage.textContent = 'Этот промокод уже применён'; promoMessage.style.color = 'var(--text-secondary)'; return; }
  const promo = promocodes.find(p => p.code === code);
  if (promo) {
    discountPercent = promo.discount;
    appliedPromo = code;
    persistPromo(code);
    promoMessage.textContent = `Промокод "${code}" применён! Скидка ${discountPercent}%`;
    promoMessage.style.color = '#2ecc71';
    promoInput.disabled = true; applyPromoBtn.disabled = true;
    updateCartUI(); showToast(`Промокод "${code}" применён! 🎄`, 'success');
  } else {
    promoMessage.textContent = `Промокод "${code}" не найден`;
    promoMessage.style.color = '#e74c3c';
  }
}

// =============================================
// ===== ФИЛЬТРЫ =====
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
    renderProducts(category, 'Все');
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
// ===== ОТРИСОВКА ТОВАРОВ =====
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
      popularity.textContent = 'Купили ' + count + ' раз';
    } else if (popularity) {
      popularity.remove();
    }
  });
}

function renderProducts(category, filter = 'Все') {
  const grid = document.getElementById('productGrid');
  if (!grid) return;

  const q = (catalogSearchQuery || '').trim().toLowerCase();
  let filtered = products.filter(p => p.category === category);
  if (q) {
    filtered = products.filter(p => {
      const name = String(p.name || '').toLowerCase();
      const brand = String(p.brand || '').toLowerCase();
      return name.includes(q) || brand.includes(q);
    });
  } else if (filter !== 'Все') {
    filtered = filtered.filter(p => p.brand === filter);
  }

  if (filtered.length === 0) {
    if (q) {
      grid.innerHTML = `<div class="placeholder search-empty"><p>По вашему запросу ничего не найдено</p><button class="btn btn-secondary search-reset-btn" id="searchResetBtn" type="button">Сбросить поиск</button></div>`;
      const resetBtn = document.getElementById('searchResetBtn');
      if (resetBtn) resetBtn.addEventListener('click', resetCatalogSearch);
    } else {
      grid.innerHTML = `<div class="placeholder"><p>В этой категории пока нет товаров</p></div>`;
    }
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
    const popularity = count > 0 ? `<div class="product-card__popularity">Купили ${count} раз</div>` : '';
    // id только число: защита от onclick/href при объектах через API
    const pid = parseInt(p.id, 10);
    if (isNaN(pid)) return '';
    const nameEsc = Utils.escapeHtml(p.name);
    const showNew = isNewProduct(p);
    const badges = showNew ? `<div class="product-card__badges"><span class="product-card__badge">Новинка</span></div>` : '';

    return `
      <div class="product-card reveal" data-id="${pid}">
        ${badges}
        <button class="product-card__fav ${fav ? 'active' : ''}" data-id="${pid}" aria-label="${fav ? 'Убрать из избранного' : 'Добавить в избранное'}" aria-pressed="${fav ? 'true' : 'false'}">${fav ? '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="2"><line x1="12" x2="12" y1="2" y2="22"/><line x1="2" x2="22" y1="12" y2="12"/><path d="m20 16-4-4 4-4"/><path d="m4 8 4 4-4 4"/><path d="m16 4-4 4-4-4"/><path d="m8 20 4-4 4 4"/></svg>' : '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" x2="12" y1="2" y2="22"/><line x1="2" x2="22" y1="12" y2="12"/><path d="m20 16-4-4 4-4"/><path d="m4 8 4 4-4 4"/><path d="m16 4-4 4-4-4"/><path d="m8 20 4-4 4 4"/></svg>'}</button>
        <a href="product.html?id=${pid}" class="product-card__link" aria-label="Открыть ${nameEsc}">
          ${Utils.createProductImage(p.image, p.name, 'product-card__image', { loading: 'lazy', decoding: 'async' })}
          ${popularity}
          <div class="product-card__name">${nameEsc}</div>
          <div class="product-card__brand">${Utils.escapeHtml(p.brand)}</div>
        </a>
        <div class="product-card__meta">
          <div class="product-card__price">${Utils.escapeHtml(p.price)} BYN</div>
          <button class="product-card__btn" onclick="addToCart(${pid}, event)" aria-label="Добавить ${nameEsc} в корзину">В корзину</button>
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

  // Появление карточек при скролле (скелетоны не трогаем — их перерисовка)
  observeReveals(grid);
}

// =============================================
// ===== ПОИСК ПО КАТАЛОГУ =====
// =============================================
const EASTER_EGG_QUERY = '18.12';
const EASTER_EGG_TRACK = {
    title: 'Наяву',
    subtitle: 'Два Литра!, SPODZH',
    image: 'https://i.ibb.co/fVK7YRnW/photo-2026-11-16-23-04-06.jpg',
    url: 'https://band.link/uRxDo'
};

function getActiveBrandFilter() {
  const active = document.querySelector('#filterContainer .filter-btn.active');
  return active ? (active.dataset.filter || 'Все') : 'Все';
}

function setCatalogSearchQuery(value) {
  catalogSearchQuery = String(value || '');
  const clearBtn = document.getElementById('searchClearBtn');
  if (clearBtn) clearBtn.style.display = catalogSearchQuery.trim() ? 'inline-flex' : 'none';
}

function resetCatalogSearch() {
  const input = document.getElementById('catalogSearchInput');
  if (input) input.value = '';
  setCatalogSearchQuery('');
  const wrap = document.getElementById('headerSearch');
  const toggle = document.getElementById('searchToggle');
  if (wrap) wrap.classList.remove('open');
  if (toggle) toggle.setAttribute('aria-expanded', 'false');
  renderProducts(currentCategory, getActiveBrandFilter());
}

function applyCatalogSearch() {
  const q = (catalogSearchQuery || '').trim();
  if (q) {
    const catalog = document.getElementById('catalog');
    if (catalog) catalog.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  renderProducts(currentCategory, getActiveBrandFilter());
}

function initCatalogSearch() {
  const toggle = document.getElementById('searchToggle');
  const modal = document.getElementById('searchModal');
  const input = document.getElementById('catalogSearchInput');
  const clearBtn = document.getElementById('searchClearBtn');
  const hint = document.getElementById('searchModalHint');
  const resultsEl = document.getElementById('searchModalResults');
  const closeBtn = document.getElementById('searchModalClose');
  if (!toggle || !modal || !input) return;

  const renderModalResults = (query) => {
    if (!resultsEl) return;
    const trimmedQuery = String(query || '').trim();
    if (trimmedQuery === EASTER_EGG_QUERY) {
      const title = Utils.escapeHtml(EASTER_EGG_TRACK.title);
      const subtitle = Utils.escapeHtml(EASTER_EGG_TRACK.subtitle);
      const image = Utils.escapeHtml(EASTER_EGG_TRACK.image);
      const url = Utils.escapeHtml(EASTER_EGG_TRACK.url);
      resultsEl.innerHTML = '<div class="search-easter-egg">'
        + '<a href="' + url + '" target="_blank" rel="noopener noreferrer" class="easter-egg-card">'
          + '<img class="easter-egg-card__cover" src="' + image + '" alt="' + title + '" loading="lazy" referrerpolicy="no-referrer" crossorigin="anonymous">'
          + '<span class="easter-egg-card__body">'
            + '<span class="easter-egg-card__badge">🎵 Новый трек</span>'
            + '<span class="easter-egg-card__title">' + title + '</span>'
            + '<span class="easter-egg-card__subtitle">' + subtitle + '</span>'
          + '</span>'
        + '</a>'
      + '</div>';
      return;
    }
    const q = trimmedQuery.toLowerCase();
    if (!q) {
      resultsEl.innerHTML = '';
      return;
    }
    const source = Array.isArray(products) ? products : [];
    const matches = source
      .filter(p => p && (((p.name || '') + '').toLowerCase().includes(q) || ((p.brand || '') + '').toLowerCase().includes(q)))
      .slice(0, 8);

    if (!matches.length) {
      resultsEl.innerHTML = '<div class="search-modal__empty">По вашему запросу ничего не найдено<button type="button" class="btn btn-secondary search-reset-btn" id="searchModalResetBtn">Сбросить поиск</button></div>';
      const resetBtn = document.getElementById('searchModalResetBtn');
      if (resetBtn) resetBtn.addEventListener('click', (e) => {
        e.preventDefault();
        resetCatalogSearch();
        syncHint();
        renderModalResults('');
        input.focus();
      });
      return;
    }

    resultsEl.innerHTML = matches.map(p => {
      const pid = parseInt(p.id, 10);
      const href = isNaN(pid) ? '#' : ('product.html?id=' + pid);
      const name = Utils.escapeHtml(p.name || '');
      const brand = Utils.escapeHtml(p.brand || '');
      const price = Utils.escapeHtml(Utils.formatPrice(p.price));
      const img = Utils.escapeHtml(p.image || '');
      return '<a class="search-result" href="' + href + '">'
        + '<img class="search-result__img" src="' + img + '" alt="' + name + '" loading="lazy" onerror="this.style.visibility=\'hidden\'">'
        + '<div class="search-result__body">'
          + '<div class="search-result__name">' + name + '</div>'
          + '<div class="search-result__meta">' + brand + '</div>'
        + '</div>'
        + '<div class="search-result__price">' + price + ' BYN</div>'
      + '</a>';
    }).join('');
  };

  const syncHint = () => {
    const hasQuery = (input.value || '').trim().length > 0;
    if (clearBtn) clearBtn.style.display = hasQuery ? 'inline-flex' : 'none';
    if (hint) {
      hint.textContent = hasQuery
        ? 'Результаты обновляются в каталоге.'
        : 'Введите название или бренд — результаты появятся здесь.';
    }
    renderModalResults(input.value);
  };

  const closeModal = () => {
    if (typeof hideModal === 'function') hideModal(modal);
    else { modal.classList.remove('show', 'open'); modal.setAttribute('aria-hidden', 'true'); }
  };

  if (typeof setupModal === 'function') {
    setupModal('searchModal', () => {
      input.blur();
    });
  }

  if (closeBtn) {
    closeBtn.addEventListener('click', (e) => {
      e.preventDefault();
      closeModal();
    });
  }

  const openModal = () => {
    if (typeof showModal === 'function') showModal(modal);
    else { modal.classList.add('show', 'open'); modal.setAttribute('aria-hidden', 'false'); }
    syncHint();
    setTimeout(() => {
      try { input.focus({ preventScroll: true }); } catch (e) { input.focus(); }
    }, 60);
  };

  toggle.addEventListener('click', (e) => {
    e.preventDefault();
    openModal();
  });

  input.addEventListener('input', () => {
    setCatalogSearchQuery(input.value);
    syncHint();
    clearTimeout(catalogSearchTimer);
    catalogSearchTimer = setTimeout(() => {
      applyCatalogSearch();
    }, 300);
  });

  input.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if ((input.value || '').trim()) {
        e.preventDefault();
        e.stopPropagation();
        resetCatalogSearch();
        syncHint();
      }
    }
    if (e.key === 'Enter') {
      e.preventDefault();
      clearTimeout(catalogSearchTimer);
      setCatalogSearchQuery(input.value);
      applyCatalogSearch();
      closeModal();
    }
  });

  if (clearBtn) {
    clearBtn.addEventListener('click', (e) => {
      e.preventDefault();
      resetCatalogSearch();
      syncHint();
      input.focus();
    });
  }

  syncHint();
}

// =============================================
// ===== КАТЕГОРИИ =====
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
    renderProducts(category, 'Все');
  } else {
    categoryContent.innerHTML = `<div class="category-content active"><div class="placeholder"><h3>Скоро появится!</h3></div></div>`;
  }
}

// =============================================
// ===== ИНИЦИАЛИЗАЦИЯ МОДАЛОК =====
// =============================================
// Возрастные ворота: закрытие только по кнопкам внутри, без Esc и бэкдропа
const ageGateCtrl = setupModal('ageGateModal', null, { dismissible: false });
const loginModalCtrl = setupModal('loginModal');
const profileModalCtrl = setupModal('profileModal', resetProfileTilt);
const avatarModalCtrl = setupModal('avatarModal', () => { pendingAvatarId = null; });
const bannerModalCtrl = setupModal('bannerModal', () => { pendingBannerId = null; });
const orderModalCtrl = setupModal('orderModal');
const announcementCtrl = setupModal('announcementModal');
const favoritesModalCtrl = setupModal('favoritesModal');
const ticketsModalCtrl = setupModal('ticketsModal');
const settingsModalCtrl = setupModal('settingsModal');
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
document.getElementById('settingsModalClose').addEventListener('click', () => settingsModalCtrl.closeFn());
document.getElementById('ticketsModalAction').addEventListener('click', () => {
  ticketsModalCtrl.closeFn();
  const userBtn = document.getElementById('userBtn');
  if (userBtn) userBtn.click();
});
document.getElementById('changelogModalClose').addEventListener('click', () => changelogCtrl.closeFn());

// =============================================
// ===== ИСТОРИЯ ОБНОВЛЕНИЙ (CHANGELOG) =====
// =============================================
const CHANGELOG = [
  {
    version: 'v1.9.4',
    current: true,
    title: 'Новогоднее оформление',
    date: '2026-12-25',
    items: [
      'Новогоднее оформление сайта: новые фоны, hero-баннеры и логотип с шапкой Санты',
      'Оптимизированы мобильные версии новогодних изображений для быстрой загрузки',
      'Добавлены новогодние акценты (гирлянды, снежинки)',
      'Добавлена скрытая пасхалка в поиске'
    ]
  },
  {
    version: 'v1.9.3',
    title: 'Удобство покупок',
    date: '2026-12-18',
    items: [
      'Блок «С этим часто берут» на странице товара',
      'Кнопка «Поделиться товаром» в Telegram',
      'Кнопка «Повторить заказ» в истории заказов',
      'Уровни лояльности (Bronze / Silver / Gold) — статус и прогресс в профиле',
      'Усиление снегопада при действиях (корзина, добавление товара)',
      'Расширена карусель на главной: добавлены слайды про игру, уровни лояльности и оценку магазина',
      'Адаптивные картинки: HD-версии для ПК и оптимизированные для мобильных (пары *-hd / *-mobile).',
      'Карусель на главной теперь работает и на ПК (со стрелками), и на мобильных (свайп).',
      'Проведена чистка проекта: удалены 36 неиспользуемых файлов (старые аватарки, иконки, фоны).',
      'Обновлена документация AGENTS.md и расширен sitemap.xml (добавлен product.html).',
      'Проведён финальный QA-прогон: проверены все ссылки, кодировки, работа карусели и профиля.'
    ]
  },
  {
    version: 'v1.9.2',
    title: 'Оптимизация и стабильность',
    date: '2026-12-12',
    items: [
      'Удалены неиспользуемые файлы и старый мёртвый код (оптимизация проекта)',
      'Исправлена иерархия модальных окон (Билетики и Настройки теперь открываются поверх профиля)',
      'Добавлена система повторной загрузки изображений (если картинка товара не загрузилась — показывается заглушка и происходит 2 повторные попытки)',
      'Устранены баги с перекрытием шапки на страницах товара и юридических соглашений',
      'Добавлены dns-prefetch и preconnect для более быстрой загрузки API',
      'Мелкие визуальные правки футера и юридических ссылок'
    ]
  },
  {
    version: 'v1.9.1',
    title: 'Профиль и настройки',
    date: '2026-12-10',
    items: [
      'Глобальный редизайн профиля (Cyber Underground)',
      'Добавлены настройки: снег, кэш, поддержка',
      'Карусель шапок теперь листается свайпом',
      'Исправлены баги с шапкой на страницах товара и соглашений',
      'Расчёт суммы в профиле теперь учитывает только одобренные заказы'
    ]
  },
  {
    version: 'v1.9.0',
    title: 'Глобальное обновление главной',
    date: '2026-12-06',
    items: [
      'Глобальный редизайн главной страницы',
      'Новые карточки категорий для быстрого перехода',
      'Блок с билетиками и Telegram-сообществом',
      'Обновление сетки товаров на главной',
      'Прозрачная шапка на главной'
    ]
  },
  {
    version: 'v1.8.1',
    title: 'Зимний патч и значки',
    date: '2026-12-02',
    items: [
      'В профилях появились персональные значки для особых пользователей',
      'Проведён полный аудит и исправлены визуальные баги на мобильных и компьютерах',
      'Все кнопки стали удобнее для нажатия пальцем',
      'Улучшена работа модальных окон и порядок наложения слоёв',
      'Полностью завершён переход на зимнюю палитру — старые неоновые цвета убраны',
      'Повышены производительность и стабильность сайта'
    ]
  },
  {
    version: 'v1.8.0',
    title: 'Зимняя коллекция',
    date: '2026-11-30',
    items: [
      'Зимний редизайн: ледяная палитра, снежные фоны и частицы',
      'Новая мобильная навигация внизу экрана',
      'Обновлены свечения и акценты во всех компонентах',
      'Убраны отдельные промо-разделы и лишние элементы'
    ]
  },
  {
    version: 'v1.7.0',
    title: 'GTA 6 Edition',
    date: '2026-11-17',
    items: [
      'Полный редизайн в стиле Vice City (GTA 6)',
      'Неоновые цвета и свечения',
      'Новые фоны и частицы',
      'Перекрашена игра Flappy Slush',
      'Обновлен шрифт заголовков'
    ]
  },
  {
    version: 'v1.6.0',
    title: 'Осень: новые фишки',
    date: '2026-11-14',
    items: [
      'Генератор карточек товаров для Telegram — красивые посты о новинках',
      'Бот-уведомления о статусах заказов в Telegram',
      'Убран квиз по вкусам — каталог стал быстрее и понятнее',
      'Новый футер: кнопка мини-игры и юридические ссылки',
      'Мелкие правки вёрстки и отступов',
      'Улучшены тексты и подсказки в интерфейсе',
      'Повышена стабильность работы сайта'
    ]
  },
  {
    version: 'v1.5.0',
    title: 'Премиум-полировка',
    date: '2026-11-12',
    items: [
      'Финальные премиум-обновления интерфейса',
      'Мобильная шапка и анимированный бургер-меню',
      'Центрированный hero-баннер',
      'Подсветка кнопки покупки при наведении на карточку',
      'Серия доработок карточек и витрины каталога',
      'Обновлены шапка профиля и личный кабинет',
      'Мелкие исправления вёрстки на мобильных'
    ]
  },
  {
    version: 'v1.4.1',
    title: 'Точечные улучшения',
    date: '2026-11-10',
    items: [
      'Обновлены карточки товаров и витрина каталога',
      'Оптимизирована загрузка изображений товаров',
      'Улучшены отступы и выравнивание в вёрстке',
      'Сглажены анимации наведения на элементы',
      'Исправлены мелкие баги отображения на мобильных'
    ]
  },
  {
    version: 'v1.4.0',
    title: 'Редизайн Glass Noir «Первый иней»',
    date: '2026-11-05',
    items: [
      'Новая тема: стеклянные поверхности, янтарный акцент, cold-blue',
      'Атмосфера: искры и снежинки на Canvas',
      'Полностью обновлены все стили компонентов (base, header, catalog, cart, modal, toast, responsive)',
      'Раздельные стили по компонентам (css/ по блокам)',
      'Страницы документов: соглашение, политика, согласие',
      'Переработана шапка сайта и навигация',
      'Обновлены модальные окна: анимации и затемнения'
    ]
  },
  {
    version: 'v1.3.0',
    title: 'Игра и пасхалки',
    date: '2026-10-27',
    items: [
      'Мини-игра Flappy Slush (canvas, самодостаточная страница)',
      'Секретная кнопка в футере: три клика — и ты в игре',
      'Тизеры анонсов через модальное окно',
      'Страница товара выделена в отдельный файл — быстрее открытие',
      'Оптимизация загрузки каталога'
    ]
  },
  {
    version: 'v1.2.0',
    title: 'Полировка каталога',
    date: '2026-10-05',
    items: [
      'Обновлены стили всех блоков: каталог, корзина, модалки, тосты',
      'Рефактор тултипа логотипа: стили и позиционирование',
      'Улучшены фильтры и сортировка в каталоге',
      'Исправлены баги отображения цен в корзине',
      'Доработана шапка сайта и навигация',
      'Плавные появления модальных окон',
      'Правки адаптива для планшетов',
      'Ускорена отрисовка списка товаров'
    ]
  },
  {
    version: 'v1.1.0',
    title: 'Профиль и документы',
    date: '2026-08-03',
    items: [
      'Профиль покупателя: аватарки, шапка профиля, выбор баннера',
      'Реферальная система',
      'Каталог товаров с сервера: категории и фильтры',
      'Избранное и недавние просмотры',
      'Доработка модальных окон и шапки сайта',
      'Улучшения входа по Telegram и хранения профиля',
      'Правки текстов и описаний в интерфейсе'
    ]
  },
  {
    version: 'v1.0.2',
    title: 'Публикация на домене',
    date: '2026-07-15',
    items: [
      'Настройка публикации на GitHub Pages',
      'Подключение домена сайта',
      'Финальные правки стилей и скриптов',
      'Проверка корзины и заказа после релиза',
      'Обновление текстов и описаний'
    ]
  },
  {
    version: 'v1.0.1',
    title: 'Стабилизация релиза',
    date: '2026-07-14',
    items: [
      'Исправления в корзине и оформлении заказа',
      'Полировка анимаций и переходов',
      'Правки адаптива на мобильных',
      'Исправлены баги каталога и карточек',
      'Ускорение загрузки страницы',
      'Улучшение текстов интерфейса'
    ]
  },
  {
    version: 'v1.0.0',
    title: 'Запуск магазина',
    date: '2026-07-13',
    items: [
      'Первый релиз витрины: каталог, карточки товаров, корзина',
      'Оформление заказа онлайн в пару кликов',
      'Возрастные ворота 18+ на всех страницах',
      'Промокоды и тосты-уведомления',
      'CSS-архитектура: стили разбиты по компонентам (base, header, catalog, cart, modal, toast, responsive)',
      'Адаптивная вёрстка и мобильное бургер-меню',
      'Страница пользовательского соглашения',
      'Загрузка товаров и цен напрямую с сервера'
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
    const badge = isCurrent ? '<span class="changelog-item__badge">текущая версия</span>' : '';
    const items = entry.items.map(function (it) { return '<li>' + it + '</li>'; }).join('');
    return (
      '<article class="changelog-item' + (isCurrent ? ' changelog-item--current' : '') + '" style="--reveal-delay:' + (i * 90) + 'ms">' +
        '<span class="changelog-item__dot" aria-hidden="true"></span>' +
        '<div class="changelog-item__body">' +
          '<h3 class="changelog-item__version">' + entry.version + ' — ' + entry.title + badge + '</h3>' +
          '<time class="changelog-item__date" datetime="' + entry.date + '">' + entry.date + '</time>' +
          '<ul class="changelog-item__list">' + items + '</ul>' +
        '</div>' +
      '</article>'
    );
  }).join('');
}

// Плавное появление записей при прокрутке внутри модалки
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

// При каждом открытии — проигрываем анимации заново
function resetChangelogReveal() {
  changelogTimeline.querySelectorAll('.changelog-item').forEach(function (el) {
    el.classList.remove('is-visible');
  });
}

const footerVersionLabel = document.getElementById('footerVersionLabel');
if (footerVersionLabel) {
  footerVersionLabel.textContent = 'Версия ' + CHANGELOG[0].version.replace(/^v/, '') + ' · История обновлений';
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
  this.setAttribute('aria-label', isPassword ? 'Скрыть пароль' : 'Показать пароль');
});

document.querySelectorAll('.auth-field input').forEach(input => {
  input.addEventListener('focus', () => input.closest('.auth-field').classList.add('focused'));
  input.addEventListener('blur', () => input.closest('.auth-field').classList.remove('focused'));
  input.addEventListener('input', () => { input.closest('.auth-field').classList.remove('error'); input.removeAttribute('aria-invalid'); });
});

document.getElementById('forgotPasswordLink').addEventListener('click', (e) => { e.preventDefault(); showToast('Напишите в наш Telegram — поможем восстановить пароль', 'info'); });

document.getElementById('profileLogout').addEventListener('click', () => {
  localStorage.removeItem('user_telegram'); localStorage.removeItem(USER_CACHE_KEY);
  currentUser = null;
  profileLoadedAt = 0;
  profileOrdersDirty = false;
  updateProfileUI();
  profileModalCtrl.closeFn(); showToast('Вы вышли из профиля', 'info');
});

document.getElementById('avatarEditBtn').addEventListener('click', openAvatarModal);
document.getElementById('avatarSaveBtn').addEventListener('click', saveAvatar);
document.getElementById('bannerEditBtn').addEventListener('click', openBannerModal);
document.getElementById('bannerRemoveBtn').addEventListener('click', removeBanner);
document.getElementById('bannerSaveBtn').addEventListener('click', saveBanner);

document.getElementById('cartToggle').addEventListener('click', openCart);
document.getElementById('cartClose').addEventListener('click', closeCart);
overlay.addEventListener('click', closeCart);
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && cartPanel.classList.contains('open')) closeCart();
});
document.getElementById('favoritesToggle').addEventListener('click', openFavoritesModal);
document.getElementById('clearCartBtn').addEventListener('click', clearCart);

// =============================================
// ===== ФОРМА ЗАКАЗА =====
// =============================================
const orderForm = document.getElementById('orderForm');
const orderMessage = document.getElementById('orderMessage');

document.getElementById('checkoutBtn').addEventListener('click', () => {
  if (cart.length === 0) return showToast('Корзина пуста. Добавьте товары.', 'error');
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
    orderMessage.textContent = 'Необходимо согласие на обработку персональных данных.';
    orderMessage.style.color = '#e74c3c';
    return;
  }

  const name = document.getElementById('orderName').value.trim();
  const telegramRaw = document.getElementById('orderTelegram').value.trim();
  const comment = document.getElementById('orderComment').value.trim();

  if (!name) { orderMessage.style.display = 'block'; orderMessage.textContent = 'Пожалуйста, укажите имя.'; orderMessage.style.color = '#e74c3c'; return; }

  const telegramClean = Utils.normalizeTelegramUsername(telegramRaw);
  const telegramErr = Utils.validateTelegramUsername(telegramClean);
  if (telegramErr) { orderMessage.style.display = 'block'; orderMessage.textContent = telegramErr; orderMessage.style.color = '#e74c3c'; return; }

  const telegramForServer = '@' + telegramClean;
  const submitBtn = document.getElementById('orderSubmit');
  submitBtn.disabled = true; submitBtn.textContent = 'Отправка...';

  if (!orderIdempotencyKey) orderIdempotencyKey = Utils.generateUUID();

  const orderData = {
    name, telegram: telegramForServer, comment, items: cart,
    subtotal: cart.reduce((sum, item) => sum + item.price * item.quantity, 0),
    total: getCartTotal(), promo: appliedPromo, discount: discountPercent, idempotencyKey: orderIdempotencyKey
  };

  try {
    const response = await fetch(WORKER_URL, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ order: orderData }) });
    if (!response.ok) { const errData = await response.json(); throw new Error(errData.error || 'Ошибка отправки заказа'); }

    orderMessage.style.display = 'block'; orderMessage.textContent = 'Заказ успешно отправлен! Мы свяжемся с вами в Telegram.'; orderMessage.style.color = '#2ecc71';

    setTimeout(() => {
      cart = []; appliedPromo = null; discountPercent = 0; orderIdempotencyKey = null;
      persistPromo(null);
      saveCartToStorage(); updateCartUI(); closeCart(); orderModalCtrl.closeFn(); orderForm.reset();
      orderMessage.style.display = 'none'; promoInput.value = ''; promoInput.disabled = false;
      applyPromoBtn.disabled = false; promoMessage.textContent = '';
      showToast('Заказ оформлен! Спасибо! 🎄', 'success');
      if (currentUser && currentUser.telegram) loadUserProfile(currentUser.telegram);
    }, 2000);
  } catch (error) {
    orderMessage.style.display = 'block'; orderMessage.textContent = `Ошибка: ${error.message || 'Неизвестная ошибка'}. Попробуйте позже.`; orderMessage.style.color = '#e74c3c';
  } finally {
    submitBtn.disabled = false; submitBtn.textContent = 'Отправить заказ';
  }
});

applyPromoBtn.addEventListener('click', applyPromo);
promoInput.addEventListener('keypress', e => { if (e.key === 'Enter') applyPromo(); });

// =============================================
// ===== БУРГЕР =====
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
// ===== ПАСХАЛКА НА ЛОГОТИПЕ =====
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
// ===== АТМОСФЕРА: ЗИМНИЕ ЧАСТИЦЫ =====
// =============================================
// «Зимняя коллекция»: светлые ледяные искры поднимаются,
// снежинки оседают. Прекомпилированные спрайты
// (градиент рисуется один раз), DPR <= 2, пауза на скрытой вкладке.
(function () {
  var reducedMotion = !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
  if (reducedMotion) return;

  var canvas = document.createElement('canvas');
  canvas.setAttribute('aria-hidden', 'true');
  canvas.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:-1;';
  document.body.appendChild(canvas);
  var ctx = canvas.getContext('2d');
  if (!ctx) return;

  var enabled = true;
  try { enabled = localStorage.getItem('torgovchik_snow_disabled') !== '1'; } catch (e) {}

  var dpr = 1, w = 0, h = 0, particles = [], rafId = null, lastT = 0, sizeDirty = true;
  var burstUntil = 0;
  var burstFactor = 1;
  var frameCallbacks = [];

  // Спрайт: радиальный градиент одного цвета (тёплая искра / холодная снежинка)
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
  // Зимняя метель: ледяные искры — вверх, снежинки — вниз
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
      // скорость px/c; снег падает, искры поднимаются
      vy: isSnow ? 10 + Math.random() * 16 : -(7 + Math.random() * 12),
      vx: isSnow ? (Math.random() - 0.5) * 7 : (Math.random() - 0.5) * 5
    };
  }

  function targetCount() {
    var base = Math.min(Math.round((w * h) / 30000), 36);
    return Math.min(Math.round(base * burstFactor), 90);
  }

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = window.innerWidth;
    h = window.innerHeight;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    var target = targetCount();
    particles.length = 0;
    for (var i = 0; i < target; i++) particles.push(spawn(true));
  }

  function tick(t) {
    rafId = null;
    if (sizeDirty) { resize(); sizeDirty = false; }
    if (!lastT) lastT = t;
    var dt = Math.min((t - lastT) / 1000, 0.05);
    lastT = t;

    var now = performance.now();
    if (burstUntil && now > burstUntil) {
      burstUntil = 0;
      burstFactor = 1;
    }
    if (burstUntil) {
      var bTarget = targetCount();
      var guard = 0;
      while (particles.length < bTarget && guard < 6) { particles.push(spawn(true)); guard++; }
    } else if (particles.length > targetCount()) {
      particles.length = targetCount();
    }

    ctx.clearRect(0, 0, w, h);
    for (var i = 0; i < particles.length; i++) {
      var p = particles[i];
      var speedMul = burstUntil ? 2.2 : 1;
      p.y += p.vy * dt * speedMul;
      p.x += (p.vx * speedMul) * dt + Math.sin(p.phase += p.twinkle * dt) * 6 * dt;
      // перерождение за кадром экрана
      if (p.y < -20 || p.y > h + 20) {
        particles[i] = spawn(false);
        continue;
      }
      ctx.globalAlpha = p.baseAlpha * (0.7 + 0.3 * Math.sin(p.phase * 2.1));
      var s = p.size;
      ctx.drawImage(p.type, p.x - s / 2, p.y - s / 2, s, s);
    }
    ctx.globalAlpha = 1;
    for (var cb = 0; cb < frameCallbacks.length; cb++) frameCallbacks[cb](dt, now);
    rafId = requestAnimationFrame(tick);
  }

  function stopAnimation() {
    if (rafId) { cancelAnimationFrame(rafId); rafId = null; }
  }

  function startAnimation() {
    if (!enabled || rafId || document.hidden) return;
    lastT = 0;
    rafId = requestAnimationFrame(tick);
  }

  function applyEnabled() {
    canvas.style.display = enabled ? '' : 'none';
    if (enabled) startAnimation(); else stopAnimation();
  }

  window.__torgovchikSnow = {
    pause: stopAnimation,
    resume: startAnimation,
    setEnabled: function (value) {
      enabled = !!value;
      try {
        if (enabled) localStorage.removeItem('torgovchik_snow_disabled');
        else localStorage.setItem('torgovchik_snow_disabled', '1');
      } catch (e) {}
      applyEnabled();
      var flakeLayer = document.getElementById('nyHeroFlakes');
      if (flakeLayer) flakeLayer.style.display = enabled ? '' : 'none';
    },
    isEnabled: function () { return enabled; },
    addFrameCallback: function (fn) {
      if (typeof fn === 'function') frameCallbacks.push(fn);
    },
    burst: function (durationMs, factor) {
      if (!enabled) return;
      var dur = typeof durationMs === 'number' ? durationMs : 2500;
      var f = typeof factor === 'number' ? factor : 2.2;
      burstFactor = Math.max(1, Math.min(f, 2.8));
      burstUntil = performance.now() + Math.max(300, Math.min(dur, 5000));
      startAnimation();
    }
  };

  window.addEventListener('resize', function () { sizeDirty = true; }, { passive: true });

  document.addEventListener('visibilitychange', function () {
    if (document.hidden) stopAnimation();
    else startAnimation();
  });

  resize();
  applyEnabled();
})();

function isNyLightsOn() {
  try { return localStorage.getItem(NY_LIGHTS_KEY) === '1'; } catch (e) { return false; }
}

function applyNyLights(enabled) {
  document.body.classList.toggle('is-lit', !!enabled);
  const btn = document.getElementById('nyLightsBtn');
  if (btn) {
    btn.setAttribute('aria-pressed', enabled ? 'true' : 'false');
    btn.setAttribute('aria-label', enabled ? 'Погасить новогоднюю гирлянду' : 'Зажечь новогоднюю гирлянду');
    btn.title = enabled ? 'Погасить гирлянду' : 'Зажечь гирлянду';
  }
  const toggle = document.getElementById('nyLightsToggle');
  if (toggle) {
    toggle.classList.toggle('is-on', !!enabled);
    toggle.setAttribute('aria-checked', enabled ? 'true' : 'false');
  }
}

function setNyLights(enabled, withBurst) {
  const next = !!enabled;
  try { localStorage.setItem(NY_LIGHTS_KEY, next ? '1' : '0'); } catch (e) {}
  applyNyLights(next);
  if (next && withBurst && window.__torgovchikSnow && window.__torgovchikSnow.burst) {
    window.__torgovchikSnow.burst(2500, 1.4);
  }
}

function toggleNyLights() {
  setNyLights(!isNyLightsOn(), true);
}

function initNyLights() {
  applyNyLights(isNyLightsOn());
  const btn = document.getElementById('nyLightsBtn');
  if (btn) btn.addEventListener('click', () => toggleNyLights());
}

function initNyCountdown() {
  const el = document.getElementById('nyCountdown');
  if (!el) return;
  const nowInit = new Date();
  const targetYear = nowInit.getMonth() === 0 && nowInit.getDate() === 1
    ? nowInit.getFullYear()
    : nowInit.getFullYear() + 1;
  const target = new Date(targetYear, 0, 1, 0, 0, 0, 0);
  let timerId = null;
  let done = false;
  const pad = n => String(n).padStart(2, '0');

  function render() {
    const diff = target.getTime() - Date.now();
    if (diff <= 0) {
      done = true;
      el.classList.add('ny-countdown--done');
      el.textContent = 'С Новым годом! 🎄';
      if (timerId) { clearInterval(timerId); timerId = null; }
      return;
    }
    const totalSec = Math.floor(diff / 1000);
    const days = Math.floor(totalSec / 86400);
    const hours = Math.floor((totalSec % 86400) / 3600);
    const mins = Math.floor((totalSec % 3600) / 60);
    const secs = totalSec % 60;
    const time = (days > 0 ? days + ' дн ' : '') + pad(hours) + ':' + pad(mins) + ':' + pad(secs);
    el.innerHTML = '<span class="ny-countdown__label">До Нового года:</span> <span class="ny-countdown__time">' + time + '</span>';
  }

  function start() {
    if (done || timerId || document.hidden) return;
    render();
    timerId = setInterval(render, 1000);
  }
  function stop() {
    if (timerId) { clearInterval(timerId); timerId = null; }
  }
  document.addEventListener('visibilitychange', function () {
    if (document.hidden) stop();
    else start();
  });
  start();
}

function initNyHeroFlakes() {
  const layer = document.getElementById('nyHeroFlakes');
  if (!layer) return;

  const reduced = !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
  const canvas = document.createElement('canvas');
  canvas.className = 'ny-hero-flakes__canvas';
  canvas.setAttribute('aria-hidden', 'true');
  layer.appendChild(canvas);
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const sprite = document.createElement('canvas');
  sprite.width = sprite.height = 48;
  const sctx = sprite.getContext('2d');
  if (sctx) {
    sctx.translate(24, 24);
    sctx.strokeStyle = 'rgba(233, 249, 255, 0.95)';
    sctx.lineWidth = 1.6;
    sctx.lineCap = 'round';
    sctx.shadowColor = 'rgba(143, 227, 210, 0.9)';
    sctx.shadowBlur = 6;
    for (let i = 0; i < 6; i++) {
      sctx.save();
      sctx.rotate(i * Math.PI / 3);
      sctx.beginPath(); sctx.moveTo(0, 0); sctx.lineTo(0, -19); sctx.stroke();
      sctx.beginPath(); sctx.moveTo(0, -11); sctx.lineTo(-4.5, -15); sctx.moveTo(0, -11); sctx.lineTo(4.5, -15); sctx.stroke();
      sctx.restore();
    }
  }

  let flakes = [];
  let fw = 0, fh = 0, dpr = 1;
  let sizeDirty = true;

  function spawn() {
    const content = document.querySelector('.hero__content');
    const rect = layer.getBoundingClientRect();
    let x = Math.random() * fw;
    let y = Math.random() * fh;
    for (let attempt = 0; attempt < 12; attempt++) {
      x = Math.random() * fw;
      y = Math.random() * fh;
      if (!content) break;
      const cr = content.getBoundingClientRect();
      const insideContent = (cr.left - rect.left - 16) < x && x < (cr.right - rect.left + 16) &&
        (cr.top - rect.top - 16) < y && y < (cr.bottom - rect.top + 16);
      if (!insideContent) break;
    }
    return {
      x: x,
      y: y,
      size: 24 + Math.random() * 12,
      vy: 8 + Math.random() * 10,
      vx: (Math.random() - 0.5) * 6,
      phase: Math.random() * Math.PI * 2,
      active: true,
      respawnAt: 0
    };
  }

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = layer.getBoundingClientRect();
    fw = Math.max(1, rect.width);
    fh = Math.max(1, rect.height);
    canvas.width = Math.round(fw * dpr);
    canvas.height = Math.round(fh * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const target = window.innerWidth <= 768 ? 3 : 5;
    flakes = [];
    for (let i = 0; i < target; i++) flakes.push(spawn());
    render();
  }

  function render() {
    ctx.clearRect(0, 0, fw, fh);
    flakes.forEach(f => {
      if (!f.active) return;
      ctx.save();
      ctx.globalAlpha = 0.72 + 0.2 * Math.sin(f.phase * 1.5);
      ctx.translate(f.x, f.y);
      ctx.rotate(Math.sin(f.phase) * 0.2);
      ctx.drawImage(sprite, -f.size / 2, -f.size / 2, f.size, f.size);
      ctx.restore();
    });
  }

  function update(dt, now) {
    if (sizeDirty) { resize(); sizeDirty = false; }
    flakes.forEach(f => {
      if (!f.active) {
        if (now >= f.respawnAt) {
          Object.assign(f, spawn(), { active: true });
        }
        return;
      }
      f.y += f.vy * dt;
      f.x += f.vx * dt + Math.sin(f.phase += dt * 0.8) * 5 * dt;
      if (f.y - f.size > fh || f.y + f.size < 0 || f.x < -f.size || f.x > fw + f.size) {
        const fresh = spawn();
        fresh.y = -fresh.size;
        Object.assign(f, fresh);
      }
    });
    render();
  }

  if (reduced) {
    layer.style.pointerEvents = 'none';
    resize();
  } else {
    if (window.__torgovchikSnow && !window.__torgovchikSnow.isEnabled()) {
      layer.style.display = 'none';
    }
    const wishes = [
      '❄️ Снежинка поймана!',
      '❄️ Пусть этот год будет волшебным!',
      '❄️ Лови удачу вместе со снегом!',
      '❄️ Снежинка поймана! С праздником!'
    ];
    layer.addEventListener('click', function (ev) {
      const rect = layer.getBoundingClientRect();
      const x = ev.clientX - rect.left;
      const y = ev.clientY - rect.top;
      for (let i = 0; i < flakes.length; i++) {
        const f = flakes[i];
        if (!f.active) continue;
        const dx = x - f.x, dy = y - f.y;
        const r = Math.max(20, f.size * 0.7);
        if (dx * dx + dy * dy <= r * r) {
          ev.preventDefault();
          ev.stopPropagation();
          f.active = false;
          f.respawnAt = performance.now() + 2500;
          if (window.__torgovchikSnow && window.__torgovchikSnow.burst) window.__torgovchikSnow.burst(1200, 1.3);
          showToast(wishes[Math.floor(Math.random() * wishes.length)], 'success');
          return;
        }
      }
      const prev = layer.style.pointerEvents;
      layer.style.pointerEvents = 'none';
      const under = document.elementFromPoint(ev.clientX, ev.clientY);
      layer.style.pointerEvents = prev;
      if (under && under !== layer && under !== document.body && under !== document.documentElement) {
        under.click();
      }
    });
    if (window.__torgovchikSnow && window.__torgovchikSnow.addFrameCallback) {
      window.__torgovchikSnow.addFrameCallback(update);
    }
    resize();
  }

  window.addEventListener('resize', function () { sizeDirty = true; }, { passive: true });
}

function getNyGiftsFound() {
  try {
    const raw = JSON.parse(localStorage.getItem(NY_GIFTS_KEY) || '[]');
    return Array.isArray(raw) ? raw.filter(id => typeof id === 'string') : [];
  } catch (e) { return []; }
}

function initNyGifts() {
  const gifts = Array.from(document.querySelectorAll('.ny-gift[data-gift]'));
  if (!gifts.length) return;
  let found = getNyGiftsFound();
  let done = false;
  try { done = localStorage.getItem(NY_GIFTS_DONE_KEY) === '1'; } catch (e) {}
  gifts.forEach(g => {
    if (done || found.includes(g.dataset.gift)) g.classList.add('is-found');
  });

  gifts.forEach(btn => {
    btn.addEventListener('click', function () {
      if (done) return;
      const id = btn.dataset.gift;
      found = getNyGiftsFound();
      if (found.includes(id)) return;
      found.push(id);
      try { localStorage.setItem(NY_GIFTS_KEY, JSON.stringify(found)); } catch (e) {}
      btn.classList.add('is-found');
      if (window.__torgovchikSnow && window.__torgovchikSnow.burst) window.__torgovchikSnow.burst(1500, 1.3);
      if (found.length >= NY_GIFT_TOTAL) {
        done = true;
        try { localStorage.setItem(NY_GIFTS_DONE_KEY, '1'); } catch (e) {}
        gifts.forEach(g => g.classList.add('is-found'));
        showToast('🎉 Ты нашёл все подарки! Значок «Охотник за подарками» добавлен в профиль', 'success');
        if (currentUser && currentUser.telegram) renderProfileBadge(currentUser.telegram);
      } else {
        showToast('🎁 Подарок найден (' + found.length + '/' + NY_GIFT_TOTAL + ')', 'success');
      }
    });
  });
}

// =============================================
// ===== СПOTLIGHT + 3D-TILT КАРТОЧЕК (Glass Noir) =====
// =============================================
// Обновляет --mx/--my для подсветки, следующей за курсором,
// и --tilt-x/--tilt-y для лёгкого 3D-наклона карточки.
// Делегирование — работает и для динамически созданных карточек.
// Наклон включается только для точного указателя (мышь/трекпад)
// и отключается при prefers-reduced-motion: reduce.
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
    // Курсор в центре → 0deg, у краёв → до ±TILT_MAX_DEG.
    // Знаки подобраны так, что карточка наклоняется «под» курсор.
    var nx = (px / rect.width) - 0.5;
    var ny = (py / rect.height) - 0.5;
    card.style.setProperty('--tilt-x', (-ny * TILT_MAX_DEG * 2).toFixed(2) + 'deg');
    card.style.setProperty('--tilt-y', (nx * TILT_MAX_DEG * 2).toFixed(2) + 'deg');
}, { passive: true });

// Уход курсора с карточки — плавно возвращаем ровную плоскость
document.addEventListener('pointerout', function (e) {
    var card = e.target.closest ? e.target.closest('.product-card') : null;
    if (!card || (e.relatedTarget && card.contains(e.relatedTarget))) return;
    if (tiltActiveCard === card) tiltActiveCard = null;
    resetCardTilt(card);
});

// =============================================
// ===== 3D-TILT ПРОФИЛЬНОГО ПАСПОРТА =====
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
// ===== SCROLL REVEAL (появление при скролле) =====
// =============================================
// Карточки товаров, блоки «О нас» и заголовки секций плавно проявляются,
// когда попадают в экран (IntersectionObserver), с каскадной задержкой
// внутри ряда. При prefers-reduced-motion всё остаётся видимым без анимаций.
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
  // Каскад: индекс среди .reveal-соседей даёт задержку появления
  const siblings = el.parentElement
    ? Array.prototype.filter.call(el.parentElement.children, c => c.classList && c.classList.contains('reveal'))
    : [];
  const idx = siblings.indexOf(el);
  if (idx > 0) el.style.transitionDelay = Math.min(idx * 70, 350) + 'ms';
  el.classList.add('reveal--visible');
  // После анимации снимаем reveal-классы: возвращаем элементу его
  // собственные transition (ховеры карточек и т.п.)
  let done = false;
  const finish = () => {
    if (done) return; done = true;
    el.classList.remove('reveal', 'reveal--visible');
    el.style.transitionDelay = '';
  };
  el.addEventListener('transitionend', finish, { once: true });
  setTimeout(finish, 900); // фолбэк, если transitionend не сработал
}

// Навешивает наблюдение на все скрытые .reveal в области (или в документе).
// Вызывается на старте и после каждой перерисовки каталога.
function observeReveals(root) {
  const scope = root || document;
  if (!revealObserver) {
    scope.querySelectorAll('.reveal').forEach(el => el.classList.add('reveal--visible'));
    return;
  }
  scope.querySelectorAll('.reveal:not(.reveal--visible)').forEach(el => revealObserver.observe(el));
}

function initScrollReveal() {
  if (prefersReducedMotion) return; // без движения — ничего не прячем
  document.querySelectorAll('.about__card, .section-title').forEach(el => el.classList.add('reveal'));
  observeReveals();
}

// =============================================
// ===== ОЦЕНКА МАГАЗИНА =====
// =============================================
const RATING_KEY = 'torgovchik_rated';
const ratingStarsWrap = document.getElementById('ratingStars');
const ratingValueEl = document.getElementById('ratingValue');
const ratingVotesEl = document.getElementById('ratingVotes');
const ratingThanksEl = document.getElementById('ratingThanks');
let ratingLocked = false;

function ratingVotesWord(n) {
  const mod10 = n % 10, mod100 = n % 100;
  if (mod10 === 1 && mod100 !== 11) return 'голос';
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return 'голоса';
  return 'голосов';
}

// Ответ воркера парсим терпеливо: average/avg/score и count/votes/total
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
    ratingValueEl.textContent = '—';
    ratingVotesEl.textContent = 'Станьте первым!';
  } else {
    if (data.average != null) {
      ratingValueEl.textContent = data.average;
      ratingValueEl.classList.remove('rating__score--pulse');
      void ratingValueEl.offsetWidth; // перезапуск анимации при изменении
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
    ratingThanksEl.textContent = 'Спасибо за вашу оценку! Вы поставили ' + value + ' из 10';
  } else {
    ratingThanksEl.textContent = 'Спасибо за вашу оценку!';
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
    html += '<button class="rating__star" type="button" data-value="' + i + '" aria-label="Оценить на ' + i + ' из 10">' + starPath + '</button>';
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
      showToast('Не удалось отправить оценку. Попробуйте ещё раз.', 'error');
    }
  });
}

function initShopRating() {
  if (!ratingStarsWrap) return;
  buildRatingStars();

  // Уже голосовал — звёзды не показываем, сразу благодарность
  const rated = localStorage.getItem(RATING_KEY);
  if (rated) {
    const value = parseInt(rated, 10);
    if (value >= 1 && value <= 10) showRatingThanks(value); else showRatingThanks(null);
    ratingStarsWrap.style.display = 'none';
  }

  fetchShopRating().then(function (data) {
    if (data) renderRatingAverage(data); else ratingValueEl.textContent = '—';
  });
}

// =============================================
// ===== МОБИЛЬНАЯ ПАНЕЛЬ ВКЛАДОК =====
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
      ? '1 покупка = 1 билет. Чем больше билетов, тем выше шанс в розыгрыше.'
      : 'Войди в профиль, чтобы видеть свой баланс билетиков.';
  }
  if (actionEl) actionEl.textContent = loggedIn ? 'Открыть профиль' : 'Войти в профиль';

  ticketsModalCtrl.openFn();
}

function openSettingsModal() {
  syncSnowToggle();
  applyNyLights(isNyLightsOn());
  settingsModalCtrl.openFn();
}

function syncSnowToggle() {
  const btn = document.getElementById('snowToggle');
  if (!btn) return;
  let enabled = true;
  if (window.__torgovchikSnow) {
    enabled = window.__torgovchikSnow.isEnabled();
  } else {
    try { enabled = localStorage.getItem('torgovchik_snow_disabled') !== '1'; } catch (e) {}
  }
  btn.classList.toggle('is-on', enabled);
  btn.setAttribute('aria-checked', enabled ? 'true' : 'false');
}

function toggleSnowAnimation() {
  if (!window.__torgovchikSnow) return;
  window.__torgovchikSnow.setEnabled(!window.__torgovchikSnow.isEnabled());
  syncSnowToggle();
}

function clearSiteCache() {
  try { localStorage.clear(); } catch (e) {}
  window.location.reload();
}

function shareSite() {
  const url = window.location.origin + window.location.pathname;
  if (navigator.share) {
    navigator.share({
      title: 'Torgovchik',
      text: 'Загляни в Torgovchik — магазин POD-жидкостей',
      url: url
    }).catch(function () {});
    return;
  }
  copySiteLink(url);
}

function copySiteLink(url) {
  const done = function () {
    if (typeof showToast === 'function') showToast('Ссылка скопирована', 'success');
  };
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(url).then(done).catch(function () { legacyCopy(url, done); });
  } else {
    legacyCopy(url, done);
  }
}

function legacyCopy(text, done) {
  try {
    const area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.opacity = '0';
    document.body.appendChild(area);
    area.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(area);
    if (ok && typeof done === 'function') done();
  } catch (e) {}
}

function resetAllSettings() {
  try {
    const cart = localStorage.getItem('torgovchik_cart');
    localStorage.clear();
    if (cart !== null) localStorage.setItem('torgovchik_cart', cart);
  } catch (e) {}
  window.location.reload();
}


function initBonusCarousel() {
  const viewport = document.getElementById('bonusCarousel');
  if (!viewport) return;
  const dotsBox = document.querySelector('.tickets-promo__dots');
  const track = viewport.querySelector('.tickets-promo__track');
  const slides = Array.from(viewport.querySelectorAll('.tickets-promo__slide'));
  if (dotsBox) {
    dotsBox.innerHTML = slides.map((_, i) => '<span class="tickets-promo__dot' + (i === 0 ? ' is-active' : '') + '" data-bonus-dot="' + i + '"></span>').join('');
  }
  const dots = Array.from(dotsBox ? dotsBox.querySelectorAll('[data-bonus-dot]') : document.querySelectorAll('[data-bonus-dot]'));
  const prev = document.querySelector('.tickets-promo__nav--prev');
  const next = document.querySelector('.tickets-promo__nav--next');
  if (!track || slides.length === 0) return;

  const getIndex = () => {
    const w = viewport.clientWidth || 1;
    return Math.max(0, Math.min(slides.length - 1, Math.round(viewport.scrollLeft / w)));
  };
  const updateNav = (i) => {
    const atStart = i <= 0;
    const atEnd = i >= slides.length - 1;
    if (prev) {
      prev.disabled = atStart;
      prev.setAttribute('aria-disabled', String(atStart));
    }
    if (next) {
      next.disabled = atEnd;
      next.setAttribute('aria-disabled', String(atEnd));
    }
  };
  const setDots = (i) => {
    dots.forEach((d, idx) => d.classList.toggle('is-active', idx === i));
    updateNav(i);
  };
  const goTo = (i) => {
    const clamped = Math.max(0, Math.min(slides.length - 1, i));
    viewport.scrollTo({ left: clamped * viewport.clientWidth, behavior: 'smooth' });
    setDots(clamped);
  };

  prev && prev.addEventListener('click', () => goTo(getIndex() - 1));
  next && next.addEventListener('click', () => goTo(getIndex() + 1));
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

  setDots(getIndex());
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
// ===== ЗАПУСК =====
// =============================================
function scheduleIdle(callback, timeout) {
  if ('requestIdleCallback' in window) {
    requestIdleCallback(callback, { timeout: timeout || 2000 });
  } else {
    setTimeout(callback, Math.min(timeout || 1200, 1500));
  }
}

initAgeGate();
initNyLights();
initNyCountdown();
initNyHeroFlakes();
initNyGifts();
initScrollReveal();
initScrollToTop();
initMobileTabbar();
initHomeCategoryCards();
initCatalogSearch();
  initBonusCarousel();
checkReferral();
initProfile();
loadFavoritesFromStorage();
loadCartFromStorage(false);
loadProducts();
scheduleIdle(initShopRating, 1500);
scheduleIdle(checkAnnouncement, 2500);
