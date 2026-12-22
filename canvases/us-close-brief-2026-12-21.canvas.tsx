import React from "react";

const reportDate = "2026-12-21";
const publishedAt =
  "香港時間 2026-12-22 09:00（週二更新；最新交易日為美股 12/21 收市）";

const disclaimer =
  "免責聲明：以上內容僅供教育及資訊參考，並不構成任何投資建議、招攬、要約或買賣任何金融產品的推薦。市場有風險，投資可升可跌，過往表現不代表未來回報。請按自身風險承受能力、投資目標及財務狀況獨立判斷，必要時諮詢持牌專業人士。";

const sources = [
  {
    name: "CNBC - Stock market news for Dec. 21, 2026",
    url: "https://www.cnbc.com/2026/12/20/stock-market-today-live-updates.html",
  },
  {
    name: "AP News - How major US stock indexes fared Monday 12/21/2026",
    url: "https://apnews.com/article/wall-street-stocks-dow-nasdaq-716b4025c51d5d07e58a6dbe9dd2dd18",
  },
  {
    name: "AP News - US stocks roll to another gain",
    url: "https://apnews.com/article/stocks-markets-oil-rates-trump-b38ea75d49b6660d3d5aabbbf79791b2",
  },
  {
    name: "Reuters/Investing.com - Wall St closes higher for fourth straight day",
    url: "https://www.investing.com/news/stock-market-news/wall-st-futures-edge-up-as-chips-megacaps-fuel-yearend-rally-hopes-5097760",
  },
  {
    name: "StreetInsider/Reuters - Alphabet, Meta climb",
    url: "https://www.streetinsider.com/Reuters/Wall+St+closes+higher+for+fourth+straight+day+as+Alphabet%2C+Meta+climb/27498252.html",
  },
  {
    name: "CNBC - 10-year Treasury yield retakes 5%",
    url: "https://www.cnbc.com/2026/12/21/treasury-yields-holiday-shortened-week.html",
  },
  {
    name: "U.S. Treasury - Daily Treasury Rates 2026 CSV",
    url: "https://home.treasury.gov/resource-center/data-chart-center/interest-rates/daily-treasury-rates.csv/2026/all?_format=csv&field_tdr_date_value=2026&type=daily_treasury_yield_curve",
  },
  {
    name: "Ringside - Post-Bell December 21 sector table",
    url: "https://buttondown.com/Ringside/archive/ringside-post-bell-december-21/",
  },
  {
    name: "MarketIndicators - Sector Performance",
    url: "https://marketindicators.net/sectors",
  },
  {
    name: "Reuters/Investing.com - Oil settles higher",
    url: "https://www.investing.com/news/commodities-news/oil-prices-rise-on-supply-worries-stoked-by-middle-east-attacks-5097399",
  },
  {
    name: "Morningstar/Dow Jones - Comex gold settlement",
    url: "https://www.morningstar.com/news/dow-jones/202612215242/comex-gold-settles-114-lower-at-361730-data-talk",
  },
  {
    name: "Binance Vision data API klines",
    url: "https://data-api.binance.vision/",
  },
];

const keyPoints = [
  "美股星期一連升第四日：S&P 500 +0.66% 收 7,349.16，Nasdaq +0.52% 收 25,017.28，Dow +225.20 點（+0.45%）收 49,799.83；CNBC 指 S&P 500 錄得 2025 年 4 月以來最強四日升浪之一。",
  "升市仍偏向 mega-cap / communication services：Reuters 指 Alphabet +2.7%、Meta +1.4%，帶動 S&P 500 communication services index +1.95%；但半導體偏弱，Philadelphia Semiconductor Index -0.7%。",
  "板塊不是全面 risk-on：Ringside / MarketIndicators 顯示 11 個 SPDR sector ETF 中 6 升 5 跌；XLC +1.09%、XLE +0.83% 領先，XLP -2.11%、XLRE -0.81% 最弱。",
  "債息重新上 5% 是今日最大提醒：美國財政部日線顯示 2Y 4.86%、10Y 5.02%、30Y 5.41%；CNBC 指市場仍約 85% 押 January 25bp hike。",
  "商品走勢分裂：美元指數回落至約 106.14-106.21，但高息環境壓住黃金；WTI Jan $81.94、Brent $90.61 因中東供應風險收高。",
  "Crypto 與股市背馳：Binance Vision 2026-12-21 21:00 UTC（4:00pm ET）BTC $44,727.87（24h -4.06%）、ETH $1,471.45（-4.85%）、SOL $57.06（-4.92%），risk appetite 未流入鏈上 beta。",
];

