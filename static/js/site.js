(function () {
  'use strict';

  const PAGE_SIZE = 20;
  const input = document.getElementById('searchInput');
  const themeToggle = document.getElementById('themeToggle');
  const langToggle = document.getElementById('langToggle');
  const categoryBtn = document.getElementById('categoryBtn');
  const categoryMenu = document.getElementById('categoryMenu');
  const categoryWrap = document.getElementById('categoryWrap');
  const indexNode = document.getElementById('plugin-index');
  const grid = document.getElementById('pluginGrid');
  const paginationSlot = document.getElementById('paginationSlot');
  const resultBar = document.querySelector('.result-bar span');
  const sortSelect = document.getElementById('sortSelect');

  const initialGrid = grid ? grid.innerHTML : '';
  const initialPagination = paginationSlot ? paginationSlot.innerHTML : '';
  const initialResult = resultBar ? resultBar.innerHTML : '';
  const initialResultI18n = resultBar ? resultBar.getAttribute('data-i18n') : null;
  const initialResultCount = resultBar ? resultBar.getAttribute('data-count') : null;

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

  const I18N = {
    zh: {
      selectCategory: '选择插件分类',
      searchPlaceholder: '搜索插件、标签…',
      switchLanguage: '切换语言',
      themeToggle: '切换明暗主题',
      viewDetails: '查看详情',
      prevPage: '上一页',
      nextPage: '下一页',
      pagination: '分页',
      eyebrow: 'Plugin Directory',
      homeIntro: function (el) { return '收录 ' + el.dataset.count + ' 个插件 · 按分类浏览、搜索或查看详细说明'; },
      categoryIntro: function (el) { return '该分类下共 ' + el.dataset.count + ' 个插件'; },
      sectionIntro: function (el) { return '共 ' + el.dataset.count + ' 个插件'; },
      viewAll: '查看全部分类',
      resultCount: function (el) { return '共找到 <strong>' + el.dataset.count + '</strong> 个插件'; },
      resultQuery: function (el) { return ' · 搜索：“' + escapeHtml(el.dataset.query) + '”'; },
      resultPages: function (el) { return ' · 第 ' + el.dataset.page + ' / ' + el.dataset.total + ' 页'; },
      sortBy: '更新时间',
      sortDirection: '选择更新时间排序方向',
      sortNewest: '时间反向（新→旧）',
      sortOldest: '时间正向（旧→新）',
      emptyTitle: '没有找到匹配的插件',
      emptyDesc: '换个关键词，或清除搜索框试试。',
      backToDirectory: '返回插件目录',
      version: '版本',
      author: '作者',
      updated: '更新',
      platforms: '支持',
      download: '下载插件',
      projectPage: '项目主页',
      latestRelease: '最新版本',
      releaseHint: '文章创建时记录的版本文件',
      directDownload: '直接下载',
      proxyDownload: '加速下载',
      relatedPlugins: '相关插件'
    },
    en: {
      selectCategory: 'Select a category',
      searchPlaceholder: 'Search plugins, tags…',
      switchLanguage: 'Switch language',
      themeToggle: 'Toggle light/dark theme',
      viewDetails: 'View details',
      prevPage: 'Previous page',
      nextPage: 'Next page',
      pagination: 'Pagination',
      eyebrow: 'Plugin Directory',
      homeIntro: function (el) {
        const n = el.dataset.count;
        return n + (n === '1' ? ' plugin indexed' : ' plugins indexed') + ' · Browse by category, search, or read details';
      },
      categoryIntro: function (el) {
        const n = el.dataset.count;
        return n + (n === '1' ? ' plugin' : ' plugins') + ' in this category';
      },
      sectionIntro: function (el) {
        const n = el.dataset.count;
        return n + (n === '1' ? ' plugin' : ' plugins');
      },
      viewAll: 'View all categories',
      resultCount: function (el) {
        const n = el.dataset.count;
        return '<strong>' + n + '</strong> ' + (n === '1' ? 'plugin found' : 'plugins found');
      },
      resultQuery: function (el) { return ' · Search: “' + escapeHtml(el.dataset.query) + '”'; },
      resultPages: function (el) { return ' · Page ' + el.dataset.page + ' / ' + el.dataset.total; },
      sortBy: 'Updated',
      sortDirection: 'Choose update date sort order',
      sortNewest: 'Newest first',
      sortOldest: 'Oldest first',
      emptyTitle: 'No matching plugins',
      emptyDesc: 'Try another keyword or clear the search box.',
      backToDirectory: 'Back to directory',
      version: 'Version',
      author: 'Author',
      updated: 'Updated',
      platforms: 'Platforms',
      download: 'Download',
      projectPage: 'Project page',
      latestRelease: 'Latest release',
      releaseHint: 'Files recorded when this page was created',
      directDownload: 'Direct download',
      proxyDownload: 'Fast mirror',
      relatedPlugins: 'Related plugins'
    }
  };

  function applyLanguage() {
    const lang = document.documentElement.dataset.lang === 'en' ? 'en' : 'zh';
    const dict = I18N[lang];
    document.documentElement.lang = lang === 'en' ? 'en' : 'zh-CN';

    document.querySelectorAll('[data-zh][data-en]').forEach(function (el) {
      el.textContent = el.dataset[lang];
    });
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      const value = dict[el.dataset.i18n];
      if (typeof value === 'function') el.innerHTML = value(el);
      else if (typeof value === 'string') el.textContent = value.replace('{n}', el.dataset.count || '');
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach(function (el) {
      el.placeholder = dict[el.dataset.i18nPlaceholder];
    });
    document.querySelectorAll('[data-i18n-aria]').forEach(function (el) {
      el.setAttribute('aria-label', dict[el.dataset.i18nAria]);
    });
    document.querySelectorAll('[data-i18n-title]').forEach(function (el) {
      el.setAttribute('title', dict[el.dataset.i18nTitle]);
    });
  }

  function paginationHtml(page, totalPages) {
    const parts = [];
    const btn = function (n, label, disabled, aria) {
      return '<button class="page-btn' + (n === page ? ' is-current' : '') + '" type="button" data-spage="' + n + '"' +
        (disabled ? ' disabled' : '') + (aria ? ' data-i18n-aria="' + aria + '"' : '') + '>' + label + '</button>';
    };
    parts.push(btn(page - 1, '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m15 18-6-6 6-6"/></svg>', page === 1, 'prevPage'));
    for (let n = 1; n <= totalPages; n++) parts.push(btn(n, String(n), false, ''));
    parts.push(btn(page + 1, '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg>', page === totalPages, 'nextPage'));
    return '<nav class="pagination" data-i18n-aria="pagination" aria-label="分页">' + parts.join('') + '</nav>';
  }

  function renderResults(query) {
    if (!grid || !paginationSlot) return;
    const q = query.trim().toLowerCase();
    const matched = items.filter(function (item) {
      if (activeCategory && item.category !== activeCategory) return false;
      return !q || String(item.search || '').toLowerCase().includes(q);
    });
    const direction = sortSelect ? sortSelect.value : 'desc';
    matched.sort(function (a, b) {
      const diff = String(a.updated || '').localeCompare(String(b.updated || ''));
      return direction === 'asc' ? diff : -diff;
    });
    const totalPages = Math.max(1, Math.ceil(matched.length / PAGE_SIZE));
    currentPage = Math.min(Math.max(1, currentPage), totalPages);
    const slice = matched.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);

    grid.innerHTML = slice.length
      ? slice.map(function (item) { return item.card; }).join('')
      : '<div class="empty-state"><div class="empty-icon">🔍</div><h2 data-i18n="emptyTitle"></h2><p data-i18n="emptyDesc"></p></div>';
    paginationSlot.innerHTML = paginationHtml(currentPage, totalPages);
    if (resultBar) {
      resultBar.removeAttribute('data-i18n');
      resultBar.removeAttribute('data-count');
      resultBar.innerHTML = '<span data-i18n="resultCount" data-count="' + matched.length + '"></span>' +
        (query.trim() ? '<span data-i18n="resultQuery" data-query="' + escapeHtml(query.trim()) + '"></span>' : '') +
        (totalPages > 1 ? '<span data-i18n="resultPages" data-page="' + currentPage + '" data-total="' + totalPages + '"></span>' : '');
    }
    applyLanguage();
  }

  function resetResults() {
    if (grid) grid.innerHTML = initialGrid;
    if (paginationSlot) paginationSlot.innerHTML = initialPagination;
    if (resultBar) {
      if (initialResultI18n) resultBar.setAttribute('data-i18n', initialResultI18n);
      if (initialResultCount !== null) resultBar.setAttribute('data-count', initialResultCount);
      resultBar.innerHTML = initialResult;
    }

    if (sortSelect) {
      sortSelect.addEventListener('change', function () {
        currentPage = 1;
        renderResults(input ? input.value : '');
      });
    }
    currentPage = 1;
    applyLanguage();
  }

  if (input) {
    input.addEventListener('input', function () {
      const query = input.value.trim();
      if (indexNode) {
        currentPage = 1;
        renderResults(query);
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
  } else if (indexNode && sortSelect) {
    renderResults('');
  } else {
    applyLanguage();
  }

  if (langToggle) {
    langToggle.addEventListener('click', function () {
      const next = document.documentElement.dataset.lang === 'en' ? 'zh' : 'en';
      document.documentElement.dataset.lang = next;
      try { localStorage.setItem('qes-directory-lang', next); } catch (e) {}
      applyLanguage();
      grid && grid.classList.remove('lang-pulse');
      void grid && grid.offsetWidth;
      grid && grid.classList.add('lang-pulse');
    });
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
      themeToggle.classList.remove('theme-spin');
      void themeToggle.offsetWidth;
      themeToggle.classList.add('theme-spin');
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
