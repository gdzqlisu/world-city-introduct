/* Interactive Controller for Shenzhen · 深圳 City Guide */
(function () {
  "use strict";

  const STORAGE_KEY = "gz_city_lang";

  const ICONS = {
    bolt: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>`,
    chip: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="7" y="7" width="10" height="10" rx="2"/><path d="M9 3v4M15 3v4M9 17v4M15 17v4M3 9h4M3 15h4M17 9h4M17 15h4"/></svg>`,
    leaf: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/></svg>`,
    spark: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l2.2 5.8L20 11l-5.8 2.2L12 19l-2.2-5.8L4 11l5.8-2.2L12 3Z"/></svg>`,
    cube: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></svg>`,
    rail: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="3" width="12" height="14" rx="3"/><path d="M6 11h12M9 17l-2 4M15 17l2 4M10 14h.01M14 14h.01"/></svg>`,
    metro: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="3" width="14" height="13" rx="3"/><path d="M5 10h14M9 19l-1.5 2M15 19l1.5 2M9 13h.01M15 13h.01"/></svg>`,
    season: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2"/></svg>`,
    pay: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 10h18M7 15h4"/></svg>`,
    comfort: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3c4.5 0 8 3 8 7H4c0-4 3.5-7 8-7Z"/><path d="M12 10v8a2 2 0 0 1-4 0"/></svg>`
  };

  const STATION_COORDS = [
    { x: 118, y: 190 },
    { x: 298, y: 162 },
    { x: 482, y: 184 },
    { x: 668, y: 164 },
    { x: 848, y: 186 }
  ];

  function getSavedLang() {
    try { return localStorage.getItem(STORAGE_KEY) === "zh" ? "zh" : "en"; }
    catch (_e) { return "en"; }
  }
  function saveLang(lang) {
    try { localStorage.setItem(STORAGE_KEY, lang); } catch (_e) {}
  }

  function esc(str) {
    return String(str)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }

  function lookup(obj, path) {
    return path.split(".").reduce((acc, p) => (acc && acc[p] !== undefined ? acc[p] : undefined), obj);
  }

  const state = {
    lang: getSavedLang(),
    companyFilter: "all",
    spotFilter: "all",
    foodFilter: "all",
    itinerary: "1day",
    activeStopIndex: 0,
    isPlaying: false,
    playTimer: null,
    activeModal: null,
    lastFocusedEl: null
  };

  function getData() { return window.SZ_DATA[state.lang] || window.SZ_DATA.en; }

  function stopJourneyTimer() {
    if (state.playTimer) { clearInterval(state.playTimer); state.playTimer = null; }
    state.isPlaying = false;
  }

  function toggleJourneyPlay() {
    if (state.isPlaying) { stopJourneyTimer(); renderJourneyStage(); return; }
    state.isPlaying = true;
    renderJourneyStage();
    state.playTimer = setInterval(() => {
      const plan = getData().itineraries[state.itinerary] || getData().itineraries["1day"];
      state.activeStopIndex = (state.activeStopIndex + 1) % plan.items.length;
      updateJourneyUI();
    }, 3100);
  }

  function renderStaticI18n() {
    const d = getData();
    document.documentElement.lang = state.lang === "zh" ? "zh-CN" : "en";
    document.title = d.metaTitle;
    document.querySelectorAll("[data-sz-i18n]").forEach((el) => {
      const val = lookup(d, el.getAttribute("data-sz-i18n"));
      if (typeof val === "string") el.textContent = val;
    });
    const langBtn = document.getElementById("langToggle");
    const langText = document.getElementById("langToggleText");
    if (langBtn && langText) {
      langText.textContent = d.nav.langToggle;
      langBtn.setAttribute("aria-label", d.nav.langAria);
    }
    const statsEl = document.getElementById("heroStats");
    if (statsEl) {
      statsEl.innerHTML = d.hero.stats.map((s) => `
        <div class="stat-item">
          <span class="stat-value">${esc(s.value)}</span>
          <span class="stat-label">${esc(s.label)}</span>
        </div>`).join("");
    }
  }

  function renderCompanies() {
    const d = getData();
    const filterEl = document.getElementById("companyFilters");
    const gridEl = document.getElementById("companyGrid");
    if (!filterEl || !gridEl) return;

    filterEl.innerHTML = d.sections.companies.filters.map((f) => `
      <button type="button" role="tab" aria-selected="${state.companyFilter === f.key}"
        class="filter-pill ${state.companyFilter === f.key ? "active" : ""}"
        data-company-filter="${esc(f.key)}">${esc(f.label)}</button>`).join("");

    const list = state.companyFilter === "all" ? d.companies : d.companies.filter((c) => c.category === state.companyFilter);
    gridEl.innerHTML = list.map((c) => `
      <article class="sz-card clickable-card" data-open-detail-type="company" data-open-detail-id="${esc(c.id)}">
        <div class="card-media">
          <img src="${esc(c.image)}" alt="${esc(c.name)}" loading="lazy">
          <span class="media-badge">${esc(c.founded)}</span>
        </div>
        <div class="card-body">
          <h3 class="card-title">${esc(c.name)}</h3>
          <span class="card-sub">${esc(c.chineseName)}</span>
          <p class="card-desc">${esc(c.description)}</p>
          <div class="card-callout">
            <strong>${esc(d.sections.companies.hqLabel)}</strong>
            ${esc(c.hq)}
          </div>
          <div class="card-footer">
            <span class="card-hint">${esc(c.tagline)}</span>
            <button type="button" class="card-action-btn card-action-btn-cyan"
              data-open-detail-type="company" data-open-detail-id="${esc(c.id)}">${esc(d.sections.companies.detailBtn)} →</button>
          </div>
        </div>
      </article>`).join("");
  }

  function renderPeople() {
    const d = getData();
    const gridEl = document.getElementById("peopleGrid");
    if (!gridEl) return;
    gridEl.innerHTML = d.people.map((p) => `
      <article class="person-card-dark clickable-card" data-open-detail-type="person" data-open-detail-id="${esc(p.id)}">
        <div class="person-media">
          <img src="${esc(p.image)}" alt="${esc(p.name)}" loading="lazy">
          <span class="person-era">${esc(p.era)}</span>
        </div>
        <div class="person-body">
          <div class="person-head">
            <h3 class="person-name">${esc(p.name)}</h3>
            <span class="person-cn">${esc(p.chineseName)}</span>
          </div>
          <p class="person-role">${esc(p.role)}</p>
          <p class="person-summary">${esc(p.summary)}</p>
          <div class="person-site">
            <strong>${esc(d.sections.people.visitShortLabel)}</strong>
            ${esc(p.whereToVisit)}
          </div>
          <div class="card-footer" style="border-top-color: rgba(255,255,255,0.12); justify-content: flex-end;">
            <button type="button" class="card-action-btn" style="background: var(--cyan); color:#041a24;"
              data-open-detail-type="person" data-open-detail-id="${esc(p.id)}">${esc(d.sections.people.detailBtn)} →</button>
          </div>
        </div>
      </article>`).join("");
  }

  function renderSpots() {
    const d = getData();
    const filterEl = document.getElementById("spotFilters");
    const gridEl = document.getElementById("spotGrid");
    if (!filterEl || !gridEl) return;

    filterEl.innerHTML = d.sections.spots.filters.map((f) => `
      <button type="button" role="tab" aria-selected="${state.spotFilter === f.key}"
        class="filter-pill ${state.spotFilter === f.key ? "active" : ""}"
        data-spot-filter="${esc(f.key)}">${esc(f.label)}</button>`).join("");

    const list = state.spotFilter === "all" ? d.spots : d.spots.filter((s) => s.category === state.spotFilter);
    gridEl.innerHTML = list.map((s) => `
      <article class="sz-card clickable-card" data-open-detail-type="spot" data-open-detail-id="${esc(s.id)}">
        <div class="card-media">
          <img src="${esc(s.image)}" alt="${esc(s.name)}" loading="lazy">
          <span class="media-badge">${esc(s.nickname)}</span>
        </div>
        <div class="card-body">
          <h3 class="card-title">${esc(s.name)}</h3>
          <span class="card-sub">${esc(s.chineseName)}</span>
          <p class="card-desc">${esc(s.summary)}</p>
          <ul class="card-chips" aria-label="${esc(d.sections.spots.highlightsLabel)}">
            ${s.highlights.map((h) => `<li>${esc(h)}</li>`).join("")}
          </ul>
          <div class="card-footer">
            <span class="card-hint">${esc(s.howToVisit.metro)}</span>
            <button type="button" class="card-action-btn"
              data-open-detail-type="spot" data-open-detail-id="${esc(s.id)}">${esc(d.sections.spots.visitBtn)}</button>
          </div>
        </div>
      </article>`).join("");
  }

  function renderFoods() {
    const d = getData();
    const filterEl = document.getElementById("foodFilters");
    const gridEl = document.getElementById("foodGrid");
    if (!filterEl || !gridEl) return;

    filterEl.innerHTML = d.sections.food.filters.map((f) => `
      <button type="button" role="tab" aria-selected="${state.foodFilter === f.key}"
        class="filter-pill ${state.foodFilter === f.key ? "active" : ""}"
        data-food-filter="${esc(f.key)}">${esc(f.label)}</button>`).join("");

    const list = state.foodFilter === "all" ? d.foods : d.foods.filter((f) => f.category === state.foodFilter);
    gridEl.innerHTML = list.map((f) => `
      <article class="sz-card clickable-card" data-open-detail-type="food" data-open-detail-id="${esc(f.id)}">
        <div class="card-media">
          <img src="${esc(f.image)}" alt="${esc(f.name)}" loading="lazy">
          <span class="media-badge">${esc(f.cantoneseHint)}</span>
        </div>
        <div class="card-body">
          <h3 class="card-title">${esc(f.name)}</h3>
          <span class="card-sub">${esc(f.chineseName)}</span>
          <p class="card-desc">${esc(f.description)}</p>
          <div class="card-callout">
            <strong>${esc(d.sections.food.howToEatLabel)}</strong>
            ${esc(f.howToEat)}
          </div>
          <div class="card-footer">
            <span class="card-hint">${esc(f.whereToTry)}</span>
            <button type="button" class="card-action-btn card-action-btn-cyan"
              data-open-detail-type="food" data-open-detail-id="${esc(f.id)}">${esc(d.sections.food.detailBtn)} →</button>
          </div>
        </div>
      </article>`).join("");
  }

  function renderBusinessCards() {
    const d = getData();
    const gridEl = document.getElementById("businessGrid");
    if (!gridEl) return;
    gridEl.innerHTML = d.businessCards.map((c) => `
      <article class="bc-card clickable-card bc-${esc(c.accent)}" data-open-detail-type="card" data-open-detail-id="${esc(c.id)}">
        <div class="bc-stripe" aria-hidden="true"></div>
        <div class="bc-body">
          <div class="bc-top">
            <div class="bc-icon">${ICONS[c.icon] || ICONS.spark}</div>
            <span class="bc-badge">${esc(c.chineseBadge)}</span>
          </div>
          <h3 class="bc-title">${esc(c.title)}</h3>
          <p class="bc-sub">${esc(c.subtitle)}</p>
          <p class="bc-desc">${esc(c.description)}</p>
          <div class="bc-tip">
            <strong>${esc(d.sections.cards.tipLabel)}</strong>
            ${esc(c.experienceTip)}
          </div>
          <div class="card-footer" style="border-top:none; padding-top:0.35rem; justify-content:flex-end;">
            <button type="button" class="card-action-btn card-action-btn-cyan"
              data-open-detail-type="card" data-open-detail-id="${esc(c.id)}">${esc(d.sections.cards.detailBtn)} →</button>
          </div>
        </div>
      </article>`).join("");
  }

  function renderJourneyStage() {
    const d = getData();
    const stageEl = document.getElementById("journeyStage");
    if (!stageEl) return;
    const plan = d.itineraries[state.itinerary] || d.itineraries["1day"];
    const items = plan.items;
    if (state.activeStopIndex >= items.length) state.activeStopIndex = 0;

    const active = items[state.activeStopIndex] || items[0];
    const phase = active.phase || "morning";
    const ctrl = d.sections.visit.journeyControls;
    const tramPos = STATION_COORDS[state.activeStopIndex] || STATION_COORDS[0];
    stageEl.setAttribute("data-phase", phase);

    const nodes = items.map((item, idx) => {
      const pt = STATION_COORDS[idx] || STATION_COORDS[0];
      const on = idx === state.activeStopIndex;
      return `
        <g class="journey-node ${on ? "active" : ""}" role="button" tabindex="0" data-journey-stop="${idx}"
           aria-label="${esc(item.time)} ${esc(item.title)}">
          <circle class="journey-node-ring" cx="${pt.x}" cy="${pt.y}" r="14" fill="none" stroke="#7ce8ff" stroke-width="2.5"></circle>
          <circle cx="${pt.x}" cy="${pt.y}" r="${on ? 10 : 7.5}" fill="${on ? "#00b4d8" : "#ffffff"}" stroke="#081226" stroke-width="2.5"></circle>
          <text x="${pt.x}" y="${pt.y + 4}" text-anchor="middle" font-size="9.5" font-weight="800" fill="#081226">${idx + 1}</text>
          <text class="journey-node-label" x="${pt.x}" y="${pt.y + 27}" text-anchor="middle">${esc(item.shortLabel)}</text>
        </g>`;
    }).join("");

    stageEl.innerHTML = `
      <div class="journey-visual-wrap">
        <div class="journey-phase-pill">
          <span class="phase-dot" aria-hidden="true"></span>
          <span>${esc(ctrl.phases[phase] || phase)}</span>
        </div>

        <svg class="journey-svg" viewBox="0 0 960 268" role="img" aria-label="Animated Shenzhen Bay Route">
          <g class="journey-stars" fill="#fff8e3">
            <circle cx="95" cy="36" r="1.4"/><circle cx="215" cy="24" r="1.2"/><circle cx="330" cy="44" r="1.6"/>
            <circle cx="465" cy="26" r="1.1"/><circle cx="585" cy="38" r="1.5"/><circle cx="710" cy="22" r="1.3"/>
            <circle cx="905" cy="32" r="1.5"/>
          </g>
          <circle class="journey-sun-moon" cx="0" cy="0" r="24"></circle>

          <g class="anim-cloud-1" fill="#ffffff" opacity="0.55">
            <ellipse cx="195" cy="58" rx="46" ry="11"/><ellipse cx="590" cy="48" rx="52" ry="11"/>
          </g>
          <g class="anim-cloud-2" fill="#ffffff" opacity="0.4">
            <ellipse cx="385" cy="74" rx="42" ry="9"/><ellipse cx="755" cy="64" rx="44" ry="10"/>
          </g>

          <!-- Lianhuashan & Wutong Mountain Green Ridges -->
          <path d="M0,192 Q120,106 250,154 Q390,104 540,164 L960,168 L960,222 L0,222 Z" fill="#134e4a" opacity="0.72"/>

          <!-- Lianhuashan Deng Xiaoping Silhouette (left) -->
          <g transform="translate(118, 126)" fill="#0f2942">
            <rect x="-12" y="28" width="24" height="24" rx="3" fill="#475569"/>
            <circle cx="0" cy="14" r="6" fill="#f59e0b"/>
            <path d="M-8,28 L-5,18 L6,18 L8,28 Z" fill="#f59e0b"/>
          </g>

          <!-- Tencent Binhai Twin Towers (mid-right) -->
          <g transform="translate(650, 74)">
            <rect x="0" y="10" width="22" height="92" rx="2" fill="#1e3a5f"/>
            <rect x="30" y="24" width="20" height="78" rx="2" fill="#1e3a5f"/>
            <rect x="0" y="42" width="50" height="8" fill="#00b4d8" class="sz-skyline-lights"/>
            <rect x="0" y="70" width="50" height="6" fill="#7ce8ff" class="sz-skyline-lights"/>
          </g>

          <!-- 599m Ping An Finance Centre Tapered Spire (right) -->
          <g transform="translate(848, 22)">
            <polygon points="-2,0 2,0 18,164 -18,164" fill="#1e3a5f" stroke="#38bdf8" stroke-width="1.4"/>
            <g class="sz-skyline-lights" stroke="#7ce8ff" stroke-width="1.8">
              <line x1="-10" y1="68" x2="10" y2="68"/>
              <line x1="-13" y1="100" x2="13" y2="100"/>
              <line x1="-15" y1="132" x2="15" y2="132"/>
            </g>
          </g>

          <!-- Shenzhen Bay Water -->
          <rect x="0" y="216" width="960" height="52" fill="#0c2b47"/>
          <path class="anim-water-dash" d="M20,234 L940,234" stroke="#38bdf8" stroke-opacity="0.38" stroke-width="2" fill="none"/>
          <path class="anim-water-dash" d="M60,252 L910,252" stroke="#10b981" stroke-opacity="0.38" stroke-width="2" fill="none"/>

          <!-- Bobbing Shekou Ship on Shenzhen Bay -->
          <g transform="translate(560, 223)">
            <g class="anim-ship">
              <path d="M0,10 L62,10 L52,18 L8,18 Z" fill="#f8fafc"/>
              <rect x="12" y="2" width="38" height="8" rx="2" fill="#00b4d8"/>
              <rect x="24" y="-3" width="14" height="5" rx="1" fill="#f59e0b"/>
            </g>
          </g>

          <!-- Metro Track -->
          <path d="M118,190 Q208,162 298,162 T482,184 T668,164 T848,186" fill="none" stroke="rgba(255,255,255,0.34)" stroke-width="6" stroke-linecap="round"/>
          <path class="anim-track-dash" d="M118,190 Q208,162 298,162 T482,184 T668,164 T848,186" fill="none" stroke="#00b4d8" stroke-width="3" stroke-linecap="round"/>

          ${nodes}

          <!-- Animated Gliding Shenzhen Metro Train -->
          <g class="journey-metro-group" style="transform: translate(${tramPos.x}px, ${tramPos.y - 25}px);">
            <rect x="-26" y="-14" width="52" height="22" rx="9" fill="#2563eb" stroke="#ffffff" stroke-width="2"/>
            <rect x="-18" y="-9" width="11" height="8" rx="2" fill="#7ce8ff"/>
            <rect x="-4" y="-9" width="11" height="8" rx="2" fill="#7ce8ff"/>
            <rect x="10" y="-9" width="9" height="8" rx="2" fill="#fcd34d"/>
            <circle cx="-13" cy="10" r="3.5" fill="#081226" stroke="#7ce8ff" stroke-width="1.4"/>
            <circle cx="13" cy="10" r="3.5" fill="#081226" stroke="#7ce8ff" stroke-width="1.4"/>
          </g>
        </svg>
      </div>

      <div class="journey-bar">
        <div class="journey-live-info">
          <span class="journey-live-kicker">${esc(ctrl.nowAt)} · ${esc(active.time)} (${state.activeStopIndex + 1}/${items.length})</span>
          <span class="journey-live-title">${esc(active.title)}</span>
          <span class="journey-live-hint">${esc(active.transit)} — ${esc(ctrl.clickHint)}</span>
        </div>
        <div class="journey-controls">
          <button type="button" class="journey-ctrl-btn" data-journey-nav="prev">← ${esc(ctrl.prev)}</button>
          <button type="button" class="journey-ctrl-btn play-primary" data-journey-nav="toggle">
            ${state.isPlaying ? "⏸ " + esc(ctrl.pause) : "▶ " + esc(ctrl.play)}
          </button>
          <button type="button" class="journey-ctrl-btn" data-journey-nav="next">${esc(ctrl.next)} →</button>
        </div>
      </div>`;
  }

  function updateJourneyUI() {
    renderJourneyStage();
    document.querySelectorAll("#itineraryContent .itin-row").forEach((row, idx) => {
      row.classList.toggle("active-stop", idx === state.activeStopIndex);
    });
  }

  function renderVisitGuide() {
    const d = getData();
    const tabsEl = document.getElementById("itineraryTabs");
    const contentEl = document.getElementById("itineraryContent");
    const tipsEl = document.getElementById("tipsGrid");
    const phrasesEl = document.getElementById("phrasesGrid");
    if (!tabsEl || !contentEl || !tipsEl || !phrasesEl) return;

    tabsEl.innerHTML = d.sections.visit.itineraryTabs.map((t) => `
      <button type="button" role="tab" aria-selected="${state.itinerary === t.key}"
        class="filter-pill ${state.itinerary === t.key ? "active" : ""}"
        data-itinerary="${esc(t.key)}">${esc(t.label)}</button>`).join("");

    const plan = d.itineraries[state.itinerary] || d.itineraries["1day"];
    if (state.activeStopIndex >= plan.items.length) state.activeStopIndex = 0;

    renderJourneyStage();

    contentEl.innerHTML = `
      <div class="itin-header">
        <h4>${esc(plan.title)}</h4>
        <p>${esc(plan.subtitle)}</p>
      </div>
      <div class="itin-list">
        ${plan.items.map((item, idx) => `
          <div class="itin-row ${idx === state.activeStopIndex ? "active-stop" : ""}"
               role="button" tabindex="0" data-journey-stop="${idx}">
            <div class="itin-time-box">
              <span class="itin-time">${esc(item.time)}</span>
              <span class="itin-period">${esc(item.period)}</span>
            </div>
            <div class="itin-body">
              <h5>${esc(item.title)}</h5>
              <p>${esc(item.desc)}</p>
              <span class="itin-transit">${esc(item.transit)}</span>
            </div>
          </div>`).join("")}
      </div>`;

    tipsEl.innerHTML = d.practicalTips.map((t) => `
      <article class="tip-card">
        <div class="tip-icon">${ICONS[t.icon] || ICONS.comfort}</div>
        <h4>${esc(t.title)}</h4>
        <p>${esc(t.desc)}</p>
      </article>`).join("");

    phrasesEl.innerHTML = d.phrases.map((p) => `
      <article class="phrase-card">
        <span class="phrase-zh">${esc(p.chinese)}</span>
        <span class="phrase-pinyin">${esc(p.pinyin)} · ${esc(p.approx)}</span>
        <span class="phrase-meaning">${esc(p.meaning)}</span>
        <p class="phrase-usage">${esc(p.usage)}</p>
      </article>`).join("");
  }

  function renderDetailModal() {
    const modal = document.getElementById("detailModal");
    const body = document.getElementById("detailModalBody");
    if (!modal || !body) return;
    if (!state.activeModal) {
      modal.hidden = true;
      document.body.style.overflow = "";
      return;
    }

    const d = getData();
    const { type, id } = state.activeModal;
    let html = "";

    if (type === "company") {
      const c = d.companies.find((x) => x.id === id);
      if (!c) return;
      const m = d.modal.company;
      html = `
        <div class="modal-hero">
          <img src="${esc(c.image)}" alt="${esc(c.name)}">
          <div class="modal-hero-overlay">
            <span>${esc(m.badge)} · ${esc(c.founded)}</span>
            <h3 id="detailModalTitle">${esc(c.name)} <small style="font-weight:500;font-size:0.68em;">${esc(c.chineseName)}</small></h3>
          </div>
        </div>
        <div class="modal-body-pad">
          <p class="modal-summary">${esc(c.description)}</p>
          <div class="modal-info-grid">
            <div class="modal-info-item full-span tone-cyan">
              <span class="modal-info-label">${esc(m.story)}</span>
              <p class="modal-info-value">${esc(c.story)}</p>
            </div>
            <div class="modal-info-item">
              <span class="modal-info-label">${esc(m.impact)}</span>
              <p class="modal-info-value">${esc(c.impact)}</p>
            </div>
            <div class="modal-info-item">
              <span class="modal-info-label">${esc(m.hq)}</span>
              <p class="modal-info-value">${esc(c.hq)}</p>
            </div>
            <div class="modal-info-item full-span tone-mint">
              <span class="modal-info-label">${esc(m.visitTip)}</span>
              <p class="modal-info-value">${esc(c.visitTip)}</p>
            </div>
          </div>
          <div class="modal-actions">
            <button type="button" class="btn btn-primary" data-close-detail-modal>${esc(d.modal.close)}</button>
          </div>
        </div>`;
    } else if (type === "person") {
      const p = d.people.find((x) => x.id === id);
      if (!p) return;
      const m = d.modal.person;
      html = `
        <div class="modal-hero">
          <img src="${esc(p.image)}" alt="${esc(p.name)}" style="object-position: center 20%;">
          <div class="modal-hero-overlay">
            <span>${esc(m.badge)} · ${esc(p.era)}</span>
            <h3 id="detailModalTitle">${esc(p.name)} <small style="font-weight:500;font-size:0.68em;">${esc(p.chineseName)}</small></h3>
          </div>
        </div>
        <div class="modal-body-pad">
          <p class="modal-summary"><strong>${esc(p.role)}</strong> — ${esc(p.summary)}</p>
          <div class="modal-info-grid">
            <div class="modal-info-item full-span tone-quote">
              <span class="modal-info-label">${esc(m.quote)}</span>
              <p class="modal-info-value">${esc(p.quote)}</p>
            </div>
            <div class="modal-info-item">
              <span class="modal-info-label">${esc(m.connection)}</span>
              <p class="modal-info-value">${esc(p.connection)}</p>
            </div>
            <div class="modal-info-item">
              <span class="modal-info-label">${esc(m.legacy)}</span>
              <p class="modal-info-value">${esc(p.legacy)}</p>
            </div>
            <div class="modal-info-item full-span tone-mint">
              <span class="modal-info-label">${esc(m.whereToVisit)}</span>
              <p class="modal-info-value">${esc(p.whereToVisit)}</p>
            </div>
            <div class="modal-info-item full-span tone-cyan">
              <span class="modal-info-label">${esc(m.metro)}</span>
              <p class="modal-info-value">${esc(p.metro)}</p>
            </div>
          </div>
          <div class="modal-actions">
            <button type="button" class="btn btn-primary" data-close-detail-modal>${esc(d.modal.close)}</button>
          </div>
        </div>`;
    } else if (type === "spot") {
      const s = d.spots.find((x) => x.id === id);
      if (!s) return;
      const m = d.modal.spot;
      const hv = s.howToVisit;
      html = `
        <div class="modal-hero">
          <img src="${esc(s.image)}" alt="${esc(s.name)}">
          <div class="modal-hero-overlay">
            <span>${esc(s.nickname)} · ${esc(m.titleSuffix)}</span>
            <h3 id="detailModalTitle">${esc(s.name)} <small style="font-weight:500;font-size:0.68em;">${esc(s.chineseName)}</small></h3>
          </div>
        </div>
        <div class="modal-body-pad">
          <p class="modal-summary">${esc(s.summary)}</p>
          <div class="modal-info-grid">
            <div class="modal-info-item"><span class="modal-info-label">${esc(m.metro)}</span><p class="modal-info-value">${esc(hv.metro)}</p></div>
            <div class="modal-info-item"><span class="modal-info-label">${esc(m.bestTime)}</span><p class="modal-info-value">${esc(hv.bestTime)}</p></div>
            <div class="modal-info-item"><span class="modal-info-label">${esc(m.duration)}</span><p class="modal-info-value">${esc(hv.duration)}</p></div>
            <div class="modal-info-item"><span class="modal-info-label">${esc(m.ticketTip)}</span><p class="modal-info-value">${esc(hv.ticketTip)}</p></div>
            <div class="modal-info-item full-span tone-cyan"><span class="modal-info-label">${esc(m.nearbyFood)}</span><p class="modal-info-value">${esc(hv.nearbyFood)}</p></div>
            <div class="modal-info-item full-span tone-mint"><span class="modal-info-label">${esc(m.insiderTip)}</span><p class="modal-info-value">${esc(hv.insiderTip)}</p></div>
          </div>
          <div class="modal-actions">
            <button type="button" class="btn btn-primary" data-close-detail-modal>${esc(d.modal.close)}</button>
          </div>
        </div>`;
    } else if (type === "food") {
      const f = d.foods.find((x) => x.id === id);
      if (!f) return;
      const m = d.modal.food;
      html = `
        <div class="modal-hero">
          <img src="${esc(f.image)}" alt="${esc(f.name)}">
          <div class="modal-hero-overlay">
            <span>${esc(m.badge)} · ${esc(f.cantoneseHint)}</span>
            <h3 id="detailModalTitle">${esc(f.name)} <small style="font-weight:500;font-size:0.68em;">${esc(f.chineseName)}</small></h3>
          </div>
        </div>
        <div class="modal-body-pad">
          <p class="modal-summary">${esc(f.description)}</p>
          <div class="modal-info-grid">
            <div class="modal-info-item full-span">
              <span class="modal-info-label">${esc(m.signatures)}</span>
              <ul class="modal-chips">${f.signatures.map((s) => `<li>${esc(s)}</li>`).join("")}</ul>
            </div>
            <div class="modal-info-item full-span tone-cyan"><span class="modal-info-label">${esc(m.howToEat)}</span><p class="modal-info-value">${esc(f.howToEat)}</p></div>
            <div class="modal-info-item"><span class="modal-info-label">${esc(m.origin)}</span><p class="modal-info-value">${esc(f.origin)}</p></div>
            <div class="modal-info-item"><span class="modal-info-label">${esc(m.whereToTry)}</span><p class="modal-info-value">${esc(f.whereToTry)}</p></div>
            <div class="modal-info-item full-span tone-mint"><span class="modal-info-label">${esc(m.bestTime)}</span><p class="modal-info-value">${esc(f.bestTime)}</p></div>
          </div>
          <div class="modal-actions">
            <button type="button" class="btn btn-primary" data-close-detail-modal>${esc(d.modal.close)}</button>
          </div>
        </div>`;
    } else if (type === "card") {
      const c = d.businessCards.find((x) => x.id === id);
      if (!c) return;
      const m = d.modal.card;
      html = `
        <div class="modal-banner-header">
          <span>${esc(m.badge)} · ${esc(c.chineseBadge)}</span>
          <h3 id="detailModalTitle">${esc(c.title)} — ${esc(c.subtitle)}</h3>
        </div>
        <div class="modal-body-pad">
          <p class="modal-summary">${esc(c.description)}</p>
          <div class="modal-info-grid">
            <div class="modal-info-item full-span tone-cyan"><span class="modal-info-label">${esc(m.story)}</span><p class="modal-info-value">${esc(c.story)}</p></div>
            <div class="modal-info-item"><span class="modal-info-label">${esc(m.bestSeason)}</span><p class="modal-info-value">${esc(c.bestSeason)}</p></div>
            <div class="modal-info-item tone-mint"><span class="modal-info-label">${esc(m.experienceTip)}</span><p class="modal-info-value">${esc(c.experienceTip)}</p></div>
          </div>
          <div class="modal-actions">
            <button type="button" class="btn btn-primary" data-close-detail-modal>${esc(d.modal.close)}</button>
          </div>
        </div>`;
    }

    body.innerHTML = html;
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    const closeBtn = document.getElementById("detailModalClose");
    if (closeBtn) closeBtn.focus();
  }

  function closeDetailModal() {
    state.activeModal = null;
    renderDetailModal();
    if (state.lastFocusedEl && typeof state.lastFocusedEl.focus === "function") {
      state.lastFocusedEl.focus();
      state.lastFocusedEl = null;
    }
  }

  function renderAll() {
    renderStaticI18n();
    renderCompanies();
    renderPeople();
    renderSpots();
    renderFoods();
    renderBusinessCards();
    renderVisitGuide();
    if (state.activeModal) renderDetailModal();
  }

  function initEvents() {
    const langToggle = document.getElementById("langToggle");
    if (langToggle) {
      langToggle.addEventListener("click", () => {
        state.lang = state.lang === "en" ? "zh" : "en";
        saveLang(state.lang);
        renderAll();
      });
    }

    const mobileBtn = document.getElementById("mobileMenuBtn");
    const mainNav = document.getElementById("mainNav");
    if (mobileBtn && mainNav) {
      mobileBtn.addEventListener("click", () => {
        const isOpen = mainNav.classList.toggle("open");
        mobileBtn.setAttribute("aria-expanded", String(isOpen));
      });
      mainNav.addEventListener("click", (e) => {
        if (e.target.matches(".nav-link")) {
          mainNav.classList.remove("open");
          mobileBtn.setAttribute("aria-expanded", "false");
        }
      });
    }

    document.addEventListener("click", (e) => {
      const compBtn = e.target.closest("[data-company-filter]");
      if (compBtn) { state.companyFilter = compBtn.getAttribute("data-company-filter"); renderCompanies(); return; }

      const spotBtn = e.target.closest("[data-spot-filter]");
      if (spotBtn) { state.spotFilter = spotBtn.getAttribute("data-spot-filter"); renderSpots(); return; }

      const foodBtn = e.target.closest("[data-food-filter]");
      if (foodBtn) { state.foodFilter = foodBtn.getAttribute("data-food-filter"); renderFoods(); return; }

      const itinBtn = e.target.closest("[data-itinerary]");
      if (itinBtn) {
        stopJourneyTimer();
        state.itinerary = itinBtn.getAttribute("data-itinerary");
        state.activeStopIndex = 0;
        renderVisitGuide();
        return;
      }

      const jNav = e.target.closest("[data-journey-nav]");
      if (jNav) {
        const act = jNav.getAttribute("data-journey-nav");
        const len = (getData().itineraries[state.itinerary] || getData().itineraries["1day"]).items.length;
        if (act === "toggle") toggleJourneyPlay();
        else if (act === "prev") { stopJourneyTimer(); state.activeStopIndex = (state.activeStopIndex - 1 + len) % len; updateJourneyUI(); }
        else if (act === "next") { stopJourneyTimer(); state.activeStopIndex = (state.activeStopIndex + 1) % len; updateJourneyUI(); }
        return;
      }

      const jStop = e.target.closest("[data-journey-stop]");
      if (jStop) {
        stopJourneyTimer();
        state.activeStopIndex = Number(jStop.getAttribute("data-journey-stop")) || 0;
        updateJourneyUI();
        return;
      }

      if (e.target.closest("[data-close-detail-modal]") || e.target.id === "detailModalClose" || e.target.id === "detailModal") {
        closeDetailModal();
        return;
      }

      const detailTrigger = e.target.closest("[data-open-detail-type]");
      if (detailTrigger) {
        state.lastFocusedEl = detailTrigger;
        state.activeModal = {
          type: detailTrigger.getAttribute("data-open-detail-type"),
          id: detailTrigger.getAttribute("data-open-detail-id")
        };
        renderDetailModal();
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && state.activeModal) closeDetailModal();
    });

    const header = document.getElementById("siteHeader");
    window.addEventListener("scroll", () => {
      if (header) header.classList.toggle("scrolled", window.scrollY > 18);
    }, { passive: true });
  }

  renderAll();
  initEvents();
})();
