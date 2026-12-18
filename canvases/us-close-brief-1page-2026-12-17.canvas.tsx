import React from "react";

const disclaimer =
  "免責聲明：以上內容僅供教育及資訊參考，並不構成任何投資建議、招攬、要約或買賣任何金融產品的推薦。市場有風險，投資可升可跌，過往表現不代表未來回報。請按自身風險承受能力、投資目標及財務狀況獨立判斷，必要時諮詢持牌專業人士。";

const bullets = [
  "美股 12/17 急彈：S&P 500 7,196.60（+3.19%）、Nasdaq 24,420.18（+4.14%）、Dow 48,973.79（+2.21%），三大指數重返 2026 年正回報。",
  "核心係 AI / 半導體 risk reset：NVDA +11.75%、AMD +11.60%、SOXX +8.73%、SMH +8.33%，科技 XLK +5.71%。",
  "催化包括 Lutnick testimony 降低 Nvidia 最壞情景、Anthropic 擬 $17B 買 Nvidia chips、年底 rebalancing flow；但 MU after-hours 跌約 5% 提醒預期已高。",
  "宏觀仍偏 hawkish：初領失業救濟 181K、進口價 +0.8%；10Y 4.975%、30Y 5.366%，CME FedWatch 仍押 January hike 約 83%。",
  "油價急升：WTI $80.91（+$2.97）、Brent $89.66（+$3.48），Hormuz tanker attacks 令通脹風險回來；DXY 回落至約 106.03 但仍高。",
  "Crypto 跟升：Binance Vision 2026-12-17 21:00 UTC（4:00pm ET）BTC $46,143.69（+5.46%）、ETH $1,491.15（+10.37%）、SOL $58.05（+7.80%）。",
];

const metrics = [
  [
    "S&P / Dow / Nasdaq",
    "7,196.60 +3.19% / 48,973.79 +2.21% / 24,420.18 +4.14%",
    "green",
  ],
  ["Russell / VIX", "2,667.86 +2.34% / 20.38 -14.26%", "green"],
  ["AI / Semis", "NVDA +11.75% / AMD +11.60% / SOXX +8.73%", "green"],
  ["Sectors", "All 11 up；XLK +5.71%，XLP +0.30% lag", "green"],
  ["Rates / Fed", "2Y 4.796% / 10Y 4.975% / Jan hike ~83%", "amber"],
  ["Oil / DXY / Gold", "WTI $80.91 / DXY ~106.03 / spot gold ~$3,680", "amber"],
  ["Macro", "Claims 181K；Import prices +0.8%；Housing starts 1.191M", "amber"],
  ["BTC / ETH / SOL", "+5.46% / +10.37% / +7.80%", "green"],
];

const sources = [
  [
    "CNBC close",
    "https://www.cnbc.com/2026/12/16/stock-market-today-live-updates.html",
  ],
  [
    "AP indexes",
    "https://apnews.com/article/wall-street-stocks-dow-nasdaq-b2472dc7c7411c261a8b7c7834f58d33",
  ],
  [
    "MarketWatch close",
    "https://www.marketwatch.com/livecoverage/stock-market-today-dow-s-p-500-nasdaq-tech-led-rebound-micron-results/card/u-s-stock-market-ends-sharply-higher-as-dow-surges-more-than-1-000-points-VB4i4ONL3LstFVWihJA5",
  ],
  [
    "Newsquawk macro",
    "https://www.newsquawk.com/headlines/us-market-wrap-stocks-rally-in-tech-led-rebound-weighing-on-bonds",
  ],
  [
    "ETF.net sectors",
    "https://etf.net/news/chip-stocks-lift-nasdaq-4-percent-2026-12-17",
  ],
  ["Binance Vision", "https://data-api.binance.vision/"],
];

export default function USCloseBriefOnePage20261217() {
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
          2026-12-17 收市（香港時間 2026-12-18 週五更新）｜AI 急彈救市， 但 10Y
          逼近 5%、油價升提醒 Fed 風險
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
              S&P 企穩 7,200 先算 follow-through；跌穿 7,000 代表 short-covering
              居多。
            </li>
            <li>10Y 逼近 5% 是 AI 估值壓力位，留意高開低走風險。</li>
            <li>MU after-hours 反應會影響明日 SOXX / SMH 情緒。</li>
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
          。三大指數採 CNBC / AP / MarketWatch 收市口徑；Newsquawk equity close
          有四捨五入差異，用作宏觀與 sector 佐證。板塊採 ETF.net / SPDR ETF
          close；Crypto 採 Binance Vision 2026-12-17 21:00 UTC 1m close（美股
          4:00pm ET），24h 對比 2026-12-16 21:00
          UTC。無可靠精確資料處理為「暫無可靠數據」。
        </p>
        <p className="small">{disclaimer}</p>
      </section>
    </main>
  );
}