const indexRows = [
  {
    asset: "Dow Jones",
    close: "49,799.83",
    change: "+225.20 / +0.45%",
    read: "第四日上升，距離 50,000 心理關口只差約 200 點；但升幅弱過 S&P，反映資金仍集中 mega-cap growth。",
    source: "CNBC / AP / Reuters",
  },
  {
    asset: "S&P 500",
    close: "7,349.16",
    change: "+47.83 / +0.66%",
    read: "四連升並收近 7,350，AP 指是自 10 月創紀錄以來最長升浪；但 Reuters 提醒月線仍可能四連跌。",
    source: "CNBC / AP / Reuters",
  },
  {
    asset: "Nasdaq Composite",
    close: "25,017.28",
    change: "+129.10 / +0.52%",
    read: "重上 25,000，但 Reuters 指半導體偏弱抵銷部分 Microsoft / Broadcom / platform stock 貢獻。",
    source: "CNBC / AP / Reuters",
  },
  {
    asset: "Russell 2000",
    close: "2,695.66",
    change: "+8.49 / +0.32%",
    read: "小型股跟升但落後；10Y 重上 5% 令融資成本敏感股未算有力突破 2,700。",
    source: "Ringside / market data recap",
  },
  {
    asset: "VIX",
    close: "17.00",
    change: "-0.39 / -2.24%",
    read: "避險需求繼續退，但 17 附近已不算恐慌；若 PCE 前回上 20，短線反彈會失去保護。",
    source: "Cboe / market data recap",
  },
];

const marketReasons = [
  "四日 year-end rebound 延續：CNBC 指假期縮短週開局由 tech names 支撐，市場開始押 Santa rally；AP 指 renewed strength in AI-linked stocks 令 S&P 距離高位約 6%。",
  "Mega-cap 平台股接力：Reuters 指 Alphabet +2.7%、Meta +1.4%，Microsoft 近 +1.5%，令 communication services / growth trade 支撐大市。",
  "Semis 變成短線剎車：Philadelphia Semiconductor Index -0.7%，SOXX -0.82%；Broadcom +2.4% 抵銷不了 Micron 下跌和 chip-tracking/export-control 風險。",
  "債市不配合股市：10Y 升至 5.02%，2Y 4.86%，意味股市升不是因為 discount rate 下降，而是風險胃納和 short-covering 繼續。",
  "PCE 前市場仍 hawkish：CNBC 指 FedWatch 約 85% 機會 January 加息 25bp，11 月 PCE 週三公布，是反彈下一個壓力測試。",
  "商品提醒通脹尾部風險：Reuters 指中東攻擊令 WTI / Brent 收高；油價高企加上 AI capex demand shock，令 Fed 更難快速轉鴿。",
];

