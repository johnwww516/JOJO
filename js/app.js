/* ==========================================================================
   JOESTAR ARCHIVE — Pure Vanilla JavaScript Single Page Application (SPA)
   Zero TypeScript. Zero bundler dependency. Works natively on GitHub Pages.
   ========================================================================== */

(function () {
  'use strict';

  const DATA = window.JOJO_ARCHIVE_DATA;
  if (!DATA) return;

  const AUDIO = window.JOJO_AUDIO || null;
  const BG = window.JOJO_BG || null;

  const { STAT_LABELS, QUOTE_THEMES, gradeToScore, JOJO_PROTAGONISTS } = DATA;

  const ALL_QUOTES = JOJO_PROTAGONISTS.flatMap((jojo) =>
    jojo.quotes.map((q) => ({
      ...q,
      jojoId: jojo.id,
      protagonistZh: jojo.protagonistZh,
      partRoman: jojo.partRoman,
      partTitleZh: jojo.partTitleZh,
      standNameZh: jojo.stand.nameZh,
      accentColor: jojo.accentColor,
    }))
  );

  // Centralized SPA state
  const state = {
    universeFilter: 'all',
    selectedId: 'jonathan',
    activeFormIdx: 0,
    quoteTheme: '全部',
    quoteSearch: '',
    spotlightQuoteId: ALL_QUOTES[0].id,
    copiedQuoteId: null,
    comparatorOpen: false,
    compareLeftId: 'jotaro',
    compareLeftFormIdx: 0,
    compareRightId: 'giorno',
    compareRightFormIdx: 0,
  };

  let copyResetTimer = null;

  // ---------- Safe HTML Escaping Utility ----------
  function escapeHtml(value) {
    return String(value ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function getProtagonistById(id) {
    return (
      JOJO_PROTAGONISTS.find((j) => j.id === id) || JOJO_PROTAGONISTS[0]
    );
  }

  // ---------- SVG Hexagonal Stand Radar Chart Generator ----------
  function buildStandRadarSvg(options) {
    const {
      primaryStats,
      primaryColor,
      primaryLabel,
      secondaryStats = null,
      secondaryColor = '#9A3412',
      secondaryLabel = '',
      size = 285,
    } = options;

    const axes = 6;
    const maxLevel = 5;
    const cx = size / 2;
    const cy = size / 2;
    const maxRadius = size * 0.31;

    function polar(radius, idx) {
      const angle = ((Math.PI * 2) / axes) * idx - Math.PI / 2;
      return {
        x: cx + radius * Math.cos(angle),
        y: cy + radius * Math.sin(angle),
      };
    }

    function polygonPoints(stats) {
      return STAT_LABELS.map((item, idx) => {
        const score = Math.min(gradeToScore(stats[item.key]), 5.25);
        const pt = polar(maxRadius * (score / maxLevel), idx);
        return `${pt.x.toFixed(1)},${pt.y.toFixed(1)}`;
      }).join(' ');
    }

    const ringPolygons = [1, 2, 3, 4, 5]
      .map((level) => {
        const r = (maxRadius * level) / maxLevel;
        const pts = Array.from({ length: axes }, (_, idx) => {
          const p = polar(r, idx);
          return `${p.x.toFixed(1)},${p.y.toFixed(1)}`;
        }).join(' ');
        const fill = level === 5 ? '#FBF9F5' : 'none';
        const fillOpacity = level === 5 ? '0.65' : '0';
        const strokeWidth = level === 5 ? '1.2' : '0.75';
        return `<polygon points="${pts}" fill="${fill}" fill-opacity="${fillOpacity}" stroke="#D6CEBE" stroke-width="${strokeWidth}" />`;
      })
      .join('');

    const spokes = STAT_LABELS.map((_, idx) => {
      const outer = polar(maxRadius, idx);
      return `<line x1="${cx}" y1="${cy}" x2="${outer.x.toFixed(1)}" y2="${outer.y.toFixed(1)}" stroke="#D6CEBE" stroke-width="0.85" />`;
    }).join('');

    const scaleGrades = ['E', 'D', 'C', 'B', 'A']
      .map((grade, i) => {
        const r = (maxRadius * (i + 1)) / maxLevel;
        return `<text x="${cx + 5}" y="${(cy - r + 3).toFixed(1)}" fill="#8C8378" font-family="IBM Plex Mono, monospace" font-size="8.5">${grade}</text>`;
      })
      .join('');

    let secondaryLayer = '';
    if (secondaryStats) {
      const secPts = polygonPoints(secondaryStats);
      const secDots = STAT_LABELS.map((item, idx) => {
        const score = Math.min(gradeToScore(secondaryStats[item.key]), 5.25);
        const pt = polar(maxRadius * (score / maxLevel), idx);
        return `<circle cx="${pt.x.toFixed(1)}" cy="${pt.y.toFixed(1)}" r="3" fill="#FBF9F5" stroke="${escapeHtml(secondaryColor)}" stroke-width="1.75" />`;
      }).join('');
      secondaryLayer = `
        <g>
          <polygon points="${secPts}" fill="${escapeHtml(secondaryColor)}" fill-opacity="0.14" stroke="${escapeHtml(secondaryColor)}" stroke-width="2" stroke-dasharray="5 3" />
          ${secDots}
        </g>
      `;
    }

    const priPts = polygonPoints(primaryStats);
    const priDots = STAT_LABELS.map((item, idx) => {
      const score = Math.min(gradeToScore(primaryStats[item.key]), 5.25);
      const pt = polar(maxRadius * (score / maxLevel), idx);
      return `<circle cx="${pt.x.toFixed(1)}" cy="${pt.y.toFixed(1)}" r="3.5" fill="${escapeHtml(primaryColor)}" stroke="#FBF9F5" stroke-width="1.5" />`;
    }).join('');

    const axisLabels = STAT_LABELS.map((item, idx) => {
      const pos = polar(maxRadius * 1.28, idx);
      const g1 = primaryStats[item.key];
      const g2 = secondaryStats ? secondaryStats[item.key] : null;
      let anchor = 'middle';
      if (idx === 1 || idx === 2) anchor = 'start';
      if (idx === 4 || idx === 5) anchor = 'end';

      const grade2Span = g2
        ? `<tspan fill="${escapeHtml(secondaryColor)}" dx="4">/ ${escapeHtml(g2)}</tspan>`
        : '';

      return `
        <g>
          <text x="${pos.x.toFixed(1)}" y="${(pos.y - 4).toFixed(1)}" text-anchor="${anchor}" fill="#44403C" font-size="11.5" font-weight="500">${escapeHtml(item.zh)}</text>
          <text x="${pos.x.toFixed(1)}" y="${(pos.y + 12).toFixed(1)}" text-anchor="${anchor}" fill="${escapeHtml(primaryColor)}" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="600">${escapeHtml(g1)}${grade2Span}</text>
        </g>
      `;
    }).join('');

    const ariaText = secondaryStats
      ? `${primaryLabel} 與 ${secondaryLabel} 替身六維能力對照圖`
      : `${primaryLabel} 替身六維能力雷達圖`;

    const legendHtml = secondaryStats
      ? `
        <div class="radar-legend">
          <div class="radar-legend-item">
            <span class="legend-line-solid" aria-hidden="true"></span>
            <span>實線：${escapeHtml(primaryLabel)}</span>
          </div>
          <div class="radar-legend-item">
            <span class="legend-line-dashed" aria-hidden="true"></span>
            <span>虛線：${escapeHtml(secondaryLabel)}</span>
          </div>
        </div>
      `
      : '';

    return `
      <div class="radar-svg-host">
        <svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" role="img" aria-label="${escapeHtml(ariaText)}" style="max-width:100%;height:auto;overflow:visible;">
          <circle cx="${cx}" cy="${cy}" r="${(maxRadius * 1.08).toFixed(1)}" fill="none" stroke="#DED6C8" stroke-width="1" stroke-dasharray="2 3" />
          ${ringPolygons}
          ${spokes}
          ${scaleGrades}
          ${secondaryLayer}
          <g>
            <polygon points="${priPts}" fill="${escapeHtml(primaryColor)}" fill-opacity="0.18" stroke="${escapeHtml(primaryColor)}" stroke-width="2.2" />
            ${priDots}
          </g>
          ${axisLabels}
        </svg>
        ${legendHtml}
      </div>
    `;
  }

  // ---------- Render Summary Counts ----------
  function renderSummaryCounts() {
    const totalForms = JOJO_PROTAGONISTS.reduce(
      (sum, j) => sum + j.stand.forms.length,
      0
    );
    const formsEl = document.getElementById('stat-total-forms');
    const quotesEl = document.getElementById('stat-total-quotes');
    if (formsEl) formsEl.textContent = `${String(totalForms).padStart(2, '0')} 組`;
    if (quotesEl) quotesEl.textContent = `${String(ALL_QUOTES.length).padStart(2, '0')} 則`;
  }

  // ---------- Render 9-Part Visual Portrait Gallery ----------
  function renderPortraitGallery() {
    const container = document.getElementById('protagonist-gallery');
    if (!container) return;

    const filtered = JOJO_PROTAGONISTS.filter((item) =>
      state.universeFilter === 'all'
        ? true
        : item.universe === state.universeFilter
    );

    container.innerHTML = filtered
      .map((jojo) => {
        const isSelected = jojo.id === state.selectedId;
        return `
          <button
            type="button"
            role="tab"
            aria-selected="${isSelected ? 'true' : 'false'}"
            class="portrait-card-btn ${isSelected ? 'is-selected' : ''}"
            data-select-jojo="${escapeHtml(jojo.id)}"
          >
            <div class="portrait-thumb-wrap">
              <img
                src="${escapeHtml(jojo.plateImage)}"
                alt="${escapeHtml(jojo.protagonistZh)} 肖像"
                referrerpolicy="no-referrer"
                loading="lazy"
                class="portrait-thumb"
              />
            </div>
            <div class="portrait-meta">
              <span class="portrait-part">${escapeHtml(jojo.partRoman)}</span>
              <span class="portrait-name">${escapeHtml(jojo.protagonistZh)}</span>
              <span class="portrait-subtitle">${escapeHtml(jojo.partTitleZh)}</span>
            </div>
          </button>
        `;
      })
      .join('');
  }

  // ---------- Render Active Protagonist Dossier ----------
  function renderDossier() {
    const container = document.getElementById('protagonist-dossier');
    if (!container) return;

    const jojo = getProtagonistById(state.selectedId);
    const activeForm =
      jojo.stand.forms[state.activeFormIdx] || jojo.stand.forms[0];

    const currentIdx = JOJO_PROTAGONISTS.findIndex((j) => j.id === jojo.id);
    const prevJojo =
      JOJO_PROTAGONISTS[
        (currentIdx - 1 + JOJO_PROTAGONISTS.length) % JOJO_PROTAGONISTS.length
      ];
    const nextJojo =
      JOJO_PROTAGONISTS[(currentIdx + 1) % JOJO_PROTAGONISTS.length];

    const formTabsHtml =
      jojo.stand.forms.length > 1
        ? `
          <div class="form-tabs-wrap">
            <p class="form-tabs-label">切換替身形態與進化階段：</p>
            <div class="form-tabs" role="tablist" aria-label="替身形態切換">
              ${jojo.stand.forms
                .map(
                  (form, idx) => `
                <button
                  type="button"
                  role="tab"
                  aria-selected="${idx === state.activeFormIdx ? 'true' : 'false'}"
                  class="form-tab-btn ${idx === state.activeFormIdx ? 'is-active' : ''}"
                  data-form-idx="${idx}"
                >
                  ${escapeHtml(form.label)}
                </button>
              `
                )
                .join('')}
            </div>
          </div>
        `
        : '';

    const radarSvgHtml = buildStandRadarSvg({
      primaryStats: activeForm.stats,
      primaryColor: jojo.accentColor,
      primaryLabel: activeForm.label,
      size: 275,
    });

    const statLedgerRows = STAT_LABELS.map(
      (stat) => `
        <div class="stat-ledger-row">
          <span style="color:#57534E;">${escapeHtml(stat.zh)}</span>
          <span class="font-mono-data" style="font-weight:600;color:${escapeHtml(jojo.accentColor)};">
            ${escapeHtml(activeForm.stats[stat.key])}
          </span>
        </div>
      `
    ).join('');

    const techniquesHtml = jojo.stand.techniques
      .map(
        (tech, idx) => `
        <li class="technique-item">
          <div class="technique-name-wrap">
            <span class="font-mono-data" style="font-size:0.75rem;color:#78716C;">0${idx + 1}.</span>
            <span class="technique-name">${escapeHtml(tech.name)}</span>
          </div>
          <p class="technique-desc">${escapeHtml(tech.description)}</p>
        </li>
      `
      )
      .join('');

    const quotesHtml = jojo.quotes
      .map((quote) => {
        const isCopied = state.copiedQuoteId === quote.id;
        return `
          <blockquote class="dossier-quote-item">
            <p class="quote-zh-lg">「${escapeHtml(quote.zh)}」</p>
            <p class="quote-jp">${escapeHtml(quote.jp)}</p>
            <div class="quote-footer">
              <div>
                <span>${escapeHtml(quote.theme)}</span>
                <span aria-hidden="true"> · </span>
                <span>${escapeHtml(quote.context)}</span>
              </div>
              <div class="quote-action-group">
                <button
                  type="button"
                  class="copy-quote-btn"
                  data-speak-quote="${escapeHtml(quote.id)}"
                >
                  ${quote.audioSrc ? '播放原音' : '朗讀台詞'}
                </button>
                <button
                  type="button"
                  class="copy-quote-btn ${isCopied ? 'is-copied' : ''}"
                  data-copy-quote="${escapeHtml(quote.id)}"
                >
                  ${isCopied ? '✓ 已複製' : '複製台詞'}
                </button>
              </div>
            </div>
          </blockquote>
        `;
      })
      .join('');

    const voiceClipsHtml =
      Array.isArray(jojo.voiceClips) && jojo.voiceClips.length > 0
        ? `
          <div class="voice-clips-box">
            <p class="eyebrow">AUTHENTIC VOICE &amp; SOUND ARCHIVE · 專屬原聲語音與音效</p>
            <div class="voice-clips-grid">
              ${jojo.voiceClips
                .map(
                  (clip) => `
                <button
                  type="button"
                  class="btn-secondary voice-clip-btn"
                  data-play-voice-clip="${escapeHtml(clip.src)}"
                  data-clip-effect="${escapeHtml(clip.effect || '')}"
                >
                  ▶ ${escapeHtml(clip.label)}
                </button>
              `
                )
                .join('')}
            </div>
          </div>
        `
        : '';

    container.classList.remove('dossier-reveal');
    void container.offsetWidth;
    container.classList.add('dossier-reveal');

    container.innerHTML = `
      <!-- Left Column: Framed Artwork Plate + Accession Record -->
      <div class="dossier-left">
        <figure style="margin:0;">
          <button
            type="button"
            class="plate-viewer-btn"
            data-open-lightbox="${escapeHtml(jojo.id)}"
            aria-label="放大檢視 ${escapeHtml(jojo.protagonistZh)} 原畫"
          >
            <div class="museum-frame">
              <div class="plate-img-box" id="dossier-plate-box">
                <img
                  src="${escapeHtml(jojo.plateImage)}"
                  alt="${escapeHtml(jojo.protagonistZh)}（${escapeHtml(jojo.partTitleZh)}）典藏展板"
                  referrerpolicy="no-referrer"
                  class="plate-img"
                  id="dossier-plate-img"
                />
              </div>
            </div>
            <div class="plate-zoom-hint">
              <span class="font-mono-data">${escapeHtml(jojo.accessionId)} · ${escapeHtml(jojo.partRoman)}</span>
              <span>點擊鑑賞完整原圖 ↗</span>
            </div>
          </button>
          <figcaption class="figure-caption">${escapeHtml(jojo.plateCaption)}</figcaption>
        </figure>

        <div>
          <h3 class="accession-heading">ACCESSION RECORD · 典藏編目資料</h3>
          <dl class="accession-dl">
            <div class="accession-row">
              <dt>編目編號</dt>
              <dd class="font-mono-data">${escapeHtml(jojo.accessionId)}</dd>
            </div>
            <div class="accession-row">
              <dt>所屬部別</dt>
              <dd>
                ${escapeHtml(jojo.partRoman)}《${escapeHtml(jojo.partTitleZh)}》
                <span class="accession-sub">${escapeHtml(jojo.partTitleEn)} · ${escapeHtml(jojo.universeLabel)}</span>
              </dd>
            </div>
            <div class="accession-row">
              <dt>時代背景</dt>
              <dd class="font-mono-data">${escapeHtml(jojo.era)}</dd>
            </div>
            <div class="accession-row">
              <dt>主要舞台</dt>
              <dd>${escapeHtml(jojo.location)}</dd>
            </div>
            <div class="accession-row">
              <dt>出生紀年</dt>
              <dd>${escapeHtml(jojo.birthYear)}</dd>
            </div>
            <div class="accession-row">
              <dt>血統脈絡</dt>
              <dd>${escapeHtml(jojo.bloodlineRelation)}</dd>
            </div>
            <div class="accession-row">
              <dt>戰鬥口號</dt>
              <dd style="font-weight:600;color:${escapeHtml(jojo.accentColor)};">${escapeHtml(jojo.stand.battleCry)}</dd>
            </div>
          </dl>
        </div>
      </div>

      <!-- Right Column: Curatorial Essay + Stand Dossier + Featured Quotes -->
      <div class="dossier-right">
        <header class="dossier-header">
          <div class="meta-line">
            <span class="font-mono-data" style="font-weight:600;color:#1C1917;">${escapeHtml(jojo.partRoman)}</span>
            <span aria-hidden="true">·</span>
            <span>${escapeHtml(jojo.partTitleZh)}</span>
            <span aria-hidden="true">·</span>
            <span>${escapeHtml(jojo.universeLabel)}</span>
            <span aria-hidden="true">·</span>
            <span class="font-mono-data">${escapeHtml(jojo.era)}</span>
          </div>

          <h3 class="protagonist-title">${escapeHtml(jojo.protagonistZh)}</h3>
          <p class="protagonist-latin">
            ${escapeHtml(jojo.protagonistEn)}
            <span class="protagonist-jp">${escapeHtml(jojo.protagonistJp)}</span>
          </p>

          <p class="protagonist-summary">${escapeHtml(jojo.summary)}</p>
          <p class="protagonist-essay">${escapeHtml(jojo.curatorialEssay)}</p>
        </header>

        <!-- Stand & Ability Dossier -->
        <div id="stand-dossier" class="stand-section">
          <div class="stand-header-row">
            <div>
              <p class="eyebrow">STAND &amp; ABILITY DOSSIER · 替身與能力圖鑑</p>
              <h4 class="stand-name">${escapeHtml(jojo.stand.nameZh)}</h4>
              <div class="meta-line" style="margin-top:0.3rem;">
                <span style="font-weight:600;color:#1C1917;">${escapeHtml(jojo.stand.nameEn)}</span>
                <span aria-hidden="true">/</span>
                <span>${escapeHtml(jojo.stand.nameJp)}</span>
                <span aria-hidden="true">·</span>
                <span>${escapeHtml(jojo.stand.powerSystemLabel)}</span>
              </div>
            </div>

            <div class="stand-action-group">
              <button
                type="button"
                class="btn-secondary"
                data-play-stand-sfx="${escapeHtml(jojo.id)}"
              >
                播放替身音效
              </button>
              <button
                type="button"
                class="btn-secondary"
                data-open-compare-for="${escapeHtml(jojo.id)}"
              >
                與其他替身對照
              </button>
            </div>
          </div>

          <div class="stand-meta-grid">
            <div>
              <span style="color:#78716C;">替身類型：</span>
              <span style="font-weight:500;color:#1C1917;">${escapeHtml(jojo.stand.standType)}</span>
            </div>
            <div>
              <span style="color:#78716C;">命名典故：</span>
              <span style="font-weight:500;color:#1C1917;">${escapeHtml(jojo.stand.musicalReference)}</span>
            </div>
          </div>

          ${voiceClipsHtml}

          ${formTabsHtml}

          <div class="stand-radar-panel">
            <div>${radarSvgHtml}</div>
            <div>
              <p class="stat-ledger-head">${escapeHtml(activeForm.label)}</p>
              <p class="stat-ledger-sub">${escapeHtml(activeForm.subtitle)}</p>
              <div class="stat-ledger-grid">${statLedgerRows}</div>
              <p class="stat-ledger-desc">${escapeHtml(activeForm.formDescription)}</p>
            </div>
          </div>

          <p class="ability-prose">${escapeHtml(jojo.stand.abilitySummary)}</p>

          <div>
            <p class="eyebrow">SIGNATURE TECHNIQUES · 代表戰技與應用</p>
            <ol class="techniques-list">${techniquesHtml}</ol>
          </div>
        </div>

        <!-- Protagonist Quotes -->
        <div>
          <p class="eyebrow">SELECTED QUOTATIONS · 代表名台詞</p>
          <h4 class="dossier-quotes-title">${escapeHtml(jojo.protagonistZh)}的靈魂語錄</h4>
          <div class="dossier-quotes-list">${quotesHtml}</div>
        </div>

        <!-- Prev / Next Navigation -->
        <div class="dossier-pager">
          <button type="button" class="pager-btn" data-select-jojo="${escapeHtml(prevJojo.id)}">
            <span aria-hidden="true">←</span>
            <div>
              <span class="pager-meta">上一部 · ${escapeHtml(prevJojo.partRoman)}</span>
              <span class="pager-name">${escapeHtml(prevJojo.protagonistZh)}</span>
            </div>
          </button>

          <button type="button" class="pager-btn" data-select-jojo="${escapeHtml(nextJojo.id)}">
            <div class="pager-right">
              <span class="pager-meta">下一部 · ${escapeHtml(nextJojo.partRoman)}</span>
              <span class="pager-name">${escapeHtml(nextJojo.protagonistZh)}</span>
            </div>
            <span aria-hidden="true">→</span>
          </button>
        </div>
      </div>
    `;

    // Resilient image fallback handler
    const plateImg = document.getElementById('dossier-plate-img');
    const plateBox = document.getElementById('dossier-plate-box');
    if (plateImg && plateBox) {
      plateImg.addEventListener('error', () => {
        plateBox.innerHTML = `
          <div class="plate-fallback">
            <p class="eyebrow">${escapeHtml(jojo.accessionId)} · ${escapeHtml(jojo.partRoman)}</p>
            <p class="font-editorial" style="font-size:1.5rem;font-weight:600;margin:0.75rem 0 0.25rem;">${escapeHtml(jojo.protagonistZh)}</p>
            <p style="font-size:0.85rem;color:#57534E;margin:0;">${escapeHtml(jojo.stand.nameZh)}</p>
          </div>
        `;
      });
    }
  }

  // ---------- Render Quotes Anthology ----------
  function getFilteredQuotes() {
    const keyword = state.quoteSearch.trim().toLowerCase();
    return ALL_QUOTES.filter((item) => {
      const themeMatch =
        state.quoteTheme === '全部' || item.theme === state.quoteTheme;
      const searchMatch =
        !keyword ||
        item.zh.toLowerCase().includes(keyword) ||
        item.jp.toLowerCase().includes(keyword) ||
        item.protagonistZh.toLowerCase().includes(keyword) ||
        item.partTitleZh.toLowerCase().includes(keyword) ||
        item.standNameZh.toLowerCase().includes(keyword) ||
        item.context.toLowerCase().includes(keyword);
      return themeMatch && searchMatch;
    });
  }

  function renderQuotesSpotlight() {
    const el = document.getElementById('quote-spotlight');
    if (!el) return;

    const q =
      ALL_QUOTES.find((item) => item.id === state.spotlightQuoteId) ||
      ALL_QUOTES[0];

    el.innerHTML = `
      <div class="spotlight-inner">
        <p class="eyebrow">CURATORIAL SPOTLIGHT · ${escapeHtml(q.partRoman)} · ${escapeHtml(q.theme)}</p>
        <blockquote class="spotlight-zh">「${escapeHtml(q.zh)}」</blockquote>
        <p class="quote-jp">${escapeHtml(q.jp)}</p>
        <div class="spotlight-meta">
          <button type="button" class="inline-jump-btn" data-jump-jojo="${escapeHtml(q.jojoId)}">
            ${escapeHtml(q.protagonistZh)}
          </button>
          <span aria-hidden="true">·</span>
          <span>《${escapeHtml(q.partTitleZh)}》</span>
          <span aria-hidden="true">·</span>
          <span>${escapeHtml(q.context)}</span>
          <span aria-hidden="true">·</span>
          <button type="button" class="inline-jump-btn" data-speak-quote="${escapeHtml(q.id)}">
            ${q.audioSrc ? '播放原音' : '朗讀這句台詞'}
          </button>
        </div>
      </div>
    `;
  }

  function renderQuoteThemeButtons() {
    const el = document.getElementById('quote-theme-filters');
    if (!el) return;

    el.innerHTML = QUOTE_THEMES.map(
      (theme) => `
        <button
          type="button"
          class="theme-btn ${state.quoteTheme === theme ? 'is-active' : ''}"
          data-quote-theme="${escapeHtml(theme)}"
        >
          ${escapeHtml(theme)}
        </button>
      `
    ).join('');
  }

  function renderQuotesGrid() {
    const el = document.getElementById('quotes-grid');
    if (!el) return;

    const filtered = getFilteredQuotes();
    if (filtered.length === 0) {
      el.innerHTML = `
        <div class="empty-state">
          <p class="font-editorial" style="font-size:1.35rem;margin:0 0 1rem;">找不到符合條件的典藏台詞</p>
          <button type="button" class="btn-secondary" id="reset-quote-filters-btn">重設篩選條件</button>
        </div>
      `;
      return;
    }

    el.innerHTML = filtered
      .map((item) => {
        const isCopied = state.copiedQuoteId === item.id;
        return `
          <article class="quote-card">
            <div>
              <div class="quote-card-top">
                <div>
                  <span class="font-mono-data" style="font-weight:600;color:#1C1917;">${escapeHtml(item.partRoman)}</span>
                  <span aria-hidden="true"> · </span>
                  <span>${escapeHtml(item.theme)}</span>
                </div>
                <button
                  type="button"
                  class="copy-quote-btn ${isCopied ? 'is-copied' : ''}"
                  data-copy-quote="${escapeHtml(item.id)}"
                >
                  ${isCopied ? '✓ 已複製' : '複製'}
                </button>
              </div>
              <p class="quote-zh-md">「${escapeHtml(item.zh)}」</p>
              <p class="quote-jp" style="margin-top:0.45rem;">${escapeHtml(item.jp)}</p>
            </div>

            <div class="quote-footer">
              <span>${escapeHtml(item.context)}</span>
              <button type="button" class="inline-jump-btn" data-jump-jojo="${escapeHtml(item.jojoId)}">
                ${escapeHtml(item.protagonistZh)} · 查看檔案
              </button>
            </div>
          </article>
        `;
      })
      .join('');
  }

  // ---------- Render Dual-Universe Bloodline Chronicle ----------
  function renderBloodlineChronicle() {
    const el = document.getElementById('bloodline-tables');
    if (!el) return;

    const groups = [
      {
        title: '舊世界線：喬斯達血脈與星辰遠征（Part I – VI）',
        subtitle: '1880 – 2012 · ORIGINAL UNIVERSE',
        items: JOJO_PROTAGONISTS.filter((j) => j.universe === 'original'),
      },
      {
        title: '新世界線：黃金迴轉與自然機制（Part VII – IX）',
        subtitle: '1890 – 2020s · STEEL BALL RUN UNIVERSE',
        items: JOJO_PROTAGONISTS.filter((j) => j.universe === 'sbr'),
      },
    ];

    el.innerHTML = groups
      .map(
        (group) => `
        <div>
          <div class="chronicle-group-head">
            <h3 class="chronicle-group-title">${escapeHtml(group.title)}</h3>
            <p class="eyebrow">${escapeHtml(group.subtitle)}</p>
          </div>
          <div class="table-scroll">
            <table class="archive-table">
              <thead>
                <tr>
                  <th>部別</th>
                  <th>時代年表</th>
                  <th>歷代主角</th>
                  <th>替身 / 能力系統</th>
                  <th>血統關係</th>
                  <th>檢視</th>
                </tr>
              </thead>
              <tbody>
                ${group.items
                  .map((jojo) => {
                    const isSelected = jojo.id === state.selectedId;
                    return `
                      <tr class="chronicle-row ${isSelected ? 'is-selected' : ''}" data-jump-jojo="${escapeHtml(jojo.id)}">
                        <td class="font-mono-data" style="font-size:0.78rem;font-weight:600;white-space:nowrap;">${escapeHtml(jojo.partRoman)}</td>
                        <td class="font-mono-data" style="font-size:0.78rem;color:#57534E;white-space:nowrap;">${escapeHtml(jojo.era)}</td>
                        <td style="white-space:nowrap;">
                          <div class="table-cell-thumb">
                            <img src="${escapeHtml(jojo.plateImage)}" alt="${escapeHtml(jojo.protagonistZh)}" referrerpolicy="no-referrer" loading="lazy" class="mini-avatar" />
                            <div>
                              <span style="font-weight:600;color:#1C1917;">${escapeHtml(jojo.protagonistZh)}</span>
                              <span class="accession-sub">《${escapeHtml(jojo.partTitleZh)}》</span>
                            </div>
                          </div>
                        </td>
                        <td>
                          <span style="font-weight:600;color:${escapeHtml(jojo.accentColor)};">${escapeHtml(jojo.stand.nameZh)}</span>
                          <span class="accession-sub">${escapeHtml(jojo.stand.nameEn)}</span>
                        </td>
                        <td style="font-size:0.78rem;color:#44403C;max-width:260px;">${escapeHtml(jojo.bloodlineRelation)}</td>
                        <td style="white-space:nowrap;">
                          <button type="button" class="inline-jump-btn" style="font-size:0.78rem;" data-jump-jojo="${escapeHtml(jojo.id)}">
                            ${isSelected ? '目前檢視' : '查看檔案 ↗'}
                          </button>
                        </td>
                      </tr>
                    `;
                  })
                  .join('')}
              </tbody>
            </table>
          </div>
        </div>
      `
      )
      .join('');
  }

  // ---------- Render Footer Quick Links ----------
  function renderFooterLinks() {
    const el = document.getElementById('footer-part-links');
    if (!el) return;

    el.innerHTML = JOJO_PROTAGONISTS.map(
      (jojo) => `
        <button type="button" class="footer-jump-btn" data-jump-jojo="${escapeHtml(jojo.id)}">
          ${escapeHtml(jojo.partRoman)} ${escapeHtml(jojo.protagonistZh)}
        </button>
      `
    ).join('');
  }

  // ---------- Stand Comparator Modal ----------
  function populateComparatorSelects() {
    const leftSelect = document.getElementById('compare-left-select');
    const rightSelect = document.getElementById('compare-right-select');
    if (!leftSelect || !rightSelect) return;

    const optionsHtml = JOJO_PROTAGONISTS.map(
      (j) =>
        `<option value="${escapeHtml(j.id)}">${escapeHtml(j.partRoman)} · ${escapeHtml(j.protagonistZh)} — ${escapeHtml(j.stand.nameZh)}</option>`
    ).join('');

    leftSelect.innerHTML = optionsHtml;
    rightSelect.innerHTML = optionsHtml;
  }

  function renderComparator() {
    const leftSelect = document.getElementById('compare-left-select');
    const rightSelect = document.getElementById('compare-right-select');
    const leftFormsEl = document.getElementById('compare-left-forms');
    const rightFormsEl = document.getElementById('compare-right-forms');
    const bodyEl = document.getElementById('comparator-body');
    if (!leftSelect || !rightSelect || !leftFormsEl || !rightFormsEl || !bodyEl) return;

    const leftJojo = getProtagonistById(state.compareLeftId);
    const rightJojo = getProtagonistById(state.compareRightId);
    const leftForm =
      leftJojo.stand.forms[state.compareLeftFormIdx] || leftJojo.stand.forms[0];
    const rightForm =
      rightJojo.stand.forms[state.compareRightFormIdx] ||
      rightJojo.stand.forms[0];

    leftSelect.value = leftJojo.id;
    rightSelect.value = rightJojo.id;

    leftFormsEl.innerHTML =
      leftJojo.stand.forms.length > 1
        ? leftJojo.stand.forms
            .map(
              (f, i) => `
            <button type="button" class="form-tab-btn ${i === state.compareLeftFormIdx ? 'is-active' : ''}" data-compare-left-form="${i}">
              ${escapeHtml(f.label)}
            </button>
          `
            )
            .join('')
        : '';

    rightFormsEl.innerHTML =
      rightJojo.stand.forms.length > 1
        ? rightJojo.stand.forms
            .map(
              (f, i) => `
            <button type="button" class="form-tab-btn ${i === state.compareRightFormIdx ? 'is-active-rust' : ''}" data-compare-right-form="${i}">
              ${escapeHtml(f.label)}
            </button>
          `
            )
            .join('')
        : '';

    const dualRadarHtml = buildStandRadarSvg({
      primaryStats: leftForm.stats,
      primaryColor: '#1E3A8A',
      primaryLabel: `${leftJojo.protagonistZh}（${leftForm.label}）`,
      secondaryStats: rightForm.stats,
      secondaryColor: '#9A3412',
      secondaryLabel: `${rightJojo.protagonistZh}（${rightForm.label}）`,
      size: 300,
    });

    const statRows = STAT_LABELS.map(
      (stat) => `
        <tr>
          <td style="color:#44403C;">${escapeHtml(stat.zh)} <span style="font-size:0.72rem;color:#78716C;">${escapeHtml(stat.en)}</span></td>
          <td class="font-mono-data" style="font-weight:600;color:#1E3A8A;">${escapeHtml(leftForm.stats[stat.key])}</td>
          <td class="font-mono-data" style="font-weight:600;color:#9A3412;">${escapeHtml(rightForm.stats[stat.key])}</td>
        </tr>
      `
    ).join('');

    bodyEl.innerHTML = `
      <div>${dualRadarHtml}</div>
      <div>
        <div class="table-scroll">
          <table class="compare-table">
            <thead>
              <tr>
                <th style="color:#57534E;">能力項目</th>
                <th style="color:#1E3A8A;">${escapeHtml(leftJojo.protagonistZh)} · ${escapeHtml(leftForm.label)}</th>
                <th style="color:#9A3412;">${escapeHtml(rightJojo.protagonistZh)} · ${escapeHtml(rightForm.label)}</th>
              </tr>
            </thead>
            <tbody>
              ${statRows}
              <tr>
                <td style="color:#44403C;">替身類型</td>
                <td style="font-size:0.78rem;color:#44403C;">${escapeHtml(leftJojo.stand.standType)}</td>
                <td style="font-size:0.78rem;color:#44403C;">${escapeHtml(rightJojo.stand.standType)}</td>
              </tr>
              <tr>
                <td style="color:#44403C;">音樂典故</td>
                <td style="font-size:0.78rem;color:#44403C;">${escapeHtml(leftJojo.stand.musicalReference)}</td>
                <td style="font-size:0.78rem;color:#44403C;">${escapeHtml(rightJojo.stand.musicalReference)}</td>
              </tr>
              <tr>
                <td style="color:#44403C;">戰鬥口號</td>
                <td style="font-size:0.78rem;font-weight:600;color:#1C1917;">${escapeHtml(leftJojo.stand.battleCry)}</td>
                <td style="font-size:0.78rem;font-weight:600;color:#1C1917;">${escapeHtml(rightJojo.stand.battleCry)}</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div class="compare-notes-grid">
          <div>
            <p class="font-mono-data" style="margin:0 0 0.35rem;font-size:0.74rem;color:#1E3A8A;">
              ${escapeHtml(leftJojo.partRoman)} · ${escapeHtml(leftForm.label)}
            </p>
            <p style="margin:0;">${escapeHtml(leftForm.formDescription)}</p>
          </div>
          <div>
            <p class="font-mono-data" style="margin:0 0 0.35rem;font-size:0.74rem;color:#9A3412;">
              ${escapeHtml(rightJojo.partRoman)} · ${escapeHtml(rightForm.label)}
            </p>
            <p style="margin:0;">${escapeHtml(rightForm.formDescription)}</p>
          </div>
        </div>
      </div>
    `;
  }

  function openComparator(initialId) {
    state.compareLeftId = initialId || state.selectedId || 'jotaro';
    state.compareLeftFormIdx = 0;
    if (state.compareLeftId === state.compareRightId) {
      state.compareRightId = state.compareLeftId === 'jotaro' ? 'giorno' : 'jotaro';
      state.compareRightFormIdx = 0;
    }
    state.comparatorOpen = true;
    const modal = document.getElementById('comparator-modal');
    if (modal) {
      renderComparator();
      modal.hidden = false;
      document.body.style.overflow = 'hidden';
    }
  }

  function closeComparator() {
    state.comparatorOpen = false;
    const modal = document.getElementById('comparator-modal');
    if (modal) {
      modal.hidden = true;
      document.body.style.overflow = '';
    }
  }

  // ---------- Full-Artwork Lightbox Viewer ----------
  function openLightbox(jojoId) {
    const jojo = getProtagonistById(jojoId);
    const modal = document.getElementById('lightbox-modal');
    const img = document.getElementById('lightbox-img');
    const caption = document.getElementById('lightbox-caption');
    if (!modal || !img || !caption) return;

    img.src = jojo.plateImage;
    img.alt = `${jojo.protagonistZh}（${jojo.partTitleZh}）完整原圖`;
    caption.textContent = `${jojo.partRoman} · ${jojo.protagonistZh}《${jojo.partTitleZh}》`;
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    const modal = document.getElementById('lightbox-modal');
    if (modal) {
      modal.hidden = true;
      document.body.style.overflow = '';
    }
  }

  // ---------- Actions & SPA Hash Sync ----------
  function selectProtagonist(id, options = { scroll: false, updateHash: true }) {
    const jojo = getProtagonistById(id);
    state.selectedId = jojo.id;
    state.activeFormIdx = 0;

    // Ensure universe filter displays the selected protagonist
    if (
      state.universeFilter !== 'all' &&
      jojo.universe !== state.universeFilter
    ) {
      state.universeFilter = 'all';
      syncUniverseButtons();
    }

    renderPortraitGallery();
    renderDossier();
    renderBloodlineChronicle();

    if (BG) BG.setTheme(jojo);
    if (AUDIO && options.playSfx) {
      AUDIO.playStandSfx(jojo.id);
    }

    if (options.updateHash) {
      const targetHash = `#part-${jojo.partNum}`;
      if (window.location.hash !== targetHash) {
        history.replaceState(null, '', targetHash);
      }
    }

    if (options.scroll) {
      const section = document.getElementById('protagonists');
      if (section) {
        section.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  }

  function syncUniverseButtons() {
    document
      .querySelectorAll('#universe-filter-group .segment-btn')
      .forEach((btn) => {
        const isActive = btn.getAttribute('data-universe') === state.universeFilter;
        btn.classList.toggle('is-active', isActive);
      });
  }

  function handleCopyQuote(quoteId) {
    const item = ALL_QUOTES.find((q) => q.id === quoteId);
    if (!item) return;
    const text = `「${item.zh}」—— ${item.protagonistZh}（${item.partRoman}《${item.partTitleZh}》）`;

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).catch(() => {});
    }

    state.copiedQuoteId = quoteId;
    if (AUDIO) AUDIO.playCopySfx();
    renderDossier();
    renderQuotesGrid();

    if (copyResetTimer) clearTimeout(copyResetTimer);
    copyResetTimer = setTimeout(() => {
      state.copiedQuoteId = null;
      renderDossier();
      renderQuotesGrid();
    }, 1800);
  }

  function applyHashRoute() {
    const hash = window.location.hash.replace('#', '').trim().toLowerCase();
    const partMatch = /^part-?([1-9])$/.exec(hash);
    if (partMatch) {
      const partNum = Number(partMatch[1]);
      const found = JOJO_PROTAGONISTS.find((j) => j.partNum === partNum);
      if (found) {
        selectProtagonist(found.id, { scroll: false, updateHash: false });
      }
    }
  }

  // ---------- Event Wiring ----------
  function bindEvents() {
    // Hero image fallback
    const heroImg = document.getElementById('hero-gallery-img');
    const heroWrap = document.getElementById('hero-img-wrap');
    if (heroImg && heroWrap) {
      heroImg.addEventListener('error', () => {
        heroWrap.innerHTML = `
          <div style="width:100%;height:100%;min-height:260px;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:2rem;text-align:center;background:#F3EEE6;">
            <p class="font-editorial" style="font-size:1.75rem;font-weight:600;margin:0;">JOESTAR ARCHIVE</p>
            <p class="eyebrow" style="margin-top:0.5rem;">PARTS I – IX CURATORIAL EXHIBITION</p>
          </div>
        `;
      });
    }

    // Exhibition Ambience Bar (BGM, SFX, Dynamic Motion, Volume)
    const bgmBtn = document.getElementById('toggle-bgm-btn');
    const sfxBtn = document.getElementById('toggle-sfx-btn');
    const motionBtn = document.getElementById('toggle-motion-btn');
    const volumeSlider = document.getElementById('audio-volume-slider');

    function syncAmbienceUi() {
      if (bgmBtn && AUDIO) {
        const playing = AUDIO.isBgmPlaying();
        bgmBtn.classList.toggle('is-active', playing);
        bgmBtn.setAttribute('aria-pressed', playing ? 'true' : 'false');
        bgmBtn.textContent = playing
          ? '背景配樂：播放中（每 2 分鐘循環・點擊停止）'
          : '背景配樂（每 2 分鐘循環）：點擊播放';
      }
      if (sfxBtn && AUDIO) {
        const enabled = AUDIO.isSfxEnabled();
        sfxBtn.classList.toggle('is-active', enabled);
        sfxBtn.setAttribute('aria-pressed', enabled ? 'true' : 'false');
        sfxBtn.textContent = enabled
          ? '替身與互動音效：開啟'
          : '替身與互動音效：靜音';
      }
      if (motionBtn && BG) {
        const running = BG.isMotionRunning();
        motionBtn.classList.toggle('is-active', running);
        motionBtn.setAttribute('aria-pressed', running ? 'true' : 'false');
        motionBtn.textContent = running
          ? '背景動態：運作中'
          : '背景動態：已暫停';
      }
    }

    if (bgmBtn && AUDIO) {
      bgmBtn.addEventListener('click', () => {
        AUDIO.toggleBgm();
        syncAmbienceUi();
      });
    }

    if (sfxBtn && AUDIO) {
      sfxBtn.addEventListener('click', () => {
        AUDIO.toggleSfx();
        syncAmbienceUi();
      });
    }

    if (motionBtn && BG) {
      motionBtn.addEventListener('click', () => {
        BG.toggleMotion();
        if (AUDIO) AUDIO.playUiClick();
        syncAmbienceUi();
      });
    }

    if (volumeSlider && AUDIO) {
      volumeSlider.addEventListener('input', (e) => {
        AUDIO.setVolume(e.target.value);
      });
    }

    syncAmbienceUi();

    // Header & Hero Comparator Buttons
    const openCompBtn = document.getElementById('open-comparator-btn');
    if (openCompBtn) {
      openCompBtn.addEventListener('click', () => {
        if (AUDIO) AUDIO.playUiClick();
        openComparator(state.selectedId);
      });
    }

    const heroCompareBtn = document.getElementById('hero-compare-btn');
    if (heroCompareBtn) {
      heroCompareBtn.addEventListener('click', () => {
        if (AUDIO) AUDIO.playUiClick();
        openComparator('jotaro');
      });
    }

    const closeCompBtn = document.getElementById('close-comparator-btn');
    if (closeCompBtn) {
      closeCompBtn.addEventListener('click', closeComparator);
    }

    const compBackdrop = document.getElementById('comparator-modal');
    if (compBackdrop) {
      compBackdrop.addEventListener('click', (e) => {
        if (e.target === compBackdrop) closeComparator();
      });
    }

    // Lightbox Close
    const closeLightboxBtn = document.getElementById('close-lightbox-btn');
    if (closeLightboxBtn) {
      closeLightboxBtn.addEventListener('click', closeLightbox);
    }

    const lightboxBackdrop = document.getElementById('lightbox-modal');
    if (lightboxBackdrop) {
      lightboxBackdrop.addEventListener('click', (e) => {
        if (e.target === lightboxBackdrop) closeLightbox();
      });
    }

    // Escape key closes active modal
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeComparator();
        closeLightbox();
      }
    });

    // Universe Segmented Filter
    const universeGroup = document.getElementById('universe-filter-group');
    if (universeGroup) {
      universeGroup.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-universe]');
        if (!btn) return;
        const nextFilter = btn.getAttribute('data-universe');
        state.universeFilter = nextFilter;
        syncUniverseButtons();

        const matching = JOJO_PROTAGONISTS.filter((item) =>
          nextFilter === 'all' ? true : item.universe === nextFilter
        );
        if (!matching.some((m) => m.id === state.selectedId) && matching[0]) {
          state.selectedId = matching[0].id;
          state.activeFormIdx = 0;
        }
        renderPortraitGallery();
        renderDossier();
        renderBloodlineChronicle();
      });
    }

    // Random Spotlight Quote Button
    const randomBtn = document.getElementById('random-quote-btn');
    if (randomBtn) {
      randomBtn.addEventListener('click', () => {
        const pool = getFilteredQuotes();
        const source = pool.length > 0 ? pool : ALL_QUOTES;
        const candidates =
          source.length > 1
            ? source.filter((q) => q.id !== state.spotlightQuoteId)
            : source;
        const picked =
          candidates[Math.floor(Math.random() * candidates.length)];
        if (picked) {
          state.spotlightQuoteId = picked.id;
          if (AUDIO) AUDIO.playDrawQuote();
          renderQuotesSpotlight();
        }
      });
    }

    // Live Quote Search Input
    const searchInput = document.getElementById('quote-search-input');
    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        state.quoteSearch = e.target.value;
        renderQuotesGrid();
      });
    }

    // Comparator Selects & Swap
    const leftSelect = document.getElementById('compare-left-select');
    const rightSelect = document.getElementById('compare-right-select');
    const swapBtn = document.getElementById('swap-compare-btn');

    if (leftSelect) {
      leftSelect.addEventListener('change', (e) => {
        state.compareLeftId = e.target.value;
        state.compareLeftFormIdx = 0;
        renderComparator();
      });
    }

    if (rightSelect) {
      rightSelect.addEventListener('change', (e) => {
        state.compareRightId = e.target.value;
        state.compareRightFormIdx = 0;
        renderComparator();
      });
    }

    if (swapBtn) {
      swapBtn.addEventListener('click', () => {
        const tmpId = state.compareLeftId;
        const tmpForm = state.compareLeftFormIdx;
        state.compareLeftId = state.compareRightId;
        state.compareLeftFormIdx = state.compareRightFormIdx;
        state.compareRightId = tmpId;
        state.compareRightFormIdx = tmpForm;
        renderComparator();
      });
    }

    // Global Delegated Click Handlers for Dynamic Elements
    document.addEventListener('click', (e) => {
      const target = e.target;
      if (!(target instanceof Element)) return;

      const selectBtn = target.closest('[data-select-jojo]');
      if (selectBtn) {
        selectProtagonist(selectBtn.getAttribute('data-select-jojo'), {
          scroll: false,
          updateHash: true,
          playSfx: true,
        });
        return;
      }

      const jumpEl = target.closest('[data-jump-jojo]');
      if (jumpEl) {
        selectProtagonist(jumpEl.getAttribute('data-jump-jojo'), {
          scroll: true,
          updateHash: true,
          playSfx: true,
        });
        return;
      }

      const formBtn = target.closest('[data-form-idx]');
      if (formBtn) {
        state.activeFormIdx = Number(formBtn.getAttribute('data-form-idx')) || 0;
        const currentJojo = getProtagonistById(state.selectedId);
        const pickedForm = currentJojo.stand.forms[state.activeFormIdx];
        if (pickedForm && pickedForm.audioSrc && AUDIO) {
          AUDIO.playAudioClip(pickedForm.audioSrc, false);
          if (pickedForm.effect === 'timestop' && BG) {
            BG.triggerTimeStop(2200);
          }
        } else if (AUDIO) {
          AUDIO.playUiClick();
        }
        renderDossier();
        return;
      }

      const voiceClipBtn = target.closest('[data-play-voice-clip]');
      if (voiceClipBtn) {
        const src = voiceClipBtn.getAttribute('data-play-voice-clip');
        const effect = voiceClipBtn.getAttribute('data-clip-effect');
        if (AUDIO && src) {
          AUDIO.playAudioClip(src, true);
        }
        if (effect === 'timestop' && BG) {
          BG.triggerTimeStop(2200);
        }
        return;
      }

      const playStandBtn = target.closest('[data-play-stand-sfx]');
      if (playStandBtn) {
        const id = playStandBtn.getAttribute('data-play-stand-sfx');
        if (AUDIO) AUDIO.playStandSfx(id, true);
        return;
      }

      const speakBtn = target.closest('[data-speak-quote]');
      if (speakBtn) {
        const qId = speakBtn.getAttribute('data-speak-quote');
        const found = ALL_QUOTES.find((q) => q.id === qId);
        if (found && AUDIO) {
          AUDIO.speakQuote(found.jp, found.zh, found.audioSrc || null);
        }
        return;
      }

      const compareForBtn = target.closest('[data-open-compare-for]');
      if (compareForBtn) {
        if (AUDIO) AUDIO.playUiClick();
        openComparator(compareForBtn.getAttribute('data-open-compare-for'));
        return;
      }

      const lightboxBtn = target.closest('[data-open-lightbox]');
      if (lightboxBtn) {
        if (AUDIO) AUDIO.playUiClick();
        openLightbox(lightboxBtn.getAttribute('data-open-lightbox'));
        return;
      }

      const copyBtn = target.closest('[data-copy-quote]');
      if (copyBtn) {
        handleCopyQuote(copyBtn.getAttribute('data-copy-quote'));
        return;
      }

      const themeBtn = target.closest('[data-quote-theme]');
      if (themeBtn) {
        state.quoteTheme = themeBtn.getAttribute('data-quote-theme') || '全部';
        if (AUDIO) AUDIO.playUiClick();
        renderQuoteThemeButtons();
        renderQuotesGrid();
        return;
      }

      if (target.closest('#reset-quote-filters-btn')) {
        state.quoteTheme = '全部';
        state.quoteSearch = '';
        const input = document.getElementById('quote-search-input');
        if (input) input.value = '';
        renderQuoteThemeButtons();
        renderQuotesGrid();
        return;
      }

      const leftFormBtn = target.closest('[data-compare-left-form]');
      if (leftFormBtn) {
        state.compareLeftFormIdx =
          Number(leftFormBtn.getAttribute('data-compare-left-form')) || 0;
        renderComparator();
        return;
      }

      const rightFormBtn = target.closest('[data-compare-right-form]');
      if (rightFormBtn) {
        state.compareRightFormIdx =
          Number(rightFormBtn.getAttribute('data-compare-right-form')) || 0;
        renderComparator();
      }
    });

    window.addEventListener('hashchange', applyHashRoute);
  }

  // ---------- Bootstrap SPA ----------
  function init() {
    if (BG) {
      BG.init('ambient-bg-canvas');
    }
    renderSummaryCounts();
    populateComparatorSelects();
    applyHashRoute();
    if (BG) {
      BG.setTheme(getProtagonistById(state.selectedId));
    }
    renderPortraitGallery();
    renderDossier();
    renderQuotesSpotlight();
    renderQuoteThemeButtons();
    renderQuotesGrid();
    renderBloodlineChronicle();
    renderFooterLinks();
    bindEvents();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
