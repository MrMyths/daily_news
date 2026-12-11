import React from "react";

const reportDate = "2026-12-10";
const publishedAt =
  "香港時間 2026-12-11 09:00（週五更新；數據截至美股 12/10 收市）";

const disclaimer =
  "免責聲明：以上內容僅供教育及資訊參考，並不構成任何投資建議、招攬、要約或買賣任何金融產品的推薦。市場有風險，投資可升可跌，過往表現不代表未來回報。請按自身風險承受能力、投資目標及財務狀況獨立判斷，必要時諮詢持牌專業人士。";

const sources = [
  {
    name: "CNBC - Stock market news for Dec. 10, 2026",
    url: "https://www.cnbc.com/2026/12/09/stock-market-today-live-updates.html",
  },
  {
    name: "Reuters via Investing.com - Wall St tumbles around 3%",
    url: "https://www.investing.com/news/economy-news/wall-st-futures-drop-as-nvidia-warning-hawkish-fed-sap-sentiment-5078748",
  },
  {
    name: "AP News - How major US stock indexes fared Thursday 12/10/2026",
    url: "https://apnews.com/article/wall-street-stocks-dow-nasdaq-e236400c210bfe20ab0fd642a35c89a8",
  },
  {
    name: "BLS - Consumer Price Index November 2026",
    url: "https://www.bls.gov/news.release/cpi.htm?daily=",
  },
  {
    name: "Reuters via Investing.com - US weekly jobless claims",
    url: "https://www.investing.com/news/economy-news/us-weekly-jobless-claims-increase-moderately-5079543",
  },
  {
    name: "Federal Reserve - FOMC statement Dec. 9, 2026",
    url: "https://www.federalreserve.gov/newsevents/pressreleases/monetary20261209a.htm",
  },
  {
    name: "Barron's - CPI reinforces January rate-hike odds",
    url: "https://www.barrons.com/livecoverage/stock-market-news-today-121026/card/cpi-reinforces-january-rate-hike-odds-jckpXl2NZWHoaQouYcmV",
  },
  {
    name: "Reuters via Euronext - Higher rate expectations boost US dollar",
    url: "https://live.euronext.com/en/financial-news/higher-rate-expectations-boost-us-dollar",
  },
  {
    name: "CNBC - Brent oil rises as tanker attacks outweigh oversupply concerns",
    url: "https://www.cnbc.com/2026/12/10/oil-wti-brent-hormuz-dollar.html",
  },
  {
    name: "CNBC - Gold falls as Fed outlook weighs",
    url: "https://www.cnbc.com/2026/12/10/gold-platinum-metals-federal-reserve.html",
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
  "美股星期四出現全面 risk-off：AI 融資憂慮疊加 CPI 後利率路徑未降溫，Dow 跌 1,586.58點，S&P 500 跌 2.91%，Nasdaq 跌 3.03%。",
  "收市數字：Dow 49,148.59（-1,586.58 / -3.13%）、S&P 500 7,046.57（-211.50 / -2.91%）、Nasdaq 23,334.34（-729.04 / -3.03%）；Russell 2000 2,653.03（-2.99%）。",
  "板塊是齊跌格局：Yahoo 4pm proxy 顯示 SOXX -5.19%、XLK -4.09%、XLB -3.90%、XLI -3.62% 最傷，防守股 XLP、XLU 亦跌逾 1.6%。",
  "宏觀不是單純好消息：BLS CPI headline -0.1% m/m 但仍 +3.7% y/y，core +0.2% m/m / +2.9% y/y；FedWatch 顯示 1月再加息機率升至約 80%。",
  "焦點股集中在 AI 資本開支鏈：NVDA -5.56%、AMD -6.97%、INTC -7.40%、CAT -7.77%、CRWV -6.44%、NBIS -9.88%，市場開始質疑 AI build-out 融資可持續性。",
  "Crypto 用 Binance Vision 2026-12-10 21:00 UTC 1m close（美股 4:00pm ET）計：BTC $47,277.45（較 12/09 同時間 -5.86%）、ETH $1,462.10（-3.03%）、SOL $58.75（-5.52%）。",
];

const indexRows = [
  {
    asset: "Dow Jones",
    close: "49,148.59",
    change: "-1,586.58 / -3.13%",
    read: "創 11月5日以來最差單日，CAT 因 data center 建設融資疑慮跌近 8%，拖累藍籌指數。",
    source: "CNBC / Reuters / AP / Yahoo chart",
  },
  {
    asset: "S&P 500",
    close: "7,046.57",
    change: "-211.50 / -2.91%",
    read: "跌穿 7,100，收近全日低位；Reuters 指 11 個板塊全跌，屬 broad-based de-risking。",
    source: "CNBC / Reuters / AP / Yahoo chart",
  },
  {
    asset: "Nasdaq Composite",
    close: "23,334.34",
    change: "-729.04 / -3.03%",
    read: "AI、chip、neocloud 一齊被沽，科技高估值在 higher-for-longer 利率預期下重新定價。",
    source: "CNBC / Reuters / Yahoo chart",
  },
  {
    asset: "Russell 2000",
    close: "2,653.03",
    change: "-81.83 / -2.99%",
    read: "小型股同樣急跌，說明不是單一 mega-cap 問題；高利率與融資成本壓力擴散。",
    source: "Yahoo chart / market recap",
  },
  {
    asset: "VIX",
    close: "26.23",
    change: "+5.50 / +26.53%",
    read: "波動率升穿 26，回到 11月下旬以來最高收市，市場由 Fed 後觀望變成主動避險。",
    source: "Reuters / Yahoo chart",
  },
  {
    asset: "SOXX proxy",
    close: "$128.74",
    change: "-5.19%",
    read: "半導體 ETF 4pm proxy 大跌；NVDA -5.56%、AMD -6.97%、INTC -7.40%，AI beta 是最大壓力源。",
    source: "Yahoo 1m 21:00 UTC proxy",
  },
];

const sectorRows = [
  [
    "Communication Services / XLC",
    "-1.62%",
    "相對抗跌",
    "META 只跌 -0.29%，令 XLC 跌幅少過大市；但 Google -3.77%，平台股仍受壓。",
  ],
  [
    "Energy / XLE",
    "-1.60%",
    "相對抗跌",
    "油價 Brent 微升、WTI 小跌，能源股跌幅較細；地緣運輸風險抵消部分供應過剩憂慮。",
  ],
  [
    "Consumer Staples / XLP",
    "-1.61%",
    "防守但跌",
    "防守股也被賣，反映資金不是簡單輪動，而是降低整體 equity exposure。",
  ],
  [
    "Real Estate / XLRE",
    "-1.89%",
    "弱",
    "利率預期再上調，地產估值受壓；即使 10Y 當日只約 4.93%，路徑風險仍高。",
  ],
  [
    "Utilities / XLU",
    "-1.92%",
    "弱",
    "避險買債未能帶動公用股，因加息週期未完、股市拋售更集中於減倉。",
  ],
  [
    "Consumer Discretionary / XLY",
    "-2.02%",
    "弱",
    "Amazon -3.02%，但 TSLA -0.33% 相對硬淨；高利率仍壓消費 discretionary 估值。",
  ],
  [
    "Health Care / XLV",
    "-2.25%",
    "弱",
    "傳統防守板塊未見避險買盤，顯示資金更偏向現金/債券而非股內輪動。",
  ],
  [
    "Financials / XLF",
    "-2.74%",
    "很弱",
    "Reuters 指 S&P 銀行指數 -3.1%；KBWB -3.01%、KBE -2.53%、KRE -2.10%，曲線與信用壓力仍在。",
  ],
  [
    "Industrials / XLI",
    "-3.62%",
    "很弱",
    "CAT -7.77% 因 data center 建設融資疑慮受壓，工業股成為 AI capex unwind 的間接受害者。",
  ],
  [
    "Materials / XLB",
    "-3.90%",
    "最弱",
    "Reuters 指 materials 是 S&P 500 內最大跌幅板塊，美元大升亦不利商品/材料估值。",
  ],
  [
    "Technology / XLK",
    "-4.09%",
    "最弱",
    "高 duration 科技被重新定價；MSFT -3.55%、NVDA -5.56%，AI 與 software 同時受壓。",
  ],
  [
    "Semiconductors / SOXX",
    "-5.19%",
    "最弱",
    "AI 融資疑慮、Nvidia data-center partner warning 與估值過高憂慮一起觸發去槓桿。",
  ],
];

const macroRows = [
  [
    "CPI / 通脹",
    "BLS：11月 CPI -0.1% m/m、+3.7% y/y；core CPI +0.2% m/m、+2.9% y/y；汽油 -8.6% m/m，energy -4.6% m/m。",
    "headline 有降溫，但年率仍高於 Fed 2% 目標，core services / shelter 未夠冷，市場未敢 price in 暫停加息。",
  ],
  [
    "Fed / 利率路徑",
    "12/09 FOMC 已加息 25bp 至 4.00%-4.25%；Barron's 指 CPI 後 1月再加 25bp 機率約 80.4%，高於前一日 74.1%。",
    "投資者擔心 2027 至少再加兩次甚至更多，估值折現率上升，high duration growth 最受傷。",
  ],
  [
    "美債收益率",
    "市場 recap / Arcane 顯示 10Y 約 4.93%（約 +1bp），2Y 約 4.78% 附近；Reuters 指避險買債令債券有 safe-haven bid。",
    "收益率沒有爆上，但短端利率預期更硬；股市今日跌更多是 growth / financing risk，而不是單一 bond yield spike。",
  ],
  [
    "美元",
    "Reuters：DXY 升約 1.1% 至 105.71，創 2025年3月以來高位附近；Yahoo/Investing close 約 105.63-105.70。",
    "美元重新反映 yield advantage，壓住黃金、商品與海外收入折算，也加重風險資產壓力。",
  ],
  [
    "黃金 / 白銀",
    "CNBC：spot gold 2:17pm ET 約 $3,709.57（-3.3%），US gold futures settle $3,745.80（-1.5%）；部分 daily-close 面板見 futures $3,705.40。",
    "來源因 spot / futures / timestamp 有差異，但方向一致：Fed path 和美元反彈令金價由三週高位回落。",
  ],
  [
    "原油",
    "CNBC：Brent +$0.48 收 $90.18；WTI -$0.10 收 $81.91。另有 front-month 面板顯示 WTI $81.37，屬不同結算口徑。",
    "油價不是今日股市主因；中東 tanker 風險托住 Brent，但供應過剩與強美元限制升幅。",
  ],
  [
    "就業",
    "Reuters / Labor Department：截至 12/05 初領失業救濟 193k，較前週 +12k；continuing claims 降至 1.661M。",
    "勞動市場仍然低裁員，支持 Fed 仍可維持緊縮；但找工時間變長，增長放慢風險未消失。",
  ],
];

const stockRows = [
  [
    "NVDA / AI chips",
    "NVDA $125.57 / -5.56%；AMD -6.97%；INTC -7.40%",
    "Reuters 指 Nvidia data-center partners 面對融資、土地、電力壓力，市場將 AI capex story 由增長夢轉為融資壓力測試。",
  ],
  [
    "CAT / Data-center construction",
    "CAT $530.20 / -7.77%",
    "Nscale 暫停西維珍尼亞 data center campus 建設，Caterpillar 作為 data center builders 供應商被直接拋售。",
  ],
  [
    "Neocloud / AI infra",
    "CRWV $43.93 / -6.44%；NBIS $90.23 / -9.88%",
    "CoreWeave、Nebius 代表市場對 GPU rental / neocloud 融資模式重新估風險，跌幅跑輸 Nasdaq。",
  ],
  [
    "Mega-cap software",
    "MSFT $441.60 / -3.55%；CRM $169.42 / -3.05%",
    "高 duration software 在 2027 再加息預期下受壓；跌幅不及 chip，但仍拖累 XLK。",
  ],
  [
    "Internet / Consumer tech",
    "GOOGL $271.98 / -3.77%；AMZN $249.89 / -3.02%；META $649.34 / -0.29%",
    "平台股分化，Meta 抗跌但 Google / Amazon 被市場減倉；廣告與雲端估值仍受宏觀折現率影響。",
  ],
  [
    "Banks",
    "KBWB -3.01%；KBE -2.53%；KRE -2.10%",
    "CNBC 指 bank stocks 受 CPI / Fed path 壓力，KBWB 較近期高位低逾 20%，反映信貸與息差憂慮。",
  ],
  [
    "Crypto equities",
    "COIN $100.59 / -6.38%；MSTR $64.33 / -8.22%",
    "BTC 跌穿 $50,000，crypto equities 跟隨 high beta risk-off；MSTR 對 BTC beta 更高，跌幅較大。",
  ],
];

const cryptoRows = [
  [
    "BTCUSDT",
    "$47,277.45",
    "-5.86%",
    "由 $50,218.93（12/09 21:00 UTC）跌至 $47,277.45；失守 $50,000 後 risk-off beta 明顯放大。",
  ],
  [
    "ETHUSDT",
    "$1,462.10",
    "-3.03%",
    "由 $1,507.73 跌至 $1,462.10；跌幅小過 BTC / SOL，但仍反映 crypto risk appetite 轉弱。",
  ],
  [
    "SOLUSDT",
    "$58.75",
    "-5.52%",
    "由 $62.18 跌至 $58.75；alt beta 對股市風險偏好更敏感，回吐前日升幅。",
  ],
];

const technicalRows = [
  [
    "S&P 500",
    "支持 7,000 / 6,940；阻力 7,150 / 7,260",
    "收 7,046.57，低位 7,038.67；若失 7,000，下一站看 11月低位區，反彈先要收回 7,150。",
  ],
  [
    "Nasdaq",
    "支持 23,300 / 23,000；阻力 23,675 / 24,000",
    "收近全日低位 23,334；若不能重上 23,675，科技股仍屬弱勢反彈格局。",
  ],
  [
    "Dow",
    "支持 49,100 / 48,800；阻力 50,000 / 50,480",
    "Dow 跌穿 50,000 心理位，CAT 拖累明顯；短線要先收復 50,000 才能穩住情緒。",
  ],
  [
    "VIX",
    "26 / 28 / 30",
    "VIX 26.23 代表 hedging demand 已回來；若再上 30，風險管理要比抄底更優先。",
  ],
  [
    "NVDA / SOXX",
    "NVDA 支持 $125 / $122；阻力 $129 / $133；SOXX 支持 $128 / $125",
    "NVDA 已近年內低位，若 $125 失守，chip beta 可能繼續拖累 Nasdaq。",
  ],
];

const playbookRows = [
  [
    "基本情境",
    "S&P 在 7,000 附近有技術反彈，但 10Y / FedWatch 未降溫前，不急於追高；優先看反彈成交與 VIX 是否跌回 23 以下。",
  ],
  [
    "風險情境",
    "若 S&P 跌穿 7,000、VIX 上 30、NVDA 失 $125，先減 high beta AI、neocloud、unprofitable growth、regional banks 與 crypto equities。",
  ],
  [
    "進攻情境",
    "若 S&P 重上 7,150、Nasdaq 重上 23,675、DXY 回落且 VIX 跌穿 23，可分段留意 quality mega-cap / profitable software；避免追短線跌深垃圾股。",
  ],
  [
    "觀察清單",
    "AI data-center 融資新聞、Nvidia partner financing、Fed speakers、PPI / retail sales、10Y 5% 關口、BTC $47,000 / $50,000。",
  ],
];

const marketReasons = [
  "AI 融資疑慮觸發去槓桿：Reuters 指 Nscale 暫停 data center campus 建設並尋找融資，令 Caterpillar、CoreWeave、Nebius 等 AI capex 鏈急跌。",
  "Nvidia 風險由個股擴散到整條 AI trade：NVDA 跌 5.5%，並警告 data-center partners 面對融資、土地、電力問題，市場開始問 AI build-out 可否持續。",
  "CPI 符合預期但未夠冷：headline 因汽油下跌而 -0.1% m/m，但 3.7% y/y 仍高，core 2.9% y/y 亦不足以令 Fed 放鬆。",
  "FedWatch 上調 1月加息機率：Barron's 引 CME 指 CPI 後 1月再加息機率升至 80.4%，加劇 higher-for-longer 折現壓力。",
  "美元大升與 VIX 急升形成負反饋：DXY 升至 105.7 附近、VIX 收 26.23，資金同時買美元/債券、減股票與 crypto beta。",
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

export default function USCloseBrief20261210() {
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
          {reportDate} 收市｜AI 融資憂慮引爆 risk-off，CPI 後利率路徑未降溫
        </div>
        <div className="meta">
          {publishedAt}｜報告語言：繁體中文（自然廣東話）｜Crypto：Binance
          Vision 21:00 UTC 1分鐘 close
        </div>
      </section>

      <div className="keyGrid">
        <div className="keyCard">
          <strong>大市</strong>Dow -3.13%，S&P -2.91%，Nasdaq -3.03%； Russell
          -2.99%，VIX 升至 26.23。
        </div>
        <div className="keyCard">
          <strong>主因</strong>AI data-center 融資疑慮、Nvidia 伙伴風險、CPI
          後再加息機率升，觸發全面減倉。
        </div>
        <div className="keyCard">
          <strong>留意</strong>S&P 7,000、Nasdaq 23,300、VIX 30、NVDA $125、 BTC
          $47,000，以及美元 105.7。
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
          口徑：ETF/個股因 Yahoo daily close 在生成時部分尚未寫入，採 Yahoo
          2026-12-10 21:00 UTC 1分鐘 close proxy 對比 2026-12-09 21:00 UTC 1分鐘
          close；本文清楚標示 proxy，三大指數則用 CNBC / Reuters / AP / Yahoo
          一致收市數字。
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
            <strong>AI data-center 融資疑慮升級：</strong>Nscale 暫停 West
            Virginia data center campus 建設並尋求融資，拖累 CAT、neocloud 與 AI
            infrastructure beta。
          </li>
          <li>
            <strong>Nvidia warning 打擊 chip trade：</strong>Reuters 指 Nvidia
            提到 data-center partners 在融資、土地、電力上遇壓，NVDA 跌 5.5%。
          </li>
          <li>
            <strong>CPI 不是 Fed 友善到可以停：</strong>BLS headline CPI
            因能源回落而跌 0.1%，但年率 3.7%、core 2.9%，高於 2% 目標。
          </li>
          <li>
            <strong>FedWatch 再加息機率上升：</strong>Barron's 引 CME 指 1月
            25bp hike 機率升至約 80.4%，美元同步大升。
          </li>
          <li>
            <strong>油金分化：</strong>Brent 因 tanker 風險微升，黃金因美元與
            Fed path 回落，說明市場不是單一通脹交易，而是風險資產去槓桿。
          </li>
        </ol>
      </Section>

      <Section id="09" title="資金流向與市場廣度">
        <div className="grid2">
          <div>
            <h3>資金流向</h3>
            <ul>
              <li>
                資金由 AI / chip / neocloud / industrial capex
                鏈撤出，同時買美元與 safe-haven bonds。
              </li>
              <li>
                Crypto equities 與 BTC 同步下跌，顯示高 beta risk appetite
                明顯轉差。
              </li>
              <li>
                防守板塊未能明顯避險，代表是 equity-wide de-risk，而非板塊輪動。
              </li>
            </ul>
          </div>
          <div>
            <h3>廣度</h3>
            <ul>
              <li>
                Reuters 指 S&P 500 全部 11 個主要板塊收跌，最大跌幅為 materials
                和 industrials。
              </li>
              <li>Russell 2000 -2.99%，小型股未能避開高利率與融資成本壓力。</li>
              <li>
                VIX 26.23、S&P 收近低位，說明尾市沒有有效
                dip-buying，短線仍偏防守。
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
          <strong>數據衝突處理：</strong>三大指數採 CNBC / Reuters / AP / Yahoo
          chart 一致口徑；Russell 2000 用 Yahoo chart close。ETF/個股 daily
          close 在生成時 Yahoo 部分尚未填入，因此採 21:00 UTC 1分鐘 close
          proxy。VIX 使用 Reuters / Yahoo close 26.23。美債採市場 recap /
          Arcane/Reuters 交叉檢查；油價、黃金因 spot / futures 及 timestamp
          不同已分開標示。FedWatch 機率採 Barron's / Reuters 引 CME 口徑，CPI
          後與 CPI 前有差異已標示。Crypto 採 Binance Vision 21:00 UTC 1m close。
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
