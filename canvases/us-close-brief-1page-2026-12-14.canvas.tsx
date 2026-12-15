import React from "react";

const disclaimer =
  "免責聲明：以上內容僅供教育及資訊參考，並不構成任何投資建議、招攬、要約或買賣任何金融產品的推薦。市場有風險，投資可升可跌，過往表現不代表未來回報。請按自身風險承受能力、投資目標及財務狀況獨立判斷，必要時諮詢持牌專業人士。";

const bullets = [
  "美股 12/14 由早段反彈變倒跌：Dow 48,499.55（-1.01%）、S&P 500 6,984.58（-1.15%）、Nasdaq 23,308.75（-1.18%），Russell 2000 2,620.58（-0.97%）。",
  "主線是 AI / chip 與銀行股雙重拖累：Reuters 指 technology 約 -2%、chipmaker index -3.1%、S&P bank index -2.3%；NVDA -3.1% 是 S&P 最大拖累。",
  "市場繼續 sell the rally：CNBC 指 Nasdaq 盤中曾升 1.4%、S&P 曾升 0.9%，但午後沽壓令三大指數全部收低逾 1%。",
  "宏觀偏 risk-off：10Y 約 4.86% 下跌，但 DXY 約 105.9 創近 21 個月高位，FedWatch 1 月再加息機率約 84%-85%。",
  "PPI 是下一個催化：11 月 PPI 12/15 8:30am ET 公布，Dow Jones 預期 headline -0.1% m/m、+6% y/y；core +0.2% m/m。",
  "Crypto：Binance Vision 2026-12-14 21:00 UTC（4:00pm ET）BTC $46,421.47（24h -3.20%）、ETH $1,424.78（-3.65%）、SOL $56.31（-2.85%）。",
];

const metrics = [
  ["S&P / Dow / Nasdaq", "6,984.58 -1.15% / 48,499.55 -1.01% / 23,308.75 -1.18%", "red"],
  ["Russell / VIX", "2,620.58 -0.97% / 24.61 +5.85%", "red"],
  ["Tech / chips / banks", "Tech ~-2% / chip index -3.1% / bank index -2.3%", "red"],
  ["10Y / DXY", "10Y ~4.86% -2bp / DXY ~105.9 +0.4%", "amber"],
  ["Oil / Gold", "WTI ~$77.3-$77.5 小升或近持平 / gold futures ~$3,689.60 -1.4%", "amber"],
  ["FedWatch", "Jan 2027 25bp hike odds ~84%-85%", "red"],
  ["NVDA / META / JPM", "-3.07% / -4.10% / -2.91%", "red"],
  ["BTC / ETH / SOL", "-3.20% / -3.65% / -2.85%", "red"],
];

const sources = [
  ["CNBC close", "https://www.cnbc.com/2026/12/13/stock-market-today-live-updates.html"],
  ["Reuters market", "https://www.investing.com/news/economy-news/us-stock-futures-muted-as-ai-stocks-steady-after-selloff-5084882"],
  ["AP indexes", "https://apnews.com/article/wall-street-stocks-dow-nasdaq-e3bcc15def76e6735c90f45b11f08d9e"],
  ["Reuters Trading Day", "https://www.reuters.com/5f374b32b07b/commentary/reuters-open-interest/global-markets-trading-day-graphic-2026-12-14/"],
  ["Strong Tower macro", "https://strongtoweradvisors.net/market-commentary/"],
  ["Reuters gold", "https://www.reuters.com/5f374b32b07b/world/india/gold-holds-steady-with-inflation-data-focus-2026-12-14/"],
  ["CNBC Oracle / PPI", "https://www.cnbc.com/2026/12/14/oracle-orcl-q2-earnings-report-2027.html"],
  ["Binance Vision", "https://data-api.binance.vision/"],
];

export default function USCloseBriefOnePage20261214() {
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
          2026-12-14 收市（香港時間 2026-12-15 週二更新）｜早段反彈蒸發，AI / 銀行沽壓拖累三大指數跌逾 1%
        </div>
      </section>
      <section className="grid">
        <div className="card">
          <h2>今日六句講晒</h2>
          <ul>{bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul>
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
            <li>S&P 失守 7,000；未收復 7,000-7,066 前，只當防守市。</li>
            <li>Nasdaq 要重上 23,600-23,900，AI trade 才算止血。</li>
            <li>12/15 PPI、ORCL 業績後反應、NVDA / banks、BTC $46k 是明日主線。</li>
          </ul>
        </div>
      </section>
      <section className="card" style={{ marginTop: 11 }}>
        <h2>來源與口徑</h2>
        <p className="small">
          主要來源：{sources.map(([name, url], index) => (<React.Fragment key={url}>{index > 0 ? " / " : ""}<a href={url}>{name}</a></React.Fragment>))}。三大指數採 CNBC / Reuters / AP 一致收市口徑；板塊以 Reuters 主敘事，ETF proxy 差異已標示；商品因 settlement / timestamp 不同以區間呈現。Crypto 採 Binance Vision 2026-12-14 21:00 UTC 1m close（美股 4:00pm ET），24h 對比 2026-12-13 21:00 UTC。
        </p>
        <p className="small">{disclaimer}</p>
      </section>
    </main>
  );
}
