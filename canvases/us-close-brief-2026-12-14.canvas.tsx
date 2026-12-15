import React from "react";

const reportDate = "2026-12-14";
const publishedAt =
  "香港時間 2026-12-15 09:00（週二更新；最新交易日為美股 12/14 收市）";

const disclaimer =
  "免責聲明：以上內容僅供教育及資訊參考，並不構成任何投資建議、招攬、要約或買賣任何金融產品的推薦。市場有風險，投資可升可跌，過往表現不代表未來回報。請按自身風險承受能力、投資目標及財務狀況獨立判斷，必要時諮詢持牌專業人士。";

const sources = [
  {
    name: "CNBC - Stock market news for Dec. 14, 2026",
    url: "https://www.cnbc.com/2026/12/13/stock-market-today-live-updates.html",
  },
  {
    name: "Reuters via Investing.com - Wall Street indexes fall 1% as AI concerns persist",
    url: "https://www.investing.com/news/economy-news/us-stock-futures-muted-as-ai-stocks-steady-after-selloff-5084882",
  },
  {
    name: "AP News - How major US stock indexes fared Monday 12/14/2026",
    url: "https://apnews.com/article/wall-street-stocks-dow-nasdaq-e3bcc15def76e6735c90f45b11f08d9e",
  },
  {
    name: "Reuters - Trading Day: AI gloom thickens",
    url: "https://www.reuters.com/5f374b32b07b/commentary/reuters-open-interest/global-markets-trading-day-graphic-2026-12-14/",
  },
  {
    name: "Strong Tower Advisors - Market recap for Dec. 14, 2026",
    url: "https://strongtoweradvisors.net/market-commentary/",
  },
  {
    name: "Reuters - Gold falls on dollar strength",
    url: "https://www.reuters.com/5f374b32b07b/world/india/gold-holds-steady-with-inflation-data-focus-2026-12-14/",
  },
  {
    name: "CNBC - Stock futures await PPI",
    url: "https://www.cnbc.com/2026/12/14/stock-market-today-live-updates.html",
  },
  {
    name: "CNBC - Oracle Q2 FY2027 earnings",
    url: "https://www.cnbc.com/2026/12/14/oracle-orcl-q2-earnings-report-2027.html",
  },
  {
    name: "StockAnalysis - Bank of America historical price",
    url: "https://stockanalysis.com/stocks/bac/history/",
  },
  {
    name: "StockAnalysis - Wells Fargo historical price",
    url: "https://stockanalysis.com/stocks/wfc/history/",
  },
  {
    name: "TickerBrief - Dec. 14 stock movers",
    url: "https://ticker-brief.com/",
  },
  {
    name: "Fed - FOMC statement Dec. 9, 2026",
    url: "https://www.federalreserve.gov/newsevents/pressreleases/monetary20261209a.htm",
  },
  {
    name: "Fed - December 2026 economic projections",
    url: "https://www.federalreserve.gov/monetarypolicy/fomcprojtabl20261209.htm",
  },
  {
    name: "BLS - Consumer Price Index November 2026",
    url: "https://www.bls.gov/news.release/archives/cpi_12102026.htm",
  },
  {
    name: "Binance Vision data API klines",
    url: "https://data-api.binance.vision/",
  },
];

const keyPoints = [
  "美股星期一由早段反彈變成 sell-the-rally：Dow -494.33 點（-1.01%）、S&P 500 -1.15%、Nasdaq -1.18%，三大指數全部跌超過 1%。",
  "主線仍是 AI / chip 融資憂慮加 Fed 鷹派路徑：Reuters 指 technology 跌約 2%、chipmaker index 跌 3.1%，NVDA -3.1% 是 S&P 最大拖累。",
  "金融股繼續被沽：CNBC 指 JPM、BAC、WFC 受全球金融系統 cyberattack 擔憂拖累；Reuters 指 S&P 500 bank index -2.3%，上週五已確認步入 bear market。",
  "宏觀訊號偏 risk-off：10Y 回落至約 4.86%，但 DXY 升至約 105.9、近 21 個月高位；FedWatch 顯示 1 月再加息機率約 84%-85%。",
  "商品分化：WTI 在 $77.3-$77.5 附近小升或接近持平，黃金期貨跌約 1.4%-1.5% 至約 $3,689，反映強美元 / 加息預期壓住避險金。",
  "Crypto 用 Binance Vision 2026-12-14 21:00 UTC（4:00pm ET）計：BTC $46,421.47（24h -3.20%）、ETH $1,424.78（-3.65%）、SOL $56.31（-2.85%）。",
];

