import React from "react";

const reportDate = "2026-12-15";
const publishedAt =
  "香港時間 2026-12-16 09:00（週三更新；最新交易日為美股 12/15 收市）";

const disclaimer =
  "免責聲明：以上內容僅供教育及資訊參考，並不構成任何投資建議、招攬、要約或買賣任何金融產品的推薦。市場有風險，投資可升可跌，過往表現不代表未來回報。請按自身風險承受能力、投資目標及財務狀況獨立判斷，必要時諮詢持牌專業人士。";

const sources = [
  {
    name: "CNBC - Dow tumbles nearly 800 points and wipes out 2026 gains",
    url: "https://www.cnbc.com/2026/12/14/stock-market-today-live-updates.html",
  },
  {
    name: "AP News - How major US stock indexes fared Tuesday 12/15/2026",
    url: "https://apnews.com/article/wall-street-stocks-dow-nasdaq-37b550b57015b933455a6c8c7a94d4cc",
  },
  {
    name: "AP News - Stocks fall again on Wall Street as Big Tech remains unsteady",
    url: "https://apnews.com/article/stock-markets-ai-earnings-oil-4f089a26e21e8fa2b92123be84a96381",
  },
  {
    name: "Reuters - S&P 500 tumbles as bank, energy losses blunt AI gains; Oracle rises",
    url: "https://www.reuters.com/business/wall-st-futures-rebound-oracle-results-ease-ai-nervousness-2026-12-15/",
  },
  {
    name: "BLS - Producer Price Index News Release November 2026",
    url: "https://www.bls.gov/news.release/archives/ppi_12152026.htm",
  },
  {
    name: "Newsquawk - US market wrap Dec. 15, 2026",
    url: "https://www.newsquawk.com/headlines/us-market-wrap---equity-weakness-sees-traders-unwind-hawkish-fed-bets-steepening-the-curve",
  },
  {
    name: "InvestingLive - Americas FX news wrap Dec. 15, 2026",
    url: "https://investinglive.com/news/investinglive-americas-fx-news-wrap-15-dec-dow-and-nasdaq-erase-their-2026-gains/",
  },
  {
    name: "Nasdaq/Barchart - Dollar erases early gains as crude prices and bond yields fall",
    url: "https://www.nasdaq.com/articles/dollar-erases-early-gains-crude-prices-and-bond-yields-fall",
  },
  {
    name: "SquawkFlow - Market today Dec. 15, 2026",
    url: "https://squawkflow.com/market-today",
  },
  {
    name: "Akyla Markets - US large caps sector performance",
    url: "https://markets.akyla.ai/charts/sector-heatmap",
  },
  {
    name: "Motley Fool - Nvidia / AMD / Broadcom Dec. 15 close",
    url: "https://www.fool.com/coverage/stock-market-today/2026/12/15/stock-market-today-dec-15-why-nvidia-stock-plunged-today-as-amd-and-broadcom-bucked-the-semiconductor-sell-off/",
  },
  {
    name: "FinancialAdvsr - Markets in 5 Dec. 15 major stocks",
    url: "https://www.financialadvsr.com/markets",
  },
  {
    name: "CNBC - Stocks making the biggest moves Tuesday",
    url: "https://www.cnbc.com/2026/12/15/stocks-moving-the-most-today-live-updates.html",
  },
  {
    name: "Binance Vision data API klines",
    url: "https://data-api.binance.vision/",
  },
];

const keyPoints = [
  "美股星期二再度 sell-the-rally：Dow -786.04 點（-1.62%）收 47,713.51，S&P 500 -1.30% 收 6,893.46，Nasdaq -0.87% 收 23,106.43；Dow / Nasdaq 年初至今轉負。",
  "CNBC / AP 一致指 Big Tech 仍然不穩，AI 利潤、融資與 Fed 再加息風險壓住風險胃納；S&P 500 只剩約 +0.7% YTD。",
  "PPI 表面降溫但核心偏熱：BLS 11 月 final demand PPI -0.1% m/m、+5.7% y/y，但服務 +0.5%，core（扣食品、能源、trade services）+0.4%，令市場擔心 2027 繼續加息。",
  "板塊全線紅：SquawkFlow / Akyla 顯示 11 個 Select Sector SPDR 全跌；Real Estate -0.07%、Utilities -0.62% 最抗跌，Energy -2.26%、Materials -2.24%、Industrials -1.83% 最弱。",
  "股票層面分化：ORCL +9.86%、NET +10.27% 證明仍有 AI deal 買盤，但 NVDA -3.56% 至 $119.22、52 週新低，銀行 / 能源 / 工業拖累更廣。",
  "Crypto 用 Binance Vision 2026-12-15 21:00 UTC（4:00pm ET）計：BTC $45,404.44（24h -2.19%）、ETH $1,403.56（-1.49%）、SOL $55.83（-0.85%）。",
];

