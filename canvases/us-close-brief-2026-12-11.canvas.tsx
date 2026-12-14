import React from "react";

const reportDate = "2026-12-11";
const publishedAt =
  "香港時間 2026-12-14 09:00（週一更新；最新交易日為美股 12/11 收市）";

const disclaimer =
  "免責聲明：以上內容僅供教育及資訊參考，並不構成任何投資建議、招攬、要約或買賣任何金融產品的推薦。市場有風險，投資可升可跌，過往表現不代表未來回報。請按自身風險承受能力、投資目標及財務狀況獨立判斷，必要時諮詢持牌專業人士。";

const sources = [
  {
    name: "CNBC - Stock market news for Dec. 11, 2026",
    url: "https://www.cnbc.com/2026/12/10/stock-market-today-live-updates.html",
  },
  {
    name: "Reuters via Investing.com - Nasdaq, S&P 500 end higher",
    url: "https://www.investing.com/news/economy-news/us-stock-futures-inch-lower-after-ai-ratehike-bets-drive-selloff-5081520",
  },
  {
    name: "Reuters via Yahoo Finance - US stocks end mostly higher and bonds gain",
    url: "https://finance.yahoo.com/markets/stocks/articles/stocks-slide-ai-financing-worries-013122665.html",
  },
  {
    name: "AP News - How major US stock indexes fared Friday 12/11/2026",
    url: "https://apnews.com/article/wall-street-stocks-dow-nasdaq-33be69a04075b597a0b49321d8698ea1",
  },
  {
    name: "BLS - Consumer Price Index November 2026",
    url: "https://www.bls.gov/news.release/archives/cpi_12102026.htm",
  },
  {
    name: "Federal Reserve - FOMC statement Dec. 9, 2026",
    url: "https://www.federalreserve.gov/newsevents/pressreleases/monetary20261209a.htm",
  },
  {
    name: "Federal Reserve - December 2026 economic projections",
    url: "https://www.federalreserve.gov/monetarypolicy/fomcprojtabl20261209.htm",
  },
  {
    name: "Reuters via Investing.com - Fed officials discuss further hikes",
    url: "https://www.investing.com/news/economy-news/fed-policymakers-express-concerns-about-inflation-path-5082488",
  },
  {
    name: "Reuters via Investing.com - Nscale pauses Anthropic data-center work",
    url: "https://www.investing.com/news/stock-market-news/nscale-to-temporarily-pause-work-west-virginia-ai-campus-over-financing-delays-5077953",
  },
  {
    name: "CNBC - Nscale financing pressure",
    url: "https://www.cnbc.com/2026/12/11/the-tech-download-nscale-financing.html",
  },
  {
    name: "Yahoo Finance chart data",
    url: "https://query1.finance.yahoo.com/v8/finance/chart/%5EGSPC",
  },
  {
    name: "Binance public data documentation",
    url: "https://github.com/binance/binance-public-data",
  },
  {
    name: "Binance Vision data API klines",
    url: "https://data-api.binance.vision/",
  },
];

const keyPoints = [
  "美股星期五是 partial rebound：Nasdaq +1.09%、S&P 500 +0.28%，但 Dow -0.31%、Russell 2000 -0.26%，反映科技反彈有力，但大市修復未算全面。",
  "收市數字：Dow 48,993.88（-154.71 / -0.31%）、S&P 500 7,066.17（+19.60 / +0.28%）、Nasdaq 23,587.96（+253.62 / +1.09%）；VIX 回落至 23.25。",
  "板塊分化：Reuters 指科技 +1.2%、PHLX 半導體 +4.2% 是最大支持；能源因油價約跌 6% 成最大拖累，Yahoo ETF proxy 顯示 XLE -4.81%。",
  "宏觀訊號兩面睇：油價急跌、10Y 回落至約 4.88%-4.90%，幫助 risk appetite；但 Fed 官員 Waller、Cook、Goolsbee 仍強調 2027 可能再加息，令尾市升幅收窄。",
  "AI trade 未完全解除警報：NVDA +1.56%、SOXX +3.89% 反彈，但 CRWV -7.24%、NBIS -6.58%、IREN -12.23%，neocloud 融資風險繼續被市場減價。",
  "Crypto 用 Binance Vision 2026-12-11 21:00 UTC 1m close（美股 4:00pm ET）計：BTC $46,437.55（較 12/10 同時間 -1.78%）、ETH $1,433.81（-1.93%）、SOL $56.03（-4.63%）。",
];

