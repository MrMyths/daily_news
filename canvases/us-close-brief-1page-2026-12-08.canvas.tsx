import React from "react";

const disclaimer =
  "免責聲明：以上內容僅供教育及資訊參考，並不構成任何投資建議、招攬、要約或買賣任何金融產品的推薦。市場有風險，投資可升可跌，過往表現不代表未來回報。請按自身風險承受能力、投資目標及財務狀況獨立判斷，必要時諮詢持牌專業人士。";

const bullets = [
  "美股修復但不全面：Dow 50,738.80（+0.63%）、S&P 500 7,257.08（+0.48%）、Nasdaq 24,026.10（+0.84%）；Russell 2000 -0.32%。",
  "主線：software / cybersecurity 反彈，MSFT +3.96%、CRWD +4.75%、PLTR +3.86%、PANW +3.46%；但 NVDA -0.74%、SOXX -0.69%。",
  "板塊：XLC +1.67%、XLK +1.47% 領先；XLB -1.10%、XLU -1.02%、SOXX -0.69% 最弱，顯示資金只買大型 quality growth。",
  "宏觀：官方 10Y/2Y/30Y 為 5.01% / 4.83% / 5.38%；CME FedWatch 約 94.9%-95% pricing 週三 +25bp。",
  "事件：BLS Q3 productivity 上修至 +4.9%、unit labor costs -2.0%；週三 FOMC / dot plot、週四 CPI 是下一個波動來源。",
  "Crypto：Binance Vision 2026-12-08 21:00 UTC（4:00pm ET）BTC $47,446.55（-0.59%）、ETH $1,432.31（-1.82%）、SOL $59.87（+0.32%）。",
];

const metrics = [
  [
    "S&P / Dow / Nasdaq",
    "7,257.08 +0.48% / 50,738.80 +0.63% / 24,026.10 +0.84%",
    "green",
  ],
  ["Russell / VIX", "2,716.49 -0.32% / 21.83 -6.15%", "amber"],
  ["10Y / 2Y / 30Y", "5.01% / 4.83% / 5.38%", "amber"],
  [
    "WTI / Brent / Gold",
    "$82.29 +0.86% / $90.75 +0.96% / Feb gold $3,797.10 +0.3%",
    "amber",
  ],
  ["XLC / XLK / XLE", "+1.67% / +1.47% / +0.26%", "green"],
  ["XLB / XLU / SOXX", "-1.10% / -1.02% / -0.69%", "red"],
  ["MSFT / CRWD / NVDA", "+3.96% / +4.75% / -0.74%", "amber"],
  ["BTC / ETH / SOL", "-0.59% / -1.82% / +0.32%", "amber"],
];

const sources = [
  [
    "CNBC close",
    "https://www.cnbc.com/2026/12/07/stock-market-today-live-updates.html",
  ],
  [
    "AP market",
    "https://apnews.com/article/wall-street-stocks-dow-nasdaq-6070d27fec8b7d8d78c399395771e57e",
  ],
  [
    "Reuters market",
    "https://www.investing.com/news/economy-news/wall-st-futures-edge-up-as-ai-firms-recover-fed-in-focus-5073098",
  ],
  [
    "Treasury CSV",
    "https://home.treasury.gov/resource-center/data-chart-center/interest-rates/daily-treasury-rates.csv/2026/all?_format=csv&field_tdr_date_value=2026&type=daily_treasury_yield_curve",
  ],
  ["BLS productivity", "https://www.bls.gov/news.release/pdf/prod2.pdf"],
  [
    "CNBC movers",
    "https://www.cnbc.com/2026/12/08/stocks-moving-the-most-today-live-updates.html",
  ],
  [
    "Reuters oil",
    "https://live.euronext.com/en/financial-news/oil-prices-rise-middle-east-supply-concerns-offset-demand-fears",
  ],
  ["Binance Vision", "https://data-api.binance.vision/"],
];

export default function USCloseBriefOnePage20261208() {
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
          2026-12-08 收市（香港時間 2026-12-09
          週三更新）｜科技反彈但半導體仍弱；Fed / CPI 前夕選擇性修復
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
            <li>
              S&P 先看 7,200 支持；重上 7,300 前，反彈只當 Fed 前的技術修復。
            </li>
            <li>SOXX / NVDA 未止跌前，不宜把今日升市當作全面 AI risk-on。</li>
            <li>
              相對強勢可看 MSFT / cybersecurity；FOMC dot plot、10Y 5.05%、VIX
              25 是明日風險線。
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
          。指數採 CNBC / AP / Reuters / Yahoo chart close；ETF/個股因 Yahoo
          daily close 在生成時部分未寫入，採 Yahoo 2026-12-08 21:00 UTC 1分鐘
          close proxy；Crypto 採 Binance Vision 2026-12-08 21:00 UTC 1m
          close，對比 2026-12-07 21:00 UTC。
        </p>
        <p className="small">{disclaimer}</p>
      </section>
    </main>
  );
}
