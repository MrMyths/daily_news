import React from "react";

const disclaimer =
  "免責聲明：以上內容僅供教育及資訊參考，並不構成任何投資建議、招攬、要約或買賣任何金融產品的推薦。市場有風險，投資可升可跌，過往表現不代表未來回報。請按自身風險承受能力、投資目標及財務狀況獨立判斷，必要時諮詢持牌專業人士。";

const bullets = [
  "Fed 加息 25bp 至 4.00%-4.25%，並暗示 2027 至少再加兩次；美股盤中急跌後尾市收復，S&P 500 收 7,258.07（+0.01%）。",
  "三大指數近乎打和：Dow 50,735.17（-0.01%）、Nasdaq 24,063.38（+0.16%）；Russell 2000 +0.68%，VIX 降至 20.73。",
  "長債收益率回落救市：10Y 約 4.93%-4.96%、2Y 約 4.79%-4.80%；市場押注緊縮可壓通脹，黃金 spot 約 +2.1%。",
  "板塊分化：SOXX +3.51%、XLB +1.27%、XLI +1.09% 領先；XLV -0.70%、XLP -0.64%、XLY -0.41% 偏弱。",
  "焦點股：NVDA +2.28% 並盤後因提交延遲 10-Q 再升；MU +11.11%、COIN +8.84%；MSFT -3.98%、CRM -4.70%、TSLA -4.30%。",
  "Crypto：Binance Vision 2026-12-09 21:00 UTC（4:00pm ET）BTC $50,218.93（+5.84%）、ETH $1,507.73（+5.27%）、SOL $62.18（+3.86%）。",
];

const metrics = [
  [
    "S&P / Dow / Nasdaq",
    "7,258.07 +0.01% / 50,735.17 -0.01% / 24,063.38 +0.16%",
    "amber",
  ],
  ["Russell / VIX", "2,734.85 +0.68% / 20.73 -5.04%", "green"],
  ["Fed / 10Y / 2Y", "4.00%-4.25% / 4.93%-4.96% / 4.79%-4.80%", "amber"],
  [
    "WTI / Gold / USD",
    "$82.01 -0.34% / spot gold ~$3,834.65 +2.1% / USD mixed",
    "amber",
  ],
  ["SOXX / XLB / XLI", "+3.51% / +1.27% / +1.09%", "green"],
  ["XLV / XLP / XLY", "-0.70% / -0.64% / -0.41%", "red"],
  ["NVDA / MSFT / CRM", "+2.28% / -3.98% / -4.70%", "amber"],
  ["BTC / ETH / SOL", "+5.84% / +5.27% / +3.86%", "green"],
];

const sources = [
  [
    "CNBC close",
    "https://www.cnbc.com/2026/12/08/stock-market-today-live-updates.html",
  ],
  [
    "Reuters market",
    "https://live.euronext.com/en/financial-news/us-stocks-end-flat-yields-fall-after-fed-hikes-nvidia-after-hours",
  ],
  [
    "Fed statement",
    "https://www.federalreserve.gov/newsevents/pressreleases/monetary20261209a.htm",
  ],
  [
    "CNBC yields",
    "https://www.cnbc.com/2026/12/09/treasury-yields-bonds-fed.html",
  ],
  [
    "CNBC gold",
    "https://www.cnbc.com/2026/12/09/gold-federal-reserve-metals-silver.html",
  ],
  [
    "NAR housing",
    "https://www.nar.realtor/newsroom/existing-home-sales-decreased-6-2-percent-in-november",
  ],
  ["Yahoo chart", "https://query1.finance.yahoo.com/v8/finance/chart/%5EGSPC"],
  ["Binance Vision", "https://data-api.binance.vision/"],
];

export default function USCloseBriefOnePage20261209() {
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
          2026-12-09 收市（香港時間 2026-12-10 週四更新）｜Fed 加息後過山車；
          長債回落救尾市，Crypto 反彈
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
              S&P 先看 7,200 / 7,150 支持；收復 7,300 先確認 Fed 後修復有延續。
            </li>
            <li>
              CPI 前不要追太盡；10Y 重上 5.05% 或 VIX 回 25，先減 high beta。
            </li>
            <li>
              可觀察 NVDA filing 後續、SOXX 能否企穩、BTC 是否守住 $50,000。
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
          。指數採 CNBC / Reuters / Yahoo chart close；ETF/個股因 Yahoo daily
          close 在生成時部分未寫入，採 Yahoo 2026-12-09 21:00 UTC 1分鐘 close
          proxy；Crypto 採 Binance Vision 2026-12-09 21:00 UTC 1m close，對比
          2026-12-08 21:00 UTC。
        </p>
        <p className="small">{disclaimer}</p>
      </section>
    </main>
  );
}