const sectorRows = [
  [
    "Communication Services / XLC",
    "+1.09%",
    "最強",
    "Alphabet / Meta 帶動，Reuters 另指 S&P 500 communication services index +1.95%，成為大市主引擎。",
  ],
  [
    "Energy / XLE",
    "+0.83%",
    "強",
    "WTI / Brent 因中東供應風險上升，能源股受支持；但油價升亦會加大通脹壓力。",
  ],
  [
    "Industrials / XLI",
    "+0.46%",
    "偏強",
    "假期週成交較薄下仍有 cyclical bid，但高息環境令升幅未算爆發。",
  ],
  [
    "Technology / XLK",
    "+0.19%",
    "中性偏好",
    "Microsoft / Broadcom 有承接，但 semis 下跌令 XLK 只是微升。",
  ],
  [
    "Financials / XLF",
    "+0.07%",
    "中性",
    "收益率上升理論上利好息差，但 curve 仍偏平，資金未見明顯追銀行。",
  ],
  [
    "Health Care / XLV",
    "+0.01%",
    "中性",
    "近乎持平，防守板塊未受追捧；資金更偏向 communication / energy。",
  ],
  [
    "Consumer Discretionary / XLY",
    "-0.11%",
    "偏弱",
    "Tesla -0.46% 拖累，反映高 beta consumer 未完全參與升市。",
  ],
  [
    "Materials / XLB",
    "-0.22%",
    "偏弱",
    "美元仍處高位、商品分化，materials 未能受惠於 risk-on。",
  ],
  [
    "Utilities / XLU",
    "-0.30%",
    "弱",
    "10Y 重上 5% 對高股息 / bond proxy 板塊不友善。",
  ],
  [
    "Real Estate / XLRE",
    "-0.81%",
    "弱",
    "利率敏感度最高，10Y 5% 令 REITs 估值受壓。",
  ],
  [
    "Consumer Staples / XLP",
    "-2.11%",
    "最弱",
    "防守資金撤走兼 staples 單日跌幅異常突出，顯示輪動偏向風險資產而非避險。",
  ],
  [
    "Semiconductors / SOXX",
    "-0.82%",
    "分歧",
    "Philadelphia Semiconductor Index -0.7%；AVGO 強但 MU / chip-equipment weakness 令 AI trade 內部分化。",
  ],
];

const macroRows = [
  [
    "Fed / FedWatch",
    "CME FedWatch / CNBC 口徑：約 85% 機會 January 25bp hike；現行 Fed funds 4.00%-4.25%。",
    "股市升但利率預期無放鬆，代表反彈不是政策轉向驅動；PCE 前不宜把四連升直接解讀成新 bull leg。",
  ],
  [
    "美債",
    "U.S. Treasury：2Y 4.86%（+5bp）、10Y 5.02%（+4bp）、30Y 5.41%（+4bp）；CNBC 報 10Y 重上 5%。",
    "10Y 5% 是 growth / AI 估值壓力線；股市能在高息下升，說明短線資金夠強，但風險回報變窄。",
  ],
  [
    "美元",
    "Yahoo / Reuters 口徑：DXY 約 106.14-106.21，日內約 -0.2%；但 Reuters 指美元上週已連升第八週。",
    "美元單日回落有利風險胃納，但高位徘徊仍壓住黃金、crypto 和海外收入佔比較高的公司估值。",
  ],
  [
    "黃金",
    "Morningstar/Dow Jones：front-month COMEX gold $3,617.30（-1.14%）；Reuters / Newspim：spot 約 $3,619，active Feb futures $3,635.90（-1.1%）。",
    "美元跌但金價仍跌，核心原因是實質利率/名義長債息上行，non-yielding asset 承壓。",
  ],
  [
    "原油",
    "Reuters：WTI Jan $81.94（+0.85%）、WTI Feb $81.64、Brent $90.61（+0.66%）。",
    "中東供應風險推高油價；若油價繼續升，會令 PCE / 通脹預期更難降溫。",
  ],
  [
    "本週數據",
    "CNBC：11 月 PCE 週三公布；Dow Jones consensus 預期 headline MoM roughly flat、YoY 3.7%，core MoM +0.2%、YoY 3.4%。",
    "PCE 是今次四日反彈第一個大考，尤其市場已重新 price 加息，任何 upside surprise 都會壓估值。",
  ],
];

