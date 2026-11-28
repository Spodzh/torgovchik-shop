(function () {
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var categoryTitles = {
    liquids: 'Жидкости',
    coils: 'Испарители',
    snus: 'Снюс',
    disposables: 'Одноразки'
  };

  function activeCategory() {
    var active = document.querySelector('.beta-rail .category-btn.active') || document.querySelector('.category-btn-mobile.active');
    return active && active.dataset.category ? active.dataset.category : 'liquids';
  }

  function syncCategoryHud() {
    var category = activeCategory();
    var title = categoryTitles[category] || 'Жидкости';
    var railLabel = document.querySelector('[data-beta-category]');
    var catalogTitle = document.querySelector('[data-beta-catalog-title]');
    if (railLabel) railLabel.textContent = title.toUpperCase();
    if (catalogTitle) catalogTitle.textContent = title.toUpperCase();
  }

  document.querySelectorAll('.category-btn, .category-btn-mobile').forEach(function (btn) {
    btn.addEventListener('click', function () {
      window.setTimeout(syncCategoryHud, 0);
    });
  });
  syncCategoryHud();

  function getGrid() {
    return document.querySelector('#categoryContent .catalog__grid');
  }

  function updateArrows() {
    var grid = getGrid();
    var buttons = document.querySelectorAll('[data-carousel-dir]');
    if (!grid) {
      buttons.forEach(function (btn) { btn.disabled = true; });
      return;
    }
    var maxScroll = Math.max(0, grid.scrollWidth - grid.clientWidth - 2);
    buttons.forEach(function (btn) {
      var dir = Number(btn.dataset.carouselDir);
      btn.disabled = dir < 0 ? grid.scrollLeft <= 2 : grid.scrollLeft >= maxScroll;
    });
  }

  document.querySelectorAll('[data-carousel-dir]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var grid = getGrid();
      if (!grid) return;
      var dir = Number(btn.dataset.carouselDir) || 1;
      var step = Math.max(260, Math.round(grid.clientWidth * 0.8));
      grid.scrollBy({ left: dir * step, behavior: reduceMotion ? 'auto' : 'smooth' });
    });
  });

  document.addEventListener('scroll', function (event) {
    if (event.target && event.target.matches && event.target.matches('.catalog__grid')) updateArrows();
  }, true);

  var categoryContent = document.getElementById('categoryContent');
  if (categoryContent && window.MutationObserver) {
    new MutationObserver(function () {
      window.setTimeout(updateArrows, 0);
    }).observe(categoryContent, { childList: true });
  }
  updateArrows();

  var tabs = Array.prototype.slice.call(document.querySelectorAll('.beta-tab'));
  function setActiveTab(id) {
    tabs.forEach(function (tab) {
      tab.classList.toggle('is-active', tab.getAttribute('href') === '#' + id);
    });
  }

  tabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      var href = tab.getAttribute('href');
      if (href && href.charAt(0) === '#') setActiveTab(href.slice(1));
    });
  });

  var trackedSections = ['top', 'catalog'];
  function syncTabOnScroll() {
    if (!tabs.length) return;
    var line = window.scrollY + Math.round(window.innerHeight * 0.35);
    var current = 'top';
    trackedSections.forEach(function (id) {
      var section = document.getElementById(id);
      if (section && section.offsetTop <= line) current = id;
    });
    setActiveTab(current);
  }
  window.addEventListener('scroll', syncTabOnScroll, { passive: true });
  syncTabOnScroll();

  var cartPanel = document.getElementById('cartPanel');
  var cartHandle = document.getElementById('cartHandle');
  if (cartPanel && cartHandle && typeof closeCart === 'function') {
    var startY = 0;
    var deltaY = 0;
    var dragging = false;

    cartHandle.addEventListener('touchstart', function (event) {
      startY = event.touches[0].clientY;
      deltaY = 0;
      dragging = true;
      cartPanel.style.transition = 'none';
    }, { passive: true });

    cartHandle.addEventListener('touchmove', function (event) {
      if (!dragging) return;
      deltaY = Math.max(0, event.touches[0].clientY - startY);
      cartPanel.style.transform = 'translateY(' + deltaY + 'px)';
    }, { passive: true });

    cartHandle.addEventListener('touchend', function () {
      if (!dragging) return;
      dragging = false;
      cartPanel.style.transition = '';
      if (deltaY > 90) {
        cartPanel.style.transform = '';
        closeCart();
      } else {
        cartPanel.style.transform = '';
      }
    }, { passive: true });
  }

  function bindCount(sourceId, selector) {
    var source = document.getElementById(sourceId);
    var targets = document.querySelectorAll(selector);
    if (!source || !targets.length) return;
    var sync = function () {
      targets.forEach(function (target) { target.textContent = source.textContent; });
    };
    if (window.MutationObserver) {
      new MutationObserver(sync).observe(source, { childList: true, characterData: true, subtree: true });
    }
    sync();
  }

  bindCount('cartCount', '[data-beta-cart-count]');
  bindCount('favoritesCount', '[data-beta-fav-count]');
})();
