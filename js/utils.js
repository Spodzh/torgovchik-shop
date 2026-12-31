// =============================================
// ===== ЧИСТЫЕ УТИЛИТЫ (тестируемые) =====
// =============================================
(function (window) {
  'use strict';

  function validateTelegramUsername(raw) {
    if (typeof raw !== 'string') return 'Введите Telegram username';
    const clean = raw.trim().startsWith('@') ? raw.trim().slice(1) : raw.trim();
    if (clean.length === 0) return 'Введите Telegram username';
    if (clean.length < 5) return 'Username должен быть минимум 5 символов';
    if (clean.length > 32) return 'Username должен быть максимум 32 символа';
    if (!/^[a-zA-Z]/.test(clean)) return 'Username должен начинаться с буквы';
    if (!/^[a-zA-Z0-9_]+$/.test(clean)) return 'Только латиница, цифры и _';
    if (clean.endsWith('_')) return 'Username не может заканчиваться на _';
    if (clean.includes('__')) return 'Нельзя использовать __ подряд';
    return null;
  }

  function normalizeTelegramUsername(raw) {
    if (typeof raw !== 'string') return '';
    const trimmed = raw.trim();
    return trimmed.startsWith('@') ? trimmed.slice(1) : trimmed;
  }

  // Экранирование пользовательских/серверных данных перед вставкой в innerHTML
  // (текстовые узлы и значения атрибутов в двойных/одинарных кавычках)
  function escapeHtml(raw) {
    if (typeof raw !== 'string' && typeof raw !== 'number') return '';
    return String(raw)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function generateUUID() {
    if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
      return crypto.randomUUID();
    }
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function (c) {
      const r = (Math.random() * 16) | 0;
      const v = c === 'x' ? r : (r & 0x3) | 0x8;
      return v.toString(16);
    });
  }

  function isValidUUID(uuid) {
    if (typeof uuid !== 'string') return false;
    return /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(uuid);
  }

  function roundPrice(value) {
    const n = Number(value);
    if (!isFinite(n)) return 0;
    return Number(Math.round(Number(n + 'e2')) + 'e-2');
  }

  // Валидация цены для отображения: «12.3» → «12.30», NaN → «0.00»
  function formatPrice(value) {
    const n = Number(value);
    return (isFinite(n) ? n : 0).toFixed(2);
  }

  function calculateCartTotal(items, discountPercent) {
    if (!Array.isArray(items)) return 0;
    const subtotal = items.reduce(function (sum, item) {
      const price = Number(item && item.price) || 0;
      const qty = parseInt(item && item.quantity, 10) || 0;
      return sum + price * qty;
    }, 0);
    const discount = Number(discountPercent) || 0;
    if (discount > 0) {
      return roundPrice(subtotal * (1 - discount / 100));
    }
    return roundPrice(subtotal);
  }

  function countCartItems(items) {
    if (!Array.isArray(items)) return 0;
    return items.reduce(function (sum, item) {
      return sum + (parseInt(item && item.quantity, 10) || 0);
    }, 0);
  }

  function isFavorite(favorites, productId) {
    if (!Array.isArray(favorites)) return false;
    return favorites.indexOf(productId) !== -1;
  }

  function toggleFavoriteInList(favorites, productId) {
    const arr = Array.isArray(favorites) ? favorites.slice() : [];
    const idx = arr.indexOf(productId);
    if (idx >= 0) {
      arr.splice(idx, 1);
      return { list: arr, added: false };
    }
    arr.push(productId);
    return { list: arr, added: true };
  }

  const CACHE_KEYS = {
    products: 'torgovchik_catalog_cache_v1_products',
    stats: 'torgovchik_catalog_cache_v1_stats',
    promocodes: 'torgovchik_catalog_cache_v1_promocodes'
  };
  const CACHE_MAX_AGE = 24 * 60 * 60 * 1000;

  function isCacheFresh(cachedAt, maxAgeMs, now) {
    const ts = Number(cachedAt);
    const maxAge = Number(maxAgeMs);
    const current = now == null ? Date.now() : Number(now);
    if (!isFinite(ts) || ts <= 0 || !isFinite(current)) return false;
    if (maxAge === Infinity) return true;
    if (!isFinite(maxAge) || maxAge < 0) return false;
    return current - ts <= maxAge;
  }

  function readCache(key, maxAgeMs) {
    try {
      const raw = localStorage.getItem(key);
      if (!raw) return null;
      const cached = JSON.parse(raw);
      if (!cached || typeof cached !== 'object' || !('data' in cached)) return null;
      if (!isCacheFresh(cached.ts, maxAgeMs == null ? CACHE_MAX_AGE : maxAgeMs, Date.now())) return null;
      return cached.data;
    } catch (e) {
      return null;
    }
  }

  function writeCache(key, data) {
    try {
      localStorage.setItem(key, JSON.stringify({ ts: Date.now(), data: data }));
      return true;
    } catch (e) {
      return false;
    }
  }

  // =============================================
  // ===== КАРТИНКИ ТОВАРОВ (ImgBB + fallback) =====
  // =============================================
  const PRODUCT_IMG_PLACEHOLDER = 'assets/placeholder.svg';
  const PRODUCT_IMG_MAX_RETRIES = 2;
  const PRODUCT_IMG_RETRY_DELAY = 3000;

  function addRetryParam(src, retryIndex) {
    try {
      const url = new URL(src, window.location.href);
      url.searchParams.set('retry', String(retryIndex));
      return url.href;
    } catch (e) {
      const separator = String(src).indexOf('?') === -1 ? '?' : '&';
      return src + separator + 'retry=' + retryIndex;
    }
  }

  // Вызывается из inline onerror у <img> товара (см. createProductImage).
  // Сначала показывает placeholder, затем до 2 раз повторяет загрузку
  // оригинала с cache-busting параметром ?retry=N (пауза 3 секунды).
  function retryProductImage(img) {
    if (!img || img.tagName !== 'IMG') return;

    // Ошибка самого placeholder'а не должна запускать новый цикл
    const currentSrc = img.getAttribute('src') || '';
    if (currentSrc.indexOf(PRODUCT_IMG_PLACEHOLDER) !== -1) return;

    const originalSrc = img.getAttribute('data-product-img-original') || currentSrc;
    if (!originalSrc) {
      img.setAttribute('src', PRODUCT_IMG_PLACEHOLDER);
      return;
    }

    let attempts = parseInt(img.getAttribute('data-product-img-attempts'), 10);
    if (!isFinite(attempts) || attempts < 0) attempts = 0;

    if (attempts >= PRODUCT_IMG_MAX_RETRIES) {
      img.setAttribute('src', PRODUCT_IMG_PLACEHOLDER);
      return;
    }

    const nextAttempt = attempts + 1;
    img.setAttribute('data-product-img-attempts', String(nextAttempt));
    img.setAttribute('src', PRODUCT_IMG_PLACEHOLDER);

    window.setTimeout(function () {
      if (!img.isConnected) return;
      if ((img.getAttribute('data-product-img-original') || '') !== originalSrc) return;
      img.setAttribute('src', addRetryParam(originalSrc, nextAttempt));
    }, PRODUCT_IMG_RETRY_DELAY);
  }

  // Inline onerror не умеет замыкания — даём ему глобальную функцию
  window.__torgovchikProductImgRetry = retryProductImage;

  // Единый рендер <img> товара: no-referrer + CORS + умный retry.
  // options: { loading, decoding, fetchpriority, sizes }
  function createProductImage(src, alt, className, options) {
    const safeSrc = escapeHtml(src == null ? '' : src);
    const safeAlt = escapeHtml(alt == null ? '' : alt);
    let attrs = ' referrerpolicy="no-referrer" crossorigin="anonymous"';
    attrs += ' onerror="window.__torgovchikProductImgRetry && window.__torgovchikProductImgRetry(this)"';
    attrs += ` data-product-img-original="${safeSrc}"`;

    if (className) attrs += ` class="${escapeHtml(className)}"`;
    if (options) {
      if (options.loading) attrs += ` loading="${escapeHtml(options.loading)}"`;
      if (options.decoding) attrs += ` decoding="${escapeHtml(options.decoding)}"`;
      if (options.fetchpriority) attrs += ` fetchpriority="${escapeHtml(options.fetchpriority)}"`;
      if (options.sizes) attrs += ` sizes="${escapeHtml(options.sizes)}"`;
    }

    return `<img src="${safeSrc}" alt="${safeAlt}"${attrs}>`;
  }


  const ICON_PATHS = {
    info: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>',
    success: '<circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>',
    error: '<circle cx="12" cy="12" r="10"/><path d="m15 9-6 6"/><path d="m9 9 6 6"/>',
    warning: '<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><path d="M12 9v4"/><path d="M12 17h.01"/>',
    trash: '<path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/><line x1="10" x2="10" y1="11" y2="17"/><line x1="14" x2="14" y1="11" y2="17"/>',
    heart: '<path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>',
    heartCrack: '<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/><path d="m12 13-1-1 2-2-3-3 2-2"/>',
    user: '<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
    users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
    ticket: '<path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z"/><path d="M13 5v2"/><path d="M13 17v2"/><path d="M13 11v2"/>',
    package: '<path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/>',
    clock: '<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',
    leaf: '<path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/>',
    close: '<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    plus: '<line x1="12" x2="12" y1="5" y2="19"/><line x1="5" x2="19" y1="12" y2="12"/>',
    minus: '<line x1="5" x2="19" y1="12" y2="12"/>',
    arrowLeft: '<path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>',
    eye: '<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>',
    eyeOff: '<path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/>',
    flame: '<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/>',
    music: '<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',
    zap: '<path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z"/>',
    share: '<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" x2="15.42" y1="13.51" y2="17.49"/><line x1="15.41" x2="8.59" y1="6.51" y2="10.49"/>',
    copy: '<rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',
    bag: '<path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/>'
  };

  function icon(name, size, options) {
    const paths = ICON_PATHS[name];
    if (!paths) return '';
    const s = size || 16;
    const opts = options || {};
    let attrs = '';
    if (opts.className) attrs += ' class="' + escapeHtml(opts.className) + '"';
    if (opts.style) attrs += ' style="' + escapeHtml(opts.style) + '"';
    return '<svg width="' + s + '" height="' + s + '" viewBox="0 0 24 24" fill="' + (opts.fill ? 'currentColor' : 'none') + '" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"' + attrs + ' aria-hidden="true">' + paths + '</svg>';
  }

  function renderRecentlyViewed(products, ids, options) {
    const opts = options || {};
    const section = document.getElementById(opts.sectionId || 'recentlyViewedSection');
    const grid = document.getElementById(opts.gridId || 'recentlyViewedGrid');
    if (!section || !grid) return;
    const excludeId = opts.excludeId == null ? null : String(opts.excludeId);
    const max = opts.max || 12;
    const items = (ids || [])
      .map(id => (products || []).find(p => String(p.id) === String(id)))
      .filter(Boolean)
      .filter(p => !excludeId || String(p.id) !== excludeId)
      .slice(0, max);
    if (items.length === 0) {
      section.style.display = 'none';
      grid.innerHTML = '';
      return;
    }
    section.style.display = 'block';
    grid.innerHTML = items.map(p => `
      <a href="product.html?id=${encodeURIComponent(String(p.id))}" class="recently-viewed__card">
        ${createProductImage(p.image, p.name, 'recently-viewed__image', { loading: 'lazy', decoding: 'async' })}
        <div class="recently-viewed__name">${escapeHtml(p.name)}</div>
        <div class="recently-viewed__brand">${escapeHtml(p.brand)}</div>
        <div class="recently-viewed__price">${escapeHtml(p.price)} BYN</div>
      </a>
    `).join('');
  }

  window.Utils = {
    icon: icon,
    createProductImage: createProductImage,
    retryProductImage: retryProductImage,
    validateTelegramUsername: validateTelegramUsername,
    normalizeTelegramUsername: normalizeTelegramUsername,
    escapeHtml: escapeHtml,
    generateUUID: generateUUID,
    isValidUUID: isValidUUID,
    roundPrice: roundPrice,
    formatPrice: formatPrice,
    calculateCartTotal: calculateCartTotal,
    countCartItems: countCartItems,
    isFavorite: isFavorite,
    toggleFavoriteInList: toggleFavoriteInList,
    CACHE_KEYS: CACHE_KEYS,
    CACHE_MAX_AGE: CACHE_MAX_AGE,
    isCacheFresh: isCacheFresh,
    readCache: readCache,
    writeCache: writeCache,
    renderRecentlyViewed: renderRecentlyViewed,
    ICON_PATHS: ICON_PATHS
  };
})(window);