const indexRows = [
  {
    asset: "Dow Jones",
    close: "48,499.55",
    change: "-494.33 / -1.01%",
    read: "跌穿 48,500 附近；銀行股與科技股一齊拖低，早段反彈完全蒸發。",
    source: "CNBC / Reuters / AP",
  },
  {
    asset: "S&P 500",
    close: "6,984.58",
    change: "-81.59 / -1.15%",
    read: "失守 7,000 心理位，表示上週拋售後買盤未能承接；短線重新回到防守模式。",
    source: "CNBC / Reuters / AP",
  },
  {
    asset: "Nasdaq Composite",
    close: "23,308.75",
    change: "-279.21 / -1.18%",
    read: "早段一度升約 1.4%，但 AI / chip 沽壓令指數倒跌；sell-the-rally 味道濃。",
    source: "CNBC / Reuters",
  },
  {
    asset: "Russell 2000",
    close: "2,620.58",
    change: "-25.58 / -0.97%",
    read: "小型股同步下跌，說明壓力不只集中 mega-cap，而是 credit / growth beta 都偏弱。",
    source: "Strong Tower / market tape",
  },
  {
    asset: "VIX",
    close: "24.61",
    change: "+1.36 / +5.85%",
    read: "波動率由上週高位未完全退下，今日再升，反映 hedging demand 仍在。",
    source: "Portfolio Terminal / market tape",
  },
];

const marketReasons = [
  "AI build-out 的融資問題仍然是最大陰影：Nvidia 上週在延遲 filing 首次提示 AI financing risk，Nscale 暫停 West Virginia data center 建設，市場未肯重新加槓桿買 AI trade。",
  "Nvidia / chipmakers 帶頭下跌：Reuters 指 chipmaker index -3.1%、NVDA -3.1%，而且美國商務部長 Howard Lutnick 將就高端 AI chip 流向中國問題出席參議院，令政策風險升溫。",
  "金融股延續弱勢：JPM 跌近 3%，BAC / WFC 約跌 2% 以上，CNBC 將壓力連到全球金融系統 cyberattack 擔憂；銀行股弱會拖累 Dow 和市場廣度。",
  "Fed path 壓住估值：12/09 FOMC 已加息至 4.00%-4.25%，點陣圖暗示 2027 仍有兩次加息；1 月再加息機率升至約 84%-85%。",
  "早段反彈被沽：CNBC 指 Nasdaq 盤中一度升 1.4%、S&P 升 0.9%，但午後轉跌，代表市場暫時傾向趁反彈減倉。",
  "PPI 前夕觀望：11 月 PPI 將於 12/15 8:30am ET 公布，Dow Jones 預期 headline -0.1% m/m、+6% y/y；數據會直接影響 Fed 再加息定價。",
];

const sectorRows = [
  ["Utilities / XLU proxy", "+0.81%", "最強", "risk-off 下公用股有防守買盤；Reuters 亦列 utilities 約 +0.8%。"],
  ["Consumer Discretionary", "+0.14%", "偏強", "Tesla +3.84%、Amazon +0.35% 支持，但升幅有限，非全面消費風險偏好。"],
  ["Real Estate", "-0.07%", "中性", "10Y 回落有幫助，但 Fed 再加息預期限制估值修復。"],
  ["Consumer Staples", "-0.26%", "中性偏弱", "防守股未見大幅流入，資金只是避開 tech / banks，而非全面買防守。"],
  ["Health Care", "-0.61%", "偏弱", "Healthcare 未能承接防守需求，UNH 等大型股只小跌但板塊仍紅。"],
  ["Industrials", "-0.84%", "弱", "AI data-center 建設鏈不確定性延伸至 industrial capex 敘事。"],
  ["Energy", "-0.90%", "弱", "油價只小幅反彈、仍在上週急跌後低位，能源股未有明顯修復。"],
  ["Financials", "-1.18%", "很弱", "銀行股延續下跌；Reuters 指 S&P bank index -2.3%。"],
  ["Materials", "-1.52%", "很弱", "強美元與 growth 擔憂壓住周期材料需求預期。"],
  ["Technology", "-1.85%", "最弱", "Reuters sector index 約 -2%，NVDA / MSFT / AAPL / META 全跌。"],
  ["Communication Services", "-1.92%", "最弱", "META -4.1% 拖累，platform trade 未能守住早段反彈。"],
  ["Chipmakers index", "-3.10%", "風險核心", "Reuters 指 chipmakers 是全日最重災區；AI funding 與出口管制疑慮雙重壓力。"],
];