const cryptoRows = [
  [
    "BTC",
    "$44,727.87",
    "-4.06%",
    "跌穿 $45k，與 Nasdaq 四連升背馳；若 $44k 失守，短線去槓桿壓力會加大。",
  ],
  [
    "ETH",
    "$1,471.45",
    "-4.85%",
    "跌穿 $1,500 且弱過 BTC，代表 high-beta crypto 未有受惠於股票 risk-on。",
  ],
  [
    "SOL",
    "$57.06",
    "-4.92%",
    "重新回到 $57 附近，仍未重奪 $58-$60；鏈上 beta 仍偏弱。",
  ],
];

const stockRows = [
  [
    "GOOGL / META",
    "$290.16 +2.72% / $722.49 +1.41%",
    "Reuters 指兩者推動 communication services 領先；Alphabet 受 Gemini Helium 評價帶動，Meta 則是 platform quality growth 的延伸買盤。",
  ],
  [
    "MSFT / AAPL / AMZN",
    "$458.76 +1.46% / $342.01 +1.26% / $269.62 +1.98%",
    "Mega-cap quality 繼續吸資，支撐 Nasdaq 重上 25,000；但不是所有 AI beta 都升。",
  ],
  [
    "AVGO / NVDA",
    "$399.79 +2.42% / $141.44 +0.16%",
    "Broadcom 逆半導體弱勢上升；Nvidia 收市僅微升，仍受 chip-tracking / export-control headlines 影響。",
  ],
  [
    "MU / SOXX",
    "$800.00 -0.79% / SOXX -0.82%",
    "Micron 續弱，Reuters 指 Argus 把目標價由 $1,500 下調至 $1,200；半導體 rally 進入消化。",
  ],
  [
    "ANTH",
    "$148.50 -4.24%",
    "Anthropic 首日納入 Nasdaq 100 後下跌，Reuters 指早段曾跌逾 11%，反映 index inclusion 買盤已被提前 price in。",
  ],
  [
    "TSLA / PLTR",
    "$391.54 -0.46% / $207.04 +1.36%",
    "同屬高 beta growth 但走勢分歧；資金較偏向 software / data names，多過 EV beta。",
  ],
  [
    "CoreWeave / Nebius",
    "CRWV -1.17% / NBIS -6.40%",
    "AI infrastructure 仍有融資與執行風險疑慮；不是所有 AI capex 受惠股都跟 mega-cap 上升。",
  ],
];

const newsItems = [
  "S&P 500 / Nasdaq 四連升：CNBC / AP / Reuters 均指大市延續上週後段反彈，S&P 500 收 7,349.16，Nasdaq 收 25,017.28。",
  "Alphabet / Meta 領軍 communication services：Reuters 指該 S&P 500 sector +1.95%，Ringside 的 XLC ETF 口徑 +1.09%。",
  "半導體偏弱：Philadelphia Semiconductor Index -0.7%、SOXX -0.82%，Micron 受 target cut 影響，Nvidia 受 export-control / chip-tracking 法案 headline 牽制。",
  "10Y Treasury 重上 5%：U.S. Treasury 收市 10Y 5.02%，CNBC 指投資者等週三 PCE，FedWatch 約 85% 押 January hike。",
  "油升金跌、Crypto 下挫：Reuters 指 WTI / Brent 因中東供應風險上升；黃金受高息壓力跌至約三週低位；Binance Vision 顯示 BTC/ETH/SOL 24h 跌約 4%-5%。",
];

