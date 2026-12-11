import React from "react";

const disclaimer =
  "免責聲明：以上內容僅供教育及資訊參考，並不構成任何投資建議、招攬、要約或買賣任何金融產品的推薦。市場有風險，投資可升可跌，過往表現不代表未來回報。請按自身風險承受能力、投資目標及財務狀況獨立判斷，必要時諮詢持牌專業人士。";

const bullets = [
  "美股 12/10 全面 risk-off：Dow 49,148.59（-3.13%）、S&P 500 7,046.57（-2.91%）、Nasdaq 23,334.34（-3.03%）。",
  "主因是 AI data-center 融資憂慮擴散，加上 CPI 後市場仍押注 2027 再加息；VIX 升至 26.23。",
  "CPI：BLS 11月 headline -0.1% m/m、+3.7% y/y；core +0.2% m/m、+2.9% y/y，未夠令 Fed 放鬆。",
  "板塊齊跌：SOXX -5.19%、XLK -4.09%、XLB -3.90%、XLI -3.62%；相對抗跌的 XLE / XLC / XLP 仍跌約 1.6%。",
  "焦點股：NVDA -5.56%、AMD -6.97%、INTC -7.40%、CAT -7.77%、CRWV -6.44%、NBIS -9.88%，AI capex 鏈最傷。",
  "Crypto：Binance Vision 2026-12-10 21:00 UTC（4:00pm ET）BTC $47,277.45（-5.86%）、ETH $1,462.10（-3.03%）、SOL $58.75（-5.52%）。",
];

const metrics = [
  [
    "S&P / Dow / Nasdaq",
    "7,046.57 -2.91% / 49,148.59 -3.13% / 23,334.34 -3.03%",
    "red",
  ],
  ["Russell / VIX", "2,653.03 -2.99% / 26.23 +26.53%", "red"],
  ["CPI / FedWatch", "CPI 3.7% y/y；Jan hike odds ~80.4%", "red"],
  [
    "10Y / DXY / Gold",
    "10Y ~4.93% / DXY ~105.7 / gold futures $3,745.80 -1.5%",
    "amber",
  ],
  ["WTI / Brent", "$81.91 -$0.10 / $90.18 +$0.48", "amber"],
  ["SOXX / XLK / XLB", "-5.19% / -4.09% / -3.90%", "red"],
  ["NVDA / CAT / NBIS", "-5.56% / -7.77% / -9.88%", "red"],
  ["BTC / ETH / SOL", "-5.86% / -3.03% / -5.52%", "red"],
];

const sources = [
  [
    "CNBC close",
    "https://www.cnbc.com/2026/12/09/stock-market-today-live-updates.html",
  ],
  [
    "Reuters market",
    "https://www.investing.com/news/economy-news/wall-st-futures-drop-as-nvidia-warning-hawkish-fed-sap-sentiment-5078748",
  ],
  [
    "AP indexes",
    "https://apnews.com/article/wall-street-stocks-dow-nasdaq-e236400c210bfe20ab0fd642a35c89a8",
  ],
  ["BLS CPI", "https://www.bls.gov/news.release/cpi.htm?daily="],
  [
    "Reuters dollar",
    "https://live.euronext.com/en/financial-news/higher-rate-expectations-boost-us-dollar",
  ],
  [
    "CNBC oil",
    "https://www.cnbc.com/2026/12/10/oil-wti-brent-hormuz-dollar.html",
  ],
  [
    "CNBC gold",
    "https://www.cnbc.com/2026/12/10/gold-platinum-metals-federal-reserve.html",
  ],
  ["Yahoo chart", "https://query1.finance.yahoo.com/v8/finance/chart/%5EGSPC"],
  ["Binance Vision", "https://data-api.binance.vision/"],
];

export default function USCloseBriefOnePage20261210() {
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
          2026-12-10 收市（香港時間 2026-12-11 週五更新）｜AI 融資憂慮引爆
          risk-off，CPI 後利率路徑未降溫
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
              S&P 先看 7,000 是否守得住；失守就不要急於撈 AI / chip 跌深股。
            </li>
            <li>
              VIX 若上 30 或 NVDA 失 $125，先減 high beta、neocloud、crypto
              equities。
            </li>
            <li>
              反彈要見 S&P 重上 7,150、Nasdaq 重上 23,675、VIX 回 23
              以下才較可信。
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
          。指數採 CNBC / Reuters / AP / Yahoo chart close；ETF/個股因 Yahoo
          daily close 在生成時部分未寫入，採 Yahoo 2026-12-10 21:00 UTC 1分鐘
          close proxy 對比 2026-12-09 21:00 UTC；Crypto 採 Binance Vision
          2026-12-10 21:00 UTC 1m close。
        </p>
        <p className="small">{disclaimer}</p>
      </section>
    </main>
  );
}