const indexRows = [
  {
    asset: "Dow Jones",
    close: "48,993.88",
    change: "-154.71 / -0.31%",
    read: "藍籌未跟足科技反彈，收穿 49,000；反映市場仍在消化 Fed path 與 AI financing shock。",
    source: "CNBC / Reuters / AP / Yahoo chart",
  },
  {
    asset: "S&P 500",
    close: "7,066.17",
    change: "+19.60 / +0.28%",
    read: "由前一日大跌後喘定，但收市升幅不大；Reuters 指尾市受 Fed 官員偏鷹言論拖慢。",
    source: "CNBC / Reuters / AP / Yahoo chart",
  },
  {
    asset: "Nasdaq Composite",
    close: "23,587.96",
    change: "+253.62 / +1.09%",
    read: "科技與 chip 反彈主導，Micron、Meta、Amazon 等提供支持；但周線仍跌約 2.5%。",
    source: "CNBC / Reuters / Yahoo chart",
  },
  {
    asset: "Russell 2000",
    close: "2,646.16",
    change: "-6.87 / -0.26%",
    read: "小型股未能跟上 Nasdaq，說明資金只願意買回部分 quality tech，並非全面 risk-on。",
    source: "Yahoo chart / market recap",
  },
  {
    asset: "VIX",
    close: "23.25",
    change: "-2.98 / -11.36%",
    read: "波動率由 26.23 回落，但仍高過低波區；市場由恐慌轉為試探性補倉。",
    source: "Yahoo chart / market recap",
  },
  {
    asset: "SOXX proxy",
    close: "$133.75",
    change: "+3.89%",
    read: "半導體 ETF rebound；Reuters 指 PHLX Semiconductor +4.2%，與 ETF proxy 方向一致。",
    source: "Yahoo chart / Reuters",
  },
];

const sectorRows = [
  [
    "Technology / XLK",
    "+1.21%",
    "最強",
    "科技板塊由前一日急跌後反彈；Reuters 指 S&P tech +1.2%，是全日最大支持。",
  ],
  [
    "Semiconductors / SOXX",
    "+3.89%",
    "最強",
    "SOXX 反彈但未完全收復前日跌幅；NVDA +1.56%、AMD +3.15%、MU +6.62%。",
  ],
  [
    "Communication Services / XLC",
    "+1.32%",
    "強",
    "Meta +5.85% 帶動 XLC；平台股內部仍分化，GOOGL -1.15%。",
  ],
  [
    "Consumer Discretionary / XLY",
    "+0.80%",
    "偏強",
    "Amazon +1.00% 支持 discretionary；油價下跌亦改善消費/運輸成本預期。",
  ],
  [
    "Industrials / XLI",
    "+0.66%",
    "偏強",
    "工業 ETF 反彈，但 CAT 幾乎持平（-0.04%），data-center 建設鏈未見全面修復。",
  ],
  [
    "Materials / XLB",
    "+0.22%",
    "中性",
    "美元回落有幫助，但周內材料股仍受風險降溫拖累，反彈力度有限。",
  ],
  [
    "Real Estate / XLRE",
    "+0.46%",
    "中性",
    "10Y 回落提供估值支持，但 Fed 官員仍偏鷹，令地產反彈有限。",
  ],
  [
    "Health Care / XLV",
    "-0.10%",
    "偏弱",
    "防守板塊未見明顯避險買盤，資金更集中在 chip / mega-cap tech rebound。",
  ],
  [
    "Financials / XLF",
    "-0.66%",
    "弱",
    "Reuters 指 S&P 500 bank index -0.8%，並較 8月高位低 20.6%，確認 bear-market 區間。",
  ],
  [
    "Consumer Staples / XLP",
    "-0.70%",
    "弱",
    "防守股回落，反映資金不是單純輪入 staples，而是在科技跌深後做 selective dip-buying。",
  ],
  [
    "Utilities / XLU",
    "-2.50%",
    "很弱",
    "利率路徑未降溫，加上風險偏好局部回復，公用股跑輸。",
  ],
  [
    "Energy / XLE",
    "-4.81%",
    "最弱",
    "WTI / Brent 跌約 6%，能源是最大拖累；油價下跌反而支持科技與消費情緒。",
  ],
];

