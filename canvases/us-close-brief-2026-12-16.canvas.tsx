import React from "react";

const reportDate = "2026-12-16";
const publishedAt =
  "香港時間 2026-12-17 09:00（週四更新；最新交易日為美股 12/16 收市）";

const disclaimer =
  "免責聲明：以上內容僅供教育及資訊參考，並不構成任何投資建議、招攬、要約或買賣任何金融產品的推薦。市場有風險，投資可升可跌，過往表現不代表未來回報。請按自身風險承受能力、投資目標及財務狀況獨立判斷，必要時諮詢持牌專業人士。";

const sources = [
  {
    name: "CNBC - Stock market news for Dec. 16, 2026",
    url: "https://www.cnbc.com/2026/12/15/stock-market-today-live-updates.html",
  },
  {
    name: "CNBC - Stock futures after Dec. 16 close",
    url: "https://www.cnbc.com/2026/12/16/stock-market-today-live-updates.html",
  },
  {
    name: "AP News - How major US stock indexes fared Wednesday 12/16/2026",
    url: "https://apnews.com/article/wall-street-stocks-dow-nasdaq-06c2cab741b294aee574c10ebe5e6073",
  },
  {
    name: "AP News - Wall Street rallies as AI chip stocks lead",
    url: "https://apnews.com/article/stock-markets-ai-earnings-oil-d65efabbc76f71cb4bac8486137c0aaf",
  },
  {
    name: "Reuters/Euronext - US stocks jump with tech; yields, dollar also rise",
    url: "https://live.euronext.com/en/financial-news/us-stocks-jump-tech-us-yields-dollar-also-rise",
  },
  {
    name: "Newsquawk - US Market Wrap: Tech rebounds ahead of Micron earnings",
    url: "https://www.newsquawk.com/headlines/us-market-wrap-tech-rebounds-ahead-of-micron-earnings",
  },
  {
    name: "Newsquawk PDF - US Market Wrap 16th December 2026",
    url: "https://mailer.newsquawk.com/research-sheets/3662ba90-8475-41f9-bb57-efc03b27ee68/us_market_wrap_16th_december_2026.pdf",
  },
  {
    name: "CNBC - Apple announces $8.5 billion Micron memory deal",
    url: "https://www.cnbc.com/2026/12/16/apple-micron-memory-deal.html",
  },
  {
    name: "Reuters/MSN - Micron, Apple expand partnership",
    url: "https://www.msn.com/en-us/money/technology/micron-apple-expand-partnership-with-8-5-billion-deal-for-us-made-memory-chips/ar-AA2jH2Zq",
  },
  {
    name: "Motley Fool - Nvidia rises after Beijing readout",
    url: "https://www.fool.com/coverage/stock-market-today/2026/12/16/stock-market-today-dec-16-nvidia-rises-after-beijing-readout-on-expanded-chip-exports/",
  },
  {
    name: "Yahoo Finance chart data",
    url: "https://query1.finance.yahoo.com/v8/finance/chart/",
  },
  {
    name: "Binance Vision data API klines",
    url: "https://data-api.binance.vision/",
  },
];

const keyPoints = [
  "美股星期三先低後高，科技股帶頭反彈：S&P 500 +1.17% 收 6,974.08，Nasdaq +1.48% 收 23,448.50，Dow +202.91 點（+0.43%）收 47,916.42。",
  "反彈焦點係半導體：SMH +5.54%、SOXX +6.57%，AMD +9.30%、MU +7.87%、QCOM +7.69%、NVDA +3.41%；CNBC / Reuters 指 Micron-Apple deal 與中美 chip export 訊號支持情緒。",
  "升市並非完全 risk-on：美元指數升至約 106.52（Yahoo）/ 106.6 附近（Newsquawk），10Y 升至 4.895%，30Y 約 5.30%，代表估值折現率壓力仍在。",
  "宏觀數據混合：11 月零售銷售 headline 持平但 control group +0.7%；S&P Global flash PMI 放慢至 composite 51.3；工業生產 -0.1%，製造業產出 -0.2%。",
  "板塊方面，科技最強；但 Select Sector ETF 口徑下 Consumer Discretionary / Staples / Materials 微跌，與 CNBC 盤中「11 sector 只有 staples 紅」有細微口徑差異。",
  "Crypto 用 Binance Vision 2026-12-16 21:00 UTC（4:00pm ET）計：BTC $43,753.60（24h -3.64%）、ETH $1,351.02（-3.74%）、SOL $53.85（-3.55%），未跟隨科技股反彈。",
];