const indexRows = [
  {
    asset: "Dow Jones",
    close: "47,713.51",
    change: "-786.04 / -1.62%",
    read: "跌幅最重，並抹去年初至今升幅；金融、工業與 Nvidia 拖累藍籌指數。",
    source: "CNBC / AP / MarketWatch",
  },
  {
    asset: "S&P 500",
    close: "6,893.46",
    change: "-91.12 / -1.30%",
    read: "連跌第二日，跌穿 6,900；距離 10 月高位的年內升幅大幅收窄，只餘約 +0.7% YTD。",
    source: "CNBC / AP",
  },
  {
    asset: "Nasdaq Composite",
    close: "23,106.43",
    change: "-202.32 / -0.87%",
    read: "科技股跌幅較 Dow 輕，但 Nasdaq 亦轉為全年負回報；AI trade 未算止血。",
    source: "CNBC / AP / MarketWatch",
  },
  {
    asset: "Russell 2000",
    close: "2,585.55",
    change: "-1.34%（SquawkFlow -1.36%）",
    read: "小型股同步走弱，反映壓力已由 mega-cap 擴散到 credit / domestic cyclicals。",
    source: "Schwab / SquawkFlow / Vestelio",
  },
  {
    asset: "VIX",
    close: "25.40",
    change: "+3.21%",
    read: "升穿 25，說明避險與 hedging demand 未退；短線反彈要先看 VIX 能否回到 24 以下。",
    source: "SquawkFlow / Vestelio",
  },
];

const marketReasons = [
  "核心 PPI 熱過預期是今日宏觀觸發點：headline -0.1% 符合預期，但 CNBC / BLS 顯示 core PPI +0.4%，高過 +0.2% 預期，令 Fed 2027 繼續收緊的尾部風險升溫。",
  "AI trade 買盤只集中在少數贏家：Oracle 業績和 $42B 新 AI 合約帶動 ORCL / NET，但 CNBC 指 Nvidia 跌逾 3%、創年內新低，代表市場仍在質疑 AI capex 回報。",
  "金融與能源拖低廣度：Reuters 盤中已指 bank / energy losses blunt AI gains；收市時 Select Sector SPDR 11 個板塊全跌，Energy / Materials / Industrials 最弱。",
  "利率定價變得矛盾：Newsquawk 指股市弱令交易員削減部分 hawkish Fed bets，前端收益率下行；但市場仍看到 1 月加息風險（Nasdaq/Barchart 約 83%）。",
  "Dow / Nasdaq 年內轉負放大情緒壓力：CNBC 指 Dow YTD -0.7%、Nasdaq YTD -0.6%，市場由『年底 rally』變成『守住全年回報』。",
  "油價跌至低位並未帶來風險偏好：WTI 跌至約 $76.08，理論上有助 headline inflation，但市場更擔心需求 / 增長放慢和供應過剩。",
];

const sectorRows = [
  [
    "Real Estate / XLRE",
    "-0.07%",
    "最抗跌",
    "長端收益率無大升，地產只是微跌；但仍未見真正 risk-on。",
  ],
  [
    "Utilities / XLU",
    "-0.62%",
    "防守",
    "全線下跌市中相對抗跌，資金偏向低 beta / dividend 防守。",
  ],
  [
    "Communication Services / XLC",
    "-0.77%",
    "偏弱",
    "大型平台股未再深跌，但 sector 仍紅；META -0.22% 算相對抗跌。",
  ],
  [
    "Technology / XLK",
    "-0.78%",
    "偏弱",
    "ORCL / NET / AMD 抵消部分 NVDA、AAPL、MSFT 壓力，但 AI 懷疑仍未解除。",
  ],
  [
    "Consumer Staples / XLP",
    "-1.29%",
    "弱",
    "防守板塊都跟跌，代表拋售不只是高 beta 出事。",
  ],
  ["Health Care / XLV", "-1.41%", "弱", "PFE 等個股拖累，醫療未成避風港。"],
  [
    "Consumer Discretionary / XLY",
    "-1.53%",
    "弱",
    "TSLA +1% 有消息支持，但 Amazon、Home Depot 類 rate-sensitive / consumer names 承壓。",
  ],
  [
    "Financials / XLF",
    "-1.58%",
    "很弱",
    "銀行與信用卡相關股份受 credit-loss / 加息憂慮拖累；AXP 亦被點名受壓。",
  ],
  ["Industrials / XLI", "-1.83%", "很弱", "增長放慢與 capex 疑慮拖累周期股。"],
  [
    "Materials / XLB",
    "-2.24%",
    "最弱之一",
    "美元仍高、需求憂慮升溫，材料股承壓。",
  ],
  [
    "Energy / XLE",
    "-2.26%",
    "最弱",
    "WTI -1.9% 至約 $76.08，供應過剩 / 需求擔心蓋過地緣風險。",
  ],
];

