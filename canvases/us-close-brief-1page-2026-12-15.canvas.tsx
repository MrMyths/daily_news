import React from "react";

const disclaimer =
  "免責聲明：以上內容僅供教育及資訊參考，並不構成任何投資建議、招攬、要約或買賣任何金融產品的推薦。市場有風險，投資可升可跌，過往表現不代表未來回報。請按自身風險承受能力、投資目標及財務狀況獨立判斷，必要時諮詢持牌專業人士。";

const bullets = [
  "美股 12/15 再度全面下跌：Dow 47,713.51（-1.62%）、S&P 500 6,893.46（-1.30%）、Nasdaq 23,106.43（-0.87%），Dow / Nasdaq 年初至今轉負。",
  "主因係核心 PPI 偏熱 + AI 回報疑慮：BLS headline PPI -0.1%，但 services +0.5%、core（扣食品、能源、trade services）+0.4%，市場怕 Fed 2027 繼續加息。",
  "板塊 11 個全跌：Real Estate -0.07%、Utilities -0.62% 最抗跌；Energy -2.26%、Materials -2.24%、Industrials -1.83% 最弱。",
  "AI trade 分化：ORCL +9.86%、NET +10.27% 有 deal / earnings 支持，但 NVDA -3.56% 至 $119.22，創 52 週 / 年內新低。",
  "宏觀 risk-off：2Y 約 4.683%、10Y 約 4.837%，DXY -0.17%，WTI $76.08（-1.9%），gold 約 $3,706（+1.13%）。",
  "Crypto：Binance Vision 2026-12-15 21:00 UTC（4:00pm ET）BTC $45,404.44（24h -2.19%）、ETH $1,403.56（-1.49%）、SOL $55.83（-0.85%）。",
];

const metrics = [
  [
    "S&P / Dow / Nasdaq",
    "6,893.46 -1.30% / 47,713.51 -1.62% / 23,106.43 -0.87%",
    "red",
  ],
  ["Russell / VIX", "2,585.55 -1.34% / 25.40 +3.21%", "red"],
  [
    "Sector tape",
    "11/11 sectors red；XLE -2.26%、XLB -2.24%、XLRE -0.07%",
    "red",
  ],
  ["PPI", "Headline -0.1% m/m；core +0.4% m/m；services +0.5%", "red"],
  ["Rates / DXY", "2Y 4.683% / 10Y 4.837% / DXY -0.17%", "amber"],
  ["Oil / Gold", "WTI $76.08 -1.9% / gold ~$3,706 +1.13%", "amber"],
  ["ORCL / NET / NVDA", "+9.86% / +10.27% / -3.56%", "amber"],
  ["BTC / ETH / SOL", "-2.19% / -1.49% / -0.85%", "red"],
];

const sources = [
  [
    "CNBC close",
    "https://www.cnbc.com/2026/12/14/stock-market-today-live-updates.html",
  ],
  [
    "AP indexes",
    "https://apnews.com/article/wall-street-stocks-dow-nasdaq-37b550b57015b933455a6c8c7a94d4cc",
  ],
  [
    "Reuters market",
    "https://www.reuters.com/business/wall-st-futures-rebound-oracle-results-ease-ai-nervousness-2026-12-15/",
  ],
  ["BLS PPI", "https://www.bls.gov/news.release/archives/ppi_12152026.htm"],
  [
    "Newsquawk macro",
    "https://www.newsquawk.com/headlines/us-market-wrap---equity-weakness-sees-traders-unwind-hawkish-fed-bets-steepening-the-curve",
  ],
  ["SquawkFlow sectors", "https://squawkflow.com/market-today"],
  ["Akyla sectors", "https://markets.akyla.ai/charts/sector-heatmap"],
  ["Binance Vision", "https://data-api.binance.vision/"],
];

export default function USCloseBriefOnePage20261215() {
  return (
    <main className="sheet">
      <style>{`
        .sheet {
          width: 1120px;
          min-height: 760px;
          margin: 0 auto;
          padding: 24px;
          background: #f8fafc;
          color: #172033;
          font-family: "Noto Sans TC", "PingFang TC", "Microsoft JhengHei", Arial, sans-serif;
          line-height: 1.2;
        }
        .hero { background: #102a43; border-radius: 20px; padding: 20px; color: white; border: 1px solid #243b53; }
        h1 { margin: 0 0 8px; font-size: 30px; line-height: 1.04; }
        .sub { font-size: 15px; opacity: 0.92; }
        .grid { display: grid; grid-template-columns: 1.23fr 0.77fr; gap: 11px; margin-top: 11px; }
        .card { background: white; border: 1px solid #e2e8f0; border-radius: 18px; padding: 11px; }
        h2 { margin: 0 0 6px; color: #0f766e; font-size: 17px; }
        ul { margin: 0; padding-left: 16px; }
        li { margin: 3.4px 0; }
        .metric { display: grid; grid-template-columns: 0.64fr 1fr; gap: 7px; padding: 4.4px 0; border-bottom: 1px solid #e5e7eb; font-size: 12px; }
        .green { color: #047857; font-weight: 800; }
        .red { color: #b91c1c; font-weight: 800; }
        .amber { color: #b45309; font-weight: 800; }
        .small { font-size: 9.25px; color: #64748b; }
        a { color: #1d4ed8; text-decoration: none; }
        @media print { .sheet { width: auto; min-height: auto; } }
      `}</style>
      <section className="hero">
        <h1>美股收盤懶人包｜1頁版</h1>
        <div className="sub">
          2026-12-15 收市（香港時間 2026-12-16 週三更新）｜Dow / Nasdaq
          年內轉負，核心 PPI 偏熱壓住風險胃納
        </div>
      </section>
      <section className="grid">
        <div className="card">
          <h2>今日六句講晒</h2>
          <ul>
            {bullets.map((bullet) => (
              <li key={bullet}>{bullet}</li>
            ))}
          </ul>
        </div>
        <div className="card">
          <h2>紅綠燈</h2>
          {metrics.map(([label, value, tone]) => (
            <div className="metric" key={label}>
              <span>{label}</span>
              <span className={tone}>{value}</span>
            </div>
          ))}
          <h2 style={{ marginTop: 7 }}>操作重點</h2>
          <ul>
            <li>S&P 失守 6,900；未重上 6,900-7,000 前，只當防守市。</li>
            <li>VIX 高於 25、NVDA 創低、XLE/XLF 未止跌，任何反彈都偏脆弱。</li>
            <li>
              下一步盯 Fed hike odds、PPI 後官員言論、ORCL/NET 能否帶動 AI
              winners，以及 BTC $45k。
            </li>
          </ul>
        </div>
      </section>
      <section className="card" style={{ marginTop: 11 }}>
        <h2>來源與口徑</h2>
        <p className="small">
          主要來源：
          {sources.map(([name, url], index) => (
            <React.Fragment key={url}>
              {index > 0 ? " / " : ""}
              <a href={url}>{name}</a>
            </React.Fragment>
          ))}
          。三大指數採 CNBC / AP 一致收市口徑；Russell / VIX 與板塊採 SquawkFlow
          / Akyla / Schwab / Vestelio 交叉核對，細微差異已於完整版註明。Crypto
          採 Binance Vision 2026-12-15 21:00 UTC 1m close（美股 4:00pm ET），24h
          對比 2026-12-14 21:00 UTC。
        </p>
        <p className="small">{disclaimer}</p>
      </section>
    </main>
  );
}