const indexRows = [
  {
    asset: "Dow Jones",
    close: "47,916.42",
    change: "+202.91 / +0.43%",
    read: "終止五連跌，但仍較年初略低；藍籌反彈力度不及 Nasdaq。",
    source: "CNBC / AP / Yahoo",
  },
  {
    asset: "S&P 500",
    close: "6,974.08",
    change: "+80.62 / +1.17%",
    read: "守住 2026 年正回報，CNBC 指 YTD 約 +1.9%；由 6,900 下方反彈，短線重奪心理關口。",
    source: "CNBC / AP / Reuters",
  },
  {
    asset: "Nasdaq Composite",
    close: "23,448.50",
    change: "+342.07 / +1.48%",
    read: "半導體與 AI 相關股帶動，收復前一日部分跌幅；CNBC 指 Nasdaq YTD 約 +0.9%。",
    source: "CNBC / AP / Yahoo",
  },
  {
    asset: "Russell 2000",
    close: "2,606.77",
    change: "+21.22 / +0.82%",
    read: "小型股反彈但落後半導體，反映升市核心仍集中於科技供應鏈。",
    source: "Yahoo Finance chart",
  },
  {
    asset: "VIX",
    close: "23.77",
    change: "-1.63 / -6.42%",
    read: "由 25.4 回落但仍高於 20，代表避險需求降溫而非完全消失。",
    source: "Yahoo Finance chart / Cboe quote proxy",
  },
];

const marketReasons = [
  "半導體 relief rally 是今日第一推力：CNBC 指 Micron 受 Apple $8.5B memory deal 帶動近 8%，AMD / Qualcomm 同步大升；Reuters/Euronext 指科技 sector +2.5%、半導體指數約 +6%。",
  "市場由『連續拋售』轉成『短線補倉』：Reuters 引述策略師指近期被重沽的股份有大反彈，可能是短線賣壓耗盡，但仍要觀察是否只是 seasonal bounce。",
  "中美 chip export 語氣改善提供額外催化：CNBC / Motley Fool 指特朗普向習近平表示美國願意擴大對中國的 chip exports，令 NVDA 等 chip 股由低位反彈。",
  "宏觀數據沒有完全支持 risk-on：PMI、工業生產偏弱，但 retail control group 強，市場仍定價未來加息；收益率和美元同升，令升市質素打折。",
  "油價急彈改變通脹敘事：Newsquawk 指 WTI settle +$2.26 至 $78.34，Brent +$3.01 至 $86.18；能源價格反彈會令 Fed 通脹路徑更難放鬆。",
  "Crypto 與黃金下跌顯示美元/收益率壓力仍重：科技股反彈，但 BTC / ETH / SOL 在 4pm ET 同步跌逾 3%，黃金亦受美元與實質利率壓住。",
];

const sectorRows = [
  [
    "SOXX / Semis",
    "+6.57%",
    "最強",
    "半導體全面反彈；SMH +5.54%，MU / AMD / QCOM / ARM / LRCX 帶頭。",
  ],
  [
    "Technology / XLK",
    "+2.99%",
    "強",
    "AI / chip beta 反彈推高科技，但 MSFT 近乎持平，升幅集中於硬件與半導體。",
  ],
  [
    "Communication Services / XLC",
    "+0.73%",
    "偏強",
    "META +3.07%、GOOGL +1.31% 支持；平台股跟隨科技 risk appetite 改善。",
  ],
  [
    "Financials / XLF",
    "+0.68%",
    "偏強",
    "JPM +0.55%、BAC +1.29%，收益率上升對銀行 NIM 有支持，但 credit 風險仍要跟。",
  ],
  [
    "Industrials / XLI",
    "+0.58%",
    "偏強",
    "Jabil +20.99% 拉動工業/電子製造情緒，惟宏觀 PMI 放慢限制追價。",
  ],
  [
    "Real Estate / XLRE",
    "+0.57%",
    "中性偏好",
    "即使長端收益率上升仍微升，反映前日超賣後有技術性承接。",
  ],
  [
    "Energy / XLE",
    "+0.40%",
    "中性",
    "油價大升但能源 ETF 只小升，顯示投資者仍擔心需求與供應過剩敘事。",
  ],
  [
    "Health Care / XLV",
    "+0.26%",
    "中性",
    "防守板塊跟升但跑輸科技，資金由防守轉回高 beta。",
  ],
  [
    "Utilities / XLU",
    "+0.17%",
    "防守",
    "收益率上升下仍輕微升，屬防守資金未完全撤走。",
  ],
  [
    "Materials / XLB",
    "-0.13%",
    "偏弱",
    "美元急升不利商品/材料，未能跟隨大市。",
  ],
  [
    "Consumer Staples / XLP",
    "-0.20%",
    "弱",
    "CNBC 盤中亦指 staples 是唯一紅色 sector；防守股被換出。",
  ],
  [
    "Consumer Discretionary / XLY",
    "-0.29%",
    "弱",
    "TSLA -0.72%、AMZN -0.23%，消費 beta 未能受 Nasdaq 反彈帶動。",
  ],
];

const macroRows = [
  [
    "零售銷售",
    "Newsquawk：11 月 headline retail sales 持平 m/m（符合預期），前值上修至 +0.3%；ex-gas/autos +0.7%，control group +0.7%（高過 +0.4% 預期）。",
    "headline 不強，但 control group 對 GDP 讀數有支持，令市場不易押 Fed 很快轉鴿。",
  ],
  [
    "PMI / 增長",
    "S&P Global flash：manufacturing 52.2（預期 54.0，前值 53.8）、services 51.7（預期 54.5，前值 53.8）、composite 51.3（前值 53.7）。",
    "仍在擴張但明顯放慢；Chris Williamson 指數據暗示 annualised GDP growth 約 1.0%，高利率與市場波動開始影響需求。",
  ],
  [
    "工業生產",
    "Newsquawk：11 月 industrial production -0.1% m/m（預期 +0.1%），manufacturing production -0.2%，capacity utilisation 76.7%。",
    "AI capex 相關產出亦偏弱，與今日 chip 股反彈形成短線敘事差異：股價買 future hope，數據仍在放慢。",
  ],
  [
    "Fed / FedWatch",
    "Newsquawk：CME FedWatch pricing 約 Jan +20.1bp、Mar +36.7bp、Apr +43.6bp、Sep +47.1bp；Bowman 語氣偏 dovish 但未改變市場定價。",
    "市場仍相信未來有再加息壓力，這是反彈最大天花板。",
  ],
  [
    "美債",
    "Newsquawk settlement：2Y 4.717%（+3.8bp）、10Y 4.895%（+5.6bp）、30Y 5.300%（+5.7bp）；Yahoo ^TNX 同樣約 4.895%。",
    "收益率跟股票同升，代表今日是風險承接與加息定價並存，不是典型寬鬆 rally。",
  ],
  [
    "美元",
    "Yahoo DXY proxy 106.52（約 +0.76%）；Newsquawk 指 DXY 觸及 2025 年 3 月以來高位。",
    "美元強會壓住黃金、crypto 與跨國盈利換算，亦提醒風險資產反彈未算全面。",
  ],
  [
    "黃金",
    "InvestingLive / Newsquawk 指 spot gold 約 $3,655.44（-1.30%）；Yahoo GC futures 近 $3,677.50（約 -1.62%）。",
    "美元與收益率上升壓住無息資產；今日避險資金由黃金流回股票。",
  ],
  [
    "原油",
    "Newsquawk：WTI settle $78.34（+$2.26）、Brent settle $86.18（+$3.01）；Yahoo CL=F 近 $78.75（+3.51%）但 Brent quote 因合約/時間點較有差異。",
    "EIA surprise crude draw 與中東供應風險推升油價，短線有利能源但亦可能令通脹預期回升。",
  ],
];

const cryptoRows = [
  [
    "BTC",
    "$43,753.60",
    "-3.64%",
    "跌穿 $45k，未跟隨 Nasdaq 反彈，說明高 beta liquidity 仍弱。",
  ],
  [
    "ETH",
    "$1,351.02",
    "-3.74%",
    "跌幅略大過 BTC，risk-on 未擴散到 smart-contract beta。",
  ],
  [
    "SOL",
    "$53.85",
    "-3.55%",
    "守 $50 上方但動能偏弱；若 BTC 再跌，SOL beta 可能放大。",
  ],
];