const macroRows = [
  [
    "Fed / 利率預期",
    "Fed 12/09 加息至 4.00%-4.25%；FedWatch / Fed-funds futures 顯示 1 月 25bp 加息機率約 84%-85%。",
    "估值最怕 discount rate 繼續上升；即使長債收益率今日跌，短端政策路徑仍然偏鷹。",
  ],
  [
    "美債",
    "10Y 約 4.859%-4.86%，日內跌約 2.4bp；Reuters 指 2s/10s 收窄至約 10bp，接近兩年最平。",
    "長端下跌反映避險買債 / growth worry；但曲線趨平代表市場仍擔心政策利率壓住經濟。",
  ],
  [
    "美元",
    "DXY 約 105.91-105.93，升約 0.38%-0.40%，靠近 21 個月高位。",
    "美元強會壓住黃金、crypto、海外盈利換算，亦代表全球資金偏防守。",
  ],
  [
    "黃金",
    "Reuters：spot gold 2:05pm ET 報 $3,663.18（-1.8%）；Feb gold futures settle 約 $3,689.60（-1.4%）。",
    "避險需求未能抵銷強美元與再加息預期，金價短線仍看 DXY / real yield。",
  ],
  [
    "原油",
    "WTI 報價因 settlement / screen timestamp 不同約 $77.31-$77.52，日內小升約 0.1%-0.4%；Brent 約 $84.6。",
    "上週油價大跌後只是低位喘定；中東供應風險與供過於求預期互相拉扯。",
  ],
  [
    "PPI 前瞻",
    "11 月 PPI 12/15 8:30am ET 公布；Dow Jones 預期 headline -0.1% m/m、+6% y/y，core +0.2% m/m。",
    "若 core / services 熱過預期，市場會再加碼 Fed hike；若 headline 因能源跌而降溫，未必足以解除 core inflation 壓力。",
  ],
  [
    "CPI 背景",
    "BLS 11 月 CPI：headline -0.1% m/m、+3.7% y/y；core +0.2% m/m、+2.9% y/y。",
    "headline 已因能源回落降溫，但 Fed 更關心 core / services，這是市場未敢放心的原因。",
  ],
];

const cryptoRows = [
  ["BTC", "$46,421.47", "-3.20%", "跌穿 $47k，與美元走強 / risk-off 同步；$46k 是短線心理位。"],
  ["ETH", "$1,424.78", "-3.65%", "跌幅大過 BTC，反映高 beta crypto beta 被減倉。"],
  ["SOL", "$56.31", "-2.85%", "仍弱，但相對 ETH 略抗跌；$55-$56 是短線觀察區。"],
];

const stockRows = [
  ["NVDA", "$123.62 / -3.07%", "Reuters 指 NVDA 是 S&P 最大拖累；AI financing risk、出口管制疑慮和 CEO 關係新聞一齊壓估值。"],
  ["META", "$659.14 / -4.10%", "平台股最大跌幅之一；CNBC 指 Meta、Nvidia、Apple 等 Magnificent Seven 成員均收低。"],
  ["MSFT", "$428.19 / -2.66%", "與 Meta overnight outage 相關新聞一同拖累大型 software / cloud sentiment。"],
  ["AAPL", "$332.67 / -1.77%", "跟隨大型科技股下跌，防守屬性今日不明顯。"],
  ["JPM", "$294.09 / -2.91%", "CNBC 指 JPM 跌近 3%，銀行股延續一個月弱勢。"],
  ["BAC", "$44.26 / -2.36%", "金融系統 cyberattack 擔憂和 bank index bear-market 訊號令估值受壓。"],
  ["WFC", "$73.94 / -2.21%", "與大型銀行同步受壓，盤後輕微反彈但日內趨勢仍弱。"],
  ["TSLA", "$362.57 / +3.84%", "少數 mega-cap 逆市上升，支撐 consumer discretionary。"],
  ["ORCL", "$98.60 / +1.46%（盤後曾升約 1%-3%）", "Q2 revenue $22.1B、adj EPS $2.04、cloud revenue +80%，但 $135B debt 與負 free cash flow 仍是市場焦點。"],
  ["AMZN", "$253.28 / +0.35%", "逆市微升，顯示買盤仍偏向有 cash-flow 的 platform names。"],
  ["AMD", "$408.50 / -2.80%", "半導體 beta 跟隨 chipmaker index 下跌。"],
  ["Anthropic", "Reuters：約 +1.3%", "多間銀行啟動 coverage 後逆市升，但 broader AI infrastructure trade 仍然被融資疑慮壓住。"],
];