const flowRows = [
  "風險胃納延續但不全面：S&P / Nasdaq / Dow / Russell 全部上升，VIX 再跌至 17.00；不過 sector ETF 只有 6 升 5 跌。",
  "資金集中在 communication / mega-cap：XLC 最強，GOOGL / META / MSFT / AVGO 是主要支撐。",
  "Semis 與 AI infra 有分歧：AVGO 升、NVDA 微升，但 SOXX / MU / ANTH / NBIS 下跌，說明 AI trade 正內部分化。",
  "市場廣度中等偏好：Reuters 指 NYSE advancing issues 以 1.72:1 領先 decliners；Nasdaq 2,593 升、2,369 跌，只是輕微正面。",
  "成交較平常淡：Reuters 指美股成交 17.75 billion shares，低於 20 日平均 20.4 billion，假期週的升跌不宜過度解讀。",
  "Rate-sensitive sectors 受壓：XLRE / XLU / XLP 下跌，顯示 10Y 5% 仍壓住防守和高股息板塊。",
  "Crypto 資金未回流：BTC / ETH / SOL 同步跌 4%-5%，與股票四連升背馳，風險偏好仍留在美股 mega-cap。",
];

const technicalRows = [
  [
    "S&P 500",
    "7,316 / 7,349 / 7,366-7,400",
    "7,316 是日內低位，守住代表四日升浪仍完整；若突破 7,400，才算把反彈推向新一段。",
  ],
  [
    "Nasdaq Composite",
    "24,880 / 25,017 / 25,174-25,300",
    "25,000 已收復但升幅不大；若半導體繼續弱，25,174 日內高位會是短線阻力。",
  ],
  [
    "Dow",
    "49,650 / 49,800 / 50,000",
    "50,000 是市場情緒位，突破要靠 industrial / financial 接力；否則只是 mega-cap 帶動的補升。",
  ],
  [
    "Russell 2000",
    "2,683 / 2,696 / 2,700",
    "2,700 未企穩前，小型股仍是跟彈；10Y 5% 令突破難度較高。",
  ],
  [
    "VIX",
    "16.5 / 17.0 / 20",
    "17 附近支持 risk-on；若 PCE 前回上 20，代表避險需求回來。",
  ],
  [
    "10Y",
    "4.98% / 5.02% / 5.08%",
    "5% 已被重奪；若上試月初 5.08% 而 Nasdaq 轉弱，growth 倉位要降槓桿。",
  ],
  [
    "DXY",
    "106.0 / 106.2 / 106.5",
    "日內回落但仍高位；重上 106.5 會再壓黃金、crypto 和跨國 mega-cap。",
  ],
  [
    "BTC",
    "$44,000 / $44,728 / $45,000-$46,600",
    "跌穿 $45k 後要先收復整數位，否則 crypto beta 仍會落後股票。",
  ],
];

const playbookRows = [
  [
    "四連升後繼續上攻",
    "若 S&P 守 7,316 並突破 7,400，可繼續看 mega-cap / communication services，但假期成交淡，用分注而非追滿。",
  ],
  [
    "10Y 續升穿 5.05%-5.08%",
    "降低 high-duration growth 和未盈利 AI infra 曝險；偏向 cash-flow quality、pricing power 和低槓桿。",
  ],
  [
    "Semis 繼續跑輸",
    "避免把 Nasdaq 四連升等同半導體轉強；等 SOXX 重上 149-150 或 Philly SOX 轉正先加注。",
  ],
  [
    "XLP / XLRE 弱勢擴散",
    "如果防守與 rate-sensitive 同時弱，而 Russell 也無力突破 2,700，要小心升市過窄。",
  ],
  [
    "PCE 高於預期",
    "市場已 price January hike 約 85%；若 PCE 熱，可能由估值壓縮觸發獲利回吐。",
  ],
  [
    "Crypto 持續背馳",
    "BTC 未重上 $45k 前，不宜把美股 risk-on 直接套用到 crypto；SOL / ETH beta 要等 BTC 穩定。",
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

export default function USCloseBrief20261221() {
  return (
    <main className="page">
      <style>{`
        .page { width: 1180px; margin: 0 auto; padding: 34px; background: #ffffff; color: #172033; font-family: "Noto Sans TC", "PingFang TC", "Microsoft JhengHei", Arial, sans-serif; line-height: 1.5; }
        .hero { background: #102a43; color: white; border-radius: 24px; padding: 28px; margin-bottom: 18px; }
        h1 { margin: 0 0 8px; font-size: 34px; line-height: 1.12; }
        .subtitle { font-size: 18px; opacity: 0.96; }
        .meta { margin-top: 12px; font-size: 13px; opacity: 0.82; }
        .keyGrid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; margin-bottom: 18px; }
        .keyCard { border: 1px solid #d9e2ec; border-radius: 18px; padding: 14px; background: #f8fafc; }
        .keyCard strong { display: block; color: #0f766e; margin-bottom: 4px; }
        .section { border: 1px solid #e5edf4; border-radius: 20px; padding: 18px; margin: 14px 0; background: #ffffff; }
        .sectionTitle { display: flex; align-items: center; gap: 10px; margin-bottom: 12px; }
        .sectionTitle span { background: #0f766e; color: white; border-radius: 999px; min-width: 30px; height: 30px; display: inline-flex; align-items: center; justify-content: center; font-weight: 800; }
        h2 { margin: 0; color: #102a43; font-size: 21px; }
        h3 { margin: 2px 0 8px; color: #0f766e; font-size: 16px; }
        table { width: 100%; border-collapse: collapse; font-size: 13px; }
        th { text-align: left; color: #334e68; background: #f0f4f8; }
        th, td { border-bottom: 1px solid #e5edf4; padding: 9px; vertical-align: top; }
        ul, ol { margin-top: 0; padding-left: 22px; }
        li { margin: 5px 0; }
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
          {reportDate} 收市｜四日反彈延續，但 10Y 重上 5% 同 crypto
          背馳提醒唔好追到盡
        </div>
        <div className="meta">
          {publishedAt}｜報告語言：繁體中文（自然廣東話）｜Crypto：Binance
          Vision 21:00 UTC 1分鐘 close
        </div>
      </section>

      <div className="keyGrid">
        <div className="keyCard">
          <strong>大市</strong>S&P 7,349.16（+0.66%）、Nasdaq
          25,017.28（+0.52%）、Dow 49,799.83（+0.45%）；Russell +0.32%、VIX
          -2.24%。
        </div>
        <div className="keyCard">
          <strong>主因</strong>GOOGL / META / MSFT 等 mega-cap 支撐四連升；但
          semis 和 crypto 都未全面跟上。
        </div>
        <div className="keyCard">
          <strong>留意</strong>S&P 7,316、Nasdaq 25,000、10Y 5.02%、VIX 20、BTC
          $45k，以及週三 PCE。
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
          口徑：sector ETF 以 Ringside post-bell table / MarketIndicators SPDR
          Select Sector ETF close 互相核對；SOXX 另列作半導體 proxy，不等同 S&P
          sector calculation。三大指數以 AP / CNBC / Reuters 收市口徑為主。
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
          1-minute klines；24h 對比 2026-12-20 21:00 UTC。直接 Binance spot API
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
          <strong>數據衝突處理：</strong>三大指數 AP / CNBC / Reuters 均對齊 S&P
          500 7,349.16、Dow 49,799.83、Nasdaq 25,017.28。Russell / VIX 使用
          Ringside、Cboe / market data recap 口徑。Sector ETF 採 Ringside /
          MarketIndicators SPDR close；Reuters 的 S&P 500 communication services
          index +1.95% 與 XLC ETF +1.09% 是不同口徑，本文分開標示。美債以 U.S.
          Treasury official par yield curve 為主，CNBC
          盤中/收市描述作交叉確認。油價採 Reuters settlement；黃金列明
          front-month COMEX、active Feb futures 與 spot 口徑差異。Crypto 採
          Binance Vision 2026-12-21 21:00 UTC 1m close，24h 變動對比 2026-12-20
          21:00 UTC。無可靠精確數據的項目寫「暫無可靠數據」。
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
