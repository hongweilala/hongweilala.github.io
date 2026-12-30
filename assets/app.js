(function () {
  'use strict';

  const STORAGE_KEY = 'homway_games_lang';
  const CATALOG = window.__CATALOG__ || { brand: {}, categories: [], works: [] };

  const I18N = {
    zh: {
      navCatalog: '作品目录',
      navPress: '媒体资料包',
      navApi: '开放接口',
      heroEyebrow: '个人公开作品总站 · SSOT',
      heroTitle: '打开即玩的独立微游、贴边桌宠与像素开发小工具',
      heroSub: '收录 ' + CATALOG.works.length + ' 款纯个人原创公开作品与筹备包，提供本地高清封面、实测平台状态、中英双语三档资料与机器可读 JSON 接口。',
      ctaPress: '打开媒体资料包',
      ctaItch: '访问 Itch.io 主页',
      statTotal: '收录作品总数',
      statWeb: 'H5 小游戏与 Wave 5–8',
      statDesktop: '桌面宠物与独立游戏',
      statTools: '网页开源像素工具',
      searchPlaceholder: '搜索名称、玩法、标签或平台...',
      showing: '显示 {n} / {total} 项',
      details: '查看详情',
      liveBadge: '在线直玩',
      queueBadge: '待上架',
      empty: '没有匹配的作品，试试换个关键词或切回全部分类。',
      modalControls: '操作方式',
      modalTech: '运行形态',
      modalPlatforms: '平台与试玩入口',
      modalCopyShort: '复制 50 字简介',
      modalOpenPress: '在 Press Kit 查看三档文案与封面',
      modalClose: '关闭',
      infraTitle: '开放接口与 Agent 索引',
      infraSub: '零认证静态只读数据，支持浏览器与自动化工具直接抓取。',
      footerNote: '仅收录 Homway 个人原创公开作品。全站零外域脚本、零网络字体下载。',
      footerUpdated: '最后更新：',
      copied: '已复制：{label}',
      pkEyebrow: '品牌规范与一键取用包',
      pkTitle: 'Press / Brand Kit 媒体与平台上架资料包',
      pkSub: '一键复制品牌色值、三档中英文工作室简介、全部 ' + CATALOG.works.length + ' 款作品的 50 字 / 130 字 / 300 字简介，并直接下载双尺寸高清封面。',
      pkBack: '返回作品目录',
      pkSwatchesTitle: '品牌配色色卡',
      pkSwatchesSub: '点击任意色卡直接复制 HEX 色值。',
      pkMarksTitle: '品牌标识与多尺寸导出',
      pkMarksSub: '均存于本地静态目录，直接右键或点击下载。',
      pkBioTitle: '工作室与作者三档简介',
      pkBioSub: '按上架表单或媒体报道字数直接一键复制。',
      pkWorksTitle: '全部作品三档简介与双尺寸封面',
      pkWorksSub: '覆盖 ' + CATALOG.works.length + ' 款作品，每款提供约 50 字短句、约 130 字中简介与约 300 字详介（中/英双语一键复制）及 1280x720 / 630x500 本地封面。',
      tierShort: '短句 · 约50字',
      tierMedium: '中简介 · 约130字',
      tierLong: '详介 · 约300字',
      copyZh: '复制中文',
      copyEn: '复制英文',
      dl16x9: '下载 1280×720',
      dlCard: '下载 630×500',
      dlAsset: '下载',
      charsUnit: '字',
      wordsUnit: 'words',
    },
    en: {
      navCatalog: 'Catalog',
      navPress: 'Press Kit',
      navApi: 'Open API',
      heroEyebrow: 'Personal Public Works SSOT',
      heroTitle: 'Instant-play micro-games, desktop pets, and pixel dev tools',
      heroSub: 'A single source of truth for ' + CATALOG.works.length + ' original solo projects with local HD covers, verified platform links or honest release status, bilingual press copy, and machine-readable JSON.',
      ctaPress: 'Open Press Kit',
      ctaItch: 'Visit Itch.io Profile',
      statTotal: 'Total Works',
      statWeb: 'H5 & Wave 5-8 Games',
      statDesktop: 'Desktop Pets & Indie',
      statTools: 'Open Pixel Tools',
      searchPlaceholder: 'Search titles, tags, platforms...',
      showing: 'Showing {n} / {total}',
      details: 'Details',
      liveBadge: 'Play Online',
      queueBadge: 'Queued',
      empty: 'No matching works. Try clearing the search box or switching categories.',
      modalControls: 'Controls',
      modalTech: 'Runtime / Stack',
      modalPlatforms: 'Platforms & Play Links',
      modalCopyShort: 'Copy Short Blurb',
      modalOpenPress: 'Open 3-Tier Copy & Covers in Press Kit',
      modalClose: 'Close',
      infraTitle: 'Open Data & Agent Endpoints',
      infraSub: 'Static read-only files built for browsers, search engines, and AI agents.',
      footerNote: 'Strictly independent personal works by Homway. Zero external scripts and zero web-font requests.',
      footerUpdated: 'Last updated: ',
      copied: 'Copied: {label}',
      pkEyebrow: 'Brand System & Media Assets',
      pkTitle: 'Press & Brand Kit',
      pkSub: 'One-click copy for brand hex codes, three-tier studio bios, and bilingual short / medium / full descriptions for all ' + CATALOG.works.length + ' works, plus direct multi-size cover downloads.',
      pkBack: 'Back to Catalog',
      pkSwatchesTitle: 'Brand Palette Swatches',
      pkSwatchesSub: 'Click any swatch to copy its HEX code immediately.',
      pkMarksTitle: 'Brand Marks & Local Exports',
      pkMarksSub: 'Hosted locally as static SVG and PNG assets ready for direct download.',
      pkBioTitle: 'Studio & Author Bios (3 Tiers)',
      pkBioSub: 'Pick the tier that fits your store listing, press note, or showcase.',
      pkWorksTitle: 'Per-Work 3-Tier Bilingual Copy & Multi-Size Covers',
      pkWorksSub: 'All ' + CATALOG.works.length + ' works with short, medium, and full descriptions in both ZH and EN plus 1280x720 and 630x500 local cover downloads.',
      tierShort: 'Short (~50 ZH)',
      tierMedium: 'Medium (~130 ZH)',
      tierLong: 'Full (~300 ZH)',
      copyZh: 'Copy ZH',
      copyEn: 'Copy EN',
      dl16x9: 'DL 1280x720',
      dlCard: 'DL 630x500',
      dlAsset: 'Download',
      charsUnit: 'ch',
      wordsUnit: 'words',
    },
  };

  let state = {
    lang: loadLang(),
    category: 'all',
    query: '',
    modalWorkId: null,
  };

  function loadLang() {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === 'en' || saved === 'zh') return saved;
    } catch (_) {}
    return 'zh';
  }

  function saveLang(lang) {
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch (_) {}
  }

  function t(key) {
    return (I18N[state.lang] && I18N[state.lang][key]) || I18N.zh[key] || key;
  }

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function catLabel(catId) {
    const found = (CATALOG.categories || []).find((c) => c.id === catId);
    return found ? found.label[state.lang] : catId;
  }

  let toastTimer = null;
  function showToast(msg) {
    let el = document.getElementById('copy-toast');
    if (!el) {
      el = document.createElement('div');
      el.id = 'copy-toast';
      el.className = 'toast';
      el.setAttribute('role', 'status');
      el.setAttribute('aria-live', 'polite');
      document.body.appendChild(el);
    }
    el.textContent = msg;
    el.classList.add('is-show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('is-show'), 1800);
  }

  async function copyText(text, label) {
    let ok = false;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      try {
        await navigator.clipboard.writeText(text);
        ok = true;
      } catch (_) {}
    }
    if (!ok) {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try {
        ok = document.execCommand('copy');
      } catch (_) {}
      document.body.removeChild(ta);
    }
    window.__lastCopied = { text, label, ok };
    showToast(t('copied').replace('{label}', label));
    return ok;
  }

  function filterWorks() {
    const q = state.query.trim().toLowerCase();
    return CATALOG.works.filter((w) => {
      if (state.category !== 'all' && w.category !== state.category) return false;
      if (!q) return true;
      const hay = [
        w.id,
        w.title.zh,
        w.title.en,
        w.tagline.zh,
        w.tagline.en,
        w.version,
        ...(w.tags || []),
        ...(w.tagsEn || []),
        ...(w.platforms || []).map((p) => p.name + ' ' + p.status.zh + ' ' + p.status.en),
      ]
        .join(' ')
        .toLowerCase();
      return hay.includes(q);
    });
  }

  function applyStaticI18n() {
    document.documentElement.lang = state.lang === 'zh' ? 'zh-CN' : 'en';
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (key) el.textContent = t(key);
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const key = el.getAttribute('data-i18n-placeholder');
      if (key) el.setAttribute('placeholder', t(key));
    });
    const langBtn = document.getElementById('lang-toggle');
    if (langBtn) {
      langBtn.innerHTML =
        state.lang === 'zh'
          ? '<span>中文</span><span class="lang-sep">/</span><span style="opacity:0.45">EN</span>'
          : '<span style="opacity:0.45">中文</span><span class="lang-sep">/</span><span>EN</span>';
      langBtn.setAttribute('aria-label', state.lang === 'zh' ? 'Switch to English' : '切换为中文');
    }
    const brandNameEl = document.getElementById('brand-wordmark');
    if (brandNameEl && CATALOG.brand && CATALOG.brand.name) {
      brandNameEl.textContent = CATALOG.brand.name[state.lang];
    }
  }

  function renderFilters(containerId) {
    const wrap = document.getElementById(containerId);
    if (!wrap) return;
    const counts = { all: CATALOG.works.length };
    CATALOG.works.forEach((w) => {
      counts[w.category] = (counts[w.category] || 0) + 1;
    });
    wrap.innerHTML = CATALOG.categories
      .map((cat) => {
        const active = state.category === cat.id ? ' is-active' : '';
        return `<button type="button" class="filter-btn${active}" data-cat="${esc(cat.id)}" aria-pressed="${state.category === cat.id}">${esc(cat.label[state.lang])} <span class="filter-count">${counts[cat.id] || 0}</span></button>`;
      })
      .join('');
    wrap.querySelectorAll('.filter-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.category = btn.getAttribute('data-cat') || 'all';
        renderPage();
      });
    });
  }

  function renderCatalogGrid() {
    const grid = document.getElementById('work-grid');
    if (!grid) return;
    const list = filterWorks();
    const meta = document.getElementById('result-meta');
    if (meta) {
      meta.textContent = t('showing').replace('{n}', String(list.length)).replace('{total}', String(CATALOG.works.length));
    }
    if (!list.length) {
      grid.innerHTML = `<div class="empty-state" style="grid-column:1/-1">${esc(t('empty'))}</div>`;
      return;
    }
    grid.innerHTML = list
      .map((w, idx) => {
        const primaryTitle = w.title[state.lang];
        const secondaryTitle = state.lang === 'zh' ? w.title.en : w.title.zh;
        const badgeCls = w.category === 'wave5' ? 'badge badge-wave5' : 'badge badge-cat';
        const directPlay = (w.platforms || []).filter(
          (p) => p.url && p.url !== CATALOG.brand.author.itchUrl
        );
        const pillsHtml = directPlay.length
          ? directPlay
              .slice(0, 2)
              .map((p) => `<span class="pill-live">${esc(p.name)}</span>`)
              .join('')
          : `<span class="pill-queue">${esc((w.platforms && w.platforms[0] && w.platforms[0].status[state.lang]) || t('queueBadge'))}</span>`;
        return `
          <article class="work-card" tabindex="0" role="button" data-work-id="${esc(w.id)}" aria-label="${esc(primaryTitle)}">
            <div class="card-media">
              <img src="${esc(w.covers.landscape)}" alt="${esc(primaryTitle)}" width="1280" height="720" loading="eager" decoding="async">
              <div class="card-badges">
                <span class="${badgeCls}">${esc(catLabel(w.category))}</span>
                <span class="badge badge-ver">${esc(w.version)}</span>
              </div>
            </div>
            <div class="card-body">
              <div class="card-title-row">
                <h3 class="card-title">${esc(primaryTitle)}</h3>
              </div>
              <div class="card-subtitle">${esc(secondaryTitle)}</div>
              <p class="card-tagline">${esc(w.tagline[state.lang])}</p>
              <div class="card-foot">
                <div class="platform-pills">${pillsHtml}</div>
                <span class="card-more">${esc(t('details'))}</span>
              </div>
            </div>
          </article>`;
      })
      .join('');

    grid.querySelectorAll('.work-card').forEach((card) => {
      const open = () => openModal(card.getAttribute('data-work-id'));
      card.addEventListener('click', open);
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          open();
        }
      });
    });
  }

  function openModal(workId) {
    const w = CATALOG.works.find((item) => item.id === workId);
    const backdrop = document.getElementById('detail-modal');
    if (!w || !backdrop) return;
    state.modalWorkId = workId;
    const primaryTitle = w.title[state.lang];
    const secondaryTitle = state.lang === 'zh' ? w.title.en : w.title.zh;
    const tags = state.lang === 'zh' ? w.tags : w.tagsEn;

    const platformsHtml = (w.platforms || [])
      .map((p) => {
        if (p.url) {
          return `<a class="platform-card is-link" href="${esc(p.url)}" target="_blank" rel="noopener noreferrer">
            <div><div class="platform-name">${esc(p.name)}</div><div class="platform-status">${esc(p.status[state.lang])}</div></div>
            <span aria-hidden="true">&#8599;</span>
          </a>`;
        }
        return `<div class="platform-card">
          <div><div class="platform-name">${esc(p.name)}</div><div class="platform-status">${esc(p.status[state.lang])}</div></div>
        </div>`;
      })
      .join('');

    document.getElementById('modal-id').textContent = `${w.id} · ${catLabel(w.category)} · ${w.version}`;
    document.getElementById('modal-body').innerHTML = `
      <img class="modal-cover" src="${esc(w.covers.landscape)}" alt="${esc(primaryTitle)}" width="1280" height="720">
      <div class="modal-head">
        <h2 class="modal-title">${esc(primaryTitle)}</h2>
        <span class="badge badge-ver">${esc(w.version)}</span>
      </div>
      <p class="modal-sub">${esc(secondaryTitle)}</p>
      <div class="meta-strip">
        <div><div class="meta-label">${esc(t('modalControls'))}</div><div>${esc(w.controls[state.lang])}</div></div>
        <div><div class="meta-label">${esc(t('modalTech'))}</div><div>${esc(w.tech)}</div></div>
      </div>
      <p class="modal-copy">${esc(w.copy.medium[state.lang])}</p>
      <p class="modal-copy modal-copy-full">${esc(w.copy.long[state.lang])}</p>
      <div class="tag-row">${tags.map((tg) => `<span class="tag-chip">${esc(tg)}</span>`).join('')}</div>
      <div class="meta-label" style="margin-bottom:8px">${esc(t('modalPlatforms'))}</div>
      <div class="platform-grid">${platformsHtml}</div>
      <div class="modal-actions">
        <button type="button" class="btn btn-primary" id="modal-copy-short">${esc(t('modalCopyShort'))}</button>
        <a class="btn btn-blue" href="press-kit.html#work-${esc(w.id)}">${esc(t('modalOpenPress'))}</a>
        <button type="button" class="btn" id="modal-close-foot">${esc(t('modalClose'))}</button>
      </div>
    `;

    backdrop.classList.add('is-open');
    document.body.style.overflow = 'hidden';

    document.getElementById('modal-copy-short').addEventListener('click', () => {
      copyText(w.copy.short[state.lang], `${primaryTitle} (${t('tierShort')})`);
    });
    document.getElementById('modal-close-foot').addEventListener('click', closeModal);
  }

  function closeModal() {
    const backdrop = document.getElementById('detail-modal');
    if (!backdrop) return;
    backdrop.classList.remove('is-open');
    document.body.style.overflow = '';
    state.modalWorkId = null;
  }

  function renderPressKit() {
    const swatchGrid = document.getElementById('swatch-grid');
    if (swatchGrid && CATALOG.brand && CATALOG.brand.palette) {
      swatchGrid.innerHTML = CATALOG.brand.palette
        .map(
          (sw) => `
          <button type="button" class="swatch-card" data-copy-hex="${esc(sw.hex)}" data-copy-label="${esc(sw.name[state.lang])} ${esc(sw.hex)}">
            <span class="swatch-color" style="background:${esc(sw.hex)}"></span>
            <span class="swatch-info">
              <span class="swatch-hex">${esc(sw.hex)}</span>
              <span class="swatch-name" style="display:block">${esc(sw.name[state.lang])}</span>
              <span class="swatch-usage" style="display:block">${esc(sw.usage[state.lang])}</span>
            </span>
          </button>`
        )
        .join('');
      swatchGrid.querySelectorAll('.swatch-card').forEach((btn) => {
        btn.addEventListener('click', () => {
          copyText(btn.getAttribute('data-copy-hex'), btn.getAttribute('data-copy-label'));
        });
      });
    }

    const bioGrid = document.getElementById('bio-grid');
    if (bioGrid && CATALOG.brand && CATALOG.brand.bios) {
      const tiers = [
        { key: 'short', label: t('tierShort') },
        { key: 'medium', label: t('tierMedium') },
        { key: 'long', label: t('tierLong') },
      ];
      bioGrid.innerHTML = tiers
        .map((tier) => {
          const text = CATALOG.brand.bios[tier.key][state.lang];
          const count = state.lang === 'zh' ? `${text.length} ${t('charsUnit')}` : `${text.split(/\s+/).length} ${t('wordsUnit')}`;
          return `
            <div class="copy-card">
              <div class="copy-card-head">
                <span class="copy-tier-label">${esc(tier.label)}</span>
                <span class="copy-len">${esc(count)}</span>
              </div>
              <p class="copy-text">${esc(text)}</p>
              <div class="copy-actions">
                <button type="button" class="btn btn-sm btn-primary" data-bio-tier="${tier.key}" data-bio-lang="zh">${esc(t('copyZh'))}</button>
                <button type="button" class="btn btn-sm" data-bio-tier="${tier.key}" data-bio-lang="en">${esc(t('copyEn'))}</button>
              </div>
            </div>`;
        })
        .join('');
      bioGrid.querySelectorAll('[data-bio-tier]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const tierKey = btn.getAttribute('data-bio-tier');
          const lng = btn.getAttribute('data-bio-lang');
          copyText(CATALOG.brand.bios[tierKey][lng], `Studio Bio (${tierKey}/${lng.toUpperCase()})`);
        });
      });
    }

    const pkList = document.getElementById('pk-work-list');
    if (!pkList) return;
    const list = filterWorks();
    const meta = document.getElementById('pk-result-meta');
    if (meta) {
      meta.textContent = t('showing').replace('{n}', String(list.length)).replace('{total}', String(CATALOG.works.length));
    }
    if (!list.length) {
      pkList.innerHTML = `<div class="empty-state">${esc(t('empty'))}</div>`;
      return;
    }

    pkList.innerHTML = list
      .map((w, idx) => {
        const primary = w.title[state.lang];
        const secondary = state.lang === 'zh' ? w.title.en : w.title.zh;
        const tiers = [
          { key: 'short', label: t('tierShort') },
          { key: 'medium', label: t('tierMedium') },
          { key: 'long', label: t('tierLong') },
        ];
        return `
          <article class="pk-work-item" id="work-${esc(w.id)}">
            <div class="pk-work-head">
              <div>
                <h3 class="pk-work-title">${esc(primary)} <span style="font-weight:500;color:var(--muted);font-size:14px">${esc(secondary)}</span></h3>
              </div>
              <div class="pk-work-id">${esc(w.id)} · ${esc(catLabel(w.category))} · ${esc(w.version)}</div>
            </div>
            <div class="pk-work-layout">
              <div class="pk-covers">
                <div class="pk-cover-pair">
                  <div class="pk-cover-box">
                    <img src="${esc(w.covers.landscape)}" alt="${esc(primary)} 1280x720" width="1280" height="720" loading="eager" decoding="async">
                    <a class="pk-cover-dl" href="${esc(w.covers.landscape)}" download="${esc(w.id)}-1280x720.jpg"><span>1280x720</span><span>${esc(t('dlAsset'))}</span></a>
                  </div>
                  <div class="pk-cover-box">
                    <img src="${esc(w.covers.card)}" alt="${esc(primary)} 630x500" width="630" height="500" loading="eager" decoding="async">
                    <a class="pk-cover-dl" href="${esc(w.covers.card)}" download="${esc(w.id)}-630x500.jpg"><span>630x500</span><span>${esc(t('dlAsset'))}</span></a>
                  </div>
                </div>
              </div>
              <div class="pk-tier-grid">
                ${tiers
                  .map((tier) => {
                    const txt = w.copy[tier.key][state.lang];
                    const lenLabel = state.lang === 'zh' ? `${txt.length} ${t('charsUnit')}` : `${txt.split(/\s+/).length} ${t('wordsUnit')}`;
                    return `
                      <div class="pk-tier-box">
                        <div class="copy-card-head">
                          <span class="copy-tier-label">${esc(tier.label)}</span>
                          <span class="copy-len">${esc(lenLabel)}</span>
                        </div>
                        <p class="copy-text">${esc(txt)}</p>
                        <div class="copy-actions">
                          <button type="button" class="btn btn-sm btn-primary" data-work-copy="${esc(w.id)}" data-tier="${tier.key}" data-lang="zh">${esc(t('copyZh'))}</button>
                          <button type="button" class="btn btn-sm" data-work-copy="${esc(w.id)}" data-tier="${tier.key}" data-lang="en">${esc(t('copyEn'))}</button>
                        </div>
                      </div>`;
                  })
                  .join('')}
              </div>
            </div>
          </article>`;
      })
      .join('');

    pkList.querySelectorAll('[data-work-copy]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const wid = btn.getAttribute('data-work-copy');
        const tier = btn.getAttribute('data-tier');
        const lng = btn.getAttribute('data-lang');
        const w = CATALOG.works.find((x) => x.id === wid);
        if (!w) return;
        copyText(w.copy[tier][lng], `${w.title[lng]} (${tier}/${lng.toUpperCase()})`);
      });
    });
  }

  function renderPage() {
    applyStaticI18n();
    const page = document.body.getAttribute('data-page');
    if (page === 'index') {
      renderFilters('filter-group');
      renderCatalogGrid();
      if (state.modalWorkId) openModal(state.modalWorkId);
    } else if (page === 'press-kit') {
      renderFilters('pk-filter-group');
      renderPressKit();
    }
  }

  function bindGlobalEvents() {
    const langBtn = document.getElementById('lang-toggle');
    if (langBtn) {
      langBtn.addEventListener('click', () => {
        state.lang = state.lang === 'zh' ? 'en' : 'zh';
        saveLang(state.lang);
        renderPage();
      });
    }

    const searchInput = document.getElementById('search-input') || document.getElementById('pk-search-input');
    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        state.query = e.target.value || '';
        const page = document.body.getAttribute('data-page');
        if (page === 'index') renderCatalogGrid();
        else if (page === 'press-kit') renderPressKit();
      });
    }

    const backdrop = document.getElementById('detail-modal');
    if (backdrop) {
      backdrop.addEventListener('click', (e) => {
        if (e.target === backdrop) closeModal();
      });
      const closeBtn = document.getElementById('modal-close');
      if (closeBtn) closeBtn.addEventListener('click', closeModal);
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && state.modalWorkId) closeModal();
      });
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    bindGlobalEvents();
    renderPage();
  });
})();
