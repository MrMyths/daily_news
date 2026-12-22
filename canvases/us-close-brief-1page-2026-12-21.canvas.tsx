import React from "react";

const disclaimer =
  "免責聲明：以上內容僅供教育及資訊參考，並不構成任何投資建議、招攬、要約或買賣任何金融產品的推薦。市場有風險，投資可升可跌，過往表現不代表未來回報。請按自身風險承受能力、投資目標及財務狀況獨立判斷，必要時諮詢持牌專業人士。";

const bullets = [
  "美股 12/21 四連升：S&P 500 7,349.16（+0.66%）、Nasdaq 25,017.28（+0.52%）、Dow 49,799.83（+0.45%）；CNBC 指 S&P 錄得 2025 年 4 月以來最強四日升浪之一。",
  "領升集中在 mega-cap / communication：Reuters 指 Alphabet +2.7%、Meta +1.4%，帶動 S&P communication services index +1.95%；XLC ETF +1.09%。",
  "半導體同 AI beta 分歧：SOXX -0.82%、Philly SOX -0.7%；AVGO +2.42%，但 MU -0.79%、ANTH -4.24%，NVDA 只 +0.16%。",
  "宏觀未放鬆：U.S. Treasury 2Y 4.86%、10Y 5.02%、30Y 5.41%；FedWatch 約 85% 押 January 25bp hike，週三 PCE 是下一個大考。",
  "美元回落但金跌油升：DXY 約 106.14-106.21；front-month COMEX gold $3,617.30（-1.14%）；WTI Jan $81.94、Brent $90.61。",
  "Crypto 無跟美股：Binance Vision 2026-12-21 21:00 UTC（4:00pm ET）BTC $44,727.87（-4.06%）、ETH $1,471.45（-4.85%）、SOL $57.06（-4.92%）。",
];

const metrics = [
  [
    "S&P / Dow / Nasdaq",
    "7,349.16 +0.66% / 49,799.83 +0.45% / 25,017.28 +0.52%",
    "green",
  ],
  ["Russell / VIX", "2,695.66 +0.32% / 17.00 -2.24%", "green"],
  ["Sectors", "XLC +1.09%、XLE +0.83%；XLP -2.11%、XLRE -0.81%", "amber"],
  ["AI / Semis", "AVGO +2.42%；NVDA +0.16%；SOXX -0.82%；ANTH -4.24%", "amber"],
  ["Rates / Fed", "2Y 4.86% / 10Y 5.02% / Jan hike ~85%", "red"],
  [
    "Oil / DXY / Gold",
    "WTI $81.94 / DXY 106.14-106.21 / gold $3,617-$3,636",
    "amber",
  ],
  ["Stocks", "GOOGL +2.72%；META +1.41%；MSFT +1.46%；TSLA -0.46%", "green"],
  ["BTC / ETH / SOL", "-4.06% / -4.85% / -4.92%", "red"],
];

const sources = [
  [
    "CNBC close",
    "https://www.cnbc.com/2026/12/20/stock-market-today-live-updates.html",
  ],
  [
    "AP indexes",
    "https://apnews.com/article/wall-street-stocks-dow-nasdaq-716b4025c51d5d07e58a6dbe9dd2dd18",
  ],
  [
    "Reuters recap",
    "https://www.investing.com/news/stock-market-news/wall-st-futures-edge-up-as-chips-megacaps-fuel-yearend-rally-hopes-5097760",
  ],
  [
    "CNBC Treasuries",
    "https://www.cnbc.com/2026/12/21/treasury-yields-holiday-shortened-week.html",
  ],
  [
    "U.S. Treasury",
    "https://home.treasury.gov/resource-center/data-chart-center/interest-rates/daily-treasury-rates.csv/2026/all?_format=csv&field_tdr_date_value=2026&type=daily_treasury_yield_curve",
  ],
  [
    "Ringside sectors",
    "https://buttondown.com/Ringside/archive/ringside-post-bell-december-21/",
  ],
  [
    "Reuters oil",
    "https://www.investing.com/news/commodities-news/oil-prices-rise-on-supply-worries-stoked-by-middle-east-attacks-5097399",
  ],
  ["Binance Vision", "https://data-api.binance.vision/"],
];

export default function USCloseBriefOnePage20261221() {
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
          line-height: 1.18;
        }
        .hero { background: #102a43; border-radius: 20px; padding: 20px; color: white; border: 1px solid #243b53; }
        h1 { margin: 0 0 8px; font-size: 30px; line-height: 1.04; }
        .sub { font-size: 15px; opacity: 0.92; }
        .grid { display: grid; grid-template-columns: 1.22fr 0.78fr; gap: 11px; margin-top: 11px; }
        .card { background: white; border: 1px solid #e2e8f0; border-radius: 18px; padding: 11px; }
        h2 { margin: 0 0 6px; color: #0f766e; font-size: 17px; }
        ul { margin: 0; padding-left: 16px; }
        li { margin: 3.2px 0; }
        .metric { display: grid; grid-template-columns: 0.58fr 1fr; gap: 7px; padding: 4.1px 0; border-bottom: 1px solid #e5e7eb; font-size: 11.7px; }
        .green { color: #047857; font-weight: 800; }
        .red { color: #b91c1c; font-weight: 800; }
        .amber { color: #b45309; font-weight: 800; }
        .small { font-size: 9px; color: #64748b; }
        a { color: #1d4ed8; text-decoration: none; }
        @media print { .sheet { width: auto; min-height: auto; } }
      `}</style>
      <section className="hero">
        <h1>美股收盤懶人包｜1頁版</h1>
        <div className="sub">
          2026-12-21 收市（香港時間 2026-12-22 週二更新）｜四連升延續， 但 10Y
          重上 5% 同 crypto 下挫提醒反彈未算全面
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
            <li>S&P 守 7,316 才算四日反彈仍完整；突破 7,400 先看下一段。</li>
            <li>10Y 企 5% 以上，高 duration / AI infra 倉位要控制追價。</li>
            <li>
              BTC 未重上 $45k、SOXX 未重上 149-150 前，不要假設 risk-on
              已全面擴散。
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
          。三大指數採 AP / CNBC / Reuters close；sector ETF 採 Ringside /
          MarketIndicators SPDR close。Reuters 的 communication services index
          +1.95% 與 XLC ETF +1.09% 口徑不同，本文分開標示。美債採 U.S. Treasury
          official par yield curve；油價採 Reuters settlement；黃金列明
          front-month / active futures 與 spot 差異。Crypto 採 Binance Vision
          2026-12-21 21:00 UTC 1m close（美股 4:00pm ET），24h 對比 2026-12-20
          21:00 UTC。無可靠精確資料處理為「暫無可靠數據」。
        </p>
        <p className="small">{disclaimer}</p>
      </section>
    </main>
  );
}
