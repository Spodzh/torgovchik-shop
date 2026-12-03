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

  window.Utils = {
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