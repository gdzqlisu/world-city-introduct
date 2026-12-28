/* Bilingual structured content dataset for Shenzhen (深圳 · 鹏城)
   Every card uses its own unique real photograph in assets/photos/sz-*.jpg */
window.SZ_DATA = {
  en: {
    metaTitle: "Shenzhen · 深圳 — City of Innovation, Reform & Coastal Mountains",
    nav: {
      brandMain: "Shenzhen",
      brandSub: "深圳 · 鹏城",
      sealChar: "鹏",
      backToMap: "← China Map",
      companies: "Great Companies",
      people: "Famous People",
      spots: "Scenic Spots",
      food: "Food",
      cards: "City Cards",
      visit: "How to Visit",
      langToggle: "中文",
      langAria: "Switch language to Chinese"
    },
    hero: {
      eyebrow: "China's Reform Miracle & Global Tech Capital",
      title: "Shenzhen: From Fishing Village to Future City",
      subtitle:
        "Born as China's first Special Economic Zone in 1980, Shenzhen ('City of the Peng Bird') pairs soaring skyscrapers and world-changing tech titans like Huawei and Tencent with 1,300+ lush coastal parks and Deng Xiaoping's enduring Reform legacy.",
      ribbonText: "敢闯敢试 · 创新之都 · 山海鹏城",
      ctaPrimary: "Explore Great Companies",
      ctaSecondary: "Animated Visit Guide",
      stats: [
        { value: "1980", label: "Special Economic Zone Born" },
        { value: "599 m", label: "Ping An Finance Centre" },
        { value: "24,000+", label: "National High-Tech Firms" },
        { value: "1,300+", label: "Parks Across Mountains & Bay" }
      ]
    },
    sections: {
      companies: {
        eyebrow: "科创之都 · Global Innovation Titans",
        title: "Great Companies of Shenzhen",
        subtitle:
          "Few cities on Earth have birthed so many industry-defining giants in four decades. Click any company card to explore its founding story, breakthroughs, and how visitors can see its landmark headquarters.",
        filters: [
          { key: "all", label: "All Giants" },
          { key: "tech", label: "Tech & Cloud" },
          { key: "hardware", label: "EV & Hardware" },
          { key: "finance", label: "Finance & Bio" }
        ],
        detailBtn: "Company Story & Visit",
        hqLabel: "Headquarters District"
      },
      people: {
        eyebrow: "鹏城人物 · Architects of the Miracle",
        title: "Famous People of Shenzhen",
        subtitle:
          "From Deng Xiaoping, whose bold vision sparked China's Reform and Opening-Up, to pioneering founders like Ren Zhengfei, Ma Huateng, Wang Chuanfu, and Yuan Geng — click any card for their story and memorial site.",
        detailBtn: "Story & Memorial Guide",
        visitShortLabel: "Landmark / Memorial"
      },
      spots: {
        eyebrow: "山海鹏城 · Skyscrapers Meet the Sea",
        title: "Iconic Scenic Spots",
        subtitle:
          "Climb Lianhuashan Park to overlook Futian's futuristic skyline, cycle 15 km along Shenzhen Bay beside migrating birds, or step inside 1,700-year-old Nantou Ancient City.",
        filters: [
          { key: "all", label: "All Spots" },
          { key: "skyline", label: "Skyline & Reform" },
          { key: "coast", label: "Bay & Coast" },
          { key: "culture", label: "Culture & Parks" }
        ],
        visitBtn: "How to Visit",
        highlightsLabel: "Highlights"
      },
      food: {
        eyebrow: "鹏城风味 · Migrant Melting-Pot Flavors",
        title: "What to Eat in Shenzhen",
        subtitle:
          "As a young city built by dreamers from every province, Shenzhen blends coastal Cantonese specialties with nationwide favorites — click any dish for its local tasting guide.",
        filters: [
          { key: "all", label: "All Flavors" },
          { key: "signature", label: "Shenzhen Classics" },
          { key: "seafood", label: "Coastal & Hotpot" },
          { key: "cafe", label: "Coffee & Lifestyle" }
        ],
        detailBtn: "Tasting Guide",
        howToEatLabel: "How to Enjoy"
      },
      cards: {
        eyebrow: "城市名片 · Spirit of the Peng Bird",
        title: "Shenzhen's Business Cards",
        subtitle:
          "Why do millions of young creators call Shenzhen home? Click any card to discover the city's famous slogans, hardware markets, and coastal ease.",
        tipLabel: "Experience It",
        detailBtn: "Read Full Story"
      },
      visit: {
        eyebrow: "漫游指南 · Vivid Animated Shenzhen Route",
        title: "How to Visit Shenzhen",
        subtitle:
          "Press Play or click any landmark stop along the bay to watch the animated Shenzhen Metro glide from Lianhuashan Park and tech campuses to the glowing Futian skyline!",
        itineraryTitle: "Interactive Animated Itinerary",
        itineraryTabs: [
          { key: "1day", label: "1-Day Tech & Reform" },
          { key: "2day", label: "2-Day Bay & Titans" },
          { key: "3day", label: "3-Day Mountains to Sea" }
        ],
        journeyControls: {
          play: "Play Journey",
          pause: "Pause Tour",
          prev: "Prev Stop",
          next: "Next Stop",
          nowAt: "Now Exploring",
          clickHint: "Click any station on the bay map or itinerary stop",
          phases: {
            morning: "Morning Breeze",
            midday: "Tech Park Daylight",
            afternoon: "Coastal Bay Afternoon",
            sunset: "Shenzhen Bay Sunset",
            night: "Futian Light Show"
          }
        },
        tipsTitle: "Practical Travel Tips",
        phrasesTitle: "Local Shenzhen Expressions",
        phrasesSubtitle:
          "Mandarin is the universal everyday language in Shenzhen alongside Cantonese heritage — try these signature local phrases!"
      }
    },
    modal: {
      close: "Close",
      company: {
        badge: "Shenzhen Flagship Enterprise",
        story: "Founding & Breakthrough Story",
        impact: "Global & Tech Impact",
        hq: "Headquarters & Campus",
        visitTip: "Visitor Experience Tip"
      },
      person: {
        badge: "Shenzhen Pioneer & Icon",
        connection: "Role in Shenzhen's Story",
        legacy: "Lasting Legacy",
        quote: "Memorable Quote / Spirit",
        whereToVisit: "Where to Visit / Memorial",
        metro: "Metro Access"
      },
      spot: {
        titleSuffix: "Visitor Guide",
        metro: "Nearest Metro",
        bestTime: "Best Time to Go",
        duration: "Recommended Duration",
        ticketTip: "Ticket & Booking Tip",
        nearbyFood: "What to Eat Nearby",
        insiderTip: "Local Insider Tip"
      },
      food: {
        badge: "Shenzhen Culinary Guide",
        origin: "Why It's Iconic in Shenzhen",
        signatures: "Must-Try Highlights",
        howToEat: "How to Eat Like a Local",
        whereToTry: "Popular Local Spots",
        bestTime: "Best Time & Typical Cost"
      },
      card: {
        badge: "Shenzhen City Business Card",
        story: "Story Behind the Identity",
        bestSeason: "Best Season / Moment",
        experienceTip: "How to Experience It"
      }
    },
    companies: [
      {
        id: "huawei",
        category: "tech",
        image: "assets/photos/sz-company-huawei.jpg",
        name: "Huawei",
        chineseName: "华为 · Bantian & Songshan Lake",
        founded: "1987 · Founded by Ren Zhengfei",
        tagline: "Global leader in 5G telecommunications, cloud computing, HarmonyOS, and ICT infrastructure.",
        description:
          "Started in a tiny Shenzhen apartment with RMB 21,000 in registered capital, Huawei grew into one of the world's largest R&D investors, connecting billions across 170+ countries.",
        story:
          "Ren Zhengfei founded Huawei in 1987 selling telephone switches before pouring massive revenue into independent chip, 5G, and operating system R&D in Shenzhen's Bantian campus.",
        impact: "Top global patent filer; pioneer in 5G networks, Ascend AI chips, HarmonyOS, and smart EV solutions.",
        hq: "Bantian Huawei Base (Longgang District, Shenzhen) & nearby Ox Horn Campus (Songshan Lake).",
        visitTip: "Take Metro Line 10 to Huawei Station (华为站) to see the sleek Bantian campus boulevards, or visit a flagship Huawei Smart Life store in Nanshan / Futian."
      },
      {
        id: "tencent",
        category: "tech",
        image: "assets/photos/sz-company-tencent.jpg",
        name: "Tencent",
        chineseName: "腾讯 · Binhai Seafront Towers",
        founded: "1998 · Founded by Ma Huateng & Co-Founders",
        tagline: "Creator of WeChat (Weixin), QQ, global gaming, fintech, and cloud ecosystems.",
        description:
          "Connecting over 1.3 billion people daily through WeChat's messaging, mobile payments, and mini-programs, Tencent anchors Shenzhen's Nanshan High-Tech corridor.",
        story:
          "Founded in 1998 in Huaqiangbei, Tencent launched QQ ('OICQ') in 1999 and WeChat in 2011 — transforming how China communicates, pays, hails rides, and orders food.",
        impact: "One of Asia's most influential internet & AI technology companies, headquartered at the iconic twin-bridge Binhai Towers.",
        hq: "Tencent Binhai Building (滨海大厦), Nanshan District — two skyscrapers linked by three glowing skybridges.",
        visitTip: "Walk or cycle along Keyuan South Road / Shenzhen Bay Park at dusk to photograph Tencent Binhai Building's illuminated skybridges."
      },
      {
        id: "byd",
        category: "hardware",
        image: "assets/photos/sz-company-byd.jpg",
        name: "BYD",
        chineseName: "比亚迪 · Pingshan Global HQ",
        founded: "1995 · Founded by Wang Chuanfu",
        tagline: "World's #1 new-energy vehicle (NEV) and Blade Battery pioneer.",
        description:
          "Starting as a 20-person rechargeable battery workshop in Shenzhen, BYD ('Build Your Dreams') evolved into the global powerhouse behind electric cars, SkyRail monorails, and clean-energy storage.",
        story:
          "Chemist Wang Chuanfu started BYD in 1995 to challenge imported phone batteries, entered automaking in 2003, and pioneered the ultra-safe Blade Battery and DM-i hybrid architecture.",
        impact: "Top global seller of electric & plug-in hybrid vehicles, exporting buses and passenger EVs to 80+ countries.",
        hq: "BYD Global Headquarters (Pingshan District, Shenzhen) — complete with elevated SkyShuttle test track.",
        visitTip: "Ride Shenzhen's futuristic driverless SkyShuttle (云巴) in Pingshan District right beside BYD's global campus, or test-sit flagship Yangwang & Han EVs in Futian showrooms."
      },
      {
        id: "dji",
        category: "hardware",
        image: "assets/photos/sz-company-dji.jpg",
        name: "DJI",
        chineseName: "大疆创新 · Sky City",
        founded: "2006 · Founded by Frank Wang (Wang Tao)",
        tagline: "World's dominant aerial drone, gimbal, and imaging robotics innovator.",
        description:
          "Commanding over 70% of the global consumer drone market, DJI turned Shenzhen's agile hardware supply chain into flying cameras used by filmmakers, farmers, and rescuers worldwide.",
        story:
          "Beginning in a university dorm and growing inside Shenzhen's Nanshan incubators, DJI created the Phantom, Mavic, Osmo, and Ronin series — redefining aerial cinematography.",
        impact: "Headquartered at the cantilevered 'Sky City' (天空之城) designed by Foster + Partners in Nanshan.",
        hq: "DJI Sky City (天空之城), Nanshan District, Shenzhen — Foster + Partners cantilevered twin towers.",
        visitTip: "Visit the flagship DJI Store in OCT Harbour (欢乐海岸) to watch live indoor drone flight demos and try Osmo Pocket gimbals."
      },
      {
        id: "pingan",
        category: "finance",
        image: "assets/photos/sz-company-pingan.jpg",
        name: "Ping An Group",
        chineseName: "中国平安 · 599m Finance Centre",
        founded: "1988 · Founded in Shekou, Shenzhen",
        tagline: "Integrated financial, fintech, and healthcare giant crowning the Futian skyline.",
        description:
          "Born in Shekou as China's first joint-stock insurance company, Ping An grew into a Fortune Global 500 leader whose 599-meter skyscraper defines modern Shenzhen.",
        story:
          "Starting with 13 employees in Shekou in 1988, Ping An embraced AI underwriting and digital banking early, anchoring Futian CBD's financial corridor.",
        impact: "Ping An Finance Centre (599 m) is the tallest building in Shenzhen and 5th-tallest in the world.",
        hq: "Ping An Finance Centre, Futian CBD (direct Metro Shopping Park access).",
        visitTip: "Take the high-speed elevator (10 m/s!) to the Free Sky 116 observation deck on Floor 116 for a 360-degree view of Shenzhen and Hong Kong."
      },
      {
        id: "hitech-park",
        category: "finance",
        image: "assets/photos/sz-company-hitech.jpg",
        name: "Nanshan High-Tech & Biotech Hub",
        chineseName: "南山高新园 · 华大基因 & 迈瑞",
        founded: "1996 · High-Tech Industrial Park",
        tagline: "Home to BGI Genomics, Mindray Medical, ZTE, and Shenzhen Bay Super HQ.",
        description:
          "Known as 'China's Silicon Valley,' Nanshan's Yuehai Subdistrict packs hundreds of listed tech, med-tech (Mindray), genomics (BGI), and telecom (ZTE) innovators into one walkable bayfront.",
        story:
          "Yuehai Subdistrict alone produces a staggering share of China's high-tech patents, anchored by Shenzhen University, BGI, Mindray, and the iconic 'Spring Bamboo' China Resources Tower.",
        impact: "Powerhouse of medical devices, genome sequencing, robotics, and semiconductor design.",
        hq: "Yuehai Subdistrict & Houhai Shenzhen Bay Base (Nanshan District).",
        visitTip: "Stroll Houhai's Talent Park (深圳人才公园) at sunset — surrounded by the illuminated towers of Tencent, Alibaba, Baidu, and China Resources 'Spring Bamboo.'"
      }
    ],
    people: [
      {
        id: "deng-xiaoping",
        image: "assets/photos/sz-person-deng.jpg",
        name: "Deng Xiaoping",
        chineseName: "邓小平",
        era: "1904 – 1997",
        role: "Chief Architect of China's Reform & Opening-Up",
        summary:
          "The visionary leader who championed establishing the Shenzhen Special Economic Zone in 1980 and made his historic 1992 Southern Tour here, unlocking China's modern economic miracle.",
        connection:
          "In 1979–1980 he backed turning Bao'an County into Shenzhen SEZ ('carve out a bloody path!'), and in January 1992 visited Shenzhen to declare: 'Development is the absolute principle.'",
        legacy:
          "His bronze statue atop Lianhuashan Park gazes across Futian's towering skyline — the single most symbolic landmark of modern Shenzhen.",
        quote: "\"Development is the absolute principle.\" — 发展才是硬道理",
        whereToVisit: "Bronze Statue of Deng Xiaoping at Lianhuashan Park Summit Square & Shenzhen Reform and Opening-Up Exhibition Hall (当代艺术与城市规划馆).",
        metro: "Lianhuacun (Line 3/10) or Children's Palace (Line 3/4)"
      },
      {
        id: "ren-zhengfei",
        image: "assets/photos/sz-person-ren.jpg",
        name: "Ren Zhengfei",
        chineseName: "任正非",
        era: "1944 – Present",
        role: "Founder of Huawei Technologies",
        summary:
          "Founded Huawei in Shenzhen in 1987 at age 43 and built it through relentless long-term R&D into a global telecommunications and cloud powerhouse.",
        connection:
          "Championed Shenzhen's 'wolf-pack' engineering grit and employee-ownership culture, turning Bantian into a world-renowned R&D hub.",
        legacy:
          "Inspired generations of Shenzhen hardware and semiconductor founders to invest boldly in foundational science.",
        quote: "\"Success is never final; only continuous R&D keeps a company alive.\"",
        whereToVisit: "Huawei Bantian Base boulevards (Longgang) & Shenzhen Museum of Contemporary Art.",
        metro: "Huawei Station (Line 10)"
      },
      {
        id: "ma-huateng",
        image: "assets/photos/sz-person-ponyma.jpg",
        name: "Ma Huateng (Pony Ma)",
        chineseName: "马化腾",
        era: "1971 – Present",
        role: "Co-Founder & CEO of Tencent",
        summary:
          "Shenzhen University computer science graduate who co-founded Tencent in 1998 and helped shape China's mobile internet era with QQ and WeChat.",
        connection:
          "Raised in Shenzhen during the 1980s boom and educated at Shenzhen University — a true homegrown symbol of the city's startup ecosystem.",
        legacy:
          "Built one of the world's most used digital ecosystems while championing 'Tech for Good' and basic science awards.",
        quote: "\"Connect everything with digital technology — and let innovation serve everyday life.\"",
        whereToVisit: "Tencent Binhai Building exterior & Shenzhen University Yuehai Campus (Nanshan).",
        metro: "Houhai (Line 2/11) or Shenzhen University (Line 1)"
      },
      {
        id: "wang-chuanfu",
        image: "assets/photos/sz-person-wang.jpg",
        name: "Wang Chuanfu",
        chineseName: "王传福",
        era: "1966 – Present",
        role: "Founder & Chairman of BYD",
        summary:
          "Materials scientist who launched BYD in a Shenzhen workshop in 1995 and led the company to become the world's largest electric-vehicle manufacturer.",
        connection:
          "Started in Shenzhen's Buji industrial zone and built BYD's massive Pingshan headquarters, driving Guangdong's global clean-mobility transition.",
        legacy:
          "Proved Chinese battery and EV engineering could lead the world in safety, affordability, and clean energy.",
        quote: "\"Build your dreams with engineering — technology is our deepest moat.\"",
        whereToVisit: "Pingshan SkyShuttle (BYD's driverless transit line) & BYD Global HQ corridor.",
        metro: "Line 14 / 16 Pingshanwei → SkyShuttle"
      },
      {
        id: "yuan-geng",
        image: "assets/photos/sz-person-yuangeng.jpg",
        name: "Yuan Geng",
        chineseName: "袁庚",
        era: "1917 – 2016",
        role: "Pioneer of Shekou & 'Time Is Money'",
        summary:
          "The fearless reformer who led the Shekou Industrial Zone in 1979 — firing the 'first shot of China's Reform' and coining Shenzhen's iconic motto.",
        connection:
          "In 1981, Yuan Geng erected the famous billboard in Shekou reading 'Time is Money, Efficiency is Life' — sparking 'Shenzhen Speed' and birthing Ping An and China Merchants Bank.",
        legacy:
          "Remembered as the trailblazer who tested market reforms, open talent hiring, and modern corporate governance in Shekou.",
        quote: "\"Time is money, efficiency is life.\" — 时间就是金钱，效率就是生命",
        whereToVisit: "Statue of Yuan Geng & Shekou Reform History Museum at Sea World Culture and Arts Center.",
        metro: "Sea World Station (Line 2/12)"
      }
    ],
    spots: [
      {
        id: "lianhuashan",
        category: "skyline",
        image: "assets/photos/sz-spot-lianhuashan.jpg",
        name: "Lianhuashan Park & Deng Xiaoping Statue",
        chineseName: "莲花山公园",
        nickname: "Heart of Futian Skyline",
        summary:
          "An easy 20-minute forested walk leads to Summit Square, where Deng Xiaoping's bronze statue looks out over the sweeping Civic Center and Ping An Finance Centre.",
        highlights: ["Deng Xiaoping Bronze Statue", "Panoramic Futian CBD View", "Weekend Kite-Flying Lawn"],
        howToVisit: {
          metro: "Children's Palace Station (Line 3/4, Exit F1) or Lianhuacun (Line 3/10)",
          bestTime: "17:00 – 20:00 (sunset + Friday/Saturday night light show)",
          duration: "1.5 – 2 hours",
          ticketTip: "Completely free entry; no reservation required.",
          nearbyFood: "Walk 10 minutes across Civic Center to Link City or Coco Park for coconut chicken or specialty coffee.",
          insiderTip: "On Friday and Saturday evenings (typically 19:00 / 20:00 / 21:00), Lianhuashan Summit offers the finest free front-row seat for Futian's 40-skyscraper light show."
        }
      },
      {
        id: "civic-pingan",
        category: "skyline",
        image: "assets/photos/sz-spot-civic.jpg",
        name: "Ping An Finance Centre & Civic Center",
        chineseName: "平安金融中心 · 市民中心",
        nickname: "599 m Cloud Piercer",
        summary:
          "Stand atop South China's tallest skyscraper at 547 m Free Sky 116, then stroll beneath the sweeping winged roof of Shenzhen Civic Center and the Reform Exhibition Hall.",
        highlights: ["547 m Free Sky 116 Deck", "Shenzhen Reform Exhibition Hall", "Winged Civic Center Roof"],
        howToVisit: {
          metro: "Shopping Park (Line 1/3) for Ping An; Civic Center (Line 2/4) for Museum",
          bestTime: "16:30 – 20:30 for daylight-to-neon city panorama",
          duration: "2 hours",
          ticketTip: "Book Free Sky 116 tickets online ahead; the Reform & Opening-Up Exhibition Hall (in the Museum of Contemporary Art) is free with advance reservation.",
          nearbyFood: "PAFC Mall and Coco Park directly below feature Chaoshan beef hotpot, Cantonese dim sum, and craft bakeries.",
          insiderTip: "The Museum of Contemporary Art & Urban Planning inside Civic Center has an astonishing giant scale model of Shenzhen's past and future."
        }
      },
      {
        id: "shenzhen-bay",
        category: "coast",
        image: "assets/photos/sz-spot-baypark.jpg",
        name: "Shenzhen Bay Park & Talent Park",
        chineseName: "深圳湾公园 · 人才公园",
        nickname: "15 km Waterfront Greenbelt",
        summary:
          "A breezy coastal promenade stretching along Shenzhen Bay, linking Talent Park's glowing tech-giant skyline with mangrove wetlands filled with winter migratory birds.",
        highlights: ["Houhai 'Spring Bamboo' Skyline", "Migratory Birds in Winter", "Seaside Cycling Promenade"],
        howToVisit: {
          metro: "Shenzhen Bay Park (Line 9, Exit D2 — sea right outside!) or Houhai (Line 2/11)",
          bestTime: "16:30 – 19:30 for sea breeze and glowing Houhai reflections",
          duration: "1.5 – 3 hours",
          ticketTip: "Completely free; shared bikes are restricted on peak weekend afternoons, so walking is super pleasant.",
          nearbyFood: "Walk inland to Coastal City (海岸城) or Shenzhen Bay MixC for coconut chicken and trendy cafes.",
          insiderTip: "Walk to Talent Park's pedestrian bridge at blue hour — Tencent, China Resources, and bay reflections align like a sci-fi movie poster."
        }
      },
      {
        id: "window-world",
        category: "culture",
        image: "assets/photos/sz-spot-windowworld.jpg",
        name: "Window of the World",
        chineseName: "世界之窗",
        nickname: "130+ World Landmarks in One Park",
        summary:
          "A beloved Shenzhen classic since 1994 featuring a 108-meter Eiffel Tower replica, pyramids, and evening light shows — symbolizing young Shenzhen's curiosity about the world.",
        highlights: ["108 m Eiffel Tower Replica", "Evening Laser & Fireworks", "Direct Metro Glass Pyramid"],
        howToVisit: {
          metro: "Window of the World Station (Line 1 or Line 2, Exit J)",
          bestTime: "15:00 – 21:30 for cooler afternoon photos and evening shows",
          duration: "3 – 4 hours",
          ticketTip: "Check evening-only discounted tickets if you mainly want illuminated landmarks and shows.",
          nearbyFood: "OCT Harbour (欢乐海岸) one stop away has lakeside dining, seafood, and DJI's flagship store.",
          insiderTip: "Even if you don't enter the park, Exit J's glass Louvre-style pyramid right outside the metro is an iconic Shenzhen photo spot."
        }
      },
      {
        id: "dameisha",
        category: "coast",
        image: "assets/photos/sz-spot-dameisha.jpg",
        name: "Dameisha Beach & Yantian Coast",
        chineseName: "大梅沙海滨公园 · 盐田",
        nickname: "Mountain-Meets-Ocean Playground",
        summary:
          "Golden sand framed by forested eastern mountains and turquoise Pacific waters, connected to Shenzhen's scenic 19.5-km seaside boardwalk.",
        highlights: ["Coastal Seaside Boardwalk", "Metro Direct to the Beach", "Yantian Seafood Street"],
        howToVisit: {
          metro: "Dameisha Station (Line 8, Exit A/B — steps from the sand!)",
          bestTime: "Morning (08:00 – 11:00) or sunny weekdays",
          duration: "Half day",
          ticketTip: "Beach entry is free (peak summer holidays may require free online booking).",
          nearbyFood: "Head 10 minutes west to Yantian Seafood Street for freshly steamed groupers, mantis shrimp, and sea urchins.",
          insiderTip: "Line 8's extension makes Dameisha one of the easiest beaches in China to reach purely by subway."
        }
      },
      {
        id: "nantou",
        category: "culture",
        image: "assets/photos/sz-spot-nantou.jpg",
        name: "Nantou Ancient City",
        chineseName: "南头古城",
        nickname: "1,700 Years Beneath the Tech Hub",
        summary:
          "Before 1980, Shenzhen had 1,700 years of history right here! Today, Ming-era stone gates frame indie design studios, micro-museums, craft coffee shops, and night snacks.",
        highlights: ["Ming Dynasty South Gate", "Indie Design & Art Museums", "Lantern-Lit Evening Alleys"],
        howToVisit: {
          metro: "Nantou Ancient City Station (Line 12, Exit C)",
          bestTime: "15:30 – 21:00",
          duration: "1.5 – 2.5 hours",
          ticketTip: "Free to enter and wander; small museums inside are also free.",
          nearbyFood: "Packed with specialty coffee bars, Shunde desserts, and late-night Chaoshan snacks.",
          insiderTip: "Look for the old county magistrate courtyard (东莞会馆 / 新安县衙) hidden behind contemporary minimalist boutiques."
        }
      },
      {
        id: "seaworld",
        category: "coast",
        image: "assets/photos/sz-spot-seaworld.jpg",
        name: "Sea World Shekou",
        chineseName: "蛇口海上世界",
        nickname: "Cruise Ship, Art & Reform Birthplace",
        summary:
          "Anchored by the illuminated ocean liner *Minghua* (named by Deng Xiaoping in 1984), surrounded by international bistros, musical fountains, and Maki-designed Sea World Culture & Arts Center.",
        highlights: ["MS Minghua Ocean Liner", "Sea World Culture & Arts Center", "Yuan Geng & Reform Roots"],
        howToVisit: {
          metro: "Sea World Station (Line 2 or Line 12, Exit A)",
          bestTime: "17:30 – 22:00 for fountain light shows and seafront dinner",
          duration: "2 – 3 hours",
          ticketTip: "District is free; Sea World Culture & Arts Center hosts rotating world-class design exhibitions.",
          nearbyFood: "Everything from Shekou oyster stalls and Cantonese seafood to craft pizza and coastal lounges.",
          insiderTip: "Walk 5 minutes south from the ship to the Sea World Culture & Arts Center rooftop terrace for tranquil views toward Hong Kong across the bay."
        }
      }
    ],
    foods: [
      {
        id: "coconut-chicken",
        category: "signature",
        image: "assets/photos/sz-food-coconut.jpg",
        name: "Coconut Chicken Hotpot",
        chineseName: "椰子鸡火锅",
        cantoneseHint: "Shenzhen's #1 Signature",
        tagline: "Sweet fresh coconut water, tender Wenchang chicken, and zesty sand-ginger soy.",
        description:
          "Born and perfected in Shenzhen, this refreshing hotpot boils zero oil — just pure green coconut juice and strips of coconut meat, cooking free-range chicken in 5 minutes.",
        origin:
          "Invented in Shenzhen in the 2000s by blending Hainan coconut & Wenchang chicken with Cantonese hotpot precision — now the dish every visitor asks for first.",
        signatures: ["100% Fresh Coconut Juice Broth", "Free-Range Wenchang Chicken", "Sand-Ginger + Calamansi Soy Dip", "Crispy Claypot Cured Rice on the Side"],
        howToEat:
          "Drink a bowl of sweet hot coconut broth first! Mix soy sauce, minced sand-ginger, tiny Thai chili, and squeeze two green calamansi limes for the dipping saucer.",
        whereToTry: "Runyuan Siji (润园四季) or Tangong Coconut Chicken across Futian & Nanshan.",
        bestTime: "Lunch or dinner · ¥95 – ¥140 / person"
      },
      {
        id: "shajing-oyster",
        category: "seafood",
        image: "assets/photos/sz-food-oyster.jpg",
        name: "Shajing Oysters",
        chineseName: "沙井生蚝",
        cantoneseHint: "1,000-Year Pearl River Heritage",
        tagline: "Plump, milky Pearl River estuary oysters — chargrilled with garlic or steamed whole.",
        description:
          "Cultivated in Shenzhen's western Bao'an coast since the Song Dynasty, Shajing oysters are celebrated across Guangdong for their tender, sweet flesh and zero briny harshness.",
        origin:
          "Shenzhen's oldest geographical-indication delicacy — Shajing's brackish Pearl River Delta waters nurture exceptionally creamy oysters.",
        signatures: ["Charcoal Garlic Grilled Oysters", "Steamed Whole Oysters with Ginger", "Crispy Oyster Pancakes (蚝烙)", "Dried Golden Oysters"],
        howToEat:
          "Try them steamed pure to taste natural sweetness, then order a round sizzling on the charcoal grill topped with golden fried garlic.",
        whereToTry: "Shajing Old Market seafood restaurants or Futian / Shekou night stalls.",
        bestTime: "Late autumn to spring (plumpest!) · ¥60 – ¥110 / person"
      },
      {
        id: "guangming-squab",
        category: "signature",
        image: "assets/photos/sz-food-pigeon.jpg",
        name: "Guangming Roasted Squab",
        chineseName: "光明乳鸽",
        cantoneseHint: "Shenzhen 'Three Treasures'",
        tagline: "Glass-crisp skin locking in juicy, aromatic braised squab.",
        description:
          "Marinated in a decades-old master stock, air-dried, and flash-fried until the skin shatters delicately while the meat stays succulent.",
        origin:
          "One of Shenzhen's famed 'Guangming Three Treasures' (alongside sweet corn and fresh colostrum milk), drawing weekend drivers from all over the Greater Bay Area.",
        signatures: ["Paper-Thin Crisp Skin", "Succulent Master-Stock Meat", "Sweet Guangming Corn Side", "Spiced Pepper-Salt Dip"],
        howToEat:
          "Put on food gloves and tear it apart hot by hand — locals say using chopsticks loses half the juicy magic!",
        whereToTry: "Guangming Guest House (光明招待所) or certified branches in Futian.",
        bestTime: "Lunch or weekend day trip · ¥45 – ¥65 per squab"
      },
      {
        id: "chaoshan-beef",
        category: "seafood",
        image: "assets/photos/sz-food-beef.jpg",
        name: "Chaoshan Fresh Beef Hotpot",
        chineseName: "潮汕牛肉火锅",
        cantoneseHint: "8-Second Blanch Perfection",
        tagline: "Hand-sliced fresh-never-frozen beef cuts blanched in clear radish-bone broth.",
        description:
          "Thanks to Shenzhen's huge Chaoshan community, every neighborhood boasts butcher-window hotpot joints carving specific tender cuts to order.",
        origin:
          "Eastern Guangdong's Chaoshan masters brought ultra-fresh, same-day beef carving to Shenzhen, making it the city's favorite late-night gathering meal.",
        signatures: ["Diaolong (Tenderloin Ribeye)", "Snowflake Neck (匙仁)", "Hand-Pounded Bouncy Beef Balls", "Savory Shacha Peanut Dip"],
        howToEat:
          "Swish thin slices in simmering broth for just 8–10 seconds until barely pink, then dip into nutty Shacha sauce.",
        whereToTry: "Baheli Haiji (八合里海记) or neighborhood Chaoshan beef spots in Futian/Luohu.",
        bestTime: "Dinner & late-night supper · ¥90 – ¥130 / person"
      },
      {
        id: "yantian-seafood",
        category: "seafood",
        image: "assets/photos/sz-food-seafood.jpg",
        name: "Yantian Coastal Seafood",
        chineseName: "盐田海鲜街",
        cantoneseHint: "Catch-to-Table by the Bay",
        tagline: "Live tanks right beside the harbor — mantis shrimp, sea urchin, and steamed grouper.",
        description:
          "Pick fresh fish, crabs, and shellfish straight from seawater tanks along Yantian Harbor and watch chefs steam or wok-toss them minutes later.",
        origin:
          "Eastern Shenzhen's working fishing port turned into a classic seaside culinary promenade beside Dameisha.",
        signatures: ["Salt-and-Pepper Mantis Shrimp", "Steamed Sea Urchin Egg Custard", "Soy-Steamed Live Grouper", "Stir-Fried Razor Clams"],
        howToEat:
          "Pair with chilled beer or fresh coconut juice while watching cargo cranes and fishing boats glide across Yantian Bay.",
        whereToTry: "Yantian Seafood Street (Metro Line 8 Yantian Road / Haishan).",
        bestTime: "Sunset dinner after Dameisha Beach · ¥120 – ¥200 / person"
      },
      {
        id: "sz-coffee",
        category: "cafe",
        image: "assets/photos/sz-food-coffee.jpg",
        name: "Shenzhen Coffee & Coastal Cafes",
        chineseName: "鹏城咖啡与海边茶饮",
        cantoneseHint: "China's Youngest Cafe Capital",
        tagline: "Specialty pour-overs in Nantou Ancient City, sea-view terraces, and new-style tea.",
        description:
          "Shenzhen boasts one of China's highest cafe densities per capita — from minimalist Nanshan roasteries and Nantou courtyard bars to hometown tea giant Heytea.",
        origin:
          "Young founders, designers, and engineers turned Shenzhen into a testing ground for specialty coffee and modern Chinese tea culture (Heytea & Nayuki both grew up here!).",
        signatures: ["Single-Origin Pour-Over", "Nantou Alley Courtyard Lattes", "Fresh Fruit Cheese Tea (Heytea)", "Sea-View Shekou Roasteries"],
        howToEat:
          "Take an afternoon break inside Nantou Ancient City or along Shenzhen Bay for a cold brew and pastry.",
        whereToTry: "Nantou Ancient City, OCT-LOFT (华侨城创意园), and Sea World Shekou.",
        bestTime: "13:30 – 17:30 afternoon recharge · ¥28 – ¥48"
      }
    ],
    businessCards: [
      {
        id: "sz-speed",
        accent: "amber",
        icon: "bolt",
        chineseBadge: "深圳速度",
        title: "Shenzhen Speed",
        subtitle: "One Floor Every Three Days",
        description:
          "In the 1980s, workers built the 53-story International Trade Center at a jaw-dropping pace of one floor every three days — birthing the phrase 'Shenzhen Speed.'",
        story:
          "Combined with Yuan Geng's 'Time is Money, Efficiency is Life,' that fearless can-do spirit transformed muddy tidal flats into a gleaming metropolis of 17+ million people.",
        bestSeason: "Visit Luohu's historic Guomao Building or Civic Center Museum anytime",
        experienceTip: "Step into the Shenzhen Reform and Opening-Up Exhibition Hall to see side-by-side photos of 1980 vs. today."
      },
      {
        id: "huaqiangbei",
        accent: "cyan",
        icon: "chip",
        chineseBadge: "华强北",
        title: "Huaqiangbei Hardware Hub",
        subtitle: "Silicon Valley of Hardware",
        description:
          "Nowhere else on Earth can an inventor walk a single street and source every microchip, sensor, screen, drone motor, and PCB prototype in one afternoon.",
        story:
          "Huaqiangbei powered global maker culture, early DJI prototypes, and smart electronics — evolving today into sleek gadget malls, AI robotics showrooms, and chip hubs.",
        bestSeason: "Weekday afternoons (11:00 – 18:00) when electronics halls are buzzing",
        experienceTip: "Take Metro Line 2/7 to Huaqiangbei Station and explore SEG Electronics Market & Huaqiang Electronic World."
      },
      {
        id: "park-city",
        accent: "mint",
        icon: "leaf",
        chineseBadge: "千园之城",
        title: "City of 1,300+ Parks",
        subtitle: "Nature Woven Through Skyscrapers",
        description:
          "Despite its dense skyscrapers, nearly half of Shenzhen's land is protected green mountains, wetlands, and 1,300+ parks linked by over 3,400 km of greenways.",
        story:
          "From mangrove bird sanctuaries right beside Futian CBD to Wutong Mountain trails and Shenzhen Bay bike paths, green space is always 10 minutes away.",
        bestSeason: "October – April (20–26°C sunny breezes)",
        experienceTip: "Walk the Shenzhen Bay promenade from Talent Park to Mangrove Reserve at golden hour."
      },
      {
        id: "migrant-warmth",
        accent: "blue",
        icon: "spark",
        chineseBadge: "来了就是深圳人",
        title: "Inclusive Migrant Spirit",
        subtitle: "'Once You Arrive, You're a Shenzhener'",
        description:
          "Almost everyone in Shenzhen came from somewhere else to chase a dream — creating a remarkably meritocratic, energetic, and welcoming city.",
        story:
          "Because residents hail from every corner of China and the globe, Mandarin is spoken everywhere, connections matter less than ideas, and newcomers feel at home on Day One.",
        bestSeason: "Year-round",
        experienceTip: "Chat with startup founders or baristas in OCT-LOFT or Nanshan — everyone has an inspiring arrival story."
      },
      {
        id: "design-city",
        accent: "cyan",
        icon: "cube",
        chineseBadge: "设计之都",
        title: "UNESCO City of Design",
        subtitle: "Architecture, Makers & Art",
        description:
          "Designated China's first UNESCO City of Design in 2008, Shenzhen showcases Pritzker-winning architecture, OCT-LOFT art warehouses, and industrial design studios.",
        story:
          "Converted 1980s electronics factories in OCT-LOFT now house independent bookstores, vinyl shops, design biennales, and shaded banyan-lined cafes.",
        bestSeason: "Weekend afternoons at OCT-LOFT & Sea World Culture and Arts Center",
        experienceTip: "Spend two relaxed hours browsing design galleries and independent bookshops in OCT-LOFT (Metro Qiaocheng East)."
      },
      {
        id: "gba-twin",
        accent: "amber",
        icon: "rail",
        chineseBadge: "湾区引擎",
        title: "Greater Bay Area Twin Engine",
        subtitle: "14-Min Rail to Hong Kong",
        description:
          "Paired with historic Guangzhou 30 minutes north and Hong Kong just 14 minutes south by high-speed train, Shenzhen anchors Asia's most dynamic innovation corridor.",
        story:
          "Futian Station — Asia's largest underground high-speed rail hub — links Shenzhen seamlessly with Hong Kong West Kowloon, Guangzhou South, and Macau.",
        bestSeason: "Year-round high-speed rail travel",
        experienceTip: "Pair Guangzhou's 2,200-year heritage with Shenzhen's futuristic skyline in one unforgettable Greater Bay Area trip."
      }
    ],
    itineraries: {
      "1day": {
        title: "One Electric Day in Shenzhen",
        subtitle: "From Deng Xiaoping's summit view and Huaqiangbei hardware to Shenzhen Bay sunset and Futian's neon light show.",
        items: [
          {
            time: "09:00",
            period: "Morning",
            phase: "morning",
            shortLabel: "Lianhuashan",
            landmarkType: "mountain",
            title: "Lianhuashan Park & Deng Xiaoping Statue",
            desc: "Climb the gentle forested path to Summit Square, pay tribute at Deng Xiaoping's statue, and take in the Futian skyline.",
            transit: "Line 3/4 Children's Palace (Exit F1)"
          },
          {
            time: "11:30",
            period: "Midday",
            phase: "midday",
            shortLabel: "Huaqiangbei",
            landmarkType: "tech",
            title: "Huaqiangbei Electronics Hub & Coconut Chicken",
            desc: "Explore China's hardware Silicon Valley, then recharge over sweet, refreshing Coconut Chicken hotpot.",
            transit: "Line 2/7 Huaqiangbei Station"
          },
          {
            time: "14:30",
            period: "Afternoon",
            phase: "afternoon",
            shortLabel: "Nanshan Tech",
            landmarkType: "campus",
            title: "Nantou Ancient City & Nanshan Tech Corridor",
            desc: "Stroll 1,700-year-old Nantou's indie cafes, then pass Tencent Binhai Towers and DJI's Sky City corridor.",
            transit: "Line 12 Nantou Ancient City / Line 2 Houhai"
          },
          {
            time: "17:30",
            period: "Sunset",
            phase: "sunset",
            shortLabel: "Shenzhen Bay",
            landmarkType: "bay",
            title: "Shenzhen Bay & Talent Park Sunset",
            desc: "Walk the waterfront promenade as 'Spring Bamboo' and Houhai's tech headquarters glow gold over the bay.",
            transit: "Line 2/11 Houhai or Line 9 Shenzhen Bay Park"
          },
          {
            time: "19:30",
            period: "Night",
            phase: "night",
            shortLabel: "Ping An Light Show",
            landmarkType: "tower",
            title: "Ping An Finance Centre & Civic Light Show",
            desc: "Ascend Free Sky 116 (547 m) or watch 40+ skyscrapers dance in synchronized light around Civic Center.",
            transit: "Line 1/3 Shopping Park or Civic Center"
          }
        ]
      },
      "2day": {
        title: "Two Days: Tech Titans & Coastal Serenity",
        subtitle: "Explore Huawei, Tencent, Shekou's Reform roots, and eastern ocean boardwalks.",
        items: [
          {
            time: "Day 1 · AM",
            period: "Reform Roots",
            phase: "morning",
            shortLabel: "Lianhuashan & Museum",
            landmarkType: "mountain",
            title: "Lianhuashan Park + Reform & Opening-Up Hall",
            desc: "Start at Deng Xiaoping's statue and trace 40 years of miraculous urban growth inside the Civic Center exhibition hall.",
            transit: "Line 3/4 Children's Palace → Civic Center"
          },
          {
            time: "Day 1 · PM",
            period: "Tech & Bay",
            phase: "sunset",
            shortLabel: "Tencent & Talent Park",
            landmarkType: "bay",
            title: "Nantou Ancient City, Tencent Exterior & Talent Park",
            desc: "Enjoy specialty coffee in Nantou, photograph Tencent Binhai Towers, and watch sunset across Shenzhen Bay.",
            transit: "Line 12 → Line 2/11 Houhai"
          },
          {
            time: "Day 1 · Night",
            period: "Skyline",
            phase: "night",
            shortLabel: "Ping An 116",
            landmarkType: "tower",
            title: "Ping An Free Sky 116 & Chaoshan Beef Hotpot",
            desc: "Admire the glittering Futian skyline from Floor 116, then celebrate with 8-second Chaoshan beef hotpot.",
            transit: "Line 1/3 Shopping Park"
          },
          {
            time: "Day 2 · AM",
            period: "Shekou",
            phase: "midday",
            shortLabel: "Sea World Shekou",
            landmarkType: "ship",
            title: "Sea World Shekou, Yuan Geng Statue & Arts Center",
            desc: "Visit Yuan Geng's 'Time is Money' birthplace, the Minghua liner, and coastal galleries in Shekou.",
            transit: "Line 2/12 Sea World Station"
          },
          {
            time: "Day 2 · PM",
            period: "Ocean Coast",
            phase: "afternoon",
            shortLabel: "Dameisha & Yantian",
            landmarkType: "coast",
            title: "Dameisha Beach Boardwalk & Yantian Seafood",
            desc: "Ride Metro Line 8 straight to the golden sands of Dameisha and finish with fresh harbor seafood.",
            transit: "Line 2 → Line 8 Dameisha Station"
          }
        ]
      },
      "3day": {
        title: "Three Days: Complete Shenzhen Discovery",
        subtitle: "Add Huawei Bantian / BYD Pingshan SkyShuttle, OCT-LOFT design quarter, and Guangming squab.",
        items: [
          {
            time: "Day 1",
            period: "Futian & Reform",
            phase: "morning",
            shortLabel: "Futian Axis",
            landmarkType: "mountain",
            title: "Lianhuashan, Reform Museum, Huaqiangbei & Ping An",
            desc: "Full Futian central-axis day: Deng Xiaoping statue, hardware markets, coconut chicken, and evening light show.",
            transit: "Lines 2, 3, 4, 7"
          },
          {
            time: "Day 2 · AM",
            period: "Tech Titans",
            phase: "midday",
            shortLabel: "Huawei / BYD",
            landmarkType: "tech",
            title: "Huawei Bantian / BYD SkyShuttle Experience",
            desc: "See Huawei's Bantian campus or ride BYD's futuristic driverless SkyShuttle in Pingshan District.",
            transit: "Line 10 Huawei / Line 14 Pingshan"
          },
          {
            time: "Day 2 · PM",
            period: "Design & Bay",
            phase: "sunset",
            shortLabel: "OCT-LOFT & DJI",
            landmarkType: "campus",
            title: "OCT-LOFT Art Park, Window of the World & DJI Store",
            desc: "Browse converted factory galleries at OCT-LOFT, catch Window of the World, and try drones at OCT Harbour.",
            transit: "Line 1 Qiaocheng East → Window of the World"
          },
          {
            time: "Day 3 · AM",
            period: "Old & Coastal",
            phase: "afternoon",
            shortLabel: "Nantou & Shekou",
            landmarkType: "ship",
            title: "Nantou Ancient City & Shekou Sea World",
            desc: "Pair 1,700-year-old alleys with Shajing oysters or Guangming squab and Shekou's breezy seafront.",
            transit: "Line 12 Nantou → Sea World"
          },
          {
            time: "Day 3 · PM",
            period: "Pacific Coast",
            phase: "night",
            shortLabel: "Dameisha & Bay",
            landmarkType: "coast",
            title: "Dameisha Seaside Boardwalk & Yantian Dinner",
            desc: "Watch Pacific waves along the eastern coast and toast your trip over freshly steamed Yantian seafood.",
            transit: "Line 8 Dameisha / Yantian Rd"
          }
        ]
      }
    },
    practicalTips: [
      {
        icon: "metro",
        title: "Futuristic Metro & Rail",
        desc: "Shenzhen's driverless Metro lines (like Line 12, 14, and 8 straight to the beach!) are spotless, fast, and bilingual. Tap with Alipay/WeChat Transit QR or contactless card."
      },
      {
        icon: "season",
        title: "Best Seasons",
        desc: "October through April brings sunny 18–26°C skies ideal for mountain hikes and bay walks. Summers are warm and tropical — pack sunscreen, an umbrella, and duck into AC malls."
      },
      {
        icon: "pay",
        title: "Cashless & Smart City",
        desc: "Shenzhen is nearly 100% cashless — even beach coconuts and shared bikes use WeChat Pay or Alipay. Download Amap (高德地图) for live metro exits."
      },
      {
        icon: "comfort",
        title: "Light Show & Museum Tips",
        desc: "Futian's 40-building light show usually runs Friday, Saturday, and public holiday evenings (weather permitting). Book the Reform Exhibition Hall online ahead."
      }
    ],
    phrases: [
      {
        chinese: "搞钱！",
        pinyin: "Gǎo qián!",
        approx: "Gow chyen!",
        meaning: "Let's hustle / build success!",
        usage: "Shenzhen's playful internet-famous motto celebrating ambition, startups, and hard work."
      },
      {
        chinese: "来了就是深圳人",
        pinyin: "Lái le jiù shì Shēnzhèn rén",
        approx: "Lie-luh jyo shr Shen-jen ren",
        meaning: "Once you arrive, you're a Shenzhener",
        usage: "The city's beloved welcoming slogan printed on boulevards across town."
      },
      {
        chinese: "深圳速度",
        pinyin: "Shēnzhèn sùdù",
        approx: "Shen-jen soo-doo",
        meaning: "Shenzhen Speed",
        usage: "Used whenever something is built, delivered, or innovated astonishingly fast."
      },
      {
        chinese: "食椰子鸡",
        pinyin: "Sik⁶ ye⁴ zi² gai¹",
        approx: "Sick yeh-jee gai",
        meaning: "Let's eat Coconut Chicken!",
        usage: "The #1 dinner invite in Shenzhen — Cantonese or Mandarin speakers both love it."
      }
    ],
    footer: {
      closingChinese: "来了就是深圳人",
      closingEnglish: "Welcome to Shenzhen — where the future meets the sea.",
      tagline: "Celebrating Shenzhen's Reform spirit, global tech titans, Deng Xiaoping's legacy, coastal parks, and vibrant migrant flavors.",
      quickNavTitle: "Explore",
      backToMap: "← China Map",
      exploreGuangzhou: "Explore Guangzhou →",
      note: "Coastal Tech Palette: Deep Bay Midnight · Electric Cyan · Innovation Blue · Reform Sunrise Gold. Real photos sourced from Wikimedia Commons.",
      backToTop: "↑ Top"
    }
  },

  zh: {
    metaTitle: "深圳 · 鹏城 — 创新之都 · 改革开放奇迹与山海之城",
    nav: {
      brandMain: "深圳",
      brandSub: "Shenzhen · 鹏城",
      sealChar: "鹏",
      backToMap: "← 中国地图",
      companies: "著名企业",
      people: "鹏城人物",
      spots: "山海名胜",
      food: "鹏城风味",
      cards: "城市名片",
      visit: "漫游指南",
      langToggle: "EN",
      langAria: "Switch language to English"
    },
    hero: {
      eyebrow: "中国改革开放奇迹 · 全球科技创新之都",
      title: "深圳：从渔村迈向未来的山海鹏城",
      subtitle:
        "1980年诞生为中国第一个经济特区，别名“鹏城”。这里不仅走出了华为、腾讯、比亚迪、大疆等改变世界的科技巨擘，铭记着邓小平“发展才是硬道理”的改革足迹，更拥有1300多座山海公园与活力四射的城市烟火。",
      ribbonText: "敢闯敢试 · 创新之都 · 山海鹏城",
      ctaPrimary: "探索深圳名企",
      ctaSecondary: "看动态漫游攻略",
      stats: [
        { value: "1980年", label: "经济特区正式成立" },
        { value: "599 米", label: "平安金融中心高度" },
        { value: "24,000+", label: "家国家高新技术企业" },
        { value: "1,300+", label: "座山海与城市公园" }
      ]
    },
    sections: {
      companies: {
        eyebrow: "科创之都 · 世界级科技引擎",
        title: "深圳的伟大企业",
        subtitle:
          "短短四十余年，深圳孕育出全球罕见的硬核科技与金融矩阵。点击任意企业卡片，了解华为、腾讯、比亚迪、大疆等巨头的创业传奇与打卡指引。",
        filters: [
          { key: "all", label: "全部名企" },
          { key: "tech", label: "通信与互联网" },
          { key: "hardware", label: "新能源与硬件" },
          { key: "finance", label: "金融与生物科技" }
        ],
        detailBtn: "企业传奇与打卡",
        hqLabel: "总部所在地"
      },
      people: {
        eyebrow: "鹏城人物 · 特区奇迹的开创者",
        title: "影响深圳的伟大人物",
        subtitle:
          "从挥毫擘画特区蓝图的世纪伟人邓小平，到敢闯敢试的袁庚、任正非、马化腾、王传福——点击卡片了解他们的深圳故事与纪念打卡地。",
        detailBtn: "生平故事与打卡地",
        visitShortLabel: "纪念地标"
      },
      spots: {
        eyebrow: "山海鹏城 · 摩天楼宇与碧海蓝天",
        title: "必游风景名胜",
        subtitle:
          "登上莲花山仰望邓小平铜像与福田灯光秀，沿深圳湾海滨吹风看候鸟，或走入1700年历史的南头古城感受古今碰撞。",
        filters: [
          { key: "all", label: "全部景点" },
          { key: "skyline", label: "城市地标与改革" },
          { key: "coast", label: "海湾与海滩" },
          { key: "culture", label: "古城与主题公园" }
        ],
        visitBtn: "怎么逛",
        highlightsLabel: "亮点推荐"
      },
      food: {
        eyebrow: "鹏城风味 · 五湖四海的鲜活滋味",
        title: "深圳必吃美食",
        subtitle:
          "移民城市的包容造就了深圳多元鲜活的餐桌——从本地原创的椰子鸡、千年沙井生蚝、光明乳鸽，到深夜滚烫的潮汕牛肉火锅。点击卡片看详细吃法！",
        filters: [
          { key: "all", label: "全部风味" },
          { key: "signature", label: "深圳招牌菜" },
          { key: "seafood", label: "海鲜与火锅" },
          { key: "cafe", label: "咖啡与新茶饮" }
        ],
        detailBtn: "查看吃法指南",
        howToEatLabel: "地道吃法"
      },
      cards: {
        eyebrow: "城市名片 · 鹏城精神密码",
        title: "深圳的城市名片",
        subtitle:
          "为什么无数年轻人说“来了就是深圳人”？点击任意名片，读懂深圳速度、华强北、千园之城与设计之都背后的故事。",
        tipLabel: "怎么体验",
        detailBtn: "展开完整故事"
      },
      visit: {
        eyebrow: "漫游指南 · 动态实景路线演示",
        title: "如何玩转深圳",
        subtitle:
          "点击“播放动画导览”或任意站点，看深圳地铁沿着莲花山、科创园区、深圳湾与平安金融中心顺畅穿梭！",
        itineraryTitle: "动态交互行程导览",
        itineraryTabs: [
          { key: "1day", label: "1日科创与改革" },
          { key: "2day", label: "2日名企与海湾" },
          { key: "3day", label: "3日山海全览" }
        ],
        journeyControls: {
          play: "播放动画导览",
          pause: "暂停播放",
          prev: "上一站",
          next: "下一站",
          nowAt: "当前站点",
          clickHint: "可点击地图站点或下方行程卡片自由切换",
          phases: {
            morning: "晨风初起 · 莲花山登高",
            midday: "科创正午 · 硬核园区",
            afternoon: "山海午后 · 古城与海岸",
            sunset: "深圳湾日落 · 金色海天",
            night: "福田灯光秀 · 璀璨夜色"
          }
        },
        tipsTitle: "实用出行贴士",
        phrasesTitle: "听懂深圳流行语",
        phrasesSubtitle:
          "深圳普通话与粤语并存，节奏明快而真诚——这几句地道深圳热词一听就会心一笑。"
      }
    },
    modal: {
      close: "关闭",
      company: {
        badge: "深圳标杆名企",
        story: "创业历程与突破",
        impact: "全球与行业影响",
        hq: "总部与园区位置",
        visitTip: "访客打卡贴士"
      },
      person: {
        badge: "深圳历史与时代人物",
        connection: "与深圳的时代渊源",
        legacy: "深远影响",
        quote: "经典名言与精神",
        whereToVisit: "深圳纪念地与打卡处",
        metro: "地铁指引"
      },
      spot: {
        titleSuffix: "游玩指南",
        metro: "最近地铁站",
        bestTime: "最佳前往时段",
        duration: "建议游玩时长",
        ticketTip: "门票与预约贴士",
        nearbyFood: "附近美食推荐",
        insiderTip: "本地人私藏贴士"
      },
      food: {
        badge: "深圳美食指南",
        origin: "风味渊源",
        signatures: "必点特色亮点",
        howToEat: "地道吃法",
        whereToTry: "人气推荐去处",
        bestTime: "最佳时段与人均"
      },
      card: {
        badge: "深圳城市名片解读",
        story: "名片背后的故事",
        bestSeason: "最佳体验时机",
        experienceTip: "怎么亲身感受"
      }
    },
    companies: [
      {
        id: "huawei",
        category: "tech",
        image: "assets/photos/sz-company-huawei.jpg",
        name: "华为 Huawei",
        chineseName: "坂田基地 & 松山湖",
        founded: "1987年 · 任正非创立",
        tagline: "全球领先的ICT基础设施、5G通信、云计算与鸿蒙生态巨头。",
        description:
          "1987年以2.1万元人民币在深圳起步，如今年均研发投入居世界前列，产品与服务连接全球170多个国家和地区。",
        story:
          "任正非在深圳创立华为，从代理程控交换机起步，坚持将巨额营收投入芯片、5G与操作系统底层研发。",
        impact: "全球PCT专利申请量长期领跑；鸿蒙操作系统、昇腾AI与智能汽车解决方案引领行业。",
        hq: "深圳市龙岗区坂田华为基地，毗邻东莞松山湖溪流背坡村。",
        visitTip: "乘地铁10号线直达“华为站”感受坂田科创园区林荫大道，或逛南山/福田华为智能生活馆。"
      },
      {
        id: "tencent",
        category: "tech",
        image: "assets/photos/sz-company-tencent.jpg",
        name: "腾讯 Tencent",
        chineseName: "腾讯滨海大厦",
        founded: "1998年 · 马化腾等创立",
        tagline: "打造微信、QQ、数字支付与全球游戏生态的互联网领军者。",
        description:
          "通过微信连接超13亿用户日常沟通、移动支付与小程序服务，是深圳南山高新区的标志性创新引擎。",
        story:
          "1998年诞生于深圳华强北，1999年推出QQ、2011年推出微信，深刻改变了中国人的沟通、消费与智慧生活。",
        impact: "亚洲最具影响力的科技与AI企业之一，双塔三连桥造型的滨海大厦是南山核心地标。",
        hq: "深圳市南山区腾讯滨海大厦（地铁后海/深大南站附近）。",
        visitTip: "傍晚在科苑南路或人才公园漫步，可以拍到腾讯滨海大厦灯火通明的三条“腰带”空中连廊。"
      },
      {
        id: "byd",
        category: "hardware",
        image: "assets/photos/sz-company-byd.jpg",
        name: "比亚迪 BYD",
        chineseName: "坪山全球总部",
        founded: "1995年 · 王传福创立",
        tagline: "全球新能源汽车销量冠军与“刀片电池”核心技术领跑者。",
        description:
          "从深圳20人的充电电池小厂起步，“Build Your Dreams”已成长为横跨新能源乘用车、云巴轨道与储能的全球巨擘。",
        story:
          "化学家王传福1995年在深圳创业，2003年进军汽车业，自主攻克高安全刀片电池与DM-i超级混动技术。",
        impact: "新能源汽车畅销全球80多个国家和地区，电动大巴与乘用车遍布四大洲。",
        hq: "深圳市坪山区比亚迪全球总部（六角大楼与云巴示范线旁）。",
        visitTip: "前往坪山区体验无人驾驶的比亚迪“云巴”（SkyShuttle），或在福田/南山展厅近距离体验仰望、汉等旗舰车型。"
      },
      {
        id: "dji",
        category: "hardware",
        image: "assets/photos/sz-company-dji.jpg",
        name: "大疆创新 DJI",
        chineseName: "天空之城总部",
        founded: "2006年 · 汪滔创立",
        tagline: "占据全球超七成消费级市场份额的无人机与影像机器人巨头。",
        description:
          "依托深圳无与伦比的硬件供应链与年轻工程师，大疆将飞翔的相机带入全球电影制作、农业植保与应急救援。",
        story:
          "从宿舍原型机到南山孵化器腾飞，大疆陆续推出精灵、御Mavic、如影Ronin，重新定义了空中影像艺术。",
        impact: "由福斯特建筑事务所设计的悬挑双塔总部“天空之城”傲立南山留仙洞。",
        visitTip: "去欢乐海岸 DJI 大疆旗舰店看室内真机飞行秀，亲自上手体验口袋云台相机。"
      },
      {
        id: "pingan",
        category: "finance",
        image: "assets/photos/sz-company-pingan.jpg",
        name: "中国平安 Ping An",
        chineseName: "599米平安金融中心",
        founded: "1988年 · 诞生于深圳蛇口",
        tagline: "扎根蛇口成长起来的世界500强综合金融与科技巨头。",
        description:
          "1988年从蛇口13名员工起家，成为中国第一家股份制保险企业；如今599米高的平安金融中心是深圳天际线绝对主峰。",
        story:
          "在改革开放浪潮中率先引入现代金融管理，并深度布局金融科技与医疗健康生态。",
        impact: "平安金融中心（599米）为深圳第一高楼、世界第五高楼。",
        hq: "深圳市福田区益田路平安金融中心。",
        visitTip: "乘每秒10米的超高速电梯登上116层 Free Sky 云际观光层，360度俯瞰深港两地！"
      },
      {
        id: "hitech-park",
        category: "finance",
        image: "assets/photos/sz-company-hitech.jpg",
        name: "南山高新园 · 华大 & 迈瑞",
        chineseName: "中国“硅谷”粤海街道",
        founded: "1996年 · 深圳高新技术产业园",
        tagline: "聚集迈瑞医疗、华大基因、中兴通讯与后海“春笋”总部基地。",
        description:
          "被称为“最牛街道”的南山粤海街道，在方圆数公里内集聚了数百家上市科技、医疗器械与基因组学龙头企业。",
        story:
          "依托深圳大学与湾畔科研院所，迈瑞医疗器械、华大基因测序仪与无数硬科技独角兽在此源源不断涌现。",
        impact: "中国医疗器械、生命科学与半导体设计的核心高地之一。",
        hq: "南山区粤海街道高新园及后海深圳湾超级总部基地。",
        visitTip: "傍晚在深圳人才公园散步，周围环绕着“春笋”华润大厦、腾讯、阿里等星光璀璨的总部大厦。"
      }
    ],
    people: [
      {
        id: "deng-xiaoping",
        image: "assets/photos/sz-person-deng.jpg",
        name: "邓小平",
        chineseName: "改革开放总设计师",
        era: "1904 – 1997",
        role: "中国改革开放和深圳经济特区的总设计师",
        summary:
          "正是邓小平1979—1980年拍板兴办深圳经济特区，并在1992年南方谈话中亲临深圳，开启了震撼世界的中国现代化奇迹。",
        connection:
          "1979年支持“杀出一条血路来”设立特区；1992年1月亲临深圳视察国贸大厦、仙湖植物园并发表著名南方谈话，指出“发展才是硬道理”。",
        legacy:
          "矗立在莲花山公园山顶广场的邓小平铜像，深情俯瞰着欣欣向荣的福田中心区，是深圳最具象征意义的精神地标。",
        quote: "“发展才是硬道理。” · “深圳的重要经验就是敢闯。”",
        whereToVisit: "莲花山公园山顶邓小平铜像广场 & 深圳改革开放展览馆（当代艺术与城市规划馆内）。",
        metro: "莲花村站（3/10号线）或少年宫站（3/4号线）"
      },
      {
        id: "ren-zhengfei",
        image: "assets/photos/sz-person-ren.jpg",
        name: "任正非",
        chineseName: "华为创始人",
        era: "1944 – 至今",
        role: "华为技术有限公司创始人",
        summary:
          "43岁在深圳白手起家创办华为，以数十年如一日的压强式研发投入，带领中国科技站上全球通信与芯片前沿。",
        connection:
          "在深圳磨砺出务实坚韧的工程师文化，将坂田基地打造成举世闻名的科技研发重镇。",
        legacy:
          "激励了一代又一代深圳创业者勇闯底层核心技术“无人区”。",
        quote: "“除了胜利，我们已经无路可走——唯有持续创新才能生存。”",
        whereToVisit: "龙岗坂田华为基地林荫大道 & 深圳改革开放展览馆。",
        metro: "华为站（地铁10号线）"
      },
      {
        id: "ma-huateng",
        image: "assets/photos/sz-person-ponyma.jpg",
        name: "马化腾",
        chineseName: "腾讯主要创办人",
        era: "1971 – 至今",
        role: "腾讯公司董事会主席兼CEO",
        summary:
          "随特区成长起来的深圳大学计算机系毕业生，1998年联合创办腾讯，以QQ与微信重塑中国移动互联网图景。",
        connection:
          "少年随父母来到深圳、毕业于深圳大学，是本土培养出的典型特区科技企业家。",
        legacy:
          "打造连接十数亿人的数字基础设施，并长期支持“科学探索奖”等基础科学公益。",
        quote: "“用数字技术连接万物，科技向善，服务日常生活的每一刻。”",
        whereToVisit: "南山腾讯滨海大厦外观 & 深圳大学粤海校区。",
        metro: "后海站（2/11号线）或深大站（1号线）"
      },
      {
        id: "wang-chuanfu",
        image: "assets/photos/sz-person-wang.jpg",
        name: "王传福",
        chineseName: "比亚迪创始人",
        era: "1966 – 至今",
        role: "比亚迪股份有限公司董事长兼总裁",
        summary:
          "材料学家出身的企业家，1995年在深圳创建比亚迪，从电池破局一路带领比亚迪登顶全球新能源汽车之巅。",
        connection:
          "从深圳布吉小厂出发并在坪山建成全球总部，推动深圳成为全球电动公交与新能源出行的典范城市。",
        legacy:
          "用硬核技术证明中国自主品牌能在动力电池与新能源赛道引领全球。",
        quote: "“技术为王，创新为本——工程师文化是我们最深的护城河。”",
        whereToVisit: "坪山无人驾驶“云巴”示范线 & 比亚迪全球总部沿线。",
        metro: "地铁14/16号线坪山围站换乘云巴"
      },
      {
        id: "yuan-geng",
        image: "assets/photos/sz-person-yuangeng.jpg",
        name: "袁庚",
        chineseName: "蛇口“开山鼻祖”",
        era: "1917 – 2016",
        role: "深圳蛇口工业区主要创始人",
        summary:
          "1979年率领开拓者打响中国改革开放“第一炮”，在蛇口竖起“时间就是金钱，效率就是生命”的时代强音。",
        connection:
          "在蛇口率先实行公开招聘、按劳分配与民主管理，并亲手孕育了中国平安与招商银行等金融巨头。",
        legacy:
          "没有袁庚与蛇口试管，就没有今日活力四射的“深圳速度”与现代企业制度。",
        quote: "“时间就是金钱，效率就是生命。”",
        whereToVisit: "蛇口海上世界文化艺术中心旁的袁庚塑像 & 蛇口改革开放博物馆。",
        metro: "海上世界站（2/12号线）"
      }
    ],
    spots: [
      {
        id: "lianhuashan",
        category: "skyline",
        image: "assets/photos/sz-spot-lianhuashan.jpg",
        name: "莲花山公园 · 邓小平铜像",
        chineseName: "福田中心区的绿色制高点",
        nickname: "仰望伟人 · 俯瞰CBD",
        summary:
          "沿林荫步道轻松登顶20分钟即达山顶广场，站在邓小平铜像旁远眺市民中心与平安金融中心构成的壮丽天际线。",
        highlights: ["邓小平同志铜像广场", "俯瞰福田中心区全景", "风筝草坪与相亲角"],
        howToVisit: {
          metro: "少年宫站（3/4号线F1口）或莲花村站（3/10号线）",
          bestTime: "17:00 – 20:00（看日落与周五周六晚灯光秀）",
          duration: "1.5 – 2 小时",
          ticketTip: "全园免费免预约开放。",
          nearbyFood: "步行10分钟过市民中心即达领展中心城或购物公园，品尝椰子鸡与咖啡。",
          insiderTip: "周五、周六及节假日夜间（通常19:00/20:00/21:00），莲花山山顶是免费观看40余栋大厦联动灯光秀的最佳机位。"
        }
      },
      {
        id: "civic-pingan",
        category: "skyline",
        image: "assets/photos/sz-spot-civic.jpg",
        name: "平安金融中心 & 市民中心",
        chineseName: "599米云端之巅",
        nickname: "深圳之巅 · 改革展馆",
        summary:
          "登上547米高的平安大厦Free Sky云际观光层，再漫步大鹏展翅造型的市民中心与深圳改革开放展览馆。",
        highlights: ["116层Free Sky云际观光", "深圳改革开放展览馆", "大鹏展翅市民中心"],
        howToVisit: {
          metro: "购物公园站（1/3号线）至平安；市民中心站（2/4号线）至展馆",
          bestTime: "16:30 – 20:30（日景转璀璨夜景）",
          duration: "约2小时",
          ticketTip: "116层观光层建议提前线上购票；当代艺术与城市规划馆内的改革开放展览馆免费但需预约。",
          nearbyFood: "平安PAFC Mall及旁边的Coco Park汇聚潮汕牛肉火锅、广式茶点与网红烘焙。",
          insiderTip: "当代艺术与城市规划馆内有巨大的深圳城市沙盘与精彩建筑光影，摄影极出片。"
        }
      },
      {
        id: "shenzhen-bay",
        category: "coast",
        image: "assets/photos/sz-spot-baypark.jpg",
        name: "深圳湾公园 & 人才公园",
        chineseName: "15公里海滨生态长廊",
        nickname: "出地铁即看海 · 春笋倒影",
        summary:
          "沿着深圳湾蜿蜒展开的绝美海滨步道，一边是红树林成群过冬候鸟，一边是“春笋”大厦与腾讯领衔的后海天际线。",
        highlights: ["出地铁口即见大海", "人才公园“春笋”夜景", "冬季红树林观鸟"],
        howToVisit: {
          metro: "深圳湾公园站（9号线D2口，出站即海！）或后海站（2/11号线）",
          bestTime: "16:30 – 19:30 吹海风看日落与亮灯",
          duration: "1.5 – 3 小时",
          ticketTip: "全线免费开放，周末节假日共享单车限入，慢步最舒适。",
          nearbyFood: "步行几分钟即至海岸城或深圳湾万象城，椰子鸡、茶饮、咖啡一应俱全。",
          insiderTip: "蓝调时刻站在人才公园潮汐广场，可将“春笋”、摩天楼倒影与海湾一并框入镜头。"
        }
      },
      {
        id: "window-world",
        category: "culture",
        image: "assets/photos/sz-spot-windowworld.jpg",
        name: "世界之窗",
        chineseName: "经典主题地标",
        nickname: "一步跨进微缩世界",
        summary:
          "1994年开园至今的深圳经典记忆，108米高埃菲尔铁塔与百余座世界微缩奇观见证了特区拥抱世界的好奇心。",
        highlights: ["108米埃菲尔铁塔夜景", "夜间灯光焰火秀", "地铁口卢浮宫玻璃金字塔"],
        howToVisit: {
          metro: "世界之窗站（1号线或2号线，J口出即见金字塔）",
          bestTime: "15:00 – 21:30 避开正午暴晒兼赏夜场灯光",
          duration: "3 – 4 小时",
          ticketTip: "若主要看夜景与演出可买更划算的夜场票。",
          nearbyFood: "一站地铁直达欢乐海岸，临湖吃海鲜、逛大疆旗舰店。",
          insiderTip: "地铁J口外的玻璃金字塔与埃菲尔铁塔同框，不入园也能拍出标志性打卡照。"
        }
      },
      {
        id: "dameisha",
        category: "coast",
        image: "assets/photos/sz-spot-dameisha.jpg",
        name: "大梅沙海滨公园 · 盐田海岸",
        chineseName: "地铁直达的太平洋金沙",
        nickname: "山海栈道 · 碧海金沙",
        summary:
          "东临大鹏湾、背依青翠梧桐余脉的金色沙滩，串联起19.5公里长的盐田海滨栈道，听浪看山。",
        highlights: ["地铁8号线直达沙滩", "海滨栈道观海听涛", "盐田海鲜一条街"],
        howToVisit: {
          metro: "大梅沙站（地铁8号线A/B口，出站即见沙滩）",
          bestTime: "清晨 08:00 – 11:00 或晴朗工作日",
          duration: "半天",
          ticketTip: "免费入园（夏秋旺季节假日通常需提前免费线上预约）。",
          nearbyFood: "乘车10分钟到盐田海鲜街，现捞现蒸生猛海鲜。",
          insiderTip: "地铁8号线二期开通后，大梅沙成为全国最容易“坐地铁直达看海”的沙滩之一。"
        }
      },
      {
        id: "nantou",
        category: "culture",
        image: "assets/photos/sz-spot-nantou.jpg",
        name: "南头古城",
        chineseName: "1700年深港历史之根",
        nickname: "古城新韵 · 设计师巷弄",
        summary:
          "谁说深圳只有40年？这里曾是1700年前的东官郡治所在。如今明代城门内汇聚了微型博物馆、设计买手店与精品咖啡。",
        highlights: ["明代南城门遗址", "独立设计与微博物馆", "灯笼古巷夜游"],
        howToVisit: {
          metro: "南头古城站（地铁12号线C口）",
          bestTime: "15:30 – 21:00",
          duration: "1.5 – 2.5 小时",
          ticketTip: "街区及内设小型展览馆均免费开放。",
          nearbyFood: "巷子里遍布精品手冲咖啡、顺德双皮奶与潮汕夜宵小吃。",
          insiderTip: "别错过藏在极简设计师店铺后面的新安县衙与东莞会馆历史遗迹。"
        }
      },
      {
        id: "seaworld",
        category: "coast",
        image: "assets/photos/sz-spot-seaworld.jpg",
        name: "蛇口海上世界",
        chineseName: "邮轮、艺术与改革起点",
        nickname: "明华轮 · 滨海艺术中心",
        summary:
          "以邓小平1984年题词的“明华轮”邮轮为中心，环绕着音乐水舞广场、世界美食餐厅与海上世界文化艺术中心。",
        highlights: ["明华轮灯火夜景", "海上世界文化艺术中心", "袁庚与蛇口改革记忆"],
        howToVisit: {
          metro: "海上世界站（2号线或12号线A口）",
          bestTime: "17:30 – 22:00 看音乐喷泉与海滨晚餐",
          duration: "2 – 3 小时",
          ticketTip: "广场免费；文化艺术中心常设高品质设计展与免费观海天台。",
          nearbyFood: "从沙井烤生蚝、盐田海鲜到各国餐吧应有尽有。",
          insiderTip: "从明华轮南走5分钟登上文化艺术中心屋顶花园，隔海远眺香港元朗山海风光，格外宁静。"
        }
      }
    ],
    foods: [
      {
        id: "coconut-chicken",
        category: "signature",
        image: "assets/photos/sz-food-coconut.jpg",
        name: "椰子鸡火锅",
        chineseName: "深圳第一名菜 · 清甜鲜嫩",
        cantoneseHint: "鹏城原创头牌",
        tagline: "纯正青椰汁不加一滴水煮沸，五分钟烫出鲜甜滑嫩的文昌鸡。",
        description:
          "诞生并风靡于深圳的特色火锅——纯天然椰青水搭配新鲜椰肉作汤底，清甜解腻，几乎是每一位来深朋友必打卡的“城市味道”。",
        origin:
          "21世纪初创于深圳，巧妙融合海南椰汁文昌鸡与粤式打边炉文化，成为深圳最响亮的本地美食名片。",
        signatures: ["纯正青椰水汤底", "皮脆肉嫩海南文昌鸡", "沙姜酱油配小青橘蘸料", "绝配腊味煲仔饭"],
        howToEat:
          "鸡肉下锅煮沸5分钟先喝一碗清甜热椰汤！蘸碟里放入沙姜蓉、小米辣，再挤两颗绿油油的小青橘，鲜香瞬间提亮。",
        whereToTry: "润园四季（深圳多商圈门店）、同仁四季或同仁椰子鸡。",
        bestTime: "午市或晚市 · 人均 ¥95 – ¥140"
      },
      {
        id: "shajing-oyster",
        category: "seafood",
        image: "assets/photos/sz-food-oyster.jpg",
        name: "沙井生蚝",
        chineseName: "千年珠江口非遗美味",
        cantoneseHint: "宝安沙井特产",
        tagline: "肥美乳白的珠江口生蚝，蒜蓉炭烤或原只清蒸都鲜甜无渣。",
        description:
          "深圳西部宝安沙井早在宋代便有养蚝记载，咸淡水交汇处养出的生蚝肉质饱满爽脆、奶香浓郁。",
        origin:
          "深圳历史最悠久的地理标志风味，一锅热气腾腾的蚝烙或蒜蓉炭烤生蚝，是鹏城夜宵的快乐源泉。",
        signatures: ["蒜蓉炭烤沙井生蚝", "姜葱原只清蒸蚝", "香脆潮汕蚝烙", "金黄晒制沙井蚝豉"],
        howToEat:
          "先吃清蒸尝原汁清甜，再来一盘炭火滋滋作响的金蒜烤生蚝，配冰饮无比惬意。",
        whereToTry: "宝安沙井老街蚝馆、福田及蛇口人气海鲜大排档。",
        bestTime: "秋末至翌年春最肥美 · 人均 ¥60 – ¥110"
      },
      {
        id: "guangming-squab",
        category: "signature",
        image: "assets/photos/sz-food-pigeon.jpg",
        name: "光明乳鸽",
        chineseName: "“光明三宝”之首",
        cantoneseHint: "皮脆如纸 · 撕开爆汁",
        tagline: "卤水浸煮后油炸出玻璃般酥脆外皮，撕开瞬间肉汁四溢。",
        description:
          "与甜玉米、晨光牛初乳并称“光明三宝”，许多珠三角食客周末专门驱车去光明区只为啃一只热乎乎的乳鸽。",
        origin:
          "经数十年老卤水浸入骨香，风干上皮水后滚油炸至枣红发亮，外酥里嫩名震广东。",
        signatures: ["玻璃脆皮", "五香老卤多汁鸽肉", "爽甜光明水煮甜玉米", "椒盐蘸碟"],
        howToEat:
          "戴上一次性手套直接上手撕着吃才过瘾，用筷子夹反而会错失锁在肉里的鲜汁！",
        whereToTry: "光明招待所（总店）及市内各正宗分店。",
        bestTime: "午市或周末光明半日游 · 每只 ¥45 – ¥65"
      },
      {
        id: "chaoshan-beef",
        category: "seafood",
        image: "assets/photos/sz-food-beef.jpg",
        name: "潮汕鲜牛肉火锅",
        chineseName: "8秒涮出鲜甜 · 鹏城夜宵王",
        cantoneseHint: "明档现切不隔夜",
        tagline: "牛骨萝卜清汤沸腾，明档现切吊龙、匙仁入锅涮8秒即食。",
        description:
          "得益于在深打拼的庞大潮汕乡亲，深圳几乎每个社区都有正宗明档现切牛肉店，讲究“鲜肉不上冰”。",
        origin:
          "潮汕师傅把精准到部位的屠宰与现切手艺带到深圳，造就了全城深夜排长队的火锅盛况。",
        signatures: ["吊龙伴（鲜嫩带油花）", "雪花匙仁", "手打弹牙牛筋丸", "醇香沙茶酱"],
        howToEat:
          "漏勺盛肉入清汤上下三起三落，默数8–10秒微带粉嫩即捞出，蘸沙茶酱配一碟湿炒牛河。",
        whereToTry: "八合里海记及福田、罗湖各街区潮汕牛肉老店。",
        bestTime: "晚餐与深夜宵夜 · 人均 ¥90 – ¥130"
      },
      {
        id: "yantian-seafood",
        category: "seafood",
        image: "assets/photos/sz-food-seafood.jpg",
        name: "盐田海鲜",
        chineseName: "渔港现捞现蒸",
        cantoneseHint: "大梅沙旁渔港美味",
        tagline: "海鲜池就在海湾旁，椒盐濑尿虾、海胆蒸蛋、清蒸石斑鲜掉眉毛。",
        description:
          "在盐田海鲜街临海选好活蹦乱跳的渔获，十多分钟后便化作一桌原汁原味的粤东海鲜盛宴。",
        origin:
          "深圳东部天然渔港转型而成的美食长廊，吹着大鹏湾海风吃海鲜尤为畅快。",
        signatures: ["椒盐膏蟹与濑尿虾", "嫩滑海胆蒸蛋", "豉油清蒸海石斑", "蒜蓉粉丝蒸扇贝"],
        howToEat:
          "逛完大梅沙海滨栈道顺路来吃日落海鲜，配冰镇青椰或精酿啤酒最惬意。",
        whereToTry: "盐田海鲜一条街（地铁8号线盐田路 / 海山站附近）。",
        bestTime: "傍晚海景晚餐 · 人均 ¥120 – ¥200"
      },
      {
        id: "sz-coffee",
        category: "cafe",
        image: "assets/photos/sz-food-coffee.jpg",
        name: "鹏城咖啡与新茶饮",
        chineseName: "中国最年轻的咖啡茶饮实验室",
        cantoneseHint: "喜茶 & 奈雪发源地",
        tagline: "南头古城院落手冲、蛇口海景咖啡馆，以及走出深圳的新茶饮文化。",
        description:
          "深圳人均独立咖啡馆密度居全国前列，同时也是喜茶、奈雪的茶等中国新茶饮品牌的腾飞之地。",
        origin:
          "年轻设计师与程序员云集的活力街区，让一杯冰美式或果茶成为深圳人日常创意的催化剂。",
        signatures: ["单一产地手冲黑咖", "南头古城庭院特调", "岭南鲜果芝士茶", "华侨城创意园烘培坊"],
        howToEat:
          "午后钻进华侨城创意园或南头古城树荫下的独立咖啡馆，看书或放空半小时。",
        whereToTry: "南头古城、华侨城创意园（OCT-LOFT）、蛇口海上世界。",
        bestTime: "13:30 – 17:30 午后充电 · 人均 ¥28 – ¥48"
      }
    ],
    businessCards: [
      {
        id: "sz-speed",
        accent: "amber",
        icon: "bolt",
        chineseBadge: "深圳速度",
        title: "深圳速度",
        subtitle: "三天一层楼的特区奇迹",
        description:
          "上世纪80年代建造53层国贸大厦创下“三天一层楼”纪录，与“时间就是金钱，效率就是生命”一起铸就了全国闻名的深圳速度。",
        story:
          "正是这股敢为人先的干劲，在短短四十多年里把边陲渔村变成千万级人口的国际化大都市。",
        bestSeason: "全年可参观罗湖国贸大厦与改革开放展览馆",
        experienceTip: "走进深圳改革开放展览馆，对比1980年与今日巨幅航拍照片，震撼感扑面而来。"
      },
      {
        id: "huaqiangbei",
        accent: "cyan",
        icon: "chip",
        chineseBadge: "华强北",
        title: "华强北“中国电子第一街”",
        subtitle: "全球硬件创业者的圣地",
        description:
          "在华强北一条街上，工程师一个下午就能配齐芯片、传感器、屏幕与主板，把脑海中的硬件创意变成现实。",
        story:
          "这里曾见证早期无人机与智能硬件的萌芽，如今更汇聚了AI机器人展厅、潮玩数码与芯片交易中心。",
        bestSeason: "工作日下午（11:00 – 18:00）市场最热闹",
        experienceTip: "乘地铁2/7号线到“华强北站”，走进赛格广场或华强电子世界感受硬件天堂。"
      },
      {
        id: "park-city",
        accent: "mint",
        icon: "leaf",
        chineseBadge: "千园之城",
        title: "千园之城",
        subtitle: "一半山水一半城",
        description:
          "深圳建有1300多座公园和超3400公里绿道——从CBD旁的红树林湿地到梧桐山林径，推窗见绿、出门进园。",
        story:
          "在高速发展的同时严守生态保护线，造就了繁华摩天楼下黑脸琵鹭翩翩起舞的罕见画卷。",
        bestSeason: "10月 – 次年4月（晴朗舒适 18–26°C）",
        experienceTip: "傍晚沿着深圳湾公园从人才公园走到红树林，感受“城市就在公园里”。"
      },
      {
        id: "migrant-warmth",
        accent: "blue",
        icon: "spark",
        chineseBadge: "来了就是深圳人",
        title: "开放包容的移民城市",
        subtitle: "“来了就是深圳人”",
        description:
          "几乎每位深圳人都是从五湖四海奔赴梦想而来，造就了不问出身、崇尚实干、平等真诚的独特氛围。",
        story:
          "普通话通行全城，新朋友见面聊的是创意与未来，让人第一天抵达就毫无隔阂。",
        bestSeason: "四季皆宜",
        experienceTip: "在华侨城创意园或南山咖啡馆与身边的年轻人聊聊，每个人都有精彩的故事。"
      },
      {
        id: "design-city",
        accent: "cyan",
        icon: "cube",
        chineseBadge: "设计之都",
        title: "联合国“设计之都”",
        subtitle: "工业设计 · 创意园区",
        description:
          "2008年获评中国首个联合国教科文组织“设计之都”，汇聚普利兹克奖级建筑地标与旧厂房改造的华侨城创意园。",
        story:
          "80年代的旧电子厂房变身为美术馆、黑胶店、独立书店与双年展空间，充满先锋美感。",
        bestSeason: "周末午后逛 OCT-LOFT 与海上世界文化艺术中心",
        experienceTip: "地铁1号线“侨城东站”下车，在华侨城创意园榕树荫下慢逛两小时。"
      },
      {
        id: "gba-twin",
        accent: "amber",
        icon: "rail",
        chineseBadge: "湾区引擎",
        title: "大湾区双核引擎",
        subtitle: "14分钟高铁直达香港",
        description:
          "北接千年商都广州（约30分钟高铁），南连香港西九龙（福田站出发仅14分钟），处于粤港澳大湾区最活跃的核心廊道。",
        story:
          "亚洲最大的地下高铁站福田站将深港穗紧密织成一小时生活圈，商旅出行高效无比。",
        bestSeason: "全年高铁无缝串联",
        experienceTip: "非常推荐把“千年广州”与“未来深圳”安排在同一次旅程中，感受岭南一体两面的震撼。"
      }
    ],
    itineraries: {
      "1day": {
        title: "深圳1日高能精华游",
        subtitle: "从莲花山仰望邓小平铜像、逛华强北吃椰子鸡，一路走到深圳湾日落与福田灯光秀。",
        items: [
          {
            time: "09:00",
            period: "清晨",
            phase: "morning",
            shortLabel: "莲花山",
            landmarkType: "mountain",
            title: "莲花山公园 · 邓小平铜像",
            desc: "沿林荫道登顶山顶广场，在邓小平铜像前俯瞰福田中心区壮阔楼宇。",
            transit: "3/4号线 少年宫站 F1口"
          },
          {
            time: "11:30",
            period: "午间",
            phase: "midday",
            shortLabel: "华强北与椰子鸡",
            landmarkType: "tech",
            title: "华强北电子街 & 清甜椰子鸡火锅",
            desc: "探秘“中国电子第一街”赛格大厦，中午叹一锅原汁椰子鸡。",
            transit: "2/7号线 华强北站"
          },
          {
            time: "14:30",
            period: "下午",
            phase: "afternoon",
            shortLabel: "南头与南山科创",
            landmarkType: "campus",
            title: "南头古城 & 南山腾讯大疆科创走廊",
            desc: "在1700年历史的南头古城喝咖啡，顺道打卡腾讯滨海大厦等科创地标。",
            transit: "12号线南头古城 / 2号线后海"
          },
          {
            time: "17:30",
            period: "日落",
            phase: "sunset",
            shortLabel: "深圳湾日落",
            landmarkType: "bay",
            title: "深圳湾公园 & 人才公园海滨日落",
            desc: "沿着海滨散步看“春笋”大厦与金色海湾交相辉映。",
            transit: "2/11号线后海 / 9号线深圳湾公园"
          },
          {
            time: "19:30",
            period: "入夜",
            phase: "night",
            shortLabel: "平安云端与灯光秀",
            landmarkType: "tower",
            title: "平安金融中心116层 & 市民中心灯光秀",
            desc: "登547米云际观光层，或仰望福田40多栋摩天楼同步上演的灯光秀。",
            transit: "1/3号线 购物公园 / 市民中心"
          }
        ]
      },
      "2day": {
        title: "深圳2日名企与山海之旅",
        subtitle: "深度串联改革开放展览馆、华为/腾讯外观、蛇口海上世界与大梅沙碧海金沙。",
        items: [
          {
            time: "第1天 · 上",
            period: "改革记忆",
            phase: "morning",
            shortLabel: "莲花山与展馆",
            landmarkType: "mountain",
            title: "莲花山公园 + 深圳改革开放展览馆",
            desc: "登顶邓小平铜像广场，随后在市民中心读懂深圳40余年城市巨变。",
            transit: "3/4号线 少年宫 → 市民中心"
          },
          {
            time: "第1天 · 下",
            period: "南山海湾",
            phase: "sunset",
            shortLabel: "腾讯与人才公园",
            landmarkType: "bay",
            title: "南头古城、腾讯滨海大厦 & 人才公园",
            desc: "逛古城设计小店，打卡腾讯双塔空中连廊，在海风中欣赏深圳湾日落。",
            transit: "12号线 → 2/11号线后海"
          },
          {
            time: "第1天 · 晚",
            period: "福田夜色",
            phase: "night",
            shortLabel: "平安116与牛肉火锅",
            landmarkType: "tower",
            title: "平安金融中心116层 & 潮汕牛肉火锅",
            desc: "在云端俯瞰华灯初上的鹏城，下楼吃一顿8秒鲜嫩潮汕牛肉火锅。",
            transit: "1/3号线 购物公园站"
          },
          {
            time: "第2天 · 上",
            period: "蛇口起源",
            phase: "midday",
            shortLabel: "海上世界与袁庚像",
            landmarkType: "ship",
            title: "蛇口海上世界、袁庚塑像 & 艺术中心",
            desc: "重温“时间就是金钱”的改革发源地，打卡明华轮与看海天台。",
            transit: "2/12号线 海上世界站"
          },
          {
            time: "第2天 · 下",
            period: "东部山海",
            phase: "afternoon",
            shortLabel: "大梅沙与盐田",
            landmarkType: "coast",
            title: "大梅沙海滨公园 & 盐田海鲜盛宴",
            desc: "坐地铁8号线直达大梅沙踩沙踏浪，傍晚到盐田海鲜街大快朵颐。",
            transit: "2号线转8号线 大梅沙站"
          }
        ]
      },
      "3day": {
        title: "深圳3日全景深度游",
        subtitle: "加入华为坂田/比亚迪坪山云巴、华侨城创意园、大疆旗舰店与光明乳鸽体验。",
        items: [
          {
            time: "第1天",
            period: "福田核心",
            phase: "morning",
            shortLabel: "福田中轴",
            landmarkType: "mountain",
            title: "莲花山、改革展馆、华强北与平安中心",
            desc: "一天走遍福田精华：伟人铜像、电子第一街、椰子鸡与夜间灯光秀。",
            transit: "地铁2、3、4、7号线"
          },
          {
            time: "第2天 · 上",
            period: "硬核名企",
            phase: "midday",
            shortLabel: "华为 / 比亚迪云巴",
            landmarkType: "tech",
            title: "华为坂田园区或坪山比亚迪“云巴”体验",
            desc: "近距离感受华为坂田科技林荫，或乘坐无人驾驶的比亚迪云巴穿梭坪山。",
            transit: "10号线华为站 / 14号线坪山"
          },
          {
            time: "第2天 · 下",
            period: "创意与影像",
            phase: "sunset",
            shortLabel: "创意园与大疆",
            landmarkType: "campus",
            title: "华侨城创意园、世界之窗 & 大疆旗舰店",
            desc: "在OCT-LOFT逛设计书店，打卡世界之窗金字塔并去欢乐海岸看大疆飞行秀。",
            transit: "1号线侨城东 → 世界之窗"
          },
          {
            time: "第3天 · 上",
            period: "古城与海风",
            phase: "afternoon",
            shortLabel: "南头与蛇口",
            landmarkType: "ship",
            title: "南头古城、沙井生蚝/光明乳鸽 & 蛇口",
            desc: "品尝深圳本土三大名味，串联古城与蛇口海滨艺术风光。",
            transit: "12号线 南头 → 海上世界"
          },
          {
            time: "第3天 · 下",
            period: "太平洋畔",
            phase: "night",
            shortLabel: "大梅沙与盐田",
            landmarkType: "coast",
            title: "大梅沙海滨栈道 & 盐田渔港海鲜",
            desc: "沿着东部海滨栈道听涛吹风，用一桌鲜甜盐田海鲜完美收官。",
            transit: "8号线 大梅沙 / 盐田路"
          }
        ]
      }
    },
    practicalTips: [
      {
        icon: "metro",
        title: "智慧地铁直达山海",
        desc: "深圳多条全自动无人驾驶地铁（如12号线、14号线及直达海滩的8号线）极度便捷，使用支付宝/微信乘车码即可刷码进站。"
      },
      {
        icon: "season",
        title: "最佳旅行季节",
        desc: "10月至次年4月晴朗干爽（18–26°C），最适合爬山与海边漫步；夏季阳光充沛热力十足，注意防晒带晴雨伞，白日可逛展馆或商城。"
      },
      {
        icon: "pay",
        title: "全城无现金出行",
        desc: "从海边椰子到共享单车，移动支付覆盖率近乎100%；推荐使用高德地图或苹果地图精准查询地铁出口。"
      },
      {
        icon: "comfort",
        title: "灯光秀与预约贴士",
        desc: "福田灯光秀通常于周五、周六及法定节假日夜间亮灯（视天气调整）；深圳改革开放展览馆建议提前在线免费预约。"
      }
    ],
    phrases: [
      {
        chinese: "搞钱！",
        pinyin: "Gǎo qián!",
        approx: "搞钱！",
        meaning: "专心奋斗干事业",
        usage: "深圳最出圈的幽默热词，代表不内耗、务实拼搏的城市干劲。"
      },
      {
        chinese: "来了就是深圳人",
        pinyin: "Lái le jiù shì Shēnzhèn rén",
        approx: "来了就是深圳人",
        meaning: "无论来自何方，这里都是你的主场",
        usage: "印在深圳街头最温暖、最深入人心的城市欢迎语。"
      },
      {
        chinese: "深圳速度",
        pinyin: "Shēnzhèn sùdù",
        approx: "深圳速度",
        meaning: "高效敢闯、日新月异",
        usage: "每当城市建设、科技创新令人惊叹时就会脱口而出的赞叹。"
      },
      {
        chinese: "去吃椰子鸡",
        pinyin: "Qù chī yēzi jī",
        approx: "去吃椰子鸡",
        meaning: "走，打卡深圳招牌美味！",
        usage: "来深圳待客聚餐的头号提案，清甜不腻人人都爱。"
      }
    ],
    footer: {
      closingChinese: "来了就是深圳人",
      closingEnglish: "欢迎来到深圳——山海与未来在此相遇。",
      tagline: "致敬深圳特区精神、全球科技名企、邓小平与开拓者足迹、千园山海与多元美食。",
      quickNavTitle: "快速导航",
      backToMap: "← 中国地图",
      exploreGuangzhou: "探索广州 →",
      note: "海湾科创配色：深湾午夜蓝 · 电光青蓝 · 创新蓝 · 晨曦金。真实照片源自 Wikimedia Commons 开放共享图库。",
      backToTop: "↑ 返回顶部"
    }
  }
};
