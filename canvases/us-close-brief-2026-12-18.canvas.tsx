import React from "react";

const reportDate = "2026-12-18";
const publishedAt =
  "香港時間 2026-12-21 09:00（週一更新；最新交易日為美股 12/18 收市）";

const disclaimer =
  "免責聲明：以上內容僅供教育及資訊參考，並不構成任何投資建議、招攬、要約或買賣任何金融產品的推薦。市場有風險，投資可升可跌，過往表現不代表未來回報。請按自身風險承受能力、投資目標及財務狀況獨立判斷，必要時諮詢持牌專業人士。";

const sources = [
  {
    name: "CNBC - Stock market news for Dec. 18, 2026",
    url: "https://www.cnbc.com/2026/12/17/stock-market-today-live-updates.html",
  },
  {
    name: "AP News - How major US stock indexes fared Friday 12/18/2026",
    url: "https://apnews.com/article/wall-street-stocks-dow-nasdaq-d4b680a5fa081093dd08a4b022ae55ac",
  },
  {
    name: "AP News - US stocks rally to best 3-day stretch since April 2025",
    url: "https://apnews.com/article/stocks-markets-rates-oil-nvidia-a75a8821396d828af35003cb0aafb3b7",
  },
  {
    name: "Reuters/Investing.com - Stocks close higher for third day but Micron weighs",
    url: "https://www.investing.com/news/stock-market-news/equities-climb-in-broad-rally-but-micron-warning-weighs-on-semis-5095535",
  },
  {
    name: "StreetInsider/Reuters - Stocks close higher for third day",
    url: "https://www.streetinsider.com/Reuters/Stocks+close+higher+for+third+day+but+Micron+weighs+on+chip+rally/27495926.html",
  },
  {
    name: "CNBC - Treasury yields extend 3-day rise",
    url: "https://www.cnbc.com/2026/12/18/treasury-yields-bonds-fed.html",
  },
  {
    name: "Yahoo Finance - Weekly Bond Spread",
    url: "https://finance.yahoo.com/markets/articles/weekly-bond-spread-ai-rebound-001836444.html",
  },
  {
    name: "Ringside - Post-Bell December 18 sector table",
    url: "https://buttondown.com/Ringside/archive/ringside-post-bell-december-18/",
  },
  {
    name: "Binance Vision data API klines",
    url: "https://data-api.binance.vision/",
  },
];

const keyPoints = [
  "美股星期五連升第三日：S&P 500 +1.46% 收 7,301.33，Nasdaq +1.92% 收 24,888.18，Dow +600.84 點（+1.23%）收 49,574.63；AP / Reuters / CNBC 均指這是 2025 年 4 月以來最強三日反彈之一。",
  "今次不是單日爆升，而是由超賣回補延伸成全市場反彈：Reuters 指全部 11 個 S&P 500 sector 上升，consumer discretionary 受 Carnival +6.5% 帶動走強，technology 仍有 Microsoft / Apple 支持。",
  "半導體由『主引擎』變成『拖慢器』：SOXX -0.03%、SMH +0.50%，Micron -6.22% 因 export controls、中國需求和 data-center regulation 風險壓住 chip rally；但 NVDA 仍 +2.50%。",
  "宏觀仍不完全配合：CNBC 指 10Y 升至 4.985%、2Y 4.82%、30Y 5.375%；Yahoo / CME FedWatch 口徑仍見 January 25bp hike odds 約 83%，即股市反彈不是因為利率放鬆。",
  "美元和油價口徑有時間差：DXY 來源介乎 106.29-106.45；WTI 約 $81、Brent 介乎 $88-$90。強美元令黃金回落，10Y 逼近 5% 仍是 growth valuation 壓力位。",
  "Crypto 用 Binance Vision 2026-12-18 21:00 UTC（4:00pm ET）計：BTC $45,649.21（24h -1.07%）、ETH $1,498.22（+0.47%）、SOL $57.33（-1.24%）；比起 Nasdaq，crypto 未全面跟升。",
];

