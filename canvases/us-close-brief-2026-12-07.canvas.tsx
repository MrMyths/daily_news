import React from "react";

const reportDate = "2026-12-07";
const publishedAt =
  "香港時間 2026-12-08 09:01（週二更新；數據截至美股 12/07 收市）";

const disclaimer =
  "免責聲明：以上內容僅供教育及資訊參考，並不構成任何投資建議、招攬、要約或買賣任何金融產品的推薦。市場有風險，投資可升可跌，過往表現不代表未來回報。請按自身風險承受能力、投資目標及財務狀況獨立判斷，必要時諮詢持牌專業人士。";

const sources = [
  {
    name: "CNBC - Stock market news for Dec. 7, 2026",
    url: "https://www.cnbc.com/2026/12/06/stock-market-today-live-updates.html",
  },
  {
    name: "AP News - How major US stock indexes fared Monday 12/7/2026",
    url: "https://apnews.com/article/wall-street-stocks-dow-nasdaq-d6b55f296c12d0c2611bacf28426635b",
  },
  {
    name: "AP News - Nvidia and other AI stocks drag Wall Street lower",
    url: "https://apnews.com/article/stocks-markets-nvidia-ai-oil-795ecad8f6e3515f40aa5e31b46a5fb4",
  },
  {
    name: "Reuters via Investing.com - Wall Street drops as AI growth worries mount",
    url: "https://www.investing.com/news/economy-news/sp-dow-futures-drift-as-investors-reassess-ai-trade-before-fed-meet-5070398",
  },
  {
    name: "CNBC - Treasury yields hold steady before Fed decision",
    url: "https://www.cnbc.com/2026/12/07/treasury-yields-bonds-fed.html",
  },
  {
    name: "U.S. Treasury - Daily Treasury Rates CSV 2026",
    url: "https://home.treasury.gov/resource-center/data-chart-center/interest-rates/daily-treasury-rates.csv/2026/all?_format=csv&field_tdr_date_value=2026&type=daily_treasury_yield_curve",
  },
  {
    name: "Federal Reserve Bank of New York - November 2026 Survey of Consumer Expectations",
    url: "https://www.newyorkfed.org/newsevents/news/research/2026/20261207",
  },
  {
    name: "CME FedWatch",
    url: "https://www.cmegroup.com/markets/interest-rates/cme-fedwatch-tool",
  },
  {
    name: "DTN - Oil futures down 2%, swinging on surplus outlook",
    url: "https://www.dtnpf.com/agriculture/web/ag/news/world-policy/article/2026/12/07/oil-futures-2-swinging-surplus",
  },
  {
    name: "The Edge - Commodities Wrap 7 December 2026",
    url: "https://edgeconsultancykw.com/commodities-wrap-7-december-2026/",
  },
  {
    name: "CNBC - Stocks moving the most today",
    url: "https://www.cnbc.com/2026/12/07/stocks-moving-the-most-today-live-updates.html",
  },
  {
    name: "CNBC - November 2026 jobs report",
    url: "https://www.cnbc.com/2026/12/04/jobs-report-november-2026-.html",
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
  "美股星期一連續第二個交易日明顯受壓：Dow 50,420.61（-340.18 / -0.67%）、S&P 500 7,222.54（-74.53 / -1.02%）、Nasdaq 23,826.04（-360.74 / -1.49%），三大指數全部收紅。",
  "主線係 AI trade 再被重估：Reuters / CNBC 指 Nvidia -5.7%、Tesla -10.4% 成為 S&P 最大拖累之一，SOXX 4pm proxy -4.17%，科技與非必需消費同步捱沽。",
  "板塊分化好清楚：XLC +1.74% 係唯一逆市板塊，Meta +3.98%、Google +0.90% 撐住；XLK -2.23%、XLI -2.19%、XLY -2.18%、XLB -1.65% 最弱。",
  "宏觀不是即日爆雷，但壓力仍在：美國 10Y 官方日終 5.01%、2Y 4.79%，CNBC 即時約 5.00% / 4.80%；CME FedWatch 顯示市場幾乎完全 pricing 週三加息 25bp。",
  "週四 CPI、週三 FOMC 會壓住風險胃口；NY Fed 11月通脹預期降至 1年 3.5%、3年 3.2%，但信用可得性預期轉差，代表經濟訊號仍混雜。",
  "Crypto 用 Binance Vision 2026-12-07 21:00 UTC 1m close（美股 4:00pm ET）計：BTC $47,727.66（較 12/04 同時間 -2.03%）、ETH $1,458.90（-4.97%）、SOL $59.68（-4.21%）。",
];

const indexRows = [
  {
    asset: "Dow Jones",
    close: "50,420.61",
    change: "-340.18 / -0.67%",
    read: "第三日下跌，藍籌未能完全避開 AI / 高估值風險降溫；跌幅細過 Nasdaq，但方向仍偏 risk-off。",
    source: "CNBC / AP / Reuters / Yahoo chart",
  },
  {
    asset: "S&P 500",
    close: "7,222.54",
    change: "-74.53 / -1.02%",
    read: "連續兩日跌約 1% 或以上，是 AI 股反彈以來少見的背靠背壓力；短線市場由買成長轉向檢驗估值。",
    source: "CNBC / AP / Reuters / Yahoo chart",
  },
  {
    asset: "Nasdaq Composite",
    close: "23,826.04",
    change: "-360.74 / -1.49%",
    read: "繼上週五跌 2.4% 後再跌，科技/半導體同 Tesla 拖累最明顯；AI beta 仍是風險溫度計。",
    source: "CNBC / AP / Reuters / Yahoo chart",
  },
  {
    asset: "Russell 2000",
    close: "2,725.26",
    change: "-47.65 / -1.72%",
    read: "小型股跌幅比大盤重，反映利率接近 5% 同信用壓力仍不利細價股估值。",
    source: "Yahoo chart 21:00 UTC close",
  },
  {
    asset: "VIX",
    close: "23.26",
    change: "+1.59 / +7.34%",
    read: "波動率升至 11/27 以來高位附近，未到恐慌但 hedging demand 明顯增加。",
    source: "Yahoo chart / The Edge",
  },
  {
    asset: "Philadelphia SOX / SOXX",
    close: "SOXX $131.86",
    change: "SOXX proxy -4.17%",
    read: "Reuters 指 PHLX semiconductor index 跌近 4%；Nvidia、AI financing、neocloud debt 重新被市場定價。",
    source: "Reuters / Yahoo 1m 4pm ET proxy",
  },
];

const sectorRows = [
  [
    "Communication Services / XLC",
    "+1.74%",
    "逆市強",
    "Meta +3.98%、Google +0.90% 撐住；Reuters 指通訊服務是 S&P 11 大板塊中唯一上升。",
  ],
  [
    "Health Care / XLV",
    "-0.02%",
    "相對抗跌",
    "防守屬性發揮，基本持平；在 AI / cyclicals 下跌日，醫療保健成為低 beta 避風港。",
  ],
  [
    "Consumer Staples / XLP",
    "-0.18%",
    "相對抗跌",
    "必需消費跌幅輕，反映資金仍願意留在防守 cash-flow 名字。",
  ],
  [
    "Financials / XLF",
    "-0.35%",
    "偏穩",
    "債息大致持平但高位徘徊，銀行未有大跌；不過信用與估值風險限制上行。",
  ],
  [
    "Real Estate / XLRE",
    "-0.38%",
    "偏穩",
    "10Y 在 5% 附近令 REITs 估值仍受壓，但今日跌幅不算深。",
  ],
  [
    "Utilities / XLU",
    "-0.56%",
    "防守",
    "公用股跟跌但跌幅細過大盤；高利率環境下防守力有限。",
  ],
  [
    "Energy / XLE",
    "-0.67%",
    "中性偏弱",
    "油價由早段地緣風險升幅轉為結算跌近 2%，能源股只小幅回落。",
  ],
  [
    "Materials / XLB",
    "-1.65%",
    "弱",
    "銅、白銀走弱，加上全球需求/美元口徑不利，材料股跌幅明顯。",
  ],
  [
    "Consumer Discretionary / XLY",
    "-2.18%",
    "很弱",
    "Tesla -10.36% 直接拖累；高 beta 消費股在 Fed 前夕被降風險。",
  ],
  [
    "Industrials / XLI",
    "-2.19%",
    "很弱",
    "Reuters 指工業是最大跌幅板塊之一，反映跌市已由科技擴散至 cyclicals。",
  ],
  [
    "Technology / XLK",
    "-2.23%",
    "很弱",
    "Nvidia -5.72%、半導體大跌，AI growth worry 直接壓住科技估值。",
  ],
  [
    "Semis / SOXX",
    "-4.17%",
    "最弱",
    "晶片股為今日沽壓核心；SOXX 4pm proxy 跌幅接近 Reuters 提到的 SOX 約 4% 跌幅。",
  ],
];

const macroRows = [
  [
    "10Y / 2Y / 30Y UST",
    "官方日終 5.01% / 4.79% / 5.37%；CNBC 盤中約 5.002% / 4.798% / 5.362%",
    "債息沒有大幅下跌救估值，10Y 仍在 5% 附近；高折現率令 AI / 高 duration 股票更難企穩。",
  ],
  [
    "FedWatch / December FOMC",
    "約 96.6% 機率 +25bp 至 4.00%-4.25%；約 3.4% 機率 +50bp",
    "市場幾乎將週三加息當作基本情境，重點會轉向 SEP / dot plot 及 2027 指引。",
  ],
  [
    "NY Fed 通脹預期",
    "1年 3.5%（-0.4ppt）；3年 3.2%（-0.1ppt）；5年 3.0%（持平）",
    "短中期通脹預期降溫是好消息，但仍高過 Fed 2% 目標，未足以解除加息壓力。",
  ],
  [
    "就業背景",
    "11月非農 -6,000 vs 預期 +86k / +90k；失業率降至 4.0%",
    "數據看似疲弱但失業率低，令 Fed 面對『通脹未降、勞動市場訊號混雜』的兩難。",
  ],
  [
    "美元 / 黃金",
    "DXY 約 104.64-104.66（約 -0.29%）；COMEX Feb gold $3,784.80（+0.04%）",
    "美元由高位回落但仍接近區間頂部；黃金只是微升，市場避險不算全面。",
  ],
  [
    "原油",
    "WTI Jan $81.59（-1.88%）；Brent Feb $89.89（-1.90%）",
    "DTN / The Edge 指供應過剩預期壓過中東油輪事件，油價回吐早段升幅。",
  ],
  [
    "CPI 事件",
    "11月 CPI 預定 12/10 8:30am ET 公布；市場預期 headline 約 0.0% 至 -0.1% m/m、core 約 +0.2%",
    "CPI 在 FOMC 後公布，所以更影響 2027 path；若 core 偏熱，Santa rally 會更難。",
  ],
];

const stockRows = [
  [
    "TSLA",
    "$368.12 / -10.36%",
    "CNBC / Reuters 指 Tesla 與 SpaceX 結束合併談判，Tesla 成為全日最大焦點沽壓之一；高 beta growth sentiment 明顯轉差。",
  ],
  [
    "NVDA",
    "$130.87 / -5.72%",
    "Nvidia 延續上週跌勢；市場關注延遲 10-Q、內控 weakness、國會出口管制 scrutiny 及 AI 融資風險。",
  ],
  [
    "SOXX / AI hardware",
    "$131.86 / -4.17%",
    "半導體整體跟跌，Reuters 指 PHLX semiconductor index 近 -4%；AI capex 回報率與 neocloud leverage 是核心疑慮。",
  ],
  [
    "CoreWeave / neocloud",
    "CNBC 指跌逾 5%",
    "公司提交 mixed securities shelf offering，市場將其視為 AI 基建融資壓力的例子。",
  ],
  [
    "META / GOOGL",
    "$650.60 / +3.98%；$287.75 / +0.90%",
    "Magnificent Seven 內部分化；Meta 推出 Muse AI agent 歐洲版，Google 亦逆市微升，支撐 XLC 成為唯一上升板塊。",
  ],
  [
    "SHOP",
    "$147.02 / +3.78%",
    "CNBC 指 Shopify 受 Cyber Monday 線上消費數據支持；Adobe Analytics 指美國消費者 Cyber Monday 線上消費 $15.6B、同比 +9.5%。",
  ],
  [
    "CRWD / ZS / OKTA",
    "CRWD $245.47 / -8.17%；ZS 約 -7.8%；OKTA 約 -8.6%",
    "Cybersecurity 近期強勢股被獲利回吐；即使 AI security 敘事仍在，短線資金先減高 beta winners。",
  ],
  [
    "COIN / Crypto beta",
    "COIN 約 +7.9%（第三方 movers）；BTC 同時間 -2.03%",
    "個股表現與 crypto 現貨不完全同步，反映交易性 flows 可蓋過即時幣價；本文 crypto 價格仍以 Binance 21:00 UTC 為準。",
  ],
];

const cryptoRows = [
  [
    "BTCUSDT",
    "$47,727.66",
    "-2.03%",
    "由 $48,715.83（12/04 21:00 UTC）跌至 $47,727.66；風險資產下跌日未見避險承接。",
  ],
  [
    "ETHUSDT",
    "$1,458.90",
    "-4.97%",
    "由 $1,535.24 下跌；beta 明顯高過 BTC，反映鏈上/alt 風險胃口更弱。",
  ],
  [
    "SOLUSDT",
    "$59.68",
    "-4.21%",
    "由 $62.30 回落；跌幅亦大過 BTC，alt-beta 仍受美股 growth selloff 牽動。",
  ],
];

const technicalRows = [
  [
    "S&P 500",
    "支持 7,200 / 7,150；阻力 7,297 / 7,350",
    "收 7,222，接近全日低位 7,200.67；若跌穿 7,200，市場會再測 11月末低位區。",
  ],
  [
    "Nasdaq",
    "支持 23,720 / 23,500；阻力 24,187 / 24,500",
    "連續兩日大跌後，先要收復上週五收市 24,186.78，先可證明科技沽壓放慢。",
  ],
  [
    "Dow",
    "支持 50,300 / 50,000；阻力 50,761 / 51,000",
    "Dow 已連跌三日；50,000 是心理位，若失守會令藍籌防守敘事再受考驗。",
  ],
  [
    "VIX",
    "23-25 是短線壓力區；30 是恐慌線",
    "VIX 23.26 未到 30，但方向轉上；若 FOMC / CPI 前升穿 25，對高 beta 倉位不友善。",
  ],
  [
    "NVDA / TSLA",
    "NVDA $126.5 / $125 支持；TSLA $358 / $350 支持",
    "兩者是今日 index-point drag 核心；若未止跌，Nasdaq 反彈可靠度會較低。",
  ],
];

const playbookRows = [
  [
    "短線反彈",
    "先等 S&P 500 重上 7,297 或 Nasdaq 收復 24,187；若只係低開後 technical bounce，但 NVDA / TSLA 未止跌，不宜追高。",
  ],
  [
    "防守/減風險",
    "若 S&P 跌穿 7,200 且 VIX 升穿 25，可先減高 beta AI hardware、neocloud、槓桿 growth；保留現金等 FOMC / CPI 後再定方向。",
  ],
  [
    "事件風險",
    "週三 FOMC、週四 CPI、Nvidia 10-Q / 國會聽證 headline、Tesla / SpaceX 後續披露、CoreWeave 融資窗口。",
  ],
  [
    "相對強勢",
    "留意 XLC、META、GOOGL、SHOP 這類仍有消息面支持的 winners；但在 FOMC 前只宜分段，避免單日逆市股追太急。",
  ],
];

const marketReasons = [
  "AI trade 的信心再被打穿：Nvidia 延遲 10-Q / 內控 weakness / export-control scrutiny，加上 CoreWeave 融資與 AI debt 疑慮，令市場重新檢驗 AI capex 的回報率。",
  "Tesla -10.4% 放大 Nasdaq / XLY 沽壓；Tesla 與 SpaceX 合併談判告吹，令市場對高估值、故事型資產更審慎。",
  "Fed 事件前夕，投資者不願重倉承擔風險：FedWatch 幾乎完全 pricing 25bp hike，週四 CPI 亦會影響 2027 利率路徑。",
  "廣度偏弱：Russell 2000 -1.72%、SOXX -4.17%，說明不只是 mega-cap 內部分化，而是風險偏好整體下降。",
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

export default function USCloseBrief20261207() {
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
          {reportDate} 收市｜AI 與 Tesla 拖低大市；Nasdaq 再跌 1.49%，XLC
          逆市靠穩
        </div>
        <div className="meta">
          {publishedAt}｜報告語言：繁體中文（自然廣東話）｜Crypto：Binance
          Vision 21:00 UTC 1分鐘 close
        </div>
      </section>

      <div className="keyGrid">
        <div className="keyCard">
          <strong>大市</strong>Dow -0.67%，S&P -1.02%，Nasdaq -1.49%；VIX +7.34%
          至 23.26，風險偏好再降溫。
        </div>
        <div className="keyCard">
          <strong>主因</strong>AI growth worry、Nvidia headline、Tesla/SpaceX
          合併談判告吹，同 Fed 前夕高利率壓力一齊發酵。
        </div>
        <div className="keyCard">
          <strong>留意</strong>FOMC、CPI、S&P 7,200、VIX 25、NVDA $126.5、TSLA
          $350，以及 XLC 強勢可否延續。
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
          口徑：ETF/個股因 Yahoo daily close 在生成時部分未寫入，採 Yahoo
          2026-12-07 21:00 UTC 1分鐘 close proxy 對比 12/04 daily
          close；若來源與 Reuters / CNBC 即時稿略有差異，本文以可重現行情 proxy
          標示。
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
            <strong>AI trade 再受壓：</strong>Reuters 指市場擔心 AI
            相關投資回報不足以覆蓋資本成本，Nvidia 同 Tesla 是 S&P
            最大單股拖累之一。
          </li>
          <li>
            <strong>Tesla / SpaceX 合併談判告吹：</strong>Tesla 跌 10.4%，SpaceX
            跌近 3%，令 discretionary 與 high-beta growth 一齊受壓。
          </li>
          <li>
            <strong>Fed 決議前夕：</strong>CME FedWatch 顯示 25bp hike
            幾乎完全被定價；市場焦點轉到 2027 利率路徑與通脹預測。
          </li>
          <li>
            <strong>NY Fed 通脹預期降溫但信用訊號轉差：</strong>1年通脹預期降至
            3.5%，但更多家庭認為信用較去年更難取得。
          </li>
          <li>
            <strong>油價由升轉跌：</strong>DTN / The Edge 指供應過剩預期壓過中東
            tanker headline，WTI / Brent 結算跌近 2%。
          </li>
        </ol>
      </Section>

      <Section id="09" title="資金流向與市場廣度">
        <div className="grid2">
          <div>
            <h3>資金流向</h3>
            <ul>
              <li>
                資金由 AI hardware、neocloud、Tesla / high-beta growth
                流出，轉向 communication services 內較有公司催化的 META /
                GOOGL。
              </li>
              <li>
                防守板塊（XLV、XLP、XLU）跌幅較輕，但未見全面 risk-on
                輪動；只是相對少輸。
              </li>
              <li>
                原油跌、黃金微升、美元回落，顯示今日不是單純通脹或地緣風險交易，而是
                Fed 前夕的估值與槓桿降溫。
              </li>
            </ul>
          </div>
          <div>
            <h3>廣度</h3>
            <ul>
              <li>
                Russell 2000 -1.72%，說明沽壓擴散到小型股；不只是 mega-cap
                幾隻股票調整。
              </li>
              <li>
                Reuters 指通訊服務是唯一上升 S&P
                板塊；工業與非必需消費為最大跌幅 S&P sectors。
              </li>
              <li>VIX +7.34% 至 23.26，若再升穿 25，系統性減風險可能加速。</li>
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
          <strong>數據衝突處理：</strong>三大指數採 CNBC / AP / Reuters / Yahoo
          chart 一致口徑。ETF/個股 daily close 在生成時 Yahoo
          部分尚未填入，因此採 21:00 UTC 1分鐘 close proxy；美債採美國財政部日終
          CSV 並用 CNBC 即時 quote 交叉檢查；油價採 DTN / The Edge
          settlement；Fed 機率以 CME FedWatch 及公開轉載快照標示；Crypto 採
          Binance Vision 21:00 UTC 1m close。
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