const macroRows = [
  [
    "PPI / 通脹",
    "BLS：11 月 final demand PPI -0.1% m/m、+5.7% y/y；goods -1.4%、energy -6.8%、services +0.5%；扣食品、能源、trade services +0.4% m/m、+4.9% y/y。",
    "headline 因汽油 -15.6% 下降，但 services / core 偏熱，令市場覺得 Fed 未能放心。",
  ],
  [
    "Fed / 利率預期",
    "Nasdaq/Barchart 指 1 月 25bp 加息機率約 83%；Newsquawk 指至 2027 年 9 月約 46bp tightening 被定價，低過完全兩次加息。",
    "股市大跌令市場削減部分 hawkish bets，但核心通脹仍令政策錯誤風險存在。",
  ],
  [
    "美債",
    "InvestingLive late session：2Y 4.683%（-5.3bp）、10Y 4.8372%（-2.2bp）、30Y 5.2425%（近持平）；Newsquawk settlement 10Y 4.839%、30Y 5.243%。",
    "前端跌得多代表避險與削減加息押注；曲線略 steepen，但絕對利率仍高，估值壓力未消失。",
  ],
  [
    "美元",
    "Nasdaq/Barchart：DXY -0.17%，早段曾因 PPI / Empire State 數據上升，之後隨油價與收益率回落而倒跌。",
    "美元由高位回落有助黃金，但 risk-off 下未能救回股票與 crypto。",
  ],
  [
    "黃金",
    "InvestingLive：gold +1.13% 至 $3,706.45；Nasdaq/Barchart 指 Feb COMEX gold +1.31%。",
    "收益率與美元回落令黃金反彈，資金有避險味道。",
  ],
  [
    "原油",
    "Newsquawk / InvestingLive：WTI settle $76.08（約 -1.9%）、Brent $83.17（約 -1.9%）。",
    "供應過剩與需求擔心壓過伊朗 / 航運風險；能源股因此成最弱板塊。",
  ],
  [
    "製造業 / 其他數據",
    "Nasdaq/Barchart：紐約 Fed Empire manufacturing general business conditions 升至 15.9，高過約 10.8 預期。",
    "經濟未即時失速，但這亦令 Fed 更難快速轉鴿。",
  ],
];

const cryptoRows = [
  [
    "BTC",
    "$45,404.44",
    "-2.19%",
    "跟隨 risk-off 下跌，但守在 $45k 上方；若跌穿 $45k，crypto beta 會再受壓。",
  ],
  [
    "ETH",
    "$1,403.56",
    "-1.49%",
    "跌幅略細過 BTC，但 $1,400 是心理位，失守會拖累 alt beta。",
  ],
  ["SOL", "$55.83", "-0.85%", "相對最抗跌，但仍未脫離 $55-$56 防守區。"],
];