const indexRows = [
  {
    asset: "Dow Jones",
    close: "49,574.63",
    change: "+600.84 / +1.23%",
    read: "連升第三日，三日累升超過 1,800 點；仍未重返 50,000，但 cyclical bid 明顯比週初健康。",
    source: "CNBC / AP / Reuters / Yahoo chart",
  },
  {
    asset: "S&P 500",
    close: "7,301.33",
    change: "+104.73 / +1.46%",
    read: "收近全日高位 7,317，三日 +5.9%；由週中險守全年升幅，快速回到離高位約 6.6% 位置。",
    source: "CNBC / AP / Reuters / Yahoo chart",
  },
  {
    asset: "Nasdaq Composite",
    close: "24,888.18",
    change: "+468.00 / +1.92%",
    read: "科技繼續領先，三日 +7.7%；但仍約較紀錄高位低 10%，即仍處 correction 邊緣。",
    source: "CNBC / AP / Reuters / Yahoo chart",
  },
  {
    asset: "Russell 2000",
    close: "2,687.17",
    change: "+19.31 / +0.72%",
    read: "小型股有跟升但弱過大型科技；若之後能企穩 2,700，升市廣度先算真正改善。",
    source: "Yahoo chart / market data recap",
  },
  {
    asset: "VIX",
    close: "17.39",
    change: "-2.99 / -14.67%",
    read: "恐慌指數跌穿 20，hedging demand 明顯退潮；但急跌後若回上 20，要防反彈變成短線擠倉。",
    source: "Yahoo chart / Cboe market data recap",
  },
];

const marketReasons = [
  "Oversold bounce 變成三日 follow-through：Reuters 引述 Wedbush 指不少非 AI 股票早前被沽到太殘，tax-loss selling 放慢亦幫到年底反彈。",
  "科技仍是主線，但 leadership 比前一日更闊：Microsoft +2.95%、Apple +2.75%、Tesla +4.60%，cybersecurity ETF IHAK +5%；同時全部 11 個 sector 上升。",
  "Micron 給市場一個現實測試：雖然 Q1 revenue beat、AI memory demand 仍強，但公司提到 export controls、中國需求和 data-center regulation 壓力，股價 -6.22%。",
  "半導體短線升太急後需要消化：Reuters 指 Philadelphia semiconductor index 前兩日累升 15.2%，是 2002 年以來最大兩日升幅；星期五只微升，說明追高買盤放慢。",
  "債息未幫手：10Y 接近 5%、2Y 升到 4.82%，FedWatch 仍押 January hike 約 83%；所以今次升市更似風險胃納回補，而不是政策轉鴿。",
  "美元仍強、黃金受壓：DXY 第八週上升，金價跌約 1%-1.6%；如果美元繼續強，會限制 commodity、crypto 和跨國 mega-cap 估值修復。",
];

const sectorRows = [
  [
    "Communication Services / XLC",
    "+2.58%",
    "最強",
    "GOOGL +0.92%、META +1.23%，加上平台股 beta 回補；Ringside / Yahoo chart 均顯示 XLC 領先。",
  ],
  [
    "Energy / XLE",
    "+2.32%",
    "強",
    "油價仍在 $81 / Brent 約 $90 附近，地緣風險和週內油價反彈支撐能源股。",
  ],
  [
    "Consumer Discretionary / XLY",
    "+2.00%",
    "強",
    "Reuters 指 discretionary 是主要升幅來源之一；Carnival +6.5%，Tesla +4.60%。",
  ],
  [
    "Technology / XLK",
    "+1.69%",
    "偏強",
    "Microsoft / Apple 支撐 XLK；但 Micron 拖累 semis，令 tech 升幅較 12/17 溫和。",
  ],
  [
    "Industrials / XLI",
    "+1.43%",
    "偏強",
    "經濟敏感股跟隨 risk-on；若下週 housing / manufacturing 數據再弱，升勢或受考驗。",
  ],
  [
    "Consumer Staples / XLP",
    "+1.27%",
    "中性偏好",
    "防守板塊都有升，反映反彈不止 mega-cap；但跑輸 growth beta。",
  ],
  [
    "Financials / XLF",
    "+1.22%",
    "中性偏好",
    "短端收益率升對銀行息差有想像，但 yield curve 偏平仍是限制。",
  ],
  [
    "Materials / XLB",
    "+1.01%",
    "中性",
    "跟隨 broad rally；美元強勢仍限制 commodity-linked names。",
  ],
  [
    "Utilities / XLU",
    "+0.59%",
    "中性",
    "高息板塊仍能微升，但 10Y 接近 5% 對估值不友善。",
  ],
  [
    "Real Estate / XLRE",
    "+0.20%",
    "弱",
    "10Y 近 5% 繼續壓住 REITs / 地產，屬全日較弱一環。",
  ],
  [
    "Health Care / XLV",
    "+0.13%",
    "弱",
    "避險板塊只小升，資金偏向 cyclicals 和 growth。",
  ],
  [
    "Semiconductors / SOXX",
    "-0.03%",
    "分歧",
    "Micron -6.22% 抵銷 NVDA / AMD 升幅；SMH +0.50%，反映 chip rally 需要消化。",
  ],
];

