import React from "react";

const reportDate = "2026-12-08";
const publishedAt =
  "香港時間 2026-12-09 09:03（週三更新；數據截至美股 12/08 收市）";

const disclaimer =
  "免責聲明：以上內容僅供教育及資訊參考，並不構成任何投資建議、招攬、要約或買賣任何金融產品的推薦。市場有風險，投資可升可跌，過往表現不代表未來回報。請按自身風險承受能力、投資目標及財務狀況獨立判斷，必要時諮詢持牌專業人士。";

const sources = [
  {
    name: "CNBC - Stock market news for Dec. 8, 2026",
    url: "https://www.cnbc.com/2026/12/07/stock-market-today-live-updates.html",
  },
  {
    name: "AP News - How major US stock indexes fared Tuesday 12/8/2026",
    url: "https://apnews.com/article/wall-street-stocks-dow-nasdaq-6070d27fec8b7d8d78c399395771e57e",
  },
  {
    name: "AP News - Technology stocks rebound, pushing indexes higher",
    url: "https://apnews.com/article/stock-markets-ai-earnings-oil-nvidia-b144145fdb7bc332a6b5bb1b7820dd50",
  },
  {
    name: "Reuters via Investing.com - Wall Street indexes advance as tech rebounds",
    url: "https://www.investing.com/news/economy-news/wall-st-futures-edge-up-as-ai-firms-recover-fed-in-focus-5073098",
  },
  {
    name: "CNBC - Treasury yields edge higher ahead of Fed meeting",
    url: "https://www.cnbc.com/2026/12/08/treasury-yields-fed-rate-decision-december.html",
  },
  {
    name: "U.S. Treasury - Daily Treasury Rates CSV 2026",
    url: "https://home.treasury.gov/resource-center/data-chart-center/interest-rates/daily-treasury-rates.csv/2026/all?_format=csv&field_tdr_date_value=2026&type=daily_treasury_yield_curve",
  },
  {
    name: "BLS - Productivity and Costs Q3 2026 revised",
    url: "https://www.bls.gov/news.release/pdf/prod2.pdf",
  },
  {
    name: "The Hill - Fed rate hike likely, CME FedWatch snapshot",
    url: "https://thehill.com/business/6266282-fed-rate-hike-likely-inflation/",
  },
  {
    name: "Reuters via Euronext - Oil prices rise as Middle East concerns offset demand fears",
    url: "https://live.euronext.com/en/financial-news/oil-prices-rise-middle-east-supply-concerns-offset-demand-fears",
  },
  {
    name: "CNBC - Gold edges down ahead of Fed decision",
    url: "https://www.cnbc.com/2026/12/08/gold-metals-silver-dollar-federal-reserve.html",
  },
  {
    name: "CNBC - Stocks moving the most today",
    url: "https://www.cnbc.com/2026/12/08/stocks-moving-the-most-today-live-updates.html",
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
  "美股星期二反彈，但不是全面 risk-on：Dow 50,738.80（+318.19 / +0.63%）、S&P 500 7,257.08（+34.54 / +0.48%）、Nasdaq 24,026.10（+200.07 / +0.84%），三大指數收高。",
  "主線是 software / cybersecurity 抄底，半導體仍未企穩：Microsoft +3.96%、CRWD +4.75%、PLTR +3.86%、PANW +3.46%，但 NVDA -0.74%、SOXX -0.69%。",
  "板塊分化仍清楚：XLC +1.67%、XLK +1.47% 領先；XLB -1.10%、XLU -1.02%、SOXX -0.69% 最弱，Russell 2000 反而 -0.32%。",
  "宏觀壓力未解除：官方 10Y/2Y/30Y 收 5.01% / 4.83% / 5.38%，CNBC 即時 quote 約 5.026% / 4.832% / 5.391%；市場仍約 95% pricing 週三加息 25bp。",
  "BLS 修訂 Q3 productivity 至 +4.9%、unit labor costs -2.0%，有助緩和工資通脹憂慮；但週三 FOMC dot plot 與週四 CPI 仍是風險資產下一個考試。",
  "Crypto 用 Binance Vision 2026-12-08 21:00 UTC 1m close（美股 4:00pm ET）計：BTC $47,446.55（較 12/07 同時間 -0.59%）、ETH $1,432.31（-1.82%）、SOL $59.87（+0.32%）。",
];

const indexRows = [
  {
    asset: "Dow Jones",
    close: "50,738.80",
    change: "+318.19 / +0.63%",
    read: "結束三連跌，藍籌靠科技與部分舊經濟大型股回補；但未能帶動小型股同步向上。",
    source: "CNBC / AP / Reuters / Yahoo chart",
  },
  {
    asset: "S&P 500",
    close: "7,257.08",
    change: "+34.54 / +0.48%",
    read: "在 7,200 附近守住後反彈；升幅主要靠 mega-cap software，廣度仍偏一般。",
    source: "CNBC / AP / Reuters / Yahoo chart",
  },
  {
    asset: "Nasdaq Composite",
    close: "24,026.10",
    change: "+200.07 / +0.84%",
    read: "連跌兩日後技術修復，重新收上 24,000；但 Nvidia 連跌第五日，AI trade 未算真正重啟。",
    source: "CNBC / AP / Reuters / Yahoo chart",
  },
  {
    asset: "Russell 2000",
    close: "2,716.49",
    change: "-8.77 / -0.32%",
    read: "小型股逆市跌，說明高利率與信用成本仍壓住內循環/槓桿敏感股份。",
    source: "Yahoo chart daily close",
  },
  {
    asset: "VIX",
    close: "21.83",
    change: "-1.43 / -6.15%",
    read: "由週一高位回落，但仍在 20 以上；市場只是減少 hedging，未回到低波動狀態。",
    source: "Yahoo chart daily close",
  },
  {
    asset: "Philadelphia SOX / SOXX",
    close: "SOXX $130.95",
    change: "SOXX proxy -0.69%",
    read: "Reuters 指 PHLX semiconductor index -0.7%；半導體未跟 software 反彈，是今日修復市的最大瑕疵。",
    source: "Reuters / Yahoo 1m 4pm ET proxy",
  },
];

const sectorRows = [
  [
    "Communication Services / XLC",
    "+1.67%",
    "領先",
    "Meta +1.51% 撐住板塊，資金仍偏好 cash-flow 與廣告平台；即使 GOOGL -1.12%，XLC 仍跑贏。",
  ],
  [
    "Technology / XLK",
    "+1.47%",
    "領先",
    "Microsoft +3.96%、Apple +1.31%、Amazon +1.61% 拉升大型科技；但 AI hardware 沒有同步修復。",
  ],
  [
    "Energy / XLE",
    "+0.26%",
    "偏穩",
    "WTI / Brent 結算升近 1%，中東供應風險抵消需求憂慮，能源股小幅受惠。",
  ],
  [
    "Financials / XLF",
    "+0.19%",
    "偏穩",
    "債息近 5% 對息差有支持，但 Fed 前夕與信用風險令金融股升幅有限。",
  ],
  [
    "Industrials / XLI",
    "-0.10%",
    "中性",
    "大市反彈但 cyclical 參與度有限，反映投資者仍未全面加風險。",
  ],
  [
    "Consumer Discretionary / XLY",
    "-0.13%",
    "偏弱",
    "Tesla -0.92% 連跌第二日，拖住非必需消費；高 beta 消費仍缺乏信心。",
  ],
  [
    "Health Care / XLV",
    "-0.13%",
    "防守",
    "防守板塊跟跌少許，資金今日更集中在 software bounce，而非傳統 defensives。",
  ],
  [
    "Real Estate / XLRE",
    "-0.27%",
    "偏弱",
    "10Y 維持 5% 附近，高折現率繼續壓住 REITs 估值。",
  ],
  [
    "Consumer Staples / XLP",
    "-0.47%",
    "偏弱",
    "risk-on 反彈日中必需消費被減配；仍是防守名單，但短線不是資金主線。",
  ],
  [
    "Semis / SOXX",
    "-0.69%",
    "弱",
    "Nvidia 仍跌，市場繼續擔心 AI capex、10-Q 延遲與出口管制風險。",
  ],
  [
    "Utilities / XLU",
    "-1.02%",
    "很弱",
    "利率敏感股受壓，反映長債收益率沒有明顯回落救估值。",
  ],
  [
    "Materials / XLB",
    "-1.10%",
    "最弱",
    "美元高位與全球需求疑慮不利材料；是今日最弱 sector proxy。",
  ],
];

const macroRows = [
  [
    "10Y / 2Y / 30Y UST",
    "美國財政部日終 5.01% / 4.83% / 5.38%；CNBC 盤中約 5.026% / 4.832% / 5.391%；Reuters late-session 10Y 4.996%、2Y 4.811%",
    "不同來源因 timestamp 有差異，但共同訊息是 10Y 仍貼近 5%，估值折現壓力未解除。",
  ],
  [
    "FedWatch / December FOMC",
    "約 94.9%-95% 機率 +25bp 至 4.00%-4.25%；約 5.0%-5.1% 機率 +50bp",
    "加息本身已接近 fully priced，市場更關心 dot plot 是否暗示 2027 再加兩次或以上。",
  ],
  [
    "BLS productivity / labor costs",
    "Q3 nonfarm productivity 修訂至 +4.9% annualized；unit labor costs -2.0%；output +4.9%、hours unchanged",
    " productivity 上修、labor cost 下跌，有助解釋為何 software 可以反彈；但 Fed 仍要看到 CPI 連續降溫。",
  ],
  [
    "CPI 事件",
    "11月 CPI 週四 8:30am ET 公布；CNBC 引述 BofA 預期 headline -0.1% m/m、3.7% y/y；core +0.3% m/m、2.9% y/y",
    "因 CPI 在 FOMC 後公布，若 core goods / services 偏熱，會直接影響 2027 利率路徑與估值倍數。",
  ],
  [
    "美元 / 黃金",
    "DXY 約 104.73（Reuters +0.08%；Yahoo 4pm proxy +0.07%）；CNBC：spot gold $3,768.35（2:34pm ET -0.2%）、Feb futures settle $3,797.10（+0.3%）",
    "美元貼近 21個月高位，令金價上方受壓；不同黃金來源因 spot/期貨與時間點不同有差異，本文分開標示。",
  ],
  [
    "原油",
    "WTI Jan $82.29（+0.70 / +0.86%）；Brent Feb $90.75（+0.86 / +0.96%）",
    "Reuters 指中東供應/航運風險抵消需求與供應過剩憂慮，油價由週一低位反彈。",
  ],
];

const stockRows = [
  [
    "MSFT",
    "$476.88 / +3.96%",
    "CNBC 指 software 相關股票帶動大市，Microsoft 升約 4% 是 S&P 重要 index-point boost；AI safety / cloud compliance 敘事亦支持大型平台股。",
  ],
  [
    "CRWD / PANW / PLTR",
    "CRWD $257.23 / +4.75%；PANW $471.11 / +3.46%；PLTR $184.42 / +3.86%",
    "Cybersecurity 與 data/software 反彈明顯；CNBC movers 指 cybersecurity cohort 回復強勢，資金由硬件轉向 software cash-flow。",
  ],
  [
    "CSCO / FTNT",
    "CSCO $117.01 / +5.73%；FTNT $184.55 / +9.58%",
    "Reuters 指 Cisco、Fortinet 受 AI review / patent lawsuit headline 影響而跑贏；舊科技與網安成為今日 winners。",
  ],
  [
    "NVDA / SOXX",
    "NVDA $129.86 / -0.74%；SOXX $130.95 / -0.69%",
    "Nvidia 連跌第五日，市場等延遲 10-Q 與國會聽證；半導體未跟升，顯示 AI trade 信心仍脆弱。",
  ],
  [
    "TSLA",
    "$364.70 / -0.92%",
    "Tesla 受 SpaceX 合併談判告吹與 BNP Paribas downgrade 影響，週一大跌後仍續跌，拖累 XLY。",
  ],
  [
    "TOL / Homebuilders",
    "TOL $136.71 / -5.50%；DHI -2.69%；LEN -2.86%",
    "CNBC movers 指 Toll Brothers EPS 低過預期且交付指引弱，住宅建築股在高按揭/高長債環境下受壓。",
  ],
  [
    "AAPL / AMZN / META / GOOGL",
    "AAPL +1.31%；AMZN +1.61%；META +1.51%；GOOGL -1.12%",
    "mega-cap 內部分化，但 Apple、Amazon、Meta 與 Microsoft 已足夠支撐指數；Alphabet 逆市偏弱。",
  ],
];

const cryptoRows = [
  [
    "BTCUSDT",
    "$47,446.55",
    "-0.59%",
    "由 $47,727.66（12/07 21:00 UTC）跌至 $47,446.55；跟隨風險資產仍偏弱，未有受美股反彈明顯帶動。",
  ],
  [
    "ETHUSDT",
    "$1,432.31",
    "-1.82%",
    "由 $1,458.90 下跌；ETH beta 比 BTC 弱，alt risk appetite 未恢復。",
  ],
  [
    "SOLUSDT",
    "$59.87",
    "+0.32%",
    "由 $59.68 微升；相對 BTC/ETH 抗跌，但升幅細，未足以確認 crypto beta 轉強。",
  ],
];

const technicalRows = [
  [
    "S&P 500",
    "支持 7,200 / 7,150；阻力 7,270 / 7,300",
    "今日低位 7,204.89 附近守住，短線 7,200 是 risk line；收復 7,300 才算擺脫週一跌勢。",
  ],
  [
    "Nasdaq",
    "支持 23,800 / 23,720；阻力 24,100 / 24,187",
    "重新收上 24,000 是第一步，但要突破上週五收市附近，先可確認科技修復有延續性。",
  ],
  [
    "Dow",
    "支持 50,420 / 50,000；阻力 50,900 / 51,200",
    "Dow 收復週一跌幅大半；若再企上 51,000，藍籌情緒會較穩。",
  ],
  [
    "VIX",
    "20 / 22 / 25",
    "VIX 回落至 21.83 但未跌穿 20；FOMC / CPI 前若重上 25，代表 hedging demand 再升。",
  ],
  [
    "NVDA / MSFT",
    "NVDA $129 / $126.5 支持；MSFT $477 / $490 阻力",
    "市場一邊買 software、一邊避開 AI hardware；這個 pair 的相對強弱是明日科技股關鍵。",
  ],
];

const playbookRows = [
  [
    "短線反彈",
    "若 S&P 企穩 7,200 並收復 7,300，可分段看 software / cybersecurity 延續；但 SOXX 未止跌前，不宜把今日反彈視為全面 AI risk-on。",
  ],
  [
    "防守/減風險",
    "若 Fed dot plot 比市場更 hawkish、10Y 明顯升穿 5.05% 或 VIX 回到 25，先減高 beta hardware、homebuilders、槓桿 growth。",
  ],
  [
    "事件風險",
    "週三 FOMC 決議與 Warsh press conference、Nvidia 10-Q / 聽證 headline、週四 CPI、API/EIA 庫存、Tesla 後續消息。",
  ],
  [
    "相對強勢",
    "留意 MSFT、CRWD、PANW、PLTR、CSCO、FTNT；若市場只買 cash-flow software 而不買半導體，倉位要偏向質素與盈利可見度。",
  ],
];

const marketReasons = [
  "科技反彈但有選擇性：CNBC / Reuters 均指 software 與 cybersecurity 反彈推高 Nasdaq，Microsoft、CrowdStrike、Palantir、Palo Alto 是主力。",
  "AI hardware 疑慮未消：Nvidia 連跌第五日，Reuters 指市場仍擔心 AI spending sustainability、延遲 10-Q、出口管制與國會 scrutiny。",
  "Fed 前夕投資者不敢太進取：FedWatch 約 95% pricing 25bp hike，真正風險在 dot plot、Warsh 語氣與週四 CPI。",
  "市場廣度普通：AP 指 S&P 500 內下跌股票略多過上升股票；Russell 2000 與 Materials / Utilities 下跌，代表今日更像大型科技修復，而非全面牛市擴散。",
  "宏觀數據有利也有限：BLS productivity 上修、unit labor costs 下跌是好消息，但 10Y 仍在 5% 附近，估值壓力仍在。",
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

export default function USCloseBrief20261208() {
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
          {reportDate} 收市｜科技反彈但半導體仍弱；Fed / CPI 前夕先做選擇性修復
        </div>
        <div className="meta">
          {publishedAt}｜報告語言：繁體中文（自然廣東話）｜Crypto：Binance
          Vision 21:00 UTC 1分鐘 close
        </div>
      </section>

      <div className="keyGrid">
        <div className="keyCard">
          <strong>大市</strong>Dow +0.63%，S&P +0.48%，Nasdaq +0.84%；VIX 回落至
          21.83，但 Russell 2000 -0.32%。
        </div>
        <div className="keyCard">
          <strong>主因</strong>資金回補 software / cybersecurity，但 NVDA 與
          SOXX 繼續跌，AI hardware 信心未回來。
        </div>
        <div className="keyCard">
          <strong>留意</strong>週三 FOMC、dot plot、週四 CPI、10Y 5.05%、S&P
          7,200、VIX 25、NVDA 10-Q / 聽證。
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
          2026-12-08 21:00 UTC 1分鐘 close proxy 對比 2026-12-07 20:59-21:00
          UTC；若來源與 Reuters / CNBC 即時稿略有差異，本文以可重現行情 proxy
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
            <strong>Software 反彈撐市：</strong>CNBC 指 Microsoft 升約 4%，
            CrowdStrike、Palantir、Palo Alto 亦明顯上升，帶動 Nasdaq 跑贏。
          </li>
          <li>
            <strong>Nvidia / 半導體仍偏弱：</strong>Reuters 指 Nvidia
            連跌第五日， 投資者等待延遲 10-Q、出口管制與國會聽證進一步訊號。
          </li>
          <li>
            <strong>Fed 決議前夕：</strong>FedWatch 約 95% pricing 25bp hike；
            市場更關心 2027 dot plot 及 Warsh press conference。
          </li>
          <li>
            <strong>BLS productivity 上修：</strong>Q3 productivity +4.9%、 unit
            labor costs -2.0%，給市場一個「通脹壓力可降」的理由。
          </li>
          <li>
            <strong>油價反彈：</strong>Reuters 指中東供應/航運風險抵消需求憂慮，
            WTI / Brent 結算升近 1%。
          </li>
        </ol>
      </Section>

      <Section id="09" title="資金流向與市場廣度">
        <div className="grid2">
          <div>
            <h3>資金流向</h3>
            <ul>
              <li>
                資金由週一被殺的 software / cybersecurity
                回補，MSFT、CRWD、PANW、 PLTR 成為今日 risk repair 核心。
              </li>
              <li>
                但半導體、住宅建築、公用與材料未跟上，代表資金不是全面追風險，而是選擇性買
                quality growth。
              </li>
              <li>
                油價反彈支撐能源，但美元高位、長債近 5% 仍壓住 rate-sensitive
                板塊。
              </li>
            </ul>
          </div>
          <div>
            <h3>廣度</h3>
            <ul>
              <li>
                AP 指 S&P 500 內下跌股票略多過上升股票；所以 index 上升不等於
                broad-based rally。
              </li>
              <li>
                Russell 2000
                -0.32%，小型股未受惠於大型科技反彈，內部市場仍偏審慎。
              </li>
              <li>
                VIX 由 23.26 降至 21.83 是好事，但 FOMC / CPI 前仍高過舒適區。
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
          <strong>數據衝突處理：</strong>三大指數採 CNBC / AP / Reuters / Yahoo
          chart 一致口徑；Nasdaq 尾數在 CNBC（24,026.10）與 Reuters（24,026.11）
          有 0.01 差異，本文採 CNBC / Yahoo 24,026.10。ETF/個股 daily close
          在生成時 Yahoo 部分尚未填入，因此採 21:00 UTC 1分鐘 close
          proxy；美債採美國財政部日終 CSV 並用 CNBC / Reuters 即時 quote
          交叉檢查；油價採 Reuters settlement；Fed 機率以 CME FedWatch
          及公開轉載快照標示；Crypto 採 Binance Vision 21:00 UTC 1m close。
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
