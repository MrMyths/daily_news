import React from "react";

const disclaimer =
  "免責聲明：以上內容僅供教育及資訊參考，並不構成任何投資建議、招攬、要約或買賣任何金融產品的推薦。市場有風險，投資可升可跌，過往表現不代表未來回報。請按自身風險承受能力、投資目標及財務狀況獨立判斷，必要時諮詢持牌專業人士。";

const bullets = [
  "美股 12/16 科技帶頭反彈：S&P 500 6,974.08（+1.17%）、Nasdaq 23,448.50（+1.48%）、Dow 47,916.42（+0.43%），S&P 守住 2026 年正回報。",
  "核心係半導體 short-covering + news catalyst：SOXX +6.57%、SMH +5.54%，AMD +9.30%、MU +7.87%、QCOM +7.69%、NVDA +3.41%。",
  "Micron-Apple $8.5B memory deal 及中美 chip export 語氣改善撐起 AI supply chain，但 CNBC 指 Nvidia 仍較年初跌約 34%，未算趨勢確認。",
  "宏觀不是全綠燈：10Y 升至 4.895%、DXY 約 106.52，WTI settle $78.34（+$2.26）；美元、油價、收益率同步上行，令 Fed 風險仍在。",
  "數據混合：11 月 retail sales headline 持平但 control group +0.7%；S&P Global composite PMI 降至 51.3；industrial production -0.1%。",
  "Crypto 未跟升：Binance Vision 2026-12-16 21:00 UTC（4:00pm ET）BTC $43,753.60（-3.64%）、ETH $1,351.02（-3.74%）、SOL $53.85（-3.55%）。",
];

const metrics = [
  [
    "S&P / Dow / Nasdaq",
    "6,974.08 +1.17% / 47,916.42 +0.43% / 23,448.50 +1.48%",
    "green",
  ],
  ["Russell / VIX", "2,606.77 +0.82% / 23.77 -6.42%", "green"],
  ["Semis", "SOXX +6.57% / SMH +5.54% / AMD +9.30%", "green"],
  ["Rates / DXY", "10Y 4.895% / 30Y 5.300% / DXY ~106.52", "amber"],
  ["Oil / Gold", "WTI $78.34 +$2.26 / spot gold ~$3,655 -1.30%", "amber"],
  ["Macro", "Retail control +0.7%；PMI composite 51.3；IP -0.1%", "amber"],
  ["NVDA / MU / ORCL", "+3.41% / +7.87% / +3.79%", "green"],
  ["BTC / ETH / SOL", "-3.64% / -3.74% / -3.55%", "red"],
];

const sources = [
  [
    "CNBC close",
    "https://www.cnbc.com/2026/12/15/stock-market-today-live-updates.html",
  ],
  [
    "AP indexes",
    "https://apnews.com/article/wall-street-stocks-dow-nasdaq-06c2cab741b294aee574c10ebe5e6073",
  ],
  [
    "Reuters/Euronext",
    "https://live.euronext.com/en/financial-news/us-stocks-jump-tech-us-yields-dollar-also-rise",
  ],
  [
    "Newsquawk macro",
    "https://www.newsquawk.com/headlines/us-market-wrap-tech-rebounds-ahead-of-micron-earnings",
  ],
  [
    "CNBC Micron-Apple",
    "https://www.cnbc.com/2026/12/16/apple-micron-memory-deal.html",
  ],
  ["Yahoo Finance chart", "https://query1.finance.yahoo.com/v8/finance/chart/"],
  ["Binance Vision", "https://data-api.binance.vision/"],
];

export default function USCloseBriefOnePage20261216() {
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
          2026-12-16 收市（香港時間 2026-12-17 週四更新）｜科技反彈救市，
          但美元、收益率與油價同升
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
            <li>S&P 重上 6,900；下一關看 7,000 能否企穩。</li>
            <li>
              半導體要等 Micron earnings / SOXX follow-through
              確認，不急於追高。
            </li>
            <li>
              10Y 接近 4.90%、DXY 高位、BTC 失 $45k，代表反彈仍有宏觀壓力。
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
          。三大指數採 CNBC / AP / Reuters 收市口徑；板塊、ETF、重點股採 Yahoo
          Finance 4:00pm ET regular market close proxy；油價採 Newsquawk
          settlement，Yahoo futures quote 因時間/合約有差異只作參考。Crypto 採
          Binance Vision 2026-12-16 21:00 UTC 1m close（美股 4:00pm ET），24h
          對比 2026-12-15 21:00 UTC。
        </p>
        <p className="small">{disclaimer}</p>
      </section>
    </main>
  );
}