const macroRows = [
  [
    "CPI / 通脹",
    "BLS：11月 CPI -0.1% m/m、+3.7% y/y；core CPI +0.2% m/m、+2.9% y/y；汽油 -8.6% m/m、energy -4.6% m/m。",
    "headline 因能源回落而降溫，但 core / services 仍未足以讓 Fed 放鬆；Goolsbee 稱服務通脹有 borderline disturbing 風險。",
  ],
  [
    "Fed / 利率路徑",
    "12/09 FOMC 加息 25bp 至 4.00%-4.25%。Fed SEP 中位數顯示 2027 年底 fed funds 4.6%，相當於再加兩次 25bp；Reuters 指 CME FedWatch 1月再加息機率 80.4%。",
    "Waller、Cook、Goolsbee 的偏鷹言論令尾市升幅收窄；市場仍要面對 higher-for-longer 估值折現。",
  ],
  [
    "美債收益率",
    "Reuters：10Y 約 4.881%（-4.8bp）；InvestingLive late screen：2Y 4.761%、10Y 4.897%、30Y 5.283%。",
    "油價急跌帶動避險買債與通脹預期回落，長端下行；但 2Y 仍高，說明市場仍相信 Fed 會繼續收緊。",
  ],
  [
    "美元",
    "Reuters / market recap：DXY 約 105.49，跌約 0.17%-0.19%；前一日 CPI / Fed 後急升，星期五略回吐。",
    "美元回落幫助金屬與風險資產喘定，但 105 以上仍屬強美元環境，對海外盈利與商品有壓力。",
  ],
  [
    "黃金 / 白銀",
    "Reuters：spot gold 約 $3,729.54（+1.31%）；市場 recap 顯示 gold futures 約 $3,753.40（+0.20%）；Barchart February COMEX 口徑則近乎持平。",
    "來源因 spot / futures / timestamp 有差異，但共同訊號是美元與收益率回落令貴金屬較前一日穩定。",
  ],
  [
    "原油",
    "Reuters：Brent 收 $84.77（-$5.41 / -6%），WTI 收 $77.20（-$4.71 / -5.75%）；其他 front-month 面板見 WTI $76.95（-6.06%）。",
    "油價急跌降低通脹壓力，是支持 S&P / Nasdaq 的原因之一；但能源股因此成最大拖累。",
  ],
  [
    "市場廣度",
    "Reuters 指 11 個 S&P 500 板塊有 5 個收跌；能源 -4.9% 最差，科技 +1.2% 最強；S&P 500 bank index -0.8%。",
    "不是全面 risk-on：科技補升與能源拖累並存，小型股、銀行、neocloud 仍弱。",
  ],
];

const stockRows = [
  [
    "NVDA / AI chips",
    "NVDA $127.53 / +1.56%；AMD +3.15%；MU +6.62%；INTC +2.57%",
    "Chip 股由前一日急跌後反彈；Reuters 指 PHLX Semi +4.2%，但 NVDA 周線仍跌逾 8%。",
  ],
  [
    "Neocloud / AI infra",
    "CRWV $40.75 / -7.24%；NBIS $84.29 / -6.58%；IREN $12.06 / -12.23%",
    "Nscale 融資延遲令市場繼續減價 AI data-center financing risk；反彈未覆蓋到高槓桿 neocloud。",
  ],
  [
    "CAT / Data-center construction",
    "CAT $530.00 / -0.04%",
    "前日因 data-center 建設融資疑慮大跌後暫時企穩，但未跟隨 tech 大幅反彈。",
  ],
  [
    "Mega-cap software",
    "MSFT $439.91 / -0.38%；CRM $164.55 / -2.87%",
    "Software 對利率敏感，Fed 官員偏鷹令高 duration software 仍跑輸 chip。",
  ],
  [
    "Internet / Consumer tech",
    "META $687.34 / +5.85%；AMZN $252.39 / +1.00%；GOOGL $268.85 / -1.15%",
    "Meta 大幅反彈帶動 XLC；但 Google 仍跌，顯示 mega-cap 內部不是一面倒買盤。",
  ],
  [
    "Banks",
    "S&P 500 bank index -0.8%；XLF proxy -0.66%",
    "Reuters 指銀行指數較 8月高位低 20.6%，信用/息差憂慮仍在。",
  ],
  [
    "Crypto equities",
    "COIN $97.53 / -3.04%；MSTR $60.16 / -6.48%",
    "BTC 於 4pm ET proxy 繼續跌，crypto equities 未跟随 Nasdaq 反彈，risk beta 仍弱。",
  ],
];