const macroRows = [
  [
    "Fed / FedWatch",
    "Yahoo Finance / CME FedWatch 口徑：January 25bp hike odds 約 83%，市場仍完全 price 2027 年中前約兩次加息。",
    "股市反彈不是因為 Fed 放鬆；如果下週 PCE 熱過預期，估值修復會被重新測試。",
  ],
  [
    "美債",
    "CNBC：2Y 4.82%（約 +3bp）、10Y 4.985%（約 +1bp）、30Y 5.375%（約 +1bp）；Yahoo weekly table 指 10Y 全週 +10bp。",
    "10Y 接近 5% 是 growth / AI valuation 的天花板；股票能否繼續升，要看債息會否停一停。",
  ],
  [
    "美元",
    "Reuters late snapshot / Yahoo chart / Velox 口徑介乎 DXY 106.29-106.45，日內約 +0.23% 至 +0.38%，連續第八週上升。",
    "美元仍強代表金融條件未真正放鬆；對黃金、crypto、海外收入 mega-cap 都有壓力。",
  ],
  [
    "黃金",
    "Yahoo GC=F close $3,677.90（-1.52%）；Reuters late spot gold 約 $3,656.01（-1.05%）；CEO Economy futures $3,673.60（-1.63%）。",
    "強美元 + 高收益率令避險金屬回吐；金價未有跟股票 risk-on 同步受惠。",
  ],
  [
    "原油",
    "Yahoo futures：WTI $81.25（-0.32%）、Brent $90.02（+0.40%）；其他即時源對 Brent/WTI 有 $1-$2 差異，本文標示為時間點差異。",
    "油價仍高，能源股受惠；但油價高亦會推高通脹預期，令 Fed 更難轉鴿。",
  ],
  [
    "經濟數據背景",
    "CNBC 提醒投資者仍在消化本週進口價 +0.8% 與下週 PCE 預期 +0.3% m/m；12/17 初領失業救濟 181K 顯示勞工市場仍緊。",
    "短線升市如果碰上硬數據偏熱，市場可能由追風險轉回擔心加息。",
  ],
  [
    "資金流 / ETF",
    "Reuters/LSEG 週內資料：US equity funds -$8.1bn，但 tech funds +$8.39bn、small-cap +$2.63bn；日內全部 sector 上升。",
    "資金不是無差別流入，而是從防守/現金慢慢回補高 beta；週末前仍要留意 rebalance 與稅損賣盤變化。",
  ],
  [
    "下週焦點",
    "下週重點是 PCE inflation、耐用品 / 新屋銷售、聖誕假期前流動性，以及 Micron 弱勢會否傳染 semis。",
    "假期前成交和流動性會薄，單日波動可被放大；不宜只看一日升跌下結論。",
  ],
];

const cryptoRows = [
  [
    "BTC",
    "$45,649.21",
    "-1.07%",
    "跌穿前一日 $46k，但守住 $45k；相對 Nasdaq 升勢偏弱，代表 crypto risk appetite 未完全同步。",
  ],
  [
    "ETH",
    "$1,498.22",
    "+0.47%",
    "小幅跑贏 BTC，接近 $1,500；但升幅遠不及股票高 beta，仍要看能否企穩。",
  ],
  [
    "SOL",
    "$57.33",
    "-1.24%",
    "未能重奪 $58-$60，短線仍偏震盪；若 BTC 守不住 $45k，SOL beta 會更脆弱。",
  ],
];

