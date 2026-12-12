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

  window.Utils = {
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
    writeCache: writeCache
  };
})(window);