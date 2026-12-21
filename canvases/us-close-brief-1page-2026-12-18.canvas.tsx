import React from "react";

const disclaimer =
  "免責聲明：以上內容僅供教育及資訊參考，並不構成任何投資建議、招攬、要約或買賣任何金融產品的推薦。市場有風險，投資可升可跌，過往表現不代表未來回報。請按自身風險承受能力、投資目標及財務狀況獨立判斷，必要時諮詢持牌專業人士。";

const bullets = [
  "美股 12/18 連升第三日：S&P 500 7,301.33（+1.46%）、Nasdaq 24,888.18（+1.92%）、Dow 49,574.63（+1.23%），三日反彈是 2025 年 4 月以來最強之一。",
  "升市變闊：Reuters 指全部 11 個 S&P 500 sector 上升；XLC +2.58%、XLE +2.32%、XLY +2.00%、XLK +1.69%。",
  "半導體轉分歧：SOXX -0.03%、SMH +0.50%，Micron -6.22% 因 export controls / 中國需求 / data-center regulation 壓住 chip rally；NVDA 仍 +2.50%。",
  "宏觀未放鬆：CNBC 指 2Y 4.82%、10Y 4.985%、30Y 5.375%；FedWatch 仍約 83% 押 January 25bp hike。",
  "美元仍強、黃金弱：DXY 來源介乎 106.29-106.45；gold futures 約 $3,677.90（-1.52%），WTI 約 $81.25、Brent 約 $90.02。",
  "Crypto 未全面跟升：Binance Vision 2026-12-18 21:00 UTC（4:00pm ET）BTC $45,649.21（-1.07%）、ETH $1,498.22（+0.47%）、SOL $57.33（-1.24%）。",
];

const metrics = [
  [
    "S&P / Dow / Nasdaq",
    "7,301.33 +1.46% / 49,574.63 +1.23% / 24,888.18 +1.92%",
    "green",
  ],
  ["Russell / VIX", "2,687.17 +0.72% / 17.39 -14.67%", "green"],
  ["Sectors", "All 11 up；XLC +2.58%，XLV +0.13% lag", "green"],
  ["AI / Semis", "NVDA +2.50%；MU -6.22%；SOXX -0.03%", "amber"],
  ["Rates / Fed", "2Y 4.82% / 10Y 4.985% / Jan hike ~83%", "amber"],
  [
    "Oil / DXY / Gold",
    "WTI $81.25 / DXY 106.29-106.45 / gold ~$3,678",
    "amber",
  ],
  ["Stocks", "MSFT +2.95%；AAPL +2.75%；TSLA +4.60%", "green"],
  ["BTC / ETH / SOL", "-1.07% / +0.47% / -1.24%", "amber"],
];

const sources = [
  [
    "CNBC close",
    "https://www.cnbc.com/2026/12/17/stock-market-today-live-updates.html",
  ],
  [
    "AP indexes",
    "https://apnews.com/article/wall-street-stocks-dow-nasdaq-d4b680a5fa081093dd08a4b022ae55ac",
  ],
  [
    "Reuters recap",
    "https://www.investing.com/news/stock-market-news/equities-climb-in-broad-rally-but-micron-warning-weighs-on-semis-5095535",
  ],
  [
    "CNBC Treasuries",
    "https://www.cnbc.com/2026/12/18/treasury-yields-bonds-fed.html",
  ],
  [
    "Ringside sectors",
    "https://buttondown.com/Ringside/archive/ringside-post-bell-december-18/",
  ],
  ["Binance Vision", "https://data-api.binance.vision/"],
];

export default function USCloseBriefOnePage20261218() {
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
          2026-12-18 收市（香港時間 2026-12-21 週一更新）｜三日反彈延續， 但
          Micron 與 10Y 近 5% 提醒追高風險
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
            <li>S&P 守 7,300 才算 follow-through；跌穿 7,200 先當短線反彈。</li>
            <li>10Y 逼近 5% 是 AI / growth 估值壓力位，PCE 前不要追滿。</li>
            <li>SOXX 要重上 149-150，半導體先算擺脫 Micron 拖累。</li>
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
          。三大指數採 AP / Reuters / CNBC / Yahoo close；CNBC S&P 500 7,301.34
          與 AP/Reuters/Yahoo 7,301.33 屬四捨五入差異，本文採 7,301.33。Sector
          ETF 採 Yahoo chart / Ringside post-bell table；Crypto 採 Binance
          Vision 2026-12-18 21:00 UTC 1m close（美股 4:00pm ET），24h 對比
          2026-12-17 21:00 UTC。無可靠精確資料處理為「暫無可靠數據」。
        </p>
        <p className="small">{disclaimer}</p>
      </section>
    </main>
  );
}