const stockRows = [
  [
    "NVDA",
    "$123.28 / +3.41%",
    "由日內低位 $118.25 反彈；CNBC 指仍較年初跌約 34%，所以今日屬 relief bounce 多過趨勢確認。",
  ],
  [
    "AMD",
    "$454.45 / +9.30%",
    "半導體反彈核心之一；CNBC 指 chip export 訊號與 Micron deal 提振整個 AI supply chain。",
  ],
  [
    "MU",
    "$801.79 / +7.87%",
    "Apple 宣布 $8.5B Micron memory deal，CNBC / Reuters 指 production 由 2028 年開始並支持美國製造供應鏈。",
  ],
  [
    "QCOM / ARM / LRCX",
    "$157.21 +7.69% / $170.79 +9.17% / $184.87 +7.94%",
    "半導體升幅有廣度，並非只得 Nvidia。",
  ],
  [
    "ORCL",
    "$112.42 / +3.79%",
    "延續前一日 earnings / AI contracts 後買盤，但高估值和債務疑慮仍是之後壓力測試。",
  ],
  [
    "AVGO",
    "$360.68 / +3.07%",
    "AI networking / ASIC 敘事跟隨 chip rally；若 Micron earnings 穩定，AVGO 仍是觀察重點。",
  ],
  [
    "META / GOOGL",
    "$677.91 +3.07% / $266.00 +1.31%",
    "Communication Services 跟升，平台股受 AI infrastructure optimism 支持。",
  ],
  [
    "MSFT / AAPL",
    "$422.29 約持平 / $326.57 -0.34%",
    "大型 mega-cap 未全面跟升；Apple 因 Micron deal 反而小跌，反映成本/供應鏈訊息被消化。",
  ],
  [
    "JBL / CIEN",
    "$287.42 +20.99% / $279.42 +13.68%",
    "CNBC 夜盤頁提到 Jabil、Ciena 大升，顯示電子製造與網絡設備成為 tech rebound 另一條主線。",
  ],
  [
    "TSLA / AMZN",
    "$363.56 -0.72% / $250.29 -0.23%",
    "Consumer Discretionary 未跟升，XLY 微跌；資金未全面回到 consumer beta。",
  ],
  [
    "JPM / BAC",
    "$292.01 +0.55% / $44.78 +1.29%",
    "收益率上升支持銀行相對表現，但 credit / consumer slowdown 仍需監控。",
  ],
  [
    "XOM / CVX",
    "$146.90 +0.18% / $192.81 +0.73%",
    "油價急升但大型能源股只小幅上行，說明市場仍懷疑油價升勢能否持續。",
  ],
];

const newsItems = [
  "科技股帶動美股終止跌勢：CNBC / AP 指 S&P 500 創感恩節翌日以來最佳單日升幅，Dow 終止五連跌。",
  "Micron-Apple $8.5B deal：Micron 將為 Apple 5G modem 生產美國製 LPDDR5X memory，CNBC 指 production 預計 2028 年開始。",
  "中美 chip export 語氣改善：CNBC / Motley Fool 指特朗普對中國 chip exports 語氣較開放，半導體股受惠。",
  "PMI 與工業生產轉弱：S&P Global flash PMI 與工業產出低於預期，提醒市場高利率正在慢慢壓需求。",
  "油價與美元同升：Newsquawk 指中東供應風險與 EIA crude draw 推油價反彈；美元觸及 21 個月高位。",
];

const flowRows = [
  "資金由防守與黃金轉向科技 beta：XLP / XLY / XLB 微跌，XLK / SOXX 大升。",
  "半導體廣度強：SOXX +6.57%、SMH +5.54%，多隻 chip names 升 7%-21%。",
  "VIX 由 25.4 回落至 23.77，hedging pressure 降溫，但仍高於平靜市況。",
  "Crypto 與黃金未受惠，反映美元/收益率上升仍抽走跨資產 liquidity。",
  "銀行與能源只是小幅跟升，升市廣度不算差，但 leadership 很集中。",
];

