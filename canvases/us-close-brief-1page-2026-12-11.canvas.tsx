import React from "react";

const disclaimer =
  "免責聲明：以上內容僅供教育及資訊參考，並不構成任何投資建議、招攬、要約或買賣任何金融產品的推薦。市場有風險，投資可升可跌，過往表現不代表未來回報。請按自身風險承受能力、投資目標及財務狀況獨立判斷，必要時諮詢持牌專業人士。";

const bullets = [
  "美股 12/11 是局部修復：Nasdaq 23,587.96（+1.09%）、S&P 500 7,066.17（+0.28%），但 Dow 48,993.88（-0.31%）、Russell 2000 2,646.16（-0.26%）。",
  "科技 / chip 跌深反彈撐住大市：SOXX +3.89%、XLK +1.21%，Reuters 指 PHLX 半導體 +4.2%、S&P tech +1.2%。",
  "油價急跌是宏觀核心：Brent $84.77（-6%）、WTI $77.20（-5.75%），拖累 XLE -4.81%，但同時壓低通脹預期和 10Y 至約 4.88%-4.90%。",
  "Fed 仍然偏鷹：12/09 已加息至 4.00%-4.25%，Reuters 指 CME FedWatch 1月再加息機率 80.4%；Cook / Waller / Goolsbee 都提示 2027 仍可能繼續加。",
  "AI trade 未完全安全：NVDA +1.56%，但 CRWV -7.24%、NBIS -6.58%、IREN -12.23%，Nscale / Anthropic data-center 融資風險仍壓 neocloud。",
  "Crypto：Binance Vision 2026-12-11 21:00 UTC（4:00pm ET）BTC $46,437.55（-1.78%）、ETH $1,433.81（-1.93%）、SOL $56.03（-4.63%）。",
];

const metrics = [
  [
    "S&P / Dow / Nasdaq",
    "7,066.17 +0.28% / 48,993.88 -0.31% / 23,587.96 +1.09%",
    "amber",
  ],
  ["Russell / VIX", "2,646.16 -0.26% / 23.25 -11.36%", "amber"],
  ["SOXX / XLK / XLE", "+3.89% / +1.21% / -4.81%", "amber"],
  ["10Y / DXY", "10Y ~4.88%-4.90% / DXY ~105.49 -0.17%-0.19%", "amber"],
  ["Oil / Gold", "WTI $77.20 -5.75% / spot gold ~$3,729.54 +1.31%", "amber"],
  [
    "FedWatch",
    "Jan hike odds ~80.4%；2027 SEP median implies two more hikes",
    "red",
  ],
  ["NVDA / CRWV / NBIS", "+1.56% / -7.24% / -6.58%", "red"],
  ["BTC / ETH / SOL", "-1.78% / -1.93% / -4.63%", "red"],
];

const sources = [
  [
    "CNBC close",
    "https://www.cnbc.com/2026/12/10/stock-market-today-live-updates.html",
  ],
  [
    "Reuters market",
    "https://www.investing.com/news/economy-news/us-stock-futures-inch-lower-after-ai-ratehike-bets-drive-selloff-5081520",
  ],
  [
    "Reuters macro",
    "https://finance.yahoo.com/markets/stocks/articles/stocks-slide-ai-financing-worries-013122665.html",
  ],
  [
    "AP indexes",
    "https://apnews.com/article/wall-street-stocks-dow-nasdaq-33be69a04075b597a0b49321d8698ea1",
  ],
  ["BLS CPI", "https://www.bls.gov/news.release/archives/cpi_12102026.htm"],
  [
    "Fed statement",
    "https://www.federalreserve.gov/newsevents/pressreleases/monetary20261209a.htm",
  ],
  [
    "Fed SEP",
    "https://www.federalreserve.gov/monetarypolicy/fomcprojtabl20261209.htm",
  ],
  [
    "Nscale financing",
    "https://www.cnbc.com/2026/12/11/the-tech-download-nscale-financing.html",
  ],
  ["Yahoo chart", "https://query1.finance.yahoo.com/v8/finance/chart/%5EGSPC"],
  ["Binance Vision", "https://data-api.binance.vision/"],
];

export default function USCloseBriefOnePage20261211() {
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
          2026-12-11 收市（香港時間 2026-12-14 週一更新）｜科技反彈撐住 S&P /
          Nasdaq，油價急跌與 Fed 鷹聲並存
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
            <li>S&P 7,000 是防線；未收復 7,150 前，只當跌後整理。</li>
            <li>
              Nasdaq 要重上 23,675，科技反彈才較可信；否則小心又回到震盪。
            </li>
            <li>
              Neocloud / crypto equities 仍弱，反映高 beta 風險胃納未完全回復。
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
          。指數採 CNBC / Reuters / AP / Yahoo chart close；ETF/個股採 Yahoo
          daily chart close；Reuters sector index 與 ETF proxy
          有少量差異已標示。 Crypto 採 Binance Vision 2026-12-11 21:00 UTC 1m
          close（美股 4:00pm ET）。
        </p>
        <p className="small">{disclaimer}</p>
      </section>
    </main>
  );
}