const stockRows = [
  [
    "NVDA",
    "$141.22 / +2.50%",
    "早段回吐後收高，延續前一日近 12% 急升後的 follow-through；但 export-control 和 AI spending scrutiny 仍未消失。",
  ],
  [
    "AMD / AVGO",
    "$512.84 +1.12% / $391.05 +0.51%",
    "仍有 AI beta 買盤，但升幅較前一日明顯降溫，反映 chip trade 進入消化期。",
  ],
  [
    "MU",
    "$806.37 / -6.22%",
    "Q1 revenue beat 但指引只略高於預期，並提及 export controls、中國需求和 data-center regulation，成為半導體主要拖累。",
  ],
  [
    "MSFT / AAPL",
    "$452.15 +2.95% / $337.76 +2.75%",
    "大型科技龍頭支持 XLK，市場由單純 Nvidia trade 擴散到 mega-cap quality growth。",
  ],
  [
    "GOOGL / META",
    "$282.49 +0.92% / $712.46 +1.23%",
    "Communication services 領先但兩隻平台股升幅溫和，XLC 亦受其他成分股與 beta 回補推動。",
  ],
  [
    "TSLA",
    "$393.33 / +4.60%",
    "Consumer discretionary 中高 beta 代表，配合 XLY +2.00%；短線對 risk appetite 很敏感。",
  ],
  [
    "ORCL",
    "$120.46 / +0.37%",
    "週內 earnings / AI infrastructure 故事支撐情緒，但星期五升幅有限，市場仍消化 backlog 與 export-rule 影響。",
  ],
  [
    "Cybersecurity basket",
    "IHAK 約 +5%；CRWD / ZS 近 +6%，PANW > +4%",
    "CNBC 指 cybersecurity 是日內大贏家之一，顯示資金在科技內部尋找非半導體延伸主題。",
  ],
  [
    "Carnival / Leisure",
    "CCL 約 +6.5%",
    "Reuters 指 Carnival 季績後大升，帶動 consumer discretionary；反映市場開始買入非 AI 超賣股。",
  ],
];

const newsItems = [
  "S&P 500 / Nasdaq 連升三日：AP / CNBC 指 S&P 三日 +5.9%、Nasdaq 三日 +7.7%，是 2025 年 4 月以來最好三日表現。",
  "Micron 打斷半導體狂熱：公司業績 beat，但 export controls、中國需求與 data-center regulation 令 MU -6.22%，SOXX 近乎持平。",
  "全 11 個 S&P sector 上升：Reuters 指升市不止科技，consumer discretionary 亦強；但高 beta / growth 仍是焦點。",
  "美債收益率繼續上行：CNBC 指 10Y 4.985%、30Y 5.375%，投資者同時消化股市反彈與通脹數據。",
  "美元第八週走強、黃金下跌：Yahoo / Reuters 指 DXY 約 106.3-106.5，spot / futures gold 跌約 1%-1.6%。",
];

const flowRows = [
  "風險胃納回補：全部 11 個 sector 上升，VIX 跌至 17.39，顯示避險倉明顯退潮。",
  "科技擴散但 semis 分歧：XLK +1.69%，但 SOXX -0.03%，即 mega-cap software / platform 比 memory / chip equipment 更穩。",
  "能源有相對支持：XLE +2.32%，因油價仍高和中東風險未退。",
  "小型股跟升有限：Russell +0.72%，弱過 S&P / Nasdaq；若 10Y 接近 5%，小型股融資壓力仍大。",
  "防守板塊跑輸：health care +0.13%、real estate +0.20%，資金偏向 cyclical / growth。",
  "Crypto 未同步追風險：BTC / SOL 24h 下跌，ETH 只小升，反映股票反彈未必等於鏈上 beta 立即回來。",
];

