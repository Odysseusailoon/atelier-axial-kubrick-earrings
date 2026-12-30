(function () {
  const I18N = {
    zh: {
      nav_film: '发布短片',
      nav_grammar: '库布里克语法',
      hero_eyebrow: 'KUBRICK VISUAL GRAMMAR · HAUTE JOAILLERIE ARCHIVE',
      hero_subtitle: '欧根纱 · 丝绸 · 金属 · 彩色宝石 — 五大乐章三十件高定耳饰典藏',
      play_film: '播放 2.20:1 库布里克发布短片 · 00:47',
      t_aspect: '银幕画幅',
      t_pieces: '典藏规模',
      t_materials: '四大核心材质',
      t_materials_val: '欧根纱 · 丝绸 · 金属 · 彩色宝石',
      t_score: '原创合成配乐',
      filter_all: '全部三十件 · ALL 30',
      view_halls: '五乐章展厅',
      view_index: '三十件总览',
      dossier_title: 'KUBRICK SKILL METHODOLOGY · 库布里克语法档案',
      d1_title: 'AXIAL COMPOSITION · 中轴对称构图',
      d1_body: '依据库布里克《01-Composition》规则：全系列三十对耳饰均以垂直中轴镜像居中陈列（偏移 ≤ 4%），屏弃三分法与倾斜镜头，通过大面积静谧负空间赋予每件高定耳饰纪念碑式的静物仪式感。',
      d2_title: 'DUAL LIGHTING REGIME · 双重光影秩序',
      d2_body: '遵循《04-Lighting》原则：真空乐章采用 65° 单一硬质侧光与纯黑曜背景零补光；冷灰长廊采用布景内生顶灯与深色台面压底；烛光沙龙以单一暖色侧光勾勒古典明暗；光束穿透欧根纱经纬，映亮丝绸光泽与宝石火彩。',
      d3_title: 'RATIONED COLOUR SCRIPT · 色度配给剧本',
      d3_body: '落实《05-Colour Design》色彩节制语法：背景严格维持在纯黑、冷灰、深胡桃与松林青灰等中性底色，让鸽血红宝、帕拉伊巴碧玺、哥伦比亚祖母绿、西瓜碧玺及澳洲黑欧泊成为每一帧唯一的“色度事件”，直至终章全面释放光谱。',
      d4_title: 'SCORE & LAUNCH CUT · 原创配乐与发布片',
      d4_body: '顶部 47 秒 2.20:1 宽银幕发布短片由库布里克 skill 的 score.py（纯数值合成原创持续低音、D 大调圆舞曲、声部簇与柔板）与 Blender 5.3.1 剪辑管线直接生成，严格执行递增剪辑率、2 秒绝对静音与 9 秒终章长镜头停顿，并通过 analyze_film.py 指标校验。',
      spec_organza: '欧根纱 · ORGANZA',
      spec_silk: '丝绸 · SILK',
      spec_metal: '金属 · METAL',
      spec_gems: '彩色宝石 · COLORED GEMSTONES',
      spec_silhouette: '廓形 · SILHOUETTE',
      spec_dim: '尺寸 · DIMENSIONS',
      spec_weight: '单对克重 · WEIGHT',
      spec_lighting: '库布里克布光语法 · LIGHTING REGIME',
      empty: '未找到匹配的耳饰作品 · 请尝试切换乐章或清空筛选条件。',
      index_heading: 'COMPLETE CATALOGUE · 三十件耳饰总索引'
    },
    en: {
      nav_film: 'FILM',
      nav_grammar: 'GRAMMAR',
      hero_eyebrow: 'KUBRICK VISUAL GRAMMAR · HAUTE JOAILLERIE ARCHIVE',
      hero_subtitle: 'ORGANZA · SILK · METAL · POLYCHROME GEMSTONES — 30 EARRINGS IN FIVE MOVEMENTS',
      play_film: 'PLAY 2.20:1 KUBRICK LAUNCH FILM · 00:47',
      t_aspect: 'ASPECT RATIO',
      t_pieces: 'COLLECTION',
      t_materials: 'CORE MATERIALS',
      t_materials_val: 'ORGANZA · SILK · METAL · GEMS',
      t_score: 'ORIGINAL SCORE',
      filter_all: 'ALL 30 PIECES',
      view_halls: 'FIVE MOVEMENTS',
      view_index: 'FULL 30 INDEX',
      dossier_title: 'KUBRICK SKILL METHODOLOGY',
      d1_title: 'AXIAL COMPOSITION',
      d1_body: 'Applying Kubrick 01-Composition: all 30 earring pairs are framed in vertical mirror symmetry (centre offset <= 4%), rejecting rule-of-thirds and Dutch tilts so negative space grants every couture piece monumental ceremony.',
      d2_title: 'DUAL LIGHTING REGIME',
      d2_body: 'Applying 04-Lighting: vacuum pieces use a single hard 65-degree side key on pure obsidian with zero fill; gallery pieces sit in cool set-lit architectural alcoves; salon pieces adopt painterly warm chiaroscuro that ignites translucent organza, silk sheen, and gemstone fire.',
      d3_title: 'RATIONED COLOUR SCRIPT',
      d3_body: 'Applying 05-Colour Design: austere neutral architectural grounds hold all colour in reserve so pigeon-blood ruby, Paraiba tourmaline, Colombian emerald, watermelon tourmaline, and black opal act as singular colour events before the spectral finale.',
      d4_title: 'SCORE & LAUNCH CUT',
      d4_body: 'The 47-second 2.20:1 launch film is scored entirely from scratch via the Kubrick skill score.py (pedal, original D-major waltz, choral cluster, adagio) and assembled in Blender 5.3.1 with climbing cut rate, a 2.0 s digital silence, and a 9.0 s finale hold verified by analyze_film.py.',
      spec_organza: 'ORGANZA',
      spec_silk: 'SILK',
      spec_metal: 'PRECIOUS METAL',
      spec_gems: 'COLORED GEMSTONES',
      spec_silhouette: 'SILHOUETTE',
      spec_dim: 'DIMENSIONS',
      spec_weight: 'PAIR WEIGHT',
      spec_lighting: 'KUBRICK LIGHTING REGIME',
      empty: 'No matching earrings found. Adjust movement or gemstone filters.',
      index_heading: 'COMPLETE CATALOGUE · ALL 30 EARRINGS'
    }
  };

  const state = {
    lang: 'zh',
    data: null,
    flatList: [],
    activeTheme: 'all',
    activeGem: 'all',
    query: '',
    viewMode: 'halls',
    lightboxIndex: -1,
    filteredItems: []
  };

  const els = {
    root: document.getElementById('exhibitionRoot'),
    pieceCounter: document.getElementById('pieceCounter'),
    langToggle: document.getElementById('langToggle'),
    themeFilters: document.getElementById('themeFilterGroup'),
    gemSelect: document.getElementById('gemSelect'),
    searchInput: document.getElementById('searchInput'),
    viewBtns: document.querySelectorAll('.view-btn'),
    // Video
    video: document.getElementById('launchFilm'),
    scopeFrame: document.getElementById('scopeFrame'),
    scopeOverlay: document.getElementById('scopeOverlay'),
    heroPlayBtn: document.getElementById('heroPlayBtn'),
    btnPlayPause: document.getElementById('btnPlayPause'),
    btnMute: document.getElementById('btnMute'),
    btnFullscreen: document.getElementById('btnFullscreen'),
    progressTrack: document.getElementById('progressTrack'),
    progressFill: document.getElementById('progressFill'),
    timecode: document.getElementById('timecode'),
    // Lightbox
    lightbox: document.getElementById('lightbox'),
    lbBackdrop: document.getElementById('lbBackdrop'),
    lbCloseBtn: document.getElementById('lbCloseBtn'),
    lbPrevBtn: document.getElementById('lbPrevBtn'),
    lbNextBtn: document.getElementById('lbNextBtn'),
    lbZoomBtn: document.getElementById('lbZoomBtn'),
    lbStage: document.getElementById('lbStage'),
    lbImage: document.getElementById('lbImage'),
    lbMovement: document.getElementById('lbMovement'),
    lbId: document.getElementById('lbId'),
    lbPosition: document.getElementById('lbPosition'),
    lbAccentBar: document.getElementById('lbAccentBar'),
    lbThemeName: document.getElementById('lbThemeName'),
    lbTitle: document.getElementById('lbTitle'),
    lbTitleAlt: document.getElementById('lbTitleAlt'),
    specOrganza: document.getElementById('specOrganza'),
    specSilk: document.getElementById('specSilk'),
    specMetal: document.getElementById('specMetal'),
    specGems: document.getElementById('specGems'),
    specSilhouette: document.getElementById('specSilhouette'),
    specDimensions: document.getElementById('specDimensions'),
    specWeight: document.getElementById('specWeight'),
    specLighting: document.getElementById('specLighting')
  };

  function formatTime(sec) {
    if (!Number.isFinite(sec)) return '00:00';
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }

  function applyI18n() {
    const dict = I18N[state.lang];
    document.querySelectorAll('[data-i18n]').forEach((node) => {
      const key = node.getAttribute('data-i18n');
      if (dict[key]) node.textContent = dict[key];
    });
    els.langToggle.textContent = state.lang === 'zh' ? 'SWITCH TO EN' : '切换中文';
    if (state.data) {
      render();
      if (state.lightboxIndex >= 0) updateLightbox();
    }
  }

  function populateGemSelect() {
    const gemSet = new Set();
    state.flatList.forEach((item) => {
      item.gem_tags.forEach((g) => gemSet.add(g));
    });
    const labels = {
      Ruby: '红宝石 · Ruby',
      Sapphire: '蓝宝石 · Sapphire',
      Emerald: '祖母绿 · Emerald',
      Tourmaline: '碧玺 · Tourmaline',
      Garnet: '石榴石 · Garnet',
      Opal: '欧泊 · Opal',
      Topaz: '托帕石 · Topaz',
      Aquamarine: '海蓝宝 · Aquamarine',
      Tanzanite: '坦桑石 · Tanzanite',
      Amethyst: '紫水晶 · Amethyst',
      Spinel: '尖晶石 · Spinel',
      Peridot: '橄榄石 · Peridot',
      Citrine: '黄水晶 · Citrine',
      Morganite: '摩根石 · Morganite',
      Alexandrite: '亚历山大石 · Alexandrite',
      Kunzite: '紫锂辉石 · Kunzite',
      Chrysoprase: '绿玉髓 · Chrysoprase',
      Beryl: '金绿柱石 · Beryl',
      Zircon: '锆石 · Zircon'
    };
    Array.from(gemSet).sort().forEach((g) => {
      const opt = document.createElement('option');
      opt.value = g;
      opt.textContent = labels[g] || g;
      els.gemSelect.appendChild(opt);
    });
  }

  function matchesFilter(item) {
    if (state.activeTheme !== 'all' && item.theme.id !== state.activeTheme) return false;
    if (state.activeGem !== 'all' && !item.gem_tags.includes(state.activeGem)) return false;
    if (state.query.trim()) {
      const q = state.query.trim().toLowerCase();
      const hay = [
        item.id,
        item.name_zh,
        item.name_en,
        item.organza,
        item.silk,
        item.metal,
        item.gemstones.join(' '),
        item.theme.name_zh,
        item.theme.name_en
      ].join(' ').toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  }

  function createCard(item) {
    const card = document.createElement('article');
    card.className = 'earring-card';
    card.style.setProperty('--theme-accent', item.theme.accent_hex);
    card.tabIndex = 0;
    card.setAttribute('role', 'button');
    card.setAttribute('aria-label', `${item.id} ${item.name_zh} ${item.name_en}`);

    const gemsHtml = item.gemstones
      .slice(0, 2)
      .map((g) => `<span class="gem-pill">${state.lang === 'zh' ? g.split(' (')[0] : (g.match(/\(([^)]+)\)/)?.[1] || g)}</span>`)
      .join('');

    const materialBrief = state.lang === 'zh'
      ? `${item.organza.split(' / ')[0]} · ${item.silk.split(' / ')[0]} · ${item.metal.split(' / ')[0]}`
      : `${item.organza.split(' / ')[1] || item.organza} · ${item.silk.split(' / ')[1] || item.silk}`;

    card.innerHTML = `
      <div class="card-media">
        <img src="${item.image}" alt="${item.id} ${item.name_en}" loading="lazy">
        <span class="card-id-badge">${item.id}</span>
      </div>
      <div class="card-body">
        <div class="card-title-row">
          <h3 class="card-name-zh">${state.lang === 'zh' ? item.name_zh : item.name_en}</h3>
          <span class="card-name-en">${state.lang === 'zh' ? item.name_en : item.name_zh}</span>
        </div>
        <div class="card-gems">${gemsHtml}</div>
        <p class="card-materials-line">${materialBrief}</p>
      </div>
    `;

    const open = () => openLightboxById(item.id);
    card.addEventListener('click', open);
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        open();
      }
    });
    return card;
  }

  function render() {
    const filtered = state.flatList.filter(matchesFilter);
    state.filteredItems = filtered;
    els.pieceCounter.textContent = `${String(filtered.length).padStart(2, '0')} / ${state.flatList.length}`;
    els.root.innerHTML = '';

    if (!filtered.length) {
      const empty = document.createElement('div');
      empty.className = 'empty-state';
      empty.textContent = I18N[state.lang].empty;
      els.root.appendChild(empty);
      return;
    }

    if (state.viewMode === 'index') {
      const section = document.createElement('section');
      section.className = 'movement-hall';
      section.innerHTML = `
        <div class="movement-header">
          <p class="movement-code">ARCHIVE INDEX · ${filtered.length} PAIRS</p>
          <h2 class="movement-title-en">${I18N[state.lang].index_heading}</h2>
        </div>
      `;
      const grid = document.createElement('div');
      grid.className = 'earring-grid';
      filtered.forEach((item) => grid.appendChild(createCard(item)));
      section.appendChild(grid);
      els.root.appendChild(section);
      return;
    }

    // Group by 5 thematic halls
    state.data.themes.forEach((theme) => {
      const items = filtered.filter((it) => it.theme.id === theme.id);
      if (!items.length) return;

      const hall = document.createElement('section');
      hall.className = 'movement-hall';
      hall.id = theme.id;
      hall.style.setProperty('--theme-accent', theme.accent_hex);

      const swatches = theme.palette
        .map((hex) => `<span class="swatch" style="background:${hex}" title="${hex}"></span>`)
        .join('');

      hall.innerHTML = `
        <header class="movement-header">
          <p class="movement-code">${theme.code} · 0${items.length} PIECES</p>
          <h2 class="movement-title-en">${theme.name_en}</h2>
          <p class="movement-title-zh">${theme.name_zh}</p>
          <p class="movement-desc">${state.lang === 'zh' ? theme.description_zh : theme.description_en}</p>
          <div class="movement-meta-bar">
            <div class="palette-swatches">${swatches}</div>
            <span class="regime-label">${state.lang === 'zh' ? theme.lighting_regime_zh : theme.lighting_regime}</span>
          </div>
        </header>
      `;

      const grid = document.createElement('div');
      grid.className = 'earring-grid';
      items.forEach((item) => grid.appendChild(createCard(item)));
      hall.appendChild(grid);
      els.root.appendChild(hall);
    });
  }

  // Lightbox logic
  function openLightboxById(id) {
    const idx = state.filteredItems.findIndex((i) => i.id === id);
    if (idx < 0) return;
    state.lightboxIndex = idx;
    els.lbStage.classList.remove('zoomed');
    els.lbZoomBtn.classList.remove('active');
    updateLightbox();
    els.lightbox.classList.add('open');
    els.lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    els.lightbox.classList.remove('open');
    els.lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    state.lightboxIndex = -1;
  }

  function updateLightbox() {
    const item = state.filteredItems[state.lightboxIndex];
    if (!item) return;
    const isZh = state.lang === 'zh';
    const splitField = (str) => {
      const parts = str.split(' / ');
      return isZh ? parts[0] : (parts[1] || parts[0]);
    };

    els.lbMovement.textContent = `${item.theme.code} · ${isZh ? item.theme.name_zh : item.theme.name_en}`;
    els.lbId.textContent = item.id;
    els.lbPosition.textContent = `${String(state.lightboxIndex + 1).padStart(2, '0')} / ${String(state.filteredItems.length).padStart(2, '0')}`;
    els.lbAccentBar.style.background = item.theme.accent_hex;
    els.lbThemeName.textContent = isZh ? `${item.theme.name_zh} · ${item.theme.subtitle_zh}` : `${item.theme.name_en} · ${item.theme.subtitle_en}`;
    els.lbTitle.textContent = isZh ? item.name_zh : item.name_en;
    els.lbTitleAlt.textContent = isZh ? item.name_en : item.name_zh;
    els.lbImage.src = item.image;
    els.lbImage.alt = `${item.id} ${item.name_en}`;

    els.specOrganza.textContent = splitField(item.organza);
    els.specSilk.textContent = splitField(item.silk);
    els.specMetal.textContent = splitField(item.metal);
    els.specGems.textContent = item.gemstones.join(' · ');
    els.specSilhouette.textContent = item.silhouette;
    els.specDimensions.textContent = item.dimensions_mm;
    els.specWeight.textContent = item.weight_g;
    els.specLighting.textContent = isZh ? item.theme.lighting_regime_zh : item.theme.lighting_regime;
  }

  function stepLightbox(delta) {
    if (state.lightboxIndex < 0 || !state.filteredItems.length) return;
    state.lightboxIndex = (state.lightboxIndex + delta + state.filteredItems.length) % state.filteredItems.length;
    els.lbStage.classList.remove('zoomed');
    els.lbZoomBtn.classList.remove('active');
    updateLightbox();
  }

  function toggleZoom() {
    els.lbStage.classList.toggle('zoomed');
    els.lbZoomBtn.classList.toggle('active');
  }

  // Video Controls
  function setupCinemaPlayer() {
    const v = els.video;
    if (!v) return;

    const syncUI = () => {
      const playing = !v.paused && !v.ended;
      els.scopeFrame.classList.toggle('playing', playing);
      els.scopeOverlay.classList.toggle('hidden', playing);
      els.btnPlayPause.textContent = playing ? 'PAUSE' : 'PLAY';
      els.btnMute.textContent = v.muted ? 'MUTED' : 'SOUND ON';
    };

    const togglePlay = () => {
      if (v.paused || v.ended) {
        v.play().catch(() => {});
      } else {
        v.pause();
      }
    };

    els.heroPlayBtn.addEventListener('click', togglePlay);
    els.btnPlayPause.addEventListener('click', togglePlay);
    v.addEventListener('click', togglePlay);
    v.addEventListener('play', syncUI);
    v.addEventListener('pause', syncUI);
    v.addEventListener('ended', syncUI);

    v.addEventListener('timeupdate', () => {
      const dur = v.duration || 47;
      const pct = Math.min(100, (v.currentTime / dur) * 100);
      els.progressFill.style.width = `${pct}%`;
      els.timecode.textContent = `${formatTime(v.currentTime)} / ${formatTime(dur)}`;
    });

    els.progressTrack.addEventListener('click', (e) => {
      const rect = els.progressTrack.getBoundingClientRect();
      const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
      if (v.duration) v.currentTime = ratio * v.duration;
    });

    els.btnMute.addEventListener('click', () => {
      v.muted = !v.muted;
      syncUI();
    });

    els.btnFullscreen.addEventListener('click', () => {
      if (document.fullscreenElement) {
        document.exitFullscreen().catch(() => {});
      } else if (els.scopeFrame.requestFullscreen) {
        els.scopeFrame.requestFullscreen().catch(() => {});
      }
    });
  }

  // Event bindings
  els.langToggle.addEventListener('click', () => {
    state.lang = state.lang === 'zh' ? 'en' : 'zh';
    applyI18n();
  });

  els.themeFilters.addEventListener('click', (e) => {
    const btn = e.target.closest('.filter-chip');
    if (!btn) return;
    els.themeFilters.querySelectorAll('.filter-chip').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    state.activeTheme = btn.dataset.theme;
    render();
  });

  els.gemSelect.addEventListener('change', (e) => {
    state.activeGem = e.target.value;
    render();
  });

  els.searchInput.addEventListener('input', (e) => {
    state.query = e.target.value;
    render();
  });

  els.viewBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      els.viewBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      state.viewMode = btn.dataset.view;
      render();
    });
  });

  els.lbBackdrop.addEventListener('click', closeLightbox);
  els.lbCloseBtn.addEventListener('click', closeLightbox);
  els.lbPrevBtn.addEventListener('click', () => stepLightbox(-1));
  els.lbNextBtn.addEventListener('click', () => stepLightbox(1));
  els.lbZoomBtn.addEventListener('click', toggleZoom);
  els.lbStage.addEventListener('click', toggleZoom);

  document.addEventListener('keydown', (e) => {
    if (!els.lightbox.classList.contains('open')) return;
    if (e.key === 'Escape') closeLightbox();
    else if (e.key === 'ArrowLeft') stepLightbox(-1);
    else if (e.key === 'ArrowRight') stepLightbox(1);
    else if (e.key === 'z' || e.key === 'Z') toggleZoom();
  });

  // Boot
  setupCinemaPlayer();
  fetch('data/earrings.json')
    .then((res) => res.json())
    .then((data) => {
      state.data = data;
      state.flatList = [];
      data.themes.forEach((theme) => {
        theme.earrings.forEach((e) => {
          state.flatList.push({ ...e, theme });
        });
      });
      populateGemSelect();
      applyI18n();
    })
    .catch((err) => {
      console.error('Failed to load collection data:', err);
      els.root.innerHTML = '<div class="empty-state">Failed to load collection archive.</div>';
    });
})();