const stockRows = [
  [
    "NVDA",
    "$119.22 / -3.56%",
    "CNBC / Motley Fool 指創 52 週 / 年內新低；中國 chip shipment 暫停、AI 競爭與 capex 回報疑慮令股價年內跌逾三成。",
  ],
  [
    "ORCL",
    "$108.32 / +9.86%",
    "Q2 EPS / revenue beat、Q3 指引強；Reuters / CNBC 指 $42B 新 AI 合約和 cloud demand 支持股價，但高債務與負 FCF 仍是估值壓力測試。",
  ],
  [
    "NET",
    "$343.54 / +10.27%",
    "CNBC / SquawkFlow 指 Cloudflare 因 $8.6B 七年 AI infrastructure deal 大升，cybersecurity 股一度反彈。",
  ],
  [
    "AMD",
    "$415.79 / +1.78%",
    "在 NVDA 下跌時逆市上升，顯示 AI / chip 內部出現 rotation，而非整個半導體一面倒。",
  ],
  [
    "AVGO",
    "$349.95 / +0.53%",
    "跟 AMD 一樣略升，受 Oracle / AI deal 氣氛支持。",
  ],
  ["AAPL", "$327.68 / -1.50%", "大型科技跟市跌，防守屬性今日未能發揮。"],
  [
    "MSFT",
    "$422.28 / -1.38%",
    "AI / cloud multiple 受核心 PPI 與 discount-rate risk 壓住。",
  ],
  [
    "META",
    "$657.72 / -0.22%",
    "相對抗跌；Oracle 指與 Google / Meta 有大型 AI contracts，幫助限制跌幅。",
  ],
  [
    "AMZN",
    "$250.87 / -0.95%",
    "consumer / cloud beta 同步承壓，但跌幅少過指數。",
  ],
  [
    "TSLA",
    "$366.18 / +1.00%",
    "Reuters / CNBC 指歐盟批准 assisted-driving rollout，令 TSLA 逆市上升。",
  ],
  ["JPM", "$290.41 / -1.25%", "金融股受高利率與 credit risk 重新定價拖累。"],
  [
    "BAC / WFC",
    "$44.21 / -0.11%；$73.23 / -0.96%",
    "銀行股未有全面崩，但 XLF -1.58% 顯示金融仍是大市壓力源。",
  ],
  [
    "AXP",
    "約 -2.8%",
    "Investing.com 指金融股轉弱與 credit-card charge-off 風險令 AXP 受壓。",
  ],
];

const technicalRows = [
  [
    "S&P 500",
    "6,893 / 6,900 / 7,000",
    "收穿 6,900，短線先看能否快速收復 6,900；7,000 變回上方阻力。",
  ],
  [
    "Nasdaq Composite",
    "23,100 / 23,300 / 23,600",
    "23,100 是即市防線；要重上 23,300-23,600，AI trade 才算有止跌信號。",
  ],
  [
    "Dow",
    "47,700 / 48,500",
    "Dow 抹去年內升幅；若不能收復 48,500，藍籌情緒仍偏弱。",
  ],
  [
    "Russell 2000",
    "2,585 / 2,620 / 2,650",
    "跌穿昨日 2,620 附近，小型股 beta 需要先重上 2,620 才有改善。",
  ],
  [
    "VIX",
    "25.4 / 24 / 27",
    "VIX 高於 25 不利追貨；回落至 24 以下才算短線壓力舒緩。",
  ],
  [
    "10Y",
    "4.84% / 4.90%",
    "10Y 未突破 4.90%，但絕對水平仍高；若再上 4.90%，growth multiple 會再受壓。",
  ],
  [
    "BTC",
    "$45,400 / $45,000 / $46,400",
    "$45k 是短線防線；重上昨日 4pm ET 附近 $46.4k 才算 risk appetite 回暖。",
  ],
];