const technicalRows = [
  [
    "S&P 500",
    "6,900 / 6,974 / 7,000",
    "已收復 6,900；若企穩 6,970-7,000，上方才有機會挑戰 7,050。",
  ],
  [
    "Nasdaq Composite",
    "23,100 / 23,450 / 23,600",
    "23,100 成為短線支持；要突破 23,600，需半導體反彈延續。",
  ],
  [
    "Dow",
    "47,700 / 47,916 / 48,500",
    "Dow 終止五連跌，但 48,500 未收復前仍是反彈市而非新升浪。",
  ],
  [
    "Russell 2000",
    "2,585 / 2,607 / 2,620",
    "重上 2,600 是好開始；2,620-2,650 才是改善廣度確認。",
  ],
  [
    "VIX",
    "25.4 / 23.8 / 22",
    "跌回 24 下方略紓緩；若再穿 22，才算 hedging demand 明顯退潮。",
  ],
  [
    "10Y",
    "4.84% / 4.895% / 5.00%",
    "4.90% 附近是 growth multiple 壓力位；升穿 5% 會測試科技反彈。",
  ],
  [
    "DXY",
    "105.7 / 106.5 / 107",
    "美元在高位，若再上 107，黃金、crypto、新興市場風險資產會受壓。",
  ],
  [
    "BTC",
    "$45,000 / $43,754 / $42,000",
    "已失 $45k；若守不到 $43k，risk appetite 會再被拖低。",
  ],
];

const playbookRows = [
  [
    "Micron earnings / chip follow-through",
    "若 MU earnings 後 SMH / SOXX 繼續升，科技反彈才較可信；若高開低走，今日可能只是 short-covering。",
  ],
  [
    "10Y 升穿 5%",
    "避免追高高估值 AI names；優先看 cash-flow quality 和已調整估值的龍頭。",
  ],
  [
    "DXY 繼續創高",
    "黃金、crypto、跨國大型股 earnings translation 會受壓；留意 BTC 是否跌穿 $43k。",
  ],
  [
    "PMI / claims / housing 數據再弱",
    "若弱數據令收益率回落而股票穩住，是較健康；若弱數據拖累 cyclicals，反彈會變窄。",
  ],
  [
    "VIX 跌回 22 以下",
    "可逐步把 watchlist 由純防守轉去 quality growth；但不建議一次過追滿倉。",
  ],
  [
    "XLY / XLP / XLB 繼續跑輸",
    "代表升市仍集中於 AI supply chain，廣度不足；S&P 7,000 附近要小心反覆。",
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

export default function USCloseBrief20261216() {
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
          {reportDate} 收市｜科技股帶動反彈，但美元、收益率與油價同升
        </div>
        <div className="meta">
          {publishedAt}｜報告語言：繁體中文（自然廣東話）｜Crypto：Binance
          Vision 21:00 UTC 1分鐘 close
        </div>
      </section>

      <div className="keyGrid">
        <div className="keyCard">
          <strong>大市</strong>S&P 6,974.08（+1.17%）、Nasdaq
          23,448.50（+1.48%）、Dow 47,916.42（+0.43%）；Russell +0.82%、VIX
          -6.42%。
        </div>
        <div className="keyCard">
          <strong>主因</strong>Micron-Apple deal、中美 chip export
          語氣改善、半導體 short-covering；但美債息與美元同升，反彈未算無風險。
        </div>
        <div className="keyCard">
          <strong>留意</strong>S&P 7,000、10Y 5%、DXY 107、Micron earnings
          follow-through、BTC $43k。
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
          口徑：板塊以 Yahoo Finance 4:00pm ET 附近 Select Sector SPDR ETF
          regular market close 計；CNBC 盤中 sector breadth 與 ETF proxy
          有細微差異，本文採 ETF 收市作可重現口徑並在來源段標示。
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
          1-minute klines；Binance 直接 API 在本環境可能受地區限制，因此以
          data-api.binance.vision 作可重現 proxy。24h 對比 2026-12-15 21:00
          UTC。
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
                CNBC 指 all but one S&P sectors afternoon trading 上升；ETF
                close proxy 則顯示三個防守/消費板塊微跌，差異屬口徑與時間點。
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
          <strong>數據衝突處理：</strong>三大指數採 CNBC / AP / Reuters
          收市口徑（S&P 500 6,974.08；Dow 47,916.42；Nasdaq 23,448.50）。Yahoo
          daily row 對部分 ETF / 指數在本環境仍有 close:null，所以 ETF 與股票採
          meta regularMarketPrice / 4:00pm ET regular close 作
          proxy；Russell、VIX 與收益率則有完整 close row。油價方面 Newsquawk
          settlement 與 Yahoo futures quote 因合約/時間點不同有差異，正文優先採
          Newsquawk settlement，並列 Yahoo quote 作參考。Crypto 採 Binance
          Vision 2026-12-16 21:00 UTC 1m close，24h 變動對比 2026-12-15 21:00
          UTC。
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