const technicalRows = [
  [
    "S&P 500",
    "7,200 / 7,301 / 7,317-7,400",
    "7,200 是短線支撐；若下週守在 7,300 上方，反彈可信度提高，否則先當 oversold bounce。",
  ],
  [
    "Nasdaq Composite",
    "24,400 / 24,888 / 25,000",
    "25,000 是下一個心理關口；若突破失敗而 semis 轉弱，要防高 beta 回吐。",
  ],
  [
    "Dow",
    "49,000 / 49,575 / 50,000",
    "50,000 是情緒關口；industrial / financial 要接力，Dow 先有機會補升。",
  ],
  [
    "Russell 2000",
    "2,650 / 2,687 / 2,700",
    "2,700 未企穩前，小型股仍只是跟彈；跌穿 2,650 代表升市廣度轉差。",
  ],
  [
    "VIX",
    "17 / 17.39 / 20",
    "跌穿 20 是風險偏好改善；若下週回上 20，科技反彈容易急速降溫。",
  ],
  [
    "10Y",
    "4.90% / 4.985% / 5.00%",
    "5% 是估值壓力位；突破 5% 而 Nasdaq 不跟跌，才算真正 risk appetite 強。",
  ],
  [
    "DXY",
    "106.0 / 106.3-106.5 / 106.65",
    "美元仍接近近期高位；若再破 106.65，黃金與 crypto 會受壓。",
  ],
  [
    "BTC",
    "$45,000 / $45,649 / $46,500",
    "守 $45k 先保住短線底部；重上 $46.5k 才算跟回股票 risk-on。",
  ],
];

const playbookRows = [
  [
    "Semis 消化但大市續升",
    "如果 SOXX / SMH 橫行而 S&P / Nasdaq 仍升，代表資金正由單一 AI trade 擴散，可留意 software、cybersecurity、quality growth。",
  ],
  [
    "Micron 弱勢擴散",
    "若 MU 拖累 NVDA / AMD / AVGO 轉弱，避免追高半導體；等 SOXX 重上 149-150 並放量再考慮。",
  ],
  [
    "10Y 破 5%",
    "若 10Y 升穿 5%，控制高 duration 倉位，特別是未盈利 growth；優先看 cash-flow quality。",
  ],
  [
    "VIX 續跌至 16-17",
    "可逐步由防守轉回風險資產，但假期流動性薄，分注比一次追滿更合理。",
  ],
  [
    "Dollar 繼續強",
    "若 DXY 企穩 106.5 上方，黃金、crypto 和 commodity beta 可能繼續弱過股票。",
  ],
  [
    "下週 PCE 前風險管理",
    "PCE 前避免把短線反彈當成政策轉向；若數據熱，市場可能重新 price 更多加息。",
  ],
];

function Tone({ value }: { value: string }) {
  const trimmed = value.trim();
  const negative = trimmed.startsWith("-");
  const positive = trimmed.startsWith("+");
  return (
    <span className={positive ? "pos" : negative ? "neg" : "neutral"}>
      {value}
    </span>
  );
}

function Section({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="section">
      <div className="sectionTitle">
        <span>{id}</span>
        <h2>{title}</h2>
      </div>
      {children}
    </section>
  );
}