const cryptoRows = [
  [
    "BTCUSDT",
    "$46,437.55",
    "-1.78%",
    "由 $47,277.45（12/10 21:00 UTC）跌至 $46,437.55；股市科技反彈未能帶動 crypto risk appetite。",
  ],
  [
    "ETHUSDT",
    "$1,433.81",
    "-1.93%",
    "由 $1,462.10 跌至 $1,433.81；跌幅接近 BTC，反映 crypto 市場仍在去風險。",
  ],
  [
    "SOLUSDT",
    "$56.03",
    "-4.63%",
    "由 $58.75 跌至 $56.03；alt beta 明顯跑輸，對風險偏好回復仍未買帳。",
  ],
];

const technicalRows = [
  [
    "S&P 500",
    "支持 7,000 / 6,940；阻力 7,100 / 7,150",
    "收 7,066.17，只是重新站回 7,050 上方；若不能收復 7,100-7,150，仍屬跌後整理。",
  ],
  [
    "Nasdaq",
    "支持 23,300 / 23,000；阻力 23,675 / 24,000",
    "收 23,587.96，接近但未重上 23,675；要確認 tech rebound，需要下一日延續。",
  ],
  [
    "Dow",
    "支持 48,800 / 48,500；阻力 49,150 / 50,000",
    "Dow 未收復前日收市 49,148.59，仍是三大指數中較弱一員。",
  ],
  [
    "VIX",
    "23 / 25 / 30",
    "VIX 回到 23.25 是正面，但未跌穿 20 前，市場仍在高波動修復期。",
  ],
  [
    "NVDA / SOXX",
    "NVDA 支持 $125 / $122；阻力 $129 / $133；SOXX 支持 $128 / $125",
    "NVDA 守住 $125 後反彈，但要重建 AI beta，仍要看到 neocloud 不再連續破底。",
  ],
];

const playbookRows = [
  [
    "基本情境",
    "S&P 在 7,000 上方震盪修復，科技有技術反彈，但 FedWatch / 2Y yield 未降溫前，不急於追高 AI beta。",
  ],
  [
    "風險情境",
    "若 S&P 再失 7,000、VIX 重上 26、CRWV / NBIS / IREN 繼續破底，先減 high beta AI infra、regional banks、crypto equities。",
  ],
  [
    "進攻情境",
    "若 Nasdaq 收復 23,675、S&P 收復 7,150、VIX 跌穿 22，才考慮分段加回 profitable mega-cap / quality semi。",
  ],
  [
    "觀察清單",
    "Fed speakers、1月加息機率、10Y 4.90% / 5.00%、WTI $77、Nscale / Nvidia financing update、BTC $46,000。",
  ],
];