const technicalRows = [
  ["S&P 500", "6,985 / 7,000 / 7,066 / 7,150", "已失守 7,000；若未能快速收復 7,000-7,066，只可當反彈失敗後的防守市。"],
  ["Nasdaq", "23,300 / 23,600 / 23,900", "23,300 附近暫時守住；要重上 23,600-23,900 才算 AI trade 止血。"],
  ["Dow", "48,500 / 49,000", "收在 48,500 邊緣，銀行股若繼續跌，Dow 會較難反彈。"],
  ["Russell 2000", "2,620 / 2,650", "小型股跌穿 2,650 後，credit beta 未修復；反彈先看能否重上 2,650。"],
  ["VIX", "24.6 / 26", "VIX 未回落至 22 以下前，短線仍不宜過度追風險。"],
  ["10Y", "4.86% / 4.90%", "10Y 低於 4.90% 有助 growth，但若 DXY 與 Fed hike odds 繼續升，支持有限。"],
  ["BTC", "$46,000 / $47,000", "$46k 是短線防線；跌穿會加重 crypto equities 壓力。"],
];

const playbookRows = [
  ["PPI 熱過預期", "減少高 duration tech / unprofitable AI beta；留意 DXY 106、10Y 4.90%、VIX 26 是否同步突破。"],
  ["PPI 符合或偏冷", "可等 S&P 重新企穩 7,000、Nasdaq 重上 23,600 才分段買回 quality tech；不要單靠盤前期貨追。"],
  ["NVDA / chip 繼續失守", "SOXX / chip index 若再跌，AI trade 仍未去槓桿完成；優先保留現金和 defensive exposure。"],
  ["銀行股止跌", "若 JPM / BAC / WFC 回穩，Dow 和 breadth 會改善；否則任何 Nasdaq 反彈都偏脆弱。"],
  ["Oracle results 後續", "留意市場究竟買 cloud growth，還是重新聚焦 debt、capex、negative FCF；這會影響整條 AI infrastructure 鏈。"],
];

function Tone({ value }: { value: string }) {
  const trimmed = value.trim();
  const negative = trimmed.startsWith("-");
  const positive = trimmed.startsWith("+");
  return (
    <span className={positive ? "pos" : negative ? "neg" : "neutral"}>
      {value}
    </span>
  );
}

function Section({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="section">
      <div className="sectionTitle">
        <span>{id}</span>
        <h2>{title}</h2>
      </div>
      {children}
    </section>
  );
}

