import React from "react";

const disclaimer =
  "免責聲明：以上內容僅供教育及資訊參考，並不構成任何投資建議、招攬、要約或買賣任何金融產品的推薦。市場有風險，投資可升可跌，過往表現不代表未來回報。請按自身風險承受能力、投資目標及財務狀況獨立判斷，必要時諮詢持牌專業人士。";

const bullets = [
  "美股再跌：Dow 50,420.61（-0.67%）、S&P 500 7,222.54（-1.02%）、Nasdaq 23,826.04（-1.49%）；VIX 升至 23.26。",
  "主線：AI growth worry + Nvidia headline + Tesla/SpaceX 合併談判告吹；NVDA -5.72%、TSLA -10.36%、SOXX -4.17%。",
  "板塊：XLC +1.74% 唯一逆市，靠 META +3.98%、GOOGL +0.90%；XLK -2.23%、XLI -2.19%、XLY -2.18% 最傷。",
  "宏觀：官方 10Y/2Y/30Y 為 5.01% / 4.79% / 5.37%；CME FedWatch 約 96.6% pricing 週三 +25bp。",
  "事件：NY Fed 1年通脹預期降至 3.5%，但信用可得性轉差；週三 FOMC、週四 CPI 是下一個波動來源。",
  "Crypto：Binance Vision 2026-12-07 21:00 UTC（4:00pm ET）BTC $47,727.66（-2.03%）、ETH $1,458.90（-4.97%）、SOL $59.68（-4.21%）。",
];

const metrics = [
  [
    "S&P / Dow / Nasdaq",
    "7,222.54 -1.02% / 50,420.61 -0.67% / 23,826.04 -1.49%",
    "red",
  ],
  ["Russell / VIX", "2,725.26 -1.72% / 23.26 +7.34%", "red"],
  ["10Y / 2Y / 30Y", "5.01% / 4.79% / 5.37%", "amber"],
  [
    "WTI / Brent / Gold",
    "$81.59 -1.88% / $89.89 -1.90% / $3,784.80 +0.04%",
    "amber",
  ],
  ["XLC / XLV / XLP", "+1.74% / -0.02% / -0.18%", "green"],
  ["XLK / XLI / XLY", "-2.23% / -2.19% / -2.18%", "red"],
  ["NVDA / TSLA / META", "-5.72% / -10.36% / +3.98%", "amber"],
  ["BTC / ETH / SOL", "-2.03% / -4.97% / -4.21%", "red"],
];

const sources = [
  [
    "CNBC close",
    "https://www.cnbc.com/2026/12/06/stock-market-today-live-updates.html",
  ],
  [
    "AP market",
    "https://apnews.com/article/wall-street-stocks-dow-nasdaq-d6b55f296c12d0c2611bacf28426635b",
  ],
  [
    "Reuters market",
    "https://www.investing.com/news/economy-news/sp-dow-futures-drift-as-investors-reassess-ai-trade-before-fed-meet-5070398",
  ],
  [
    "Treasury CSV",
    "https://home.treasury.gov/resource-center/data-chart-center/interest-rates/daily-treasury-rates.csv/2026/all?_format=csv&field_tdr_date_value=2026&type=daily_treasury_yield_curve",
  ],
  [
    "NY Fed SCE",
    "https://www.newyorkfed.org/newsevents/news/research/2026/20261207",
  ],
  [
    "CNBC movers",
    "https://www.cnbc.com/2026/12/07/stocks-moving-the-most-today-live-updates.html",
  ],
  [
    "DTN oil",
    "https://www.dtnpf.com/agriculture/web/ag/news/world-policy/article/2026/12/07/oil-futures-2-swinging-surplus",
  ],
  ["Binance Vision", "https://data-api.binance.vision/"],
];

export default function USCloseBriefOnePage20261207() {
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
          2026-12-07 收市（香港時間 2026-12-08 週二更新）｜AI / Tesla
          拖低大市；XLC 逆市靠穩，FOMC 與 CPI 前先降風險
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
              S&P 先看 7,200 / 7,150 支持；重上 7,297 前，反彈只當技術修復。
            </li>
            <li>
              VIX 25、NVDA $126.5、TSLA $350、Fed dot plot 是明日風險溫度計。
            </li>
            <li>
              相對強勢可看 XLC / META / GOOGL / SHOP；AI hardware 與 neocloud
              先等止跌訊號。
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
          daily close 在生成時部分未寫入，採 Yahoo 2026-12-07 21:00 UTC 1分鐘
          close proxy；Crypto 採 Binance Vision 2026-12-07 21:00 UTC 1m
          close，對比 2026-12-04 21:00 UTC。
        </p>
        <p className="small">{disclaimer}</p>
      </section>
    </main>
  );
}