const playbookRows = [
  [
    "PPI 後加息定價再升",
    "避免追高 duration tech；盯 DXY 106、2Y 4.70%、VIX 27 是否同步突破。",
  ],
  [
    "市場削減 hawkish bets 但股市仍跌",
    "這代表增長 / 盈利擔心大過利率 relief；優先 quality balance sheet，不急於買 cyclicals。",
  ],
  [
    "NVDA 繼續創新低",
    "AI trade 未完成去槓桿；ORCL / NET 的利好只能視作局部，而非整個板塊 reversal。",
  ],
  [
    "ORCL / NET 延續強勢",
    "可觀察 AI infrastructure winners 是否能帶動 AVGO / AMD / software，但必須配合 S&P 收復 6,900。",
  ],
  [
    "Energy / banks 止跌",
    "若 XLE、XLF 企穩，市場廣度才會改善；否則 Nasdaq 單日反彈仍可能脆弱。",
  ],
  [
    "Crypto 跌穿 $45k BTC",
    "會加重高 beta sentiment 壓力；若 BTC 守 $45k 並重上 $46.4k，才算風險胃納略回來。",
  ],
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

export default function USCloseBrief20261215() {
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
          {reportDate} 收市｜Dow / Nasdaq 年初至今轉負，核心 PPI
          偏熱壓住風險胃納
        </div>
        <div className="meta">
          {publishedAt}｜報告語言：繁體中文（自然廣東話）｜Crypto：Binance
          Vision 21:00 UTC 1分鐘 close
        </div>
      </section>

      <div className="keyGrid">
        <div className="keyCard">
          <strong>大市</strong>S&P 6,893.46（-1.30%）、Nasdaq
          23,106.43（-0.87%）、Dow 47,713.51（-1.62%）；Russell -1.34%、VIX
          +3.21%。
        </div>
        <div className="keyCard">
          <strong>主因</strong>核心 PPI +0.4% 高過預期、AI 回報疑慮未散；ORCL /
          NET 反彈被 NVDA、金融、能源弱勢抵消。
        </div>
        <div className="keyCard">
          <strong>留意</strong>S&P 6,900 / 7,000、VIX 25、NVDA
          年內低位、FedWatch 1 月 hike odds、BTC $45k。
        </div>
      </div>

      <Section id="01" title="30秒重點">
        <ul>
          {keyPoints.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
      </Section>

      <Section id="02" title="大市一眼睇">
        <table>
          <thead>
            <tr>
              <th>資產</th>
              <th>收市</th>
              <th>升跌</th>
              <th>白話解讀</th>
              <th>來源</th>
            </tr>
          </thead>
          <tbody>
            {indexRows.map((row) => (
              <tr key={row.asset}>
                <td>
                  <strong>{row.asset}</strong>
                </td>
                <td>{row.close}</td>
                <td>
                  <Tone value={row.change} />
                </td>
                <td>{row.read}</td>
                <td>{row.source}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Section>

      <Section id="03" title="今日市場升跌原因">
        <ul>
          {marketReasons.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </Section>

      <Section id="04" title="板塊熱度圖與紅綠燈">
        <table>
          <thead>
            <tr>
              <th>板塊 / 口徑</th>
              <th>1日變動</th>
              <th>紅綠燈</th>
              <th>解讀</th>
            </tr>
          </thead>
          <tbody>
            {sectorRows.map(([sector, move, status, read]) => (
              <tr key={sector}>
                <td>
                  <strong>{sector}</strong>
                </td>
                <td>
                  <Tone value={move} />
                </td>
                <td>
                  <span className="badge">{status}</span>
                </td>
                <td>{read}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="note">
          口徑：Sector performance 以 Select Sector SPDR ETF（Akyla / SquawkFlow
          4:00pm ET）為主；Reuters 盤中敘事指出 bank / energy losses 抵消 AI
          gains，與收市 ETF 紅綠燈一致。
        </p>
      </Section>

      <Section id="05" title="宏觀白話版">
        <table>
          <thead>
            <tr>
              <th>項目</th>
              <th>數字</th>
              <th>點解重要</th>
            </tr>
          </thead>
          <tbody>
            {macroRows.map(([name, value, read]) => (
              <tr key={name}>
                <td>
                  <strong>{name}</strong>
                </td>
                <td>{value}</td>
                <td>{read}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Section>

      <Section id="06" title="BTC / ETH / SOL（Binance 4:00pm ET 附近價格）">
        <table>
          <thead>
            <tr>
              <th>Crypto</th>
              <th>Binance Vision 21:00 UTC close</th>
              <th>24h 變動</th>
              <th>解讀</th>
            </tr>
          </thead>
          <tbody>
            {cryptoRows.map(([name, price, move, read]) => (
              <tr key={name}>
                <td>
                  <strong>{name}</strong>
                </td>
                <td>{price}</td>
                <td>
                  <Tone value={move} />
                </td>
                <td>{read}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="note">
          冬令時間美股 4:00pm ET = 21:00 UTC。使用 Binance Vision public data
          1-minute klines；Binance 直接 API 在本環境可能受地區限制，因此以
          data-api.binance.vision 作可重現 proxy。24h 對比 2026-12-14 21:00
          UTC。
        </p>
      </Section>

      <Section id="07" title="重點股票與 AI trade">
        <table>
          <thead>
            <tr>
              <th>股票</th>
              <th>收市 / 變動</th>
              <th>重點</th>
            </tr>
          </thead>
          <tbody>
            {stockRows.map(([name, value, read]) => (
              <tr key={name}>
                <td>
                  <strong>{name}</strong>
                </td>
                <td>{value}</td>
                <td>{read}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Section>

      <Section id="08" title="五大新聞 / 事件焦點">
        <ol>
          <li>
            <strong>Dow / Nasdaq 年內轉負：</strong>CNBC 指 Dow YTD
            -0.7%、Nasdaq YTD -0.6%，S&P 500 亦只餘約 +0.7% YTD。
          </li>
          <li>
            <strong>核心 PPI 打亂降通脹敘事：</strong>BLS headline -0.1%
            受能源拖低，但 services +0.5%、core +0.4%，市場擔心 Fed 2027
            繼續加息。
          </li>
          <li>
            <strong>Oracle / Cloudflare 有好消息但不能救市：</strong>ORCL
            +9.86%、NET +10.27%，但 broader market 仍由銀行、能源、工業和 NVDA
            拖低。
          </li>
          <li>
            <strong>Nvidia 創低：</strong>NVDA -3.56% 至 $119.22，Motley Fool
            指受中國 chip shipment / 競爭疑慮拖累；CNBC 稱其壓住 Dow。
          </li>
          <li>
            <strong>油價與收益率回落：</strong>WTI 約 -1.9%、2Y / 10Y
            下行，但市場把它解讀成需求與政策錯誤風險，而非單純利好。
          </li>
        </ol>
      </Section>

      <Section id="09" title="資金流向與市場廣度">
        <div className="grid2">
          <div>
            <h3>資金流向</h3>
            <ul>
              <li>
                11 個 S&P sector ETF
                全跌，說明不是單一科技股事件，而是廣泛減風險。
              </li>
              <li>
                資金只願意買有明確 AI contract / earnings catalyst 的
                ORCL、NET，未願意全面買回 AI beta。
              </li>
              <li>黃金反彈、前端收益率回落，反映避險買盤存在。</li>
              <li>Crypto 同步下跌，risk asset beta 未能受美元回落支持。</li>
            </ul>
          </div>
          <div>
            <h3>廣度</h3>
            <ul>
              <li>AP 指賣壓廣泛，超過 80% S&P 500 成份股下跌。</li>
              <li>
                SquawkFlow tracked group：37 隻升、165 隻跌、1
                隻不變，跌多升少。
              </li>
              <li>
                Russell 2000 -1.34%，小型股比 Nasdaq 更弱，代表 domestic beta
                未有承接。
              </li>
            </ul>
          </div>
        </div>
      </Section>

      <Section id="10" title="技術位與風險位">
        <table>
          <thead>
            <tr>
              <th>標的</th>
              <th>位</th>
              <th>操作含意</th>
            </tr>
          </thead>
          <tbody>
            {technicalRows.map(([name, level, read]) => (
              <tr key={name}>
                <td>
                  <strong>{name}</strong>
                </td>
                <td>{level}</td>
                <td>{read}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Section>

      <Section id="11" title="明日交易計劃 / 觀察清單">
        <table>
          <thead>
            <tr>
              <th>場景</th>
              <th>行動框架</th>
            </tr>
          </thead>
          <tbody>
            {playbookRows.map(([scenario, action]) => (
              <tr key={scenario}>
                <td>
                  <strong>{scenario}</strong>
                </td>
                <td>{action}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Section>

      <Section id="12" title="來源、口徑與免責聲明">
        <p>
          <strong>數據衝突處理：</strong>三大指數採 CNBC / AP / MarketWatch
          一致收市口徑（S&P 500 6,893.46；Dow 47,713.51；Nasdaq
          23,106.43）。部分即時頁面對 S&P / Russell 有 0.01%-0.02%
          級別差異（例如 Vestelio 顯示 S&P 6,894.26、SquawkFlow Russell
          -1.36%），本文優先採 CNBC / AP 指數收市，Russell / VIX 則採 SquawkFlow
          / Schwab / Vestelio 交叉核對。Crypto 採 Binance Vision 2026-12-15
          21:00 UTC 1m close，24h 變動對比 2026-12-14 21:00 UTC。
        </p>
        <ul className="sourceList">
          {sources.map((source) => (
            <li key={source.url}>
              <a href={source.url}>{source.name}</a>
            </li>
          ))}
        </ul>
        <p className="disclaimer">{disclaimer}</p>
      </Section>
    </main>
  );
}