export default function USCloseBrief20261214() {
  return (
    <main className="page">
      <style>{`
        .page {
          width: 1120px;
          margin: 0 auto;
          padding: 34px;
          background: #f6f8fb;
          color: #172033;
          font-family: "Noto Sans TC", "PingFang TC", "Microsoft JhengHei", Arial, sans-serif;
          line-height: 1.48;
        }
        .hero { background: #102a43; color: white; border-radius: 22px; padding: 28px; border: 1px solid #243b53; }
        h1 { margin: 0; font-size: 34px; line-height: 1.08; letter-spacing: -0.02em; }
        .subtitle { margin-top: 10px; font-size: 16px; opacity: 0.92; }
        .meta { margin-top: 12px; font-size: 12px; opacity: 0.78; }
        .keyGrid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; margin-top: 16px; }
        .keyCard { background: white; border: 1px solid #d8e0ea; border-radius: 16px; padding: 14px; }
        .keyCard strong { display: block; color: #0f766e; margin-bottom: 5px; }
        .section { margin-top: 18px; background: white; border: 1px solid #dde5ef; border-radius: 20px; padding: 18px; }
        .sectionTitle { display: flex; align-items: center; gap: 10px; margin-bottom: 12px; }
        .sectionTitle span { background: #0f766e; color: white; border-radius: 999px; min-width: 30px; height: 30px; display: inline-flex; align-items: center; justify-content: center; font-weight: 800; }
        h2 { margin: 0; color: #102a43; font-size: 21px; }
        h3 { margin: 14px 0 8px; color: #0f766e; font-size: 17px; }
        p { margin: 7px 0; }
        ul, ol { margin: 0; padding-left: 19px; }
        li { margin: 6px 0; }
        table { width: 100%; border-collapse: collapse; font-size: 13px; }
        th { text-align: left; background: #eef4f8; color: #334e68; }
        th, td { border-bottom: 1px solid #e5edf4; padding: 9px; vertical-align: top; }
        .grid2 { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }
        .badge { display: inline-block; padding: 3px 8px; border-radius: 999px; background: #e6fffa; color: #0f766e; font-weight: 800; font-size: 12px; }
        .pos { color: #047857; font-weight: 800; }
        .neg { color: #b91c1c; font-weight: 800; }
        .neutral { color: #475569; font-weight: 800; }
        .note { color: #64748b; font-size: 12px; }
        .sourceList { columns: 2; font-size: 12px; }
        a { color: #1d4ed8; text-decoration: none; }
        .disclaimer { margin-top: 12px; padding: 12px; background: #f8fafc; border-radius: 14px; color: #475569; font-size: 12px; }
        @media print { .page { width: auto; padding: 24px; } .section { break-inside: avoid; } }
      `}</style>
      <section className="hero">
        <h1>美股收盤懶人包｜完整版</h1>
        <div className="subtitle">
          {reportDate} 收市｜早段反彈蒸發，AI / 銀行沽壓拖累三大指數跌逾 1%
        </div>
        <div className="meta">
          {publishedAt}｜報告語言：繁體中文（自然廣東話）｜Crypto：Binance Vision 21:00 UTC 1分鐘 close
        </div>
      </section>

      <div className="keyGrid">
        <div className="keyCard"><strong>大市</strong>S&P 6,984.58（-1.15%）、Nasdaq 23,308.75（-1.18%）、Dow 48,499.55（-1.01%）；Russell -0.97%、VIX +5.85%。</div>
        <div className="keyCard"><strong>主因</strong>AI financing / chip 政策風險未散，銀行股延續 bear-market 壓力；市場繼續 sell the rally。</div>
        <div className="keyCard"><strong>留意</strong>12/15 PPI、FedWatch 1月加息機率、ORCL 業績後反應、S&P 7,000、NVDA / bank stocks、BTC $46k。</div>
      </div>

      <Section id="01" title="30秒重點">
        <ul>{keyPoints.map((point) => <li key={point}>{point}</li>)}</ul>
      </Section>

      <Section id="02" title="大市一眼睇">
        <table>
          <thead><tr><th>資產</th><th>收市</th><th>升跌</th><th>白話解讀</th><th>來源</th></tr></thead>
          <tbody>{indexRows.map((row) => <tr key={row.asset}><td><strong>{row.asset}</strong></td><td>{row.close}</td><td><Tone value={row.change} /></td><td>{row.read}</td><td>{row.source}</td></tr>)}</tbody>
        </table>
      </Section>

      <Section id="03" title="今日市場升跌原因">
        <ul>{marketReasons.map((item) => <li key={item}>{item}</li>)}</ul>
      </Section>

      <Section id="04" title="板塊熱度圖與紅綠燈">
        <table>
          <thead><tr><th>板塊 / 口徑</th><th>1日變動</th><th>紅綠燈</th><th>解讀</th></tr></thead>
          <tbody>{sectorRows.map(([sector, move, status, read]) => <tr key={sector}><td><strong>{sector}</strong></td><td><Tone value={move} /></td><td><span className="badge">{status}</span></td><td>{read}</td></tr>)}</tbody>
        </table>
        <p className="note">口徑：Reuters sector index 指 8 個 S&P 500 板塊跌、3 個升，technology 約 -2%、utilities +0.8%；ETF / 市場 tape proxy 顯示只有 2 個板塊上升。本文用 Reuters 做主敘事，詳細紅綠燈用 ETF / market tape proxy，已標示差異。</p>
      </Section>

      <Section id="05" title="宏觀白話版">
        <table>
          <thead><tr><th>項目</th><th>數字</th><th>點解重要</th></tr></thead>
          <tbody>{macroRows.map(([name, value, read]) => <tr key={name}><td><strong>{name}</strong></td><td>{value}</td><td>{read}</td></tr>)}</tbody>
        </table>
      </Section>

      <Section id="06" title="BTC / ETH / SOL（Binance 4:00pm ET 附近價格）">
        <table>
          <thead><tr><th>Crypto</th><th>Binance Vision 21:00 UTC close</th><th>24h 變動</th><th>解讀</th></tr></thead>
          <tbody>{cryptoRows.map(([name, price, move, read]) => <tr key={name}><td><strong>{name}</strong></td><td>{price}</td><td><Tone value={move} /></td><td>{read}</td></tr>)}</tbody>
        </table>
        <p className="note">冬令時間美股 4:00pm ET = 21:00 UTC。使用 Binance Vision public data 1-minute klines；Binance 直接 API 在本環境可能受地區限制，因此以 data-api.binance.vision 作可重現 proxy。</p>
      </Section>

      <Section id="07" title="重點股票與 AI trade">
        <table>
          <thead><tr><th>股票</th><th>收市 / 變動</th><th>重點</th></tr></thead>
          <tbody>{stockRows.map(([name, value, read]) => <tr key={name}><td><strong>{name}</strong></td><td>{value}</td><td>{read}</td></tr>)}</tbody>
        </table>
      </Section>

      <Section id="08" title="五大新聞 / 事件焦點">
        <ol>
          <li><strong>三大指數全面跌逾 1%：</strong>CNBC / Reuters / AP 均指 S&P 500、Nasdaq、Dow 在早段上升後倒跌，確認買盤仍未敢追。</li>
          <li><strong>AI gloom thickens：</strong>Nscale 暫停 Anthropic-linked West Virginia data center、NVDA filing 提到 AI financing risk，令 chip / AI infrastructure trade 仍被減倉。</li>
          <li><strong>銀行股壓力延續：</strong>CNBC 指 JPM、BAC、WFC 因全球金融系統 cyberattack 憂慮受壓；Reuters 指 S&P bank index -2.3%。</li>
          <li><strong>Fed / PPI 成為本週核心宏觀事件：</strong>市場等 12/15 PPI，FedWatch 對 1 月 hike 機率升至約 84%-85%。</li>
          <li><strong>Oracle 業績提供 AI capex 壓力測試：</strong>cloud revenue +80% 與強 guidance 正面，但 $135B debt、$24.4B negative FCF 令市場仍要評估 AI capacity 是否值這個槓桿。</li>
        </ol>
      </Section>

      <Section id="09" title="資金流向與市場廣度">
        <div className="grid2">
          <div>
            <h3>資金流向</h3>
            <ul>
              <li>買盤轉向防守：utilities 是少數綠色板塊，VIX 同步上升。</li>
              <li>AI / chip 被集中減倉，NVDA、AMD、META、MSFT、AAPL 都收低。</li>
              <li>銀行股延續跌勢，credit / cyber risk premium 未消化。</li>
              <li>美元走強壓住黃金與 crypto，risk asset beta 同步降溫。</li>
            </ul>
          </div>
          <div>
            <h3>廣度</h3>
            <ul>
              <li>Reuters 指 Nasdaq 下跌股份 3,242 隻、上升 1,680 隻，市場廣度偏弱。</li>
              <li>Russell 2000 -0.97%，小型股未有避險買盤。</li>
              <li>sector 口徑有差異，但一致訊號是 tech / banks 領跌，utilities 相對抗跌。</li>
            </ul>
          </div>
        </div>
      </Section>

      <Section id="10" title="技術位與風險位">
        <table>
          <thead><tr><th>標的</th><th>位</th><th>操作含意</th></tr></thead>
          <tbody>{technicalRows.map(([name, level, read]) => <tr key={name}><td><strong>{name}</strong></td><td>{level}</td><td>{read}</td></tr>)}</tbody>
        </table>
      </Section>

      <Section id="11" title="明日交易計劃 / 觀察清單">
        <table>
          <thead><tr><th>場景</th><th>行動框架</th></tr></thead>
          <tbody>{playbookRows.map(([scenario, action]) => <tr key={scenario}><td><strong>{scenario}</strong></td><td>{action}</td></tr>)}</tbody>
        </table>
      </Section>

      <Section id="12" title="來源、口徑與免責聲明">
        <p><strong>數據衝突處理：</strong>三大指數採 CNBC / Reuters / AP 一致口徑。Russell、VIX、DXY、10Y、商品因不同 source 的 settlement / screen timestamp 會有小差異，本文用區間或標明來源。板塊方面 Reuters sector index 與 ETF proxy 對正負板塊數有差異，本文已列明並優先採 Reuters 作主敘事。Crypto 採 Binance Vision 2026-12-14 21:00 UTC 1m close，24h 變動對比 2026-12-13 21:00 UTC。</p>
        <ul className="sourceList">{sources.map((source) => <li key={source.url}><a href={source.url}>{source.name}</a></li>)}</ul>
        <p className="disclaimer">{disclaimer}</p>
      </Section>
    </main>
  );
}
