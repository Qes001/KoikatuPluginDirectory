(function () {
  'use strict';

  const PAGE_SIZE = 20;
  const input = document.getElementById('searchInput');
  const themeToggle = document.getElementById('themeToggle');
  const categoryBtn = document.getElementById('categoryBtn');
  const categoryMenu = document.getElementById('categoryMenu');
  const categoryWrap = document.getElementById('categoryWrap');
  const indexNode = document.getElementById('plugin-index');
  const grid = document.getElementById('pluginGrid');
  const paginationSlot = document.getElementById('paginationSlot');
  const resultBar = document.querySelector('.result-bar span');

  const initialGrid = grid ? grid.innerHTML : '';
  const initialPagination = paginationSlot ? paginationSlot.innerHTML : '';
  const initialResult = resultBar ? resultBar.innerHTML : '';

  let items = [];
  let activeCategory = '';
  let homeURL = '/';
  let currentPage = 1;

  if (indexNode) {
    try {
      items = JSON.parse(indexNode.textContent) || [];
      activeCategory = indexNode.dataset.category || '';
      homeURL = indexNode.dataset.home || '/';
    } catch (e) {
      items = [];
    }
  }

  function escapeHtml(value) {
    return String(value == null ? '' : value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function paginationHtml(page, totalPages) {
    const parts = [];
    const btn = function (n, label, disabled) {
      return '<button class="page-btn' + (n === page ? ' is-current' : '') + '" type="button" data-spage="' + n + '"' +
        (disabled ? ' disabled' : '') + '>' + label + '</button>';
    };
    parts.push(btn(page - 1, '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m15 18-6-6 6-6"/></svg>', page === 1));
    for (let n = 1; n <= totalPages; n++) parts.push(btn(n, String(n), false));
    parts.push(btn(page + 1, '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg>', page === totalPages));
    return '<nav class="pagination" aria-label="分页">' + parts.join('') + '</nav>';
  }

  function renderResults(query) {
    if (!grid || !paginationSlot) return;
    const q = query.trim().toLowerCase();
    const matched = items.filter(function (item) {
      if (activeCategory && item.category !== activeCategory) return false;
      return !q || String(item.search || '').toLowerCase().includes(q);
    });
    const totalPages = Math.max(1, Math.ceil(matched.length / PAGE_SIZE));
    currentPage = Math.min(Math.max(1, currentPage), totalPages);
    const slice = matched.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);

    grid.innerHTML = slice.length
      ? slice.map(function (item) { return item.card; }).join('')
      : '<div class="empty-state"><div class="empty-icon">🔍</div><h2>没有找到匹配的插件</h2>' +
        '<p>换个关键词，或清除搜索框试试。</p></div>';
    paginationSlot.innerHTML = paginationHtml(currentPage, totalPages);
    if (resultBar) {
      resultBar.innerHTML = '共找到 <strong>' + matched.length + '</strong> 个插件' +
        (query.trim() ? ' · 搜索：“' + escapeHtml(query.trim()) + '”' : '') +
        (totalPages > 1 ? ' · 第 ' + currentPage + ' / ' + totalPages + ' 页' : '');
    }
  }

  function resetResults() {
    if (grid) grid.innerHTML = initialGrid;
    if (paginationSlot) paginationSlot.innerHTML = initialPagination;
    if (resultBar) resultBar.innerHTML = initialResult;
    currentPage = 1;
  }

  if (input) {
    input.addEventListener('input', function () {
      const query = input.value.trim();
      if (indexNode) {
        currentPage = 1;
        if (query) renderResults(query);
        else resetResults();
      } else if (query) {
        window.location.href = homeURL + '?q=' + encodeURIComponent(query);
      }
    });
  }

  const params = new URLSearchParams(window.location.search);
  const initialQuery = params.get('q');
  if (initialQuery && indexNode && input) {
    input.value = initialQuery;
    currentPage = 1;
    renderResults(initialQuery);
  }

  if (paginationSlot) {
    paginationSlot.addEventListener('click', function (e) {
      const btn = e.target.closest('[data-spage]');
      if (!btn || btn.disabled) return;
      currentPage = Number(btn.dataset.spage);
      renderResults(input ? input.value : '');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  if (themeToggle) {
    themeToggle.addEventListener('click', function () {
      const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
      document.documentElement.dataset.theme = next;
      try { localStorage.setItem('qes-directory-theme', next); } catch (e) {}
    });
  }

  function closeCategoryMenu() {
    if (!categoryMenu || !categoryBtn) return;
    categoryMenu.hidden = true;
    categoryBtn.setAttribute('aria-expanded', 'false');
  }

  if (categoryBtn && categoryMenu) {
    categoryBtn.addEventListener('click', function (e) {
      e.stopPropagation();
      const open = categoryMenu.hidden;
      categoryMenu.hidden = !open;
      categoryBtn.setAttribute('aria-expanded', String(open));
    });
    document.addEventListener('click', function (e) {
      if (categoryWrap && !categoryWrap.contains(e.target)) closeCategoryMenu();
    });
  }

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeCategoryMenu();
    if (e.key === '/' && input && !/^(INPUT|TEXTAREA)$/.test(document.activeElement.tagName)) {
      e.preventDefault();
      input.focus();
      input.select();
    }
  });
})();
