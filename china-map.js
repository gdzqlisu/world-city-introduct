/* Interactive China Map Atlas Controller */
(function () {
  "use strict";

  const STORAGE_KEY = "gz_city_lang";

  const ATLAS_DATA = {
    en: {
      metaTitle: "World City Introduction · China Cities Map",
      brandMain: "China City Atlas",
      brandSub: "中国城市巡礼 · World City Intro",
      navGz: "Guangzhou 广州",
      navSz: "Shenzhen 深圳",
      langToggle: "中文",
      eyebrow: "Interactive China Travel & Culture Map",
      title: "Explore China's Iconic Cities",
      subtitle:
        "Hover over any highlighted beacon on the map to preview the city, or click directly to enter its dedicated guide — featuring local food, scenic spots, history, great companies, famous people, and animated visit routes.",
      legendTitle: "Highlighted Cities (Click to Open)",
      legendGz: "Guangzhou (Lingnan Capital)",
      legendSz: "Shenzhen (Tech & Coastal Bay)",
      legendSoon: "More Cities Coming Soon",
      gbaZoomLabel: "Greater Bay Area Zoom",
      featuredHeading: "Featured City Guides",
      footerLeft: "World City Introduction · Bilingual Interactive China Showcase (English / 中文).",
      footerRight: "Click Guangzhou or Shenzhen on the map to explore.",
      exploreBtn: "Explore Full City Guide →",
      cities: {
        guangzhou: {
          id: "guangzhou",
          url: "guangzhou.html",
          seal: "穗",
          name: "Guangzhou",
          chineseName: "广州 · 羊城",
          badge: "2,200-Year Millennium Commercial City",
          image: "assets/photos/hero-guangzhou-skyline.jpg",
          tagline:
            "Capital of Cantonese Gastronomy & Maritime Silk Road Heritage — Morning Tea (Yum Cha), Roast Goose, Canton Tower, Baiyun Mountain, Sun Yat-sen & Xian Xinghai.",
          tags: ["Cantonese Morning Tea & Roast Goose", "Canton Tower & Baiyun Mountain", "Sun Yat-sen & Xian Xinghai", "Animated Xiguan-to-River Route"],
          cardSummary:
            "Discover 8 iconic Cantonese dishes with ordering guides, 7 Lingnan landmarks, 2,200 years of Maritime Silk Road trade, 6 famous Guangzhou icons, and a vivid animated itinerary."
        },
        shenzhen: {
          id: "shenzhen",
          url: "shenzhen.html",
          seal: "鹏",
          name: "Shenzhen",
          chineseName: "深圳 · 鹏城",
          badge: "China's Innovation & Coastal Metropolis",
          image: "assets/photos/sz-hero-skyline.jpg",
          tagline:
            "From a 1980 fishing village to global tech powerhouse — home to Huawei, Tencent, BYD, DJI, Deng Xiaoping's Reform legacy, coastal parks, and vibrant flavors.",
          tags: ["Huawei, Tencent, BYD & DJI", "Deng Xiaoping & Tech Founders", "Lianhuashan & Shenzhen Bay", "Animated Bay-to-Skyline Route"],
          cardSummary:
            "Explore Shenzhen's world-leading tech titans, Deng Xiaoping & Reform pioneers, coastal mountains & theme landmarks, coconut chicken & Chaoshan beef, and an animated coastal route."
        }
      }
    },
    zh: {
      metaTitle: "中国城市巡礼 · 互动地图导览",
      brandMain: "中国城市巡礼",
      brandSub: "World City Introduction · 互动地图",
      navGz: "广州 · 羊城",
      navSz: "深圳 · 鹏城",
      langToggle: "EN",
      eyebrow: "互动中国城市文化与旅游地图",
      title: "点击高亮城市，探索多彩中国名城",
      subtitle:
        "悬停或点击中国地图上的高亮城市信标，即可预览城市风貌并进入专属深度页面——涵盖地道美食、必游名胜、城市历史、著名企业、历史文化名人与动态漫游路线。",
      legendTitle: "已上线高亮城市（点击直达）",
      legendGz: "广州（千年商都 · 食在广州）",
      legendSz: "深圳（创新之都 · 山海鹏城）",
      legendSoon: "更多城市陆续上线",
      gbaZoomLabel: "粤港澳大湾区放大视窗",
      featuredHeading: "已开放城市深度指南",
      footerLeft: "World City Introduction · 中英双语互动中国城市导览。",
      footerRight: "点击地图上的“广州”或“深圳”即可进入专属城市页面。",
      exploreBtn: "进入城市详情页 →",
      cities: {
        guangzhou: {
          id: "guangzhou",
          url: "guangzhou.html",
          seal: "穗",
          name: "广州",
          chineseName: "Guangzhou · 羊城",
          badge: "2200年千年商都 · 岭南文化中心",
          image: "assets/photos/hero-guangzhou-skyline.jpg",
          tagline:
            "广式早茶、脆皮烧鹅、广州塔小蛮腰、白云山、陈家祠、孙中山与冼星海——体验最地道热腾腾的广府烟火与海上丝绸之路历史。",
          tags: ["早茶烧鹅地道指南", "小蛮腰与白云山", "孙中山与冼星海", "西关到珠江动画路线"],
          cardSummary:
            "收录8道广府名菜吃法与粤语点单、7大岭南名胜攻略、2200年千年商都史、6位羊城名人故事与动态交互一日/多日路线。"
        },
        shenzhen: {
          id: "shenzhen",
          url: "shenzhen.html",
          seal: "鹏",
          name: "深圳",
          chineseName: "Shenzhen · 鹏城",
          badge: "改革开放奇迹 · 全球科创之都",
          image: "assets/photos/sz-hero-skyline.jpg",
          tagline:
            "从1980年经济特区腾飞为世界级科创名城——汇聚华为、腾讯、比亚迪、大疆等伟大企业，铭记邓小平与开拓者足迹，坐拥山海公园与多元美食。",
          tags: ["华为 / 腾讯 / 比亚迪 / 大疆", "邓小平与特区开拓者", "莲花山与深圳湾", "山海科创动画路线"],
          cardSummary:
            "走进深圳科技名企、邓小平与特区传奇人物、莲花山与深圳湾山海地标、椰子鸡与沙井生蚝风味，以及深圳湾动态游玩指南。"
        }
      }
    }
  };

  function getSavedLang() {
    try {
      return localStorage.getItem(STORAGE_KEY) === "zh" ? "zh" : "en";
    } catch (_e) {
      return "en";
    }
  }

  function saveLang(lang) {
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch (_e) {
      // ignore
    }
  }

  const state = {
    lang: getSavedLang(),
    selectedCity: "guangzhou"
  };

  function esc(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function render() {
    const d = ATLAS_DATA[state.lang] || ATLAS_DATA.en;
    document.documentElement.lang = state.lang === "zh" ? "zh-CN" : "en";
    document.title = d.metaTitle;

    document.querySelectorAll("[data-atlas-i18n]").forEach((el) => {
      const key = el.getAttribute("data-atlas-i18n");
      if (d[key]) el.textContent = d[key];
    });

    const city = d.cities[state.selectedCity] || d.cities.guangzhou;
    const isGz = city.id === "guangzhou";

    // Highlight active beacons on map
    document.querySelectorAll("[data-city-beacon]").forEach((el) => {
      el.classList.toggle("active", el.getAttribute("data-city-beacon") === city.id);
    });

    // Update map city labels for EN/ZH
    const labelMap = {
      gz: state.lang === "zh" ? "广州" : "Guangzhou",
      sz: state.lang === "zh" ? "深圳" : "Shenzhen",
      bj: state.lang === "zh" ? "北京" : "Beijing",
      sh: state.lang === "zh" ? "上海" : "Shanghai",
      cd: state.lang === "zh" ? "成都" : "Chengdu",
      xa: state.lang === "zh" ? "西安" : "Xi'an",
      hz: state.lang === "zh" ? "杭州" : "Hangzhou"
    };
    Object.keys(labelMap).forEach((k) => {
      document.querySelectorAll(`[data-map-label="${k}"]`).forEach((el) => {
        el.textContent = labelMap[k];
      });
    });

    // Render Live Preview Card
    const previewEl = document.getElementById("previewPanel");
    if (previewEl) {
      previewEl.innerHTML = `
        <div class="preview-media">
          <img src="${esc(city.image)}" alt="${esc(city.name)}">
          <span class="preview-badge">${esc(city.badge)}</span>
          <span class="preview-seal ${isGz ? "gz" : "sz"}" aria-hidden="true">${esc(city.seal)}</span>
        </div>
        <div class="preview-body">
          <div class="preview-title-row">
            <h2 class="preview-name">${esc(city.name)}</h2>
            <span class="preview-cn">${esc(city.chineseName)}</span>
          </div>
          <p class="preview-tagline">${esc(city.tagline)}</p>
          <ul class="preview-tags">
            ${city.tags.map((t) => `<li>${esc(t)}</li>`).join("")}
          </ul>
          <div class="preview-actions">
            <a href="${esc(city.url)}" class="btn-explore ${isGz ? "gz" : "sz"}">${esc(d.exploreBtn)}</a>
          </div>
        </div>
        <div class="preview-switcher" role="tablist" aria-label="Switch city preview">
          <button type="button" class="preview-tab gz ${isGz ? "active" : ""}" data-select-city="guangzhou">
            ${esc(d.navGz)}
          </button>
          <button type="button" class="preview-tab sz ${!isGz ? "active" : ""}" data-select-city="shenzhen">
            ${esc(d.navSz)}
          </button>
        </div>`;
    }

    // Render Featured Cities Comparison Cards
    const gridEl = document.getElementById("featuredCitiesGrid");
    if (gridEl) {
      gridEl.innerHTML = ["guangzhou", "shenzhen"]
        .map((key) => {
          const c = d.cities[key];
          const cls = key === "guangzhou" ? "gz" : "sz";
          return `
            <a href="${esc(c.url)}" class="city-card ${cls}">
              <div class="city-card-media">
                <img src="${esc(c.image)}" alt="${esc(c.name)}" loading="lazy">
                <span class="preview-badge">${esc(c.badge)}</span>
              </div>
              <div class="city-card-stripe" aria-hidden="true"></div>
              <div class="city-card-body">
                <div class="city-card-top">
                  <h3 class="city-card-title">${esc(c.name)}</h3>
                  <span class="city-card-sub">${esc(c.chineseName)}</span>
                </div>
                <p class="city-card-desc">${esc(c.cardSummary)}</p>
                <span class="city-card-cta">${esc(d.exploreBtn)}</span>
              </div>
            </a>`;
        })
        .join("");
    }
  }

  function init() {
    render();

    const langBtn = document.getElementById("atlasLangToggle");
    if (langBtn) {
      langBtn.addEventListener("click", () => {
        state.lang = state.lang === "en" ? "zh" : "en";
        saveLang(state.lang);
        render();
      });
    }

    // Map beacon hover & click
    document.querySelectorAll("[data-city-beacon]").forEach((beacon) => {
      const cityId = beacon.getAttribute("data-city-beacon");
      beacon.addEventListener("mouseenter", () => {
        state.selectedCity = cityId;
        render();
      });
      beacon.addEventListener("focus", () => {
        state.selectedCity = cityId;
        render();
      });
      beacon.addEventListener("click", () => {
        const d = ATLAS_DATA[state.lang] || ATLAS_DATA.en;
        const target = d.cities[cityId];
        if (target) window.location.href = target.url;
      });
      beacon.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          const d = ATLAS_DATA[state.lang] || ATLAS_DATA.en;
          const target = d.cities[cityId];
          if (target) window.location.href = target.url;
        }
      });
    });

    // Preview panel switcher buttons
    document.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-select-city]");
      if (btn) {
        state.selectedCity = btn.getAttribute("data-select-city");
        render();
      }
    });
  }

  init();
})();