const marketReasons = [
  "科技跌深後有買盤：前一日 AI / chip 急跌後，投資者重新買入部分半導體與 mega-cap tech，Nasdaq 因而反彈 1.09%。",
  "油價大跌降低通脹壓力：Brent / WTI 跌約 6%，一方面拖累能源，另一方面降低通脹與消費成本壓力，支持 S&P / Nasdaq。",
  "美債收益率回落：10Y 跌至約 4.88%-4.90%，長端折現壓力稍降，利好 growth rebound。",
  "Fed 官員偏鷹限制升幅：Waller、Cook、Goolsbee 均提示 2027 仍可能需要更多加息，市場尾段不敢追高。",
  "AI financing 風險未完：Nscale / neocloud 融資問題仍令 CoreWeave、Nebius、IREN 受壓，說明 AI trade 只是局部反彈，不是風險完全解除。",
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

export default function USCloseBrief20261211() {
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
        .hero {
          background: #102a43;
          color: white;
          border-radius: 22px;
          padding: 28px;
          border: 1px solid #243b53;
        }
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
        ul { margin: 0; padding-left: 19px; }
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
          {reportDate} 收市｜科技反彈撐住 S&P / Nasdaq，油價急跌與 Fed 鷹聲並存
        </div>
        <div className="meta">
          {publishedAt}｜報告語言：繁體中文（自然廣東話）｜Crypto：Binance
          Vision 21:00 UTC 1分鐘 close
        </div>
      </section>

      <div className="keyGrid">
        <div className="keyCard">
          <strong>大市</strong>Nasdaq +1.09%，S&P +0.28%，但 Dow -0.31%、
          Russell -0.26%；VIX 回落至 23.25。
        </div>
        <div className="keyCard">
          <strong>主因</strong>Chip / mega-cap tech
          跌深反彈、油價急跌推低收益率； Fed 官員偏鷹令升幅收窄。
        </div>
        <div className="keyCard">
          <strong>留意</strong>S&P 7,000 / 7,150、Nasdaq 23,675、10Y 4.90%、 VIX
          22、BTC $46,000、neocloud 股價。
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
              <th>板塊 / ETF proxy</th>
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
          口徑：ETF/個股採 Yahoo daily chart close 對比 2026-12-10
          close。Reuters 板塊口徑為 S&P 500 sector index，與 ETF proxy
          會有少量差異；方向相同時採 Yahoo 具體數字，板塊敘事採 Reuters。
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
              <th>較前一交易日同時間</th>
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
          data-api.binance.vision 作可重現 proxy。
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
            <strong>Nasdaq / S&P 技術反彈：</strong>CNBC 指 Nasdaq +1.09%、S&P
            +0.28%，市場買回前一日被重沽的 tech / chip。
          </li>
          <li>
            <strong>油價急跌改變通脹交易：</strong>Reuters 指 Brent 跌 6%、WTI
            跌 5.75%，一邊壓低能源股，一邊幫助收益率回落。
          </li>
          <li>
            <strong>Fed 官員重新把焦點拉回 inflation：</strong>Cook 說 two or
            three more hikes are in order，Waller 認為 SEP 發出 very hawkish
            signal，Goolsbee 警告服務通脹。
          </li>
          <li>
            <strong>
              Nscale / Anthropic data center 融資仍是 AI 風險核心：
            </strong>
            Reuters / CNBC 指 Monarch campus 融資未完成，令 neocloud
            股繼續受壓。
          </li>
          <li>
            <strong>銀行與小型股未跟升：</strong>Reuters 指 S&P bank index
            -0.8%，Russell 2000 -0.26%，反映市場仍偏 selective risk-taking。
          </li>
        </ol>
      </Section>

      <Section id="09" title="資金流向與市場廣度">
        <div className="grid2">
          <div>
            <h3>資金流向</h3>
            <ul>
              <li>買盤集中在 chip / mega-cap tech，屬跌深反彈多過全面轉牛。</li>
              <li>能源股因油價急跌被沽，XLE -4.81%，成為大市拖累。</li>
              <li>
                Crypto equities 與 BTC 同步偏弱，說明高 beta 風險偏好仍未修復。
              </li>
            </ul>
          </div>
          <div>
            <h3>廣度</h3>
            <ul>
              <li>Reuters 指 S&P 500 有 5 個板塊收跌，升跌不是一面倒。</li>
              <li>
                Russell 2000 仍跌 0.26%，銀行指數亦跌，cycle / credit beta
                較弱。
              </li>
              <li>VIX 回落但仍在 23 以上，短線 hedging demand 未完全消失。</li>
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
          <strong>數據衝突處理：</strong>三大指數採 CNBC / Reuters / AP / Yahoo
          chart 一致口徑；Russell 2000、VIX、ETF/個股採 Yahoo chart
          close。Reuters sector index 與 ETF proxy 有不同基準，本文同時列明
          Reuters 的板塊敘事與 Yahoo ETF 數字。油價、黃金、美債因 settlement /
          spot / late-screen timestamp 不同，已分開標示。FedWatch 機率採 Reuters
          引 CME 口徑；Crypto 採 Binance Vision 21:00 UTC 1m close。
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
