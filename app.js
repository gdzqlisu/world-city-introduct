/* Interactive Controller for Guangzhou · 广州 City Guide */
(function () {
  "use strict";

  const STORAGE_KEY = "gz_city_lang";

  const ICONS = {
    kapok: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3c2 3 4 5 4 8a4 4 0 1 1-8 0c0-3 2-5 4-8Z"/><path d="M12 15v6M8 10c-2-1-4 0-5 2 2 2 4 3 6 2M16 10c2-1 4 0 5 2-2 2-4 3-6 2"/></svg>`,
    ram: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 10c0-3 2.5-5 5-5 1.5 0 2 .8 2 2v1M19 10c0-3-2.5-5-5-5-1.5 0-2 .8-2 2"/><path d="M7 12c0 4 2.2 7 5 7s5-3 5-7a5 5 0 0 0-10 0Z"/><path d="M10 13h.01M14 13h.01M11 16h2"/></svg>`,
    ship: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12"/><path d="M12 4l7 5-7 3"/><path d="M4 15h16l-2 4H6l-2-4Z"/><path d="M3 21c2-1 4-1 6 0s4 1 6 0 4-1 6 0"/></svg>`,
    opera: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 6c0 8 3 13 7 13s7-5 7-13c-2.5 1-4.8 1-7 0-2.2 1-4.5 1-7 0Z"/><path d="M9 10h.01M15 10h.01M9.5 14.5c1.5 1.2 3.5 1.2 5 0"/></svg>`,
    rail: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="6" y="3" width="12" height="14" rx="3"/><path d="M6 11h12M9 17l-2 4M15 17l2 4M10 14h.01M14 14h.01"/></svg>`,
    tea: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 10h12v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5v-5Z"/><path d="M16 11h2a2.5 2.5 0 0 1 0 5h-2M8 5c0 1.5 1 2 1 3M12 4c0 1.5 1 2 1 3"/></svg>`,
    season: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>`,
    metro: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="3" width="14" height="13" rx="3"/><path d="M5 10h14M9 19l-1.5 2M15 19l1.5 2M9 13h.01M15 13h.01"/></svg>`,
    pay: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 10h18M7 15h4"/></svg>`,
    comfort: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3c4.5 0 8 3 8 7H4c0-4 3.5-7 8-7Z"/><path d="M12 10v8a2 2 0 0 1-4 0"/></svg>`
  };

  // Fixed scenic coordinates along the animated Guangzhou tram/metro track (5 stations)
  const STATION_COORDS = [
    { x: 118, y: 196 },
    { x: 298, y: 162 },
    { x: 482, y: 184 },
    { x: 668, y: 166 },
    { x: 848, y: 190 }
  ];

  function getSavedLang() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved === "zh" ? "zh" : "en";
    } catch (_err) {
      return "en";
    }
  }

  function saveLang(lang) {
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch (_err) {
      // Ignore restricted storage
    }
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function lookupPath(obj, path) {
    return path.split(".").reduce((acc, part) => (acc && acc[part] !== undefined ? acc[part] : undefined), obj);
  }

  const state = {
    lang: getSavedLang(),
    foodFilter: "all",
    yumChaStep: 0,
    spotFilter: "all",
    historyEra: 0,
    itinerary: "1day",
    activeStopIndex: 0,
    isPlaying: false,
    playTimer: null,
    activeModal: null, // { type: 'food'|'spot'|'person'|'card', id: string }
    lastFocusedEl: null
  };

  function getData() {
    return window.GZ_DATA[state.lang] || window.GZ_DATA.en;
  }

  function stopJourneyTimer() {
    if (state.playTimer) {
      clearInterval(state.playTimer);
      state.playTimer = null;
    }
    state.isPlaying = false;
  }

  function toggleJourneyPlay() {
    if (state.isPlaying) {
      stopJourneyTimer();
      renderJourneyStage();
      return;
    }
    state.isPlaying = true;
    renderJourneyStage();
    state.playTimer = setInterval(() => {
      const plan = getData().itineraries[state.itinerary] || getData().itineraries["1day"];
      state.activeStopIndex = (state.activeStopIndex + 1) % plan.items.length;
      updateJourneyUI();
    }, 3100);
  }

  function renderStaticI18n() {
    const data = getData();
    document.documentElement.lang = state.lang === "zh" ? "zh-CN" : "en";
    document.title = data.metaTitle;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const val = lookupPath(data, el.getAttribute("data-i18n"));
      if (typeof val === "string") {
        el.textContent = val;
      }
    });

    const langBtn = document.getElementById("langToggle");
    const langText = document.getElementById("langToggleText");
    if (langBtn && langText) {
      langText.textContent = data.nav.langToggle;
      langBtn.setAttribute("aria-label", data.nav.langAria);
    }

    const statsEl = document.getElementById("heroStats");
    if (statsEl) {
      statsEl.innerHTML = data.hero.stats
        .map(
          (s) => `
          <div class="stat-item">
            <span class="stat-value">${escapeHtml(s.value)}</span>
            <span class="stat-label">${escapeHtml(s.label)}</span>
          </div>`
        )
        .join("");
    }
  }

  function renderFoods() {
    const data = getData();
    const filterEl = document.getElementById("foodFilters");
    const gridEl = document.getElementById("foodGrid");
    if (!filterEl || !gridEl) return;

    filterEl.innerHTML = data.sections.food.filters
      .map(
        (f) => `
        <button type="button" role="tab" aria-selected="${state.foodFilter === f.key}"
          class="filter-pill ${state.foodFilter === f.key ? "active" : ""}"
          data-food-filter="${escapeHtml(f.key)}">${escapeHtml(f.label)}</button>`
      )
      .join("");

    const filtered =
      state.foodFilter === "all"
        ? data.foods
        : data.foods.filter((item) => item.category === state.foodFilter);

    gridEl.innerHTML = filtered
      .map(
        (food) => `
        <article class="food-card clickable-card" data-open-detail-type="food" data-open-detail-id="${escapeHtml(food.id)}">
          <div class="card-media">
            <img src="${escapeHtml(food.image)}" alt="${escapeHtml(food.name)}" loading="lazy">
            <span class="media-badge ${food.category === "roast" ? "media-badge-accent" : ""}">${escapeHtml(food.cantoneseHint)}</span>
          </div>
          <div class="food-body">
            <div class="food-title-row">
              <h3 class="food-name">${escapeHtml(food.name)}</h3>
              <span class="food-cn">${escapeHtml(food.chineseName)}</span>
            </div>
            <p class="food-tagline">${escapeHtml(food.tagline)}</p>
            <p class="food-desc">${escapeHtml(food.description)}</p>
            <div class="food-howto">
              <strong>${escapeHtml(data.sections.food.howToEatLabel)}</strong>
              ${escapeHtml(food.howToEat)}
            </div>
            <div class="food-footer">
              <span class="food-price">${escapeHtml(food.priceRange)}</span>
              <button type="button" class="card-action-btn card-action-btn-soft"
                data-open-detail-type="food" data-open-detail-id="${escapeHtml(food.id)}">
                ${escapeHtml(data.sections.food.detailBtn)} →
              </button>
            </div>
          </div>
        </article>`
      )
      .join("");
  }

  function renderYumCha() {
    const data = getData();
    const stepsEl = document.getElementById("yumChaSteps");
    const detailEl = document.getElementById("yumChaDetail");
    if (!stepsEl || !detailEl) return;

    stepsEl.innerHTML = data.yumChaSteps
      .map(
        (s, idx) => `
        <button type="button" role="tab" aria-selected="${state.yumChaStep === idx}"
          class="yumcha-step-btn ${state.yumChaStep === idx ? "active" : ""}"
          data-yumcha-step="${idx}">
          <span class="yumcha-step-num">${escapeHtml(s.step)}</span>
          <span class="yumcha-step-name">${escapeHtml(s.title)}</span>
        </button>`
      )
      .join("");

    const active = data.yumChaSteps[state.yumChaStep] || data.yumChaSteps[0];
    detailEl.innerHTML = `
      <div class="yumcha-detail-num" aria-hidden="true">${escapeHtml(active.step)}</div>
      <div>
        <h4>${escapeHtml(active.title)}</h4>
        <span class="jyut">${escapeHtml(active.cantonese)}</span>
        <p class="yumcha-detail-summary">${escapeHtml(active.summary)}</p>
        <p class="yumcha-detail-body">${escapeHtml(active.detail)}</p>
      </div>`;
  }

  function renderSpots() {
    const data = getData();
    const filterEl = document.getElementById("spotFilters");
    const gridEl = document.getElementById("spotGrid");
    if (!filterEl || !gridEl) return;

    filterEl.innerHTML = data.sections.spots.filters
      .map(
        (f) => `
        <button type="button" role="tab" aria-selected="${state.spotFilter === f.key}"
          class="filter-pill ${state.spotFilter === f.key ? "active" : ""}"
          data-spot-filter="${escapeHtml(f.key)}">${escapeHtml(f.label)}</button>`
      )
      .join("");

    const filtered =
      state.spotFilter === "all"
        ? data.spots
        : data.spots.filter((s) => s.category === state.spotFilter);

    gridEl.innerHTML = filtered
      .map(
        (spot) => `
        <article class="spot-card clickable-card" data-open-detail-type="spot" data-open-detail-id="${escapeHtml(spot.id)}">
          <div class="card-media">
            <img src="${escapeHtml(spot.image)}" alt="${escapeHtml(spot.name)}" loading="lazy"
              ${spot.imgPosition ? `style="object-position:${escapeHtml(spot.imgPosition)}"` : ""}>
            <span class="media-badge">${escapeHtml(spot.nickname)}</span>
          </div>
          <div class="spot-body">
            <div>
              <h3 class="spot-name">${escapeHtml(spot.name)}</h3>
              <span class="spot-cn">${escapeHtml(spot.chineseName)}</span>
            </div>
            <p class="spot-summary">${escapeHtml(spot.summary)}</p>
            <ul class="spot-highlights" aria-label="${escapeHtml(data.sections.spots.highlightsLabel)}">
              ${spot.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join("")}
            </ul>
            <div class="spot-footer">
              <span class="spot-metro-hint">${escapeHtml(spot.howToVisit.metro)}</span>
              <button type="button" class="card-action-btn"
                data-open-detail-type="spot" data-open-detail-id="${escapeHtml(spot.id)}">
                ${escapeHtml(data.sections.spots.visitBtn)}
              </button>
            </div>
          </div>
        </article>`
      )
      .join("");
  }

  function renderHistory() {
    const data = getData();
    const tabsEl = document.getElementById("historyTabs");
    const detailEl = document.getElementById("historyDetail");
    const walkEl = document.getElementById("historyWalkGrid");
    if (!tabsEl || !detailEl || !walkEl) return;

    tabsEl.innerHTML = data.historyEras
      .map(
        (era, idx) => `
        <button type="button" role="tab" aria-selected="${state.historyEra === idx}"
          class="timeline-tab ${state.historyEra === idx ? "active" : ""}"
          data-history-era="${idx}">
          <span class="era-period">${escapeHtml(era.period)}</span>
          <span class="era-title">${escapeHtml(era.title)}</span>
        </button>`
      )
      .join("");

    const active = data.historyEras[state.historyEra] || data.historyEras[0];
    detailEl.innerHTML = `
      <div>
        <span class="era-detail-period">${escapeHtml(active.period)}</span>
        <h3 class="era-detail-title">${escapeHtml(active.title)}</h3>
        <span class="era-detail-cn">${escapeHtml(active.chineseTitle)}</span>
        <p class="era-detail-summary">${escapeHtml(active.summary)}</p>
        <div class="era-milestone">
          <strong>${escapeHtml(data.sections.history.tradeLabel)}</strong>
          ${escapeHtml(active.tradeHighlight)}
        </div>
      </div>
      <div class="era-visit-box">
        <h4>${escapeHtml(data.sections.history.whereLabel)}</h4>
        <p>${escapeHtml(active.whereToSeeToday)}</p>
        <div class="era-metro">
          <strong>${escapeHtml(data.sections.history.metroLabel)}:</strong> ${escapeHtml(active.metroHint)}
        </div>
      </div>`;

    walkEl.innerHTML = data.historyWalk
      .map(
        (stop) => `
        <article class="walk-card">
          <span class="walk-step">${escapeHtml(stop.step)}</span>
          <h4>${escapeHtml(stop.name)}</h4>
          <span class="walk-cn">${escapeHtml(stop.chinese)}</span>
          <p>${escapeHtml(stop.note)}</p>
        </article>`
      )
      .join("");
  }

  function renderPeople() {
    const data = getData();
    const gridEl = document.getElementById("peopleGrid");
    if (!gridEl) return;

    gridEl.innerHTML = data.people
      .map(
        (person) => `
        <article class="person-card clickable-card" data-open-detail-type="person" data-open-detail-id="${escapeHtml(person.id)}">
          <div class="person-media">
            <img src="${escapeHtml(person.image)}" alt="${escapeHtml(person.name)}" loading="lazy">
            <span class="person-era-badge">${escapeHtml(person.era)}</span>
          </div>
          <div class="person-body">
            <div class="person-head">
              <h3 class="person-name">${escapeHtml(person.name)}</h3>
              <span class="person-cn">${escapeHtml(person.chineseName)}</span>
            </div>
            <p class="person-role">${escapeHtml(person.role)}</p>
            <p class="person-summary">${escapeHtml(person.summary)}</p>
            <div class="person-legacy-site">
              <strong>${escapeHtml(data.sections.people.visitShortLabel)}</strong>
              ${escapeHtml(person.whereToVisit)}
            </div>
            <div class="person-footer">
              <button type="button" class="card-action-btn"
                data-open-detail-type="person" data-open-detail-id="${escapeHtml(person.id)}">
                ${escapeHtml(data.sections.people.detailBtn)} →
              </button>
            </div>
          </div>
        </article>`
      )
      .join("");
  }

  function renderBusinessCards() {
    const data = getData();
    const gridEl = document.getElementById("businessGrid");
    if (!gridEl) return;

    gridEl.innerHTML = data.businessCards
      .map(
        (card) => `
        <article class="business-card clickable-card bc-${escapeHtml(card.accent)}"
          data-open-detail-type="card" data-open-detail-id="${escapeHtml(card.id)}">
          <div class="bc-stripe" aria-hidden="true"></div>
          <div class="bc-body">
            <div class="bc-top">
              <div class="bc-icon">${ICONS[card.icon] || ICONS.tea}</div>
              <span class="bc-badge">${escapeHtml(card.chineseBadge)}</span>
            </div>
            <h3 class="bc-title">${escapeHtml(card.title)}</h3>
            <p class="bc-subtitle">${escapeHtml(card.subtitle)}</p>
            <p class="bc-desc">${escapeHtml(card.description)}</p>
            <div class="bc-tip">
              <strong>${escapeHtml(data.sections.cards.tipLabel)}</strong>
              ${escapeHtml(card.experienceTip)}
            </div>
            <div class="bc-footer">
              <button type="button" class="card-action-btn card-action-btn-soft"
                data-open-detail-type="card" data-open-detail-id="${escapeHtml(card.id)}">
                ${escapeHtml(data.sections.cards.detailBtn)} →
              </button>
            </div>
          </div>
        </article>`
      )
      .join("");
  }

  function renderJourneyStage() {
    const data = getData();
    const stageEl = document.getElementById("journeyStage");
    if (!stageEl) return;

    const plan = data.itineraries[state.itinerary] || data.itineraries["1day"];
    const items = plan.items;
    if (state.activeStopIndex >= items.length) {
      state.activeStopIndex = 0;
    }

    const activeStop = items[state.activeStopIndex] || items[0];
    const phase = activeStop.phase || "morning";
    const ctrl = data.sections.visit.journeyControls;
    const phaseLabel = ctrl.phases[phase] || phase;
    const tramPos = STATION_COORDS[state.activeStopIndex] || STATION_COORDS[0];

    stageEl.setAttribute("data-phase", phase);

    const nodesMarkup = items
      .map((item, idx) => {
        const pt = STATION_COORDS[idx] || STATION_COORDS[0];
        const isActive = idx === state.activeStopIndex;
        return `
          <g class="journey-node ${isActive ? "active" : ""}"
             role="button" tabindex="0"
             aria-label="${escapeHtml(item.time)} ${escapeHtml(item.title)}"
             data-journey-stop="${idx}">
            <circle class="journey-node-ring" cx="${pt.x}" cy="${pt.y}" r="14" fill="none" stroke="#ffd878" stroke-width="2.5"></circle>
            <circle class="journey-node-dot" cx="${pt.x}" cy="${pt.y}" r="${isActive ? 10 : 7.5}"
              fill="${isActive ? "#b92b27" : "#faf6ee"}" stroke="#151e2e" stroke-width="2.5"></circle>
            <text x="${pt.x}" y="${pt.y + 4}" text-anchor="middle" font-size="9.5" font-weight="800"
              fill="${isActive ? "#fffdf8" : "#151e2e"}">${idx + 1}</text>
            <text class="journey-node-label" x="${pt.x}" y="${pt.y + 27}" text-anchor="middle">${escapeHtml(item.shortLabel)}</text>
          </g>`;
      })
      .join("");

    stageEl.innerHTML = `
      <div class="journey-visual-wrap">
        <div class="journey-phase-pill">
          <span class="phase-dot" aria-hidden="true"></span>
          <span id="journeyPhaseLabel">${escapeHtml(phaseLabel)}</span>
        </div>

        <svg class="journey-svg" viewBox="0 0 960 268" role="img" aria-label="Animated Guangzhou City Route">
          <!-- Twinkling Night Stars -->
          <g class="journey-stars" fill="#fff8e3">
            <circle cx="95" cy="36" r="1.4"/><circle cx="195" cy="24" r="1.2"/><circle cx="310" cy="44" r="1.6"/>
            <circle cx="435" cy="26" r="1.1"/><circle cx="565" cy="38" r="1.5"/><circle cx="680" cy="22" r="1.3"/>
            <circle cx="770" cy="48" r="1.2"/><circle cx="905" cy="32" r="1.5"/>
          </g>

          <!-- Sun / Moon gliding across sky -->
          <circle class="journey-sun-moon" cx="0" cy="0" r="24"></circle>

          <!-- Drifting Baiyun White Clouds -->
          <g class="anim-cloud-1" fill="#ffffff" opacity="0.58">
            <ellipse cx="195" cy="58" rx="46" ry="11"/>
            <ellipse cx="222" cy="52" rx="28" ry="11"/>
            <ellipse cx="590" cy="48" rx="52" ry="11"/>
          </g>
          <g class="anim-cloud-2" fill="#ffffff" opacity="0.42">
            <ellipse cx="385" cy="74" rx="42" ry="9"/>
            <ellipse cx="755" cy="64" rx="44" ry="10"/>
          </g>

          <!-- Baiyun Mountain Emerald Ridges (left & mid backdrop) -->
          <path d="M0,190 Q110,104 245,152 Q365,94 505,158 Q615,126 730,174 L960,170 L960,222 L0,222 Z" fill="#23574b" opacity="0.72"/>
          <path d="M0,202 Q165,134 325,180 Q470,136 635,188 L960,184 L960,225 L0,225 Z" fill="#1b423a" opacity="0.88"/>

          <!-- Mini Xiguan Teahouse with rising Dim Sum steam (left) -->
          <g transform="translate(82, 130)">
            <rect x="0" y="24" width="68" height="44" rx="3" fill="#4e555d"/>
            <path d="M-4,24 Q-4,6 10,6 Q22,6 22,20 L22,24 Z" fill="#3c4248" stroke="#e4dfd4" stroke-width="2"/>
            <path d="M46,24 L46,20 Q46,6 58,6 Q72,6 72,24 Z" fill="#3c4248" stroke="#e4dfd4" stroke-width="2"/>
            <rect x="12" y="34" width="14" height="16" fill="#c88a2e"/>
            <rect x="42" y="34" width="14" height="16" fill="#b92b27"/>
            <g class="anim-steam" stroke="#fff8e8" stroke-width="2.4" stroke-linecap="round" fill="none">
              <path d="M22,12 Q18,2 24,-6"/>
              <path d="M36,10 Q42,0 36,-9"/>
            </g>
          </g>

          <!-- Mini Chen Clan Hall / Memorial Dome silhouette (mid-left) -->
          <g transform="translate(268, 108)">
            <rect x="4" y="28" width="58" height="32" fill="#5e3028"/>
            <path d="M-6,28 Q33,0 72,28 Z" fill="#1d4d68" stroke="#f0c878" stroke-width="1.8"/>
            <rect x="26" y="38" width="14" height="22" fill="#f7ca7c" opacity="0.82"/>
          </g>

          <!-- Mini Yongqing Fang Moon Bridge (center) -->
          <g transform="translate(480, 178)">
            <path d="M-38,8 Q0,-22 38,8 L38,16 L18,16 A18,16 0 0 0 -18,16 L-38,16 Z" fill="#d8cebc"/>
          </g>

          <!-- Mini Zhujiang New Town Twin Towers & Canton Tower (right) -->
          <g transform="translate(658, 76)" fill="#22354f" opacity="0.92">
            <path d="M0,100 L6,20 Q16,12 26,20 L32,100 Z"/>
            <rect x="40" y="10" width="26" height="90" rx="2"/>
            <rect x="74" y="38" width="20" height="62"/>
          </g>

          <!-- Iconic Canton Tower ("Little Slender Waist") -->
          <g transform="translate(848, 30)">
            <polygon points="-1.8,0 1.8,0 3,42 -3,42" fill="#f7ca7c"/>
            <path d="M-15,42 Q-4,92 -24,158 L24,158 Q4,92 15,42 Z" fill="none" stroke="#f5b864" stroke-width="2.2"/>
            <g class="journey-tower-lights" stroke="#ff8278" stroke-width="1.8" fill="none">
              <ellipse cx="0" cy="42" rx="15" ry="3.2"/>
              <ellipse cx="0" cy="76" rx="10" ry="2.2"/>
              <ellipse cx="0" cy="106" rx="11.5" ry="2.5"/>
              <ellipse cx="0" cy="136" rx="18" ry="3.4"/>
            </g>
          </g>

          <!-- Shimmering Pearl River Band -->
          <rect x="0" y="216" width="960" height="52" fill="#18324d"/>
          <path class="anim-water-dash" d="M20,234 L940,234" stroke="#8ecae6" stroke-opacity="0.35" stroke-width="2" fill="none"/>
          <path class="anim-water-dash" d="M60,252 L910,252" stroke="#f7ca7c" stroke-opacity="0.35" stroke-width="2" fill="none"/>

          <!-- Bobbing Pearl River Night Cruise Boat -->
          <g transform="translate(690, 224)">
            <g class="anim-boat">
              <path d="M0,10 L54,10 L46,18 L8,18 Z" fill="#b92b27"/>
              <rect x="10" y="3" width="34" height="7" rx="2" fill="#ffe7a8"/>
              <rect x="18" y="-2" width="16" height="5" rx="1.5" fill="#faf6ee"/>
            </g>
          </g>

          <!-- Curved Glowing Metro & Scenic Tram Route Path -->
          <path d="M118,196 Q208,162 298,162 T482,184 T668,166 T848,190"
            fill="none" stroke="rgba(255,250,240,0.38)" stroke-width="6" stroke-linecap="round"/>
          <path class="anim-track-dash" d="M118,196 Q208,162 298,162 T482,184 T668,166 T848,190"
            fill="none" stroke="#f7ca7c" stroke-width="3" stroke-linecap="round"/>

          <!-- Interactive Station Nodes -->
          ${nodesMarkup}

          <!-- Animated Gliding Guangzhou Haizhu Scenic Tram / Metro -->
          <g class="journey-tram-group" id="journeyTram" style="transform: translate(${tramPos.x}px, ${tramPos.y - 26}px);">
            <rect x="-24" y="-14" width="48" height="22" rx="8" fill="#b92b27" stroke="#fffdf8" stroke-width="2"/>
            <rect x="-16" y="-9" width="10" height="8" rx="2" fill="#ffe6a3"/>
            <rect x="-2" y="-9" width="10" height="8" rx="2" fill="#ffe6a3"/>
            <rect x="12" y="-9" width="7" height="8" rx="2" fill="#a8e6cf"/>
            <circle cx="-12" cy="10" r="3.5" fill="#151e2e" stroke="#f8d48c" stroke-width="1.4"/>
            <circle cx="12" cy="10" r="3.5" fill="#151e2e" stroke="#f8d48c" stroke-width="1.4"/>
          </g>
        </svg>
      </div>

      <div class="journey-bar">
        <div class="journey-live-info">
          <span class="journey-live-kicker">${escapeHtml(ctrl.nowAt)} · ${escapeHtml(activeStop.time)} (${state.activeStopIndex + 1}/${items.length})</span>
          <span class="journey-live-title" id="journeyLiveTitle">${escapeHtml(activeStop.title)}</span>
          <span class="journey-live-hint">${escapeHtml(activeStop.transit)} — ${escapeHtml(ctrl.clickHint)}</span>
        </div>

        <div class="journey-controls">
          <button type="button" class="journey-ctrl-btn" data-journey-nav="prev">← ${escapeHtml(ctrl.prev)}</button>
          <button type="button" class="journey-ctrl-btn play-primary" data-journey-nav="toggle">
            ${state.isPlaying ? "⏸ " + escapeHtml(ctrl.pause) : "▶ " + escapeHtml(ctrl.play)}
          </button>
          <button type="button" class="journey-ctrl-btn" data-journey-nav="next">${escapeHtml(ctrl.next)} →</button>
        </div>
      </div>`;
  }

  function updateJourneyUI() {
    renderJourneyStage();
    const rows = document.querySelectorAll("#itineraryContent .itin-row");
    rows.forEach((row, idx) => {
      row.classList.toggle("active-stop", idx === state.activeStopIndex);
    });
  }

  function renderVisitGuide() {
    const data = getData();
    const tabsEl = document.getElementById("itineraryTabs");
    const contentEl = document.getElementById("itineraryContent");
    const tipsEl = document.getElementById("tipsGrid");
    const phrasesEl = document.getElementById("phrasesGrid");
    if (!tabsEl || !contentEl || !tipsEl || !phrasesEl) return;

    tabsEl.innerHTML = data.sections.visit.itineraryTabs
      .map(
        (t) => `
        <button type="button" role="tab" aria-selected="${state.itinerary === t.key}"
          class="filter-pill ${state.itinerary === t.key ? "active" : ""}"
          data-itinerary="${escapeHtml(t.key)}">${escapeHtml(t.label)}</button>`
      )
      .join("");

    const plan = data.itineraries[state.itinerary] || data.itineraries["1day"];
    if (state.activeStopIndex >= plan.items.length) {
      state.activeStopIndex = 0;
    }

    renderJourneyStage();

    contentEl.innerHTML = `
      <div class="itin-header">
        <h4>${escapeHtml(plan.title)}</h4>
        <p>${escapeHtml(plan.subtitle)}</p>
      </div>
      <div class="itin-list">
        ${plan.items
          .map(
            (item, idx) => `
            <div class="itin-row ${idx === state.activeStopIndex ? "active-stop" : ""}"
                 role="button" tabindex="0" data-journey-stop="${idx}">
              <div class="itin-time-box">
                <span class="itin-time">${escapeHtml(item.time)}</span>
                <span class="itin-period">${escapeHtml(item.period)}</span>
              </div>
              <div class="itin-body">
                <h5>${escapeHtml(item.title)}</h5>
                <p>${escapeHtml(item.desc)}</p>
                <span class="itin-transit">${escapeHtml(item.transit)}</span>
              </div>
            </div>`
          )
          .join("")}
      </div>`;

    tipsEl.innerHTML = data.practicalTips
      .map(
        (tip) => `
        <article class="tip-card">
          <div class="tip-icon">${ICONS[tip.icon] || ICONS.comfort}</div>
          <h4>${escapeHtml(tip.title)}</h4>
          <p>${escapeHtml(tip.desc)}</p>
        </article>`
      )
      .join("");

    phrasesEl.innerHTML = data.cantonesePhrases
      .map(
        (p) => `
        <article class="phrase-card">
          <span class="phrase-zh">${escapeHtml(p.chinese)}</span>
          <span class="phrase-jyut">${escapeHtml(p.jyutping)}</span>
          <span class="phrase-approx">${escapeHtml(p.approx)}</span>
          <span class="phrase-meaning">${escapeHtml(p.meaning)}</span>
          <p class="phrase-usage">${escapeHtml(p.usage)}</p>
        </article>`
      )
      .join("");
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

    const data = getData();
    const { type, id } = state.activeModal;
    let html = "";

    if (type === "food") {
      const food = data.foods.find((f) => f.id === id);
      if (!food) return;
      const m = data.modal.food;
      html = `
        <div class="modal-hero">
          <img src="${escapeHtml(food.image)}" alt="${escapeHtml(food.name)}">
          <div class="modal-hero-overlay">
            <span>${escapeHtml(m.badge)} · ${escapeHtml(food.cantoneseHint)}</span>
            <h3 id="detailModalTitle">${escapeHtml(food.name)} <small style="font-weight:500;font-size:0.68em;">${escapeHtml(food.chineseName)}</small></h3>
          </div>
        </div>
        <div class="modal-body-pad">
          <p class="modal-summary">${escapeHtml(food.description)}</p>
          <div class="modal-info-grid">
            <div class="modal-info-item full-span">
              <span class="modal-info-label">${escapeHtml(m.signatures)}</span>
              <ul class="modal-chips">
                ${food.signatures.map((s) => `<li>${escapeHtml(s)}</li>`).join("")}
              </ul>
            </div>
            <div class="modal-info-item full-span tone-amber">
              <span class="modal-info-label">${escapeHtml(m.howToEat)}</span>
              <p class="modal-info-value">${escapeHtml(food.howToEat)}</p>
            </div>
            <div class="modal-info-item full-span tone-jade">
              <span class="modal-info-label">${escapeHtml(m.orderPhrase)}</span>
              <p class="modal-info-value" style="font-weight:700;">${escapeHtml(food.orderPhrase)}</p>
            </div>
            <div class="modal-info-item">
              <span class="modal-info-label">${escapeHtml(m.origin)}</span>
              <p class="modal-info-value">${escapeHtml(food.origin)}</p>
            </div>
            <div class="modal-info-item">
              <span class="modal-info-label">${escapeHtml(m.whereToTry)}</span>
              <p class="modal-info-value">${escapeHtml(food.whereToTry)}</p>
            </div>
            <div class="modal-info-item full-span">
              <span class="modal-info-label">${escapeHtml(m.bestTime)}</span>
              <p class="modal-info-value">${escapeHtml(food.bestTime)} · <strong>${escapeHtml(food.priceRange)}</strong></p>
            </div>
          </div>
          <div class="modal-actions">
            <button type="button" class="btn btn-primary" data-close-detail-modal>${escapeHtml(data.modal.close)}</button>
          </div>
        </div>`;
    } else if (type === "spot") {
      const spot = data.spots.find((s) => s.id === id);
      if (!spot) return;
      const m = data.modal.spot;
      const hv = spot.howToVisit;
      html = `
        <div class="modal-hero">
          <img src="${escapeHtml(spot.image)}" alt="${escapeHtml(spot.name)}"
            ${spot.imgPosition ? `style="object-position:${escapeHtml(spot.imgPosition)}"` : ""}>
          <div class="modal-hero-overlay">
            <span>${escapeHtml(spot.nickname)} · ${escapeHtml(m.titleSuffix)}</span>
            <h3 id="detailModalTitle">${escapeHtml(spot.name)} <small style="font-weight:500;font-size:0.68em;">${escapeHtml(spot.chineseName)}</small></h3>
          </div>
        </div>
        <div class="modal-body-pad">
          <p class="modal-summary">${escapeHtml(spot.summary)}</p>
          <div class="modal-info-grid">
            <div class="modal-info-item">
              <span class="modal-info-label">${escapeHtml(m.metro)}</span>
              <p class="modal-info-value">${escapeHtml(hv.metro)}</p>
            </div>
            <div class="modal-info-item">
              <span class="modal-info-label">${escapeHtml(m.bestTime)}</span>
              <p class="modal-info-value">${escapeHtml(hv.bestTime)}</p>
            </div>
            <div class="modal-info-item">
              <span class="modal-info-label">${escapeHtml(m.duration)}</span>
              <p class="modal-info-value">${escapeHtml(hv.duration)}</p>
            </div>
            <div class="modal-info-item">
              <span class="modal-info-label">${escapeHtml(m.ticketTip)}</span>
              <p class="modal-info-value">${escapeHtml(hv.ticketTip)}</p>
            </div>
            <div class="modal-info-item full-span tone-amber">
              <span class="modal-info-label">${escapeHtml(m.nearbyFood)}</span>
              <p class="modal-info-value">${escapeHtml(hv.nearbyFood)}</p>
            </div>
            <div class="modal-info-item full-span tone-jade">
              <span class="modal-info-label">${escapeHtml(m.insiderTip)}</span>
              <p class="modal-info-value">${escapeHtml(hv.insiderTip)}</p>
            </div>
          </div>
          <div class="modal-actions">
            <button type="button" class="btn btn-primary" data-close-detail-modal>${escapeHtml(data.modal.close)}</button>
          </div>
        </div>`;
    } else if (type === "person") {
      const person = data.people.find((p) => p.id === id);
      if (!person) return;
      const m = data.modal.person;
      html = `
        <div class="modal-hero modal-hero-portrait">
          <img src="${escapeHtml(person.image)}" alt="${escapeHtml(person.name)}">
          <div class="modal-hero-overlay">
            <span>${escapeHtml(m.badge)} · ${escapeHtml(person.era)}</span>
            <h3 id="detailModalTitle">${escapeHtml(person.name)} <small style="font-weight:500;font-size:0.68em;">${escapeHtml(person.chineseName)}</small></h3>
          </div>
        </div>
        <div class="modal-body-pad">
          <p class="modal-summary"><strong>${escapeHtml(person.role)}</strong> — ${escapeHtml(person.summary)}</p>
          <div class="modal-info-grid">
            <div class="modal-info-item full-span tone-quote">
              <span class="modal-info-label">${escapeHtml(m.quote)}</span>
              <p class="modal-info-value">${escapeHtml(person.quote)}</p>
            </div>
            <div class="modal-info-item">
              <span class="modal-info-label">${escapeHtml(m.guangzhouLink)}</span>
              <p class="modal-info-value">${escapeHtml(person.guangzhouLink)}</p>
            </div>
            <div class="modal-info-item">
              <span class="modal-info-label">${escapeHtml(m.legacy)}</span>
              <p class="modal-info-value">${escapeHtml(person.legacy)}</p>
            </div>
            <div class="modal-info-item full-span tone-jade">
              <span class="modal-info-label">${escapeHtml(m.whereToVisit)}</span>
              <p class="modal-info-value">${escapeHtml(person.whereToVisit)}</p>
            </div>
            <div class="modal-info-item full-span tone-amber">
              <span class="modal-info-label">${escapeHtml(m.metro)}</span>
              <p class="modal-info-value">${escapeHtml(person.metro)}</p>
            </div>
          </div>
          <div class="modal-actions">
            <button type="button" class="btn btn-primary" data-close-detail-modal>${escapeHtml(data.modal.close)}</button>
          </div>
        </div>`;
    } else if (type === "card") {
      const card = data.businessCards.find((c) => c.id === id);
      if (!card) return;
      const m = data.modal.card;
      html = `
        <div class="modal-banner-header">
          <span>${escapeHtml(m.badge)} · ${escapeHtml(card.chineseBadge)}</span>
          <h3 id="detailModalTitle">${escapeHtml(card.title)} — ${escapeHtml(card.subtitle)}</h3>
        </div>
        <div class="modal-body-pad">
          <p class="modal-summary">${escapeHtml(card.description)}</p>
          <div class="modal-info-grid">
            <div class="modal-info-item full-span tone-amber">
              <span class="modal-info-label">${escapeHtml(m.story)}</span>
              <p class="modal-info-value">${escapeHtml(card.culturalStory)}</p>
            </div>
            <div class="modal-info-item">
              <span class="modal-info-label">${escapeHtml(m.bestSeason)}</span>
              <p class="modal-info-value">${escapeHtml(card.bestSeason)}</p>
            </div>
            <div class="modal-info-item tone-jade">
              <span class="modal-info-label">${escapeHtml(m.experienceTip)}</span>
              <p class="modal-info-value">${escapeHtml(card.experienceTip)}</p>
            </div>
          </div>
          <div class="modal-actions">
            <button type="button" class="btn btn-primary" data-close-detail-modal>${escapeHtml(data.modal.close)}</button>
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
    renderFoods();
    renderYumCha();
    renderSpots();
    renderHistory();
    renderPeople();
    renderBusinessCards();
    renderVisitGuide();
    if (state.activeModal) {
      renderDetailModal();
    }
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

    const mobileMenuBtn = document.getElementById("mobileMenuBtn");
    const mainNav = document.getElementById("mainNav");
    if (mobileMenuBtn && mainNav) {
      mobileMenuBtn.addEventListener("click", () => {
        const isOpen = mainNav.classList.toggle("open");
        mobileMenuBtn.setAttribute("aria-expanded", String(isOpen));
      });
      mainNav.addEventListener("click", (e) => {
        if (e.target.matches(".nav-link")) {
          mainNav.classList.remove("open");
          mobileMenuBtn.setAttribute("aria-expanded", "false");
        }
      });
    }

    document.addEventListener("click", (e) => {
      const foodBtn = e.target.closest("[data-food-filter]");
      if (foodBtn) {
        state.foodFilter = foodBtn.getAttribute("data-food-filter");
        renderFoods();
        return;
      }

      const yumChaBtn = e.target.closest("[data-yumcha-step]");
      if (yumChaBtn) {
        state.yumChaStep = Number(yumChaBtn.getAttribute("data-yumcha-step")) || 0;
        renderYumCha();
        return;
      }

      const spotFilterBtn = e.target.closest("[data-spot-filter]");
      if (spotFilterBtn) {
        state.spotFilter = spotFilterBtn.getAttribute("data-spot-filter");
        renderSpots();
        return;
      }

      const eraBtn = e.target.closest("[data-history-era]");
      if (eraBtn) {
        state.historyEra = Number(eraBtn.getAttribute("data-history-era")) || 0;
        renderHistory();
        return;
      }

      const itinBtn = e.target.closest("[data-itinerary]");
      if (itinBtn) {
        stopJourneyTimer();
        state.itinerary = itinBtn.getAttribute("data-itinerary");
        state.activeStopIndex = 0;
        renderVisitGuide();
        return;
      }

      const journeyNavBtn = e.target.closest("[data-journey-nav]");
      if (journeyNavBtn) {
        const action = journeyNavBtn.getAttribute("data-journey-nav");
        const plan = getData().itineraries[state.itinerary] || getData().itineraries["1day"];
        const len = plan.items.length;
        if (action === "toggle") {
          toggleJourneyPlay();
        } else if (action === "prev") {
          stopJourneyTimer();
          state.activeStopIndex = (state.activeStopIndex - 1 + len) % len;
          updateJourneyUI();
        } else if (action === "next") {
          stopJourneyTimer();
          state.activeStopIndex = (state.activeStopIndex + 1) % len;
          updateJourneyUI();
        }
        return;
      }

      const journeyStopEl = e.target.closest("[data-journey-stop]");
      if (journeyStopEl) {
        stopJourneyTimer();
        state.activeStopIndex = Number(journeyStopEl.getAttribute("data-journey-stop")) || 0;
        updateJourneyUI();
        return;
      }

      if (
        e.target.closest("[data-close-detail-modal]") ||
        e.target.id === "detailModalClose" ||
        e.target.id === "detailModal"
      ) {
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
      if (e.key === "Escape" && state.activeModal) {
        closeDetailModal();
        return;
      }
      if ((e.key === "Enter" || e.key === " ") && document.activeElement) {
        const stopEl = document.activeElement.closest("[data-journey-stop]");
        if (stopEl) {
          e.preventDefault();
          stopJourneyTimer();
          state.activeStopIndex = Number(stopEl.getAttribute("data-journey-stop")) || 0;
          updateJourneyUI();
        }
      }
    });

    const header = document.getElementById("siteHeader");
    window.addEventListener(
      "scroll",
      () => {
        if (header) {
          header.classList.toggle("scrolled", window.scrollY > 18);
        }
      },
      { passive: true }
    );
  }

  function initObservers() {
    document.body.classList.add("js-ready");

    const revealEls = document.querySelectorAll(".reveal");
    if ("IntersectionObserver" in window) {
      const revealObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("visible");
              revealObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.04, rootMargin: "0px 0px 40px 0px" }
      );
      revealEls.forEach((el) => revealObserver.observe(el));

      const sections = Array.from(document.querySelectorAll("main section[id]"));
      const navLinks = Array.from(document.querySelectorAll(".main-nav .nav-link"));

      function updateActiveNav() {
        const y = window.scrollY + 180;
        if (window.scrollY < 140) {
          navLinks.forEach((link) => link.classList.remove("active"));
          return;
        }
        let currentId = "";
        sections.forEach((sec) => {
          if (sec.offsetTop <= y) {
            currentId = sec.getAttribute("id") || "";
          }
        });
        navLinks.forEach((link) => {
          link.classList.toggle("active", Boolean(currentId) && link.getAttribute("href") === `#${currentId}`);
        });
      }

      window.addEventListener("scroll", updateActiveNav, { passive: true });
      updateActiveNav();
    } else {
      revealEls.forEach((el) => el.classList.add("visible"));
    }
  }

  renderAll();
  initEvents();
  initObservers();
})();