export default function USCloseBrief20261218() {
  return (
    <main className="page">
      <style>{`
        .page {
          width: 1120px;
          margin: 0 auto;
          padding: 34px;
          background: #f6f8fb;
          color: #172033;
          font-family: "Noto Sans TC", "PingFang TC", "Microsoft JhengHei", Arial, sans-serif;
          line-height: 1.48;
        }
        .hero { background: #102a43; color: white; border-radius: 22px; padding: 28px; border: 1px solid #243b53; }
        h1 { margin: 0; font-size: 34px; line-height: 1.08; letter-spacing: -0.02em; }
        .subtitle { margin-top: 10px; font-size: 16px; opacity: 0.92; }
        .meta { margin-top: 12px; font-size: 12px; opacity: 0.78; }
        .keyGrid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; margin-top: 16px; }
        .keyCard { background: white; border: 1px solid #d8e0ea; border-radius: 16px; padding: 14px; }
        .keyCard strong { display: block; color: #0f766e; margin-bottom: 5px; }
        .section { margin-top: 18px; background: white; border: 1px solid #dde5ef; border-radius: 20px; padding: 18px; }
        .sectionTitle { display: flex; align-items: center; gap: 10px; margin-bottom: 12px; }
        .sectionTitle span { background: #0f766e; color: white; border-radius: 999px; min-width: 30px; height: 30px; display: inline-flex; align-items: center; justify-content: center; font-weight: 800; }
        h2 { margin: 0; color: #102a43; font-size: 21px; }
        h3 { margin: 14px 0 8px; color: #0f766e; font-size: 17px; }
        p { margin: 7px 0; }
        ul, ol { margin: 0; padding-left: 19px; }
        li { margin: 6px 0; }
        table { width: 100%; border-collapse: collapse; font-size: 13px; }
        th { text-align: left; background: #eef4f8; color: #334e68; }
        th, td { border-bottom: 1px solid #e5edf4; padding: 9px; vertical-align: top; }
        .grid2 { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }
        .badge { display: inline-block; padding: 3px 8px; border-radius: 999px; background: #e6fffa; color: #0f766e; font-weight: 800; font-size: 12px; }
        .pos { color: #047857; font-weight: 800; }
        .neg { color: #b91c1c; font-weight: 800; }
        .neutral { color: #475569; font-weight: 800; }
        .note { color: #64748b; font-size: 12px; }
        .sourceList { columns: 2; font-size: 12px; }
        a { color: #1d4ed8; text-decoration: none; }
        .disclaimer { margin-top: 12px; padding: 12px; background: #f8fafc; border-radius: 14px; color: #475569; font-size: 12px; }
        @media print { .page { width: auto; padding: 24px; } .section { break-inside: avoid; } }
      `}</style>
      <section className="hero">
        <h1>美股收盤懶人包｜完整版</h1>
        <div className="subtitle">
          {reportDate} 收市｜三日 risk-on 反彈延續，但 Micron 和 10Y 近 5%
          提醒唔好追到盡
        </div>
        <div className="meta">
          {publishedAt}｜報告語言：繁體中文（自然廣東話）｜Crypto：Binance
          Vision 21:00 UTC 1分鐘 close
        </div>
      </section>

      <div className="keyGrid">
        <div className="keyCard">
          <strong>大市</strong>S&P 7,301.33（+1.46%）、Nasdaq
          24,888.18（+1.92%）、Dow 49,574.63（+1.23%）；Russell +0.72%、VIX
          -14.67%。
        </div>
        <div className="keyCard">
          <strong>主因</strong>三日超賣回補變成 broad rally，全部 11 個 sector
          上升；但 Micron -6.22% 令半導體升勢降溫。
        </div>
        <div className="keyCard">
          <strong>留意</strong>S&P 7,300、Nasdaq 25,000、10Y 5%、VIX 20、BTC
          $45k，以及下週 PCE 前假期流動性。
        </div>
      </div>

      <Section id="01" title="30秒重點">
        <ul>
          {keyPoints.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
      </Section>

      <Section id="02" title="大市一眼睇">
        <table>
          <thead>
            <tr>
              <th>資產</th>
              <th>收市</th>
              <th>升跌</th>
              <th>白話解讀</th>
              <th>來源</th>
            </tr>
          </thead>
          <tbody>
            {indexRows.map((row) => (
              <tr key={row.asset}>
                <td>
                  <strong>{row.asset}</strong>
                </td>
                <td>{row.close}</td>
                <td>
                  <Tone value={row.change} />
                </td>
                <td>{row.read}</td>
                <td>{row.source}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Section>

      <Section id="03" title="今日市場升跌原因">
        <ul>
          {marketReasons.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </Section>

      <Section id="04" title="板塊熱度圖與紅綠燈">
        <table>
          <thead>
            <tr>
              <th>板塊 / 口徑</th>
              <th>1日變動</th>
              <th>紅綠燈</th>
              <th>解讀</th>
            </tr>
          </thead>
          <tbody>
            {sectorRows.map(([sector, move, status, read]) => (
              <tr key={sector}>
                <td>
                  <strong>{sector}</strong>
                </td>
                <td>
                  <Tone value={move} />
                </td>
                <td>
                  <span className="badge">{status}</span>
                </td>
                <td>{read}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="note">
          口徑：sector ETF 以 Yahoo chart / SPDR ETF close 與 Ringside post-bell
          table 互相核對；SOXX / SMH 另列作半導體 proxy，不等同 S&P sector
          calculation。三大指數以 AP / Reuters / CNBC / Yahoo 收市口徑為主。
        </p>
      </Section>

      <Section id="05" title="宏觀白話版">
        <table>
          <thead>
            <tr>
              <th>項目</th>
              <th>數字</th>
              <th>點解重要</th>
            </tr>
          </thead>
          <tbody>
            {macroRows.map(([name, value, read]) => (
              <tr key={name}>
                <td>
                  <strong>{name}</strong>
                </td>
                <td>{value}</td>
                <td>{read}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Section>

      <Section id="06" title="BTC / ETH / SOL（Binance 4:00pm ET 附近價格）">
        <table>
          <thead>
            <tr>
              <th>Crypto</th>
              <th>Binance Vision 21:00 UTC close</th>
              <th>24h 變動</th>
              <th>解讀</th>
            </tr>
          </thead>
          <tbody>
            {cryptoRows.map(([name, price, move, read]) => (
              <tr key={name}>
                <td>
                  <strong>{name}</strong>
                </td>
                <td>{price}</td>
                <td>
                  <Tone value={move} />
                </td>
                <td>{read}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="note">
          冬令時間美股 4:00pm ET = 21:00 UTC。使用 Binance Vision public data
          1-minute klines；24h 對比 2026-12-17 21:00 UTC。直接 Binance spot API
          在部分地區可能受限制，因此以 data-api.binance.vision 作可重現 proxy。
        </p>
      </Section>

      <Section id="07" title="重點股票與 AI trade">
        <table>
          <thead>
            <tr>
              <th>股票</th>
              <th>收市 / 變動</th>
              <th>重點</th>
            </tr>
          </thead>
          <tbody>
            {stockRows.map(([name, value, read]) => (
              <tr key={name}>
                <td>
                  <strong>{name}</strong>
                </td>
                <td>{value}</td>
                <td>{read}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Section>

      <Section id="08" title="五大新聞 / 事件焦點">
        <ol>
          {newsItems.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ol>
      </Section>

      <Section id="09" title="資金流向與市場廣度">
        <div className="grid2">
          <div>
            <h3>資金流向</h3>
            <ul>
              {flowRows.slice(0, 3).map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div>
            <h3>廣度</h3>
            <ul>
              {flowRows.slice(3).map((item) => (
                <li key={item}>{item}</li>
              ))}
              <li>
                Reuters 指全部 11 個 S&P sectors 上升；不過 Russell 2000 只
                +0.72%，升市仍未算完全平均。
              </li>
            </ul>
          </div>
        </div>
      </Section>

      <Section id="10" title="技術位與風險位">
        <table>
          <thead>
            <tr>
              <th>標的</th>
              <th>位</th>
              <th>操作含意</th>
            </tr>
          </thead>
          <tbody>
            {technicalRows.map(([name, level, read]) => (
              <tr key={name}>
                <td>
                  <strong>{name}</strong>
                </td>
                <td>{level}</td>
                <td>{read}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Section>

      <Section id="11" title="明日交易計劃 / 觀察清單">
        <table>
          <thead>
            <tr>
              <th>場景</th>
              <th>行動框架</th>
            </tr>
          </thead>
          <tbody>
            {playbookRows.map(([scenario, action]) => (
              <tr key={scenario}>
                <td>
                  <strong>{scenario}</strong>
                </td>
                <td>{action}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Section>

      <Section id="12" title="來源、口徑與免責聲明">
        <p>
          <strong>數據衝突處理：</strong>三大指數 AP / Reuters / Yahoo 一致採
          S&P 500 7,301.33、Dow 49,574.63、Nasdaq 24,888.18；CNBC 尾段文字曾列
          S&P 500 7,301.34，差異屬四捨五入，本文採 7,301.33。Sector ETF 採 Yahoo
          chart close 並以 Ringside post-bell table 交叉核對。DXY
          來源因時間點介乎 106.29-106.45；油價 WTI / Brent 來源亦有 settlement /
          late quote 差異，本文以 Yahoo futures close
          為表格主口徑並標示差異。Crypto 採 Binance Vision 2026-12-18 21:00 UTC
          1m close，24h 變動對比 2026-12-17 21:00
          UTC。無可靠精確數據的項目寫「暫無可靠數據」。
        </p>
        <ul className="sourceList">
          {sources.map((source) => (
            <li key={source.url}>
              <a href={source.url}>{source.name}</a>
            </li>
          ))}
        </ul>
        <p className="disclaimer">{disclaimer}</p>
      </Section>
    </main>
  );
}
