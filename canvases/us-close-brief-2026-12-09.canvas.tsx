import React from "react";

const reportDate = "2026-12-09";
const publishedAt =
  "香港時間 2026-12-10 09:00（週四更新；數據截至美股 12/09 收市）";

const disclaimer =
  "免責聲明：以上內容僅供教育及資訊參考，並不構成任何投資建議、招攬、要約或買賣任何金融產品的推薦。市場有風險，投資可升可跌，過往表現不代表未來回報。請按自身風險承受能力、投資目標及財務狀況獨立判斷，必要時諮詢持牌專業人士。";

const sources = [
  {
    name: "CNBC - Stock market news for Dec. 9, 2026",
    url: "https://www.cnbc.com/2026/12/08/stock-market-today-live-updates.html",
  },
  {
    name: "Reuters via Euronext - US stocks end flat, yields fall after Fed hikes",
    url: "https://live.euronext.com/en/financial-news/us-stocks-end-flat-yields-fall-after-fed-hikes-nvidia-after-hours",
  },
  {
    name: "AP News - How major US stock indexes fared Wednesday 12/9/2026",
    url: "https://apnews.com/article/wall-street-stocks-dow-nasdaq-462bbf048c25bf89daa57e629a7ef3ca",
  },
  {
    name: "Federal Reserve - FOMC statement Dec. 9, 2026",
    url: "https://www.federalreserve.gov/newsevents/pressreleases/monetary20261209a.htm",
  },
  {
    name: "CNBC - Treasury yields after Fed decision",
    url: "https://www.cnbc.com/2026/12/09/treasury-yields-bonds-fed.html",
  },
  {
    name: "CNBC - Gold hits three-week high after Fed",
    url: "https://www.cnbc.com/2026/12/09/gold-federal-reserve-metals-silver.html",
  },
  {
    name: "InvestingLive - Americas FX news wrap Dec. 9",
    url: "https://investinglive.com/news/investinglive-americas-fx-news-wrap-9-dec-fed-hikes-yields-fall-and-stocks-recover-late/",
  },
  {
    name: "NAR - Existing-home sales November 2026",
    url: "https://www.nar.realtor/newsroom/existing-home-sales-decreased-6-2-percent-in-november",
  },
  {
    name: "Reuters via Investing.com - Nvidia delayed 10-Q filing",
    url: "https://www.investing.com/news/stock-market-news/nvidia-shares-rise-after-it-files-its-delayed-quarterly-report-slashes-ceo-huangs-pay-5077739",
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
  "美股星期三好似坐過山車：Fed 加息 25bp 並暗示 2027 至少再加兩次，S&P 500 盤中一度跌 1.4%，但長債收益率回落，收市幾乎打和。",
  "收市數字：Dow 50,735.17（-3.63 / -0.01%）、S&P 500 7,258.07（+0.99 / +0.01%）、Nasdaq 24,063.38（+37.28 / +0.16%）；Russell 2000 2,734.85（+0.68%）。",
  "板塊不是全面 risk-on：Yahoo 4pm proxy 顯示 SOXX +3.51%、XLB +1.27%、XLI +1.09% 領先；XLV -0.70%、XLP -0.64%、XLY -0.41% 偏弱。",
  "宏觀主線是「hawkish dots、dovish yields」：Fed funds range 升至 4.00%-4.25%，但 10Y 約 4.93%-4.96%，30Y 約 5.33%，市場押注緊縮可壓低通脹。",
  "焦點股分化：NVDA regular session +2.28% 並於盤後因提交延遲 10-Q 再升；MSFT -3.98%、CRM -4.70%，銀行 ETF 亦偏弱，反映利率前景仍壓估值。",
  "Crypto 用 Binance Vision 2026-12-09 21:00 UTC 1m close（美股 4:00pm ET）計：BTC $50,218.93（較 12/08 同時間 +5.84%）、ETH $1,507.73（+5.27%）、SOL $62.18（+3.86%）。",
];

const indexRows = [
  {
    asset: "Dow Jones",
    close: "50,735.17",
    change: "-3.63 / -0.01%",
    read: "藍籌盤中最多跌約 587點後收復，收市只差少少紅盤；代表資金不是恐慌離場，而是重新消化 Fed path。",
    source: "CNBC / Reuters / Yahoo chart",
  },
  {
    asset: "S&P 500",
    close: "7,258.07",
    change: "+0.99 / +0.01%",
    read: "Fed 後先急跌再反彈，低位 7,157 附近有買盤；短線仍要守住 7,200-7,150 支持帶。",
    source: "CNBC / Reuters / AP / Yahoo chart",
  },
  {
    asset: "Nasdaq Composite",
    close: "24,063.38",
    change: "+37.28 / +0.16%",
    read: "科技股尾市修復；NVDA、SOXX 有支持，但 software 與 mega-cap 內部分化大。",
    source: "CNBC / Reuters / Yahoo chart",
  },
  {
    asset: "Russell 2000",
    close: "2,734.85",
    change: "+18.36 / +0.68%",
    read: "小型股反而跑贏，部分受收益率回落支持；但高利率週期未完，不能當成低息交易重啟。",
    source: "Yahoo chart / InvestingLive snapshot",
  },
  {
    asset: "VIX",
    close: "20.73",
    change: "-1.10 / -5.04%",
    read: "波動率由 21.83 回落，但仍在 20 以上；市場由驚轉為觀望，未回低波動舒適區。",
    source: "Yahoo chart daily close",
  },
  {
    asset: "SOXX proxy",
    close: "$135.55",
    change: "+3.51%",
    read: "半導體 ETF 4pm proxy 反彈，NVDA regular session +2.28%；但 headline risk 仍在，盤後要看 10-Q 解讀。",
    source: "Yahoo 1m 21:00 UTC proxy",
  },
];

const sectorRows = [
  [
    "Semiconductors / SOXX",
    "+3.51%",
    "最強",
    "NVDA +2.28%、MU +11.11% 帶動 chip beta 反彈；但 Nvidia 10-Q / 監管風險未完全解除。",
  ],
  [
    "Materials / XLB",
    "+1.27%",
    "強",
    "ETF proxy 跑贏，與 Reuters 所指 materials 領先一致；收益率回落及美元不再單邊抽升有幫助。",
  ],
  [
    "Industrials / XLI",
    "+1.09%",
    "強",
    "工業股跑贏，配合 AeroVironment +33.84% 等個股消息，顯示資金仍肯買有盈利/訂單支持的 cyclicals。",
  ],
  [
    "Technology / XLK",
    "+0.83%",
    "偏強",
    "半導體托住板塊，但 MSFT -3.98% 抵消部分升幅；科技內部不是一面倒。",
  ],
  [
    "Real Estate / XLRE",
    "+0.29%",
    "偏穩",
    "10Y 跌穿 5% 附近支持估值，但 November home sales 明顯轉弱，基本面仍要小心。",
  ],
  [
    "Energy / XLE",
    "+0.26%",
    "偏穩",
    "WTI 結算跌 0.34%，但能源股未有大跌；市場仍在供應風險與庫存增加之間拉扯。",
  ],
  [
    "Utilities / XLU",
    "+0.00%",
    "中性",
    "利率回落幫估值，但 risk repair 日未見資金大舉追入防守股。",
  ],
  [
    "Financials / XLF",
    "-0.30%",
    "偏弱",
    "銀行 ETF KBE -0.84%、KRE -0.73%；Fed 繼續加息與曲線趨平，對信貸/息差預期不友善。",
  ],
  [
    "Communication Services / XLC",
    "-0.38%",
    "偏弱",
    "META -1.43%、GOOGL -0.71%，大型平台未有跟 Nasdaq 全面修復。",
  ],
  [
    "Consumer Discretionary / XLY",
    "-0.41%",
    "偏弱",
    "TSLA -4.30%、Amazon -0.72%，利率與消費壓力仍拖住高 beta 消費。",
  ],
  [
    "Consumer Staples / XLP",
    "-0.64%",
    "弱",
    "risk repair 日防守股被減配；但若 CPI 偏熱，仍可能重新有避險需求。",
  ],
  [
    "Health Care / XLV",
    "-0.70%",
    "最弱",
    "醫療保健落後，資金今日更集中在 chip / cyclicals，傳統防守板塊未見承接。",
  ],
];

const macroRows = [
  [
    "Fed / FOMC",
    "12-0 通過加息 25bp，target range 升至 4.00%-4.25%；Fed statement 指經濟活動強勁、通脹仍高，政策行動支持通脹回到 2%。",
    "加息本身符合預期；真正 hawkish 是 2027 dot plot 至少再加 50bp，8/18 官員更見第三次加息。",
  ],
  [
    "美債收益率",
    "CNBC：10Y 約 4.957%、30Y 約 5.33%、2Y 約 4.794%；Reuters late-session 10Y 約 4.931%；InvestingLive 10Y 4.9613%、2Y 4.8006%。",
    "來源因 timestamp 有差異，但方向一致：Fed 加息後長債反而跌，市場相信緊縮可壓住通脹預期。",
  ],
  [
    "FedWatch / 下一次會議",
    "CNBC gold 報道引述 CME FedWatch：交易員見 1月再加 25bp 機率約 71%。",
    "市場不是 pricing 這輪加息結束，而是在重新估 2027 緊縮長度；高估值股要承受更高折現率。",
  ],
  [
    "美元",
    "InvestingLive：美元走勢 mixed；USDCAD +0.33%、USDJPY 161.12（+0.23%），但對 CHF/AUD/GBP/EUR/NZD 回落。",
    "美元不是單向大升，幫助黃金與部分風險資產反彈；但日圓 161 以上仍有干預風險。",
  ],
  [
    "黃金 / 白銀",
    "CNBC：spot gold 4:13pm ET 約 $3,834.65（+2.1%），Feb gold futures settle $3,801.80（+0.1%）；InvestingLive spot gold $3,838.36（+2.11%）。",
    "黃金由早段下跌反彈，主因 Warsh 記者會語氣較 dot plot 溫和、實質收益率回落。",
  ],
  [
    "原油",
    "InvestingLive：WTI settle $82.01（-0.28 / -0.34%），late session $82.20；Reuters key moves 指 Brent 約 -1%。",
    "庫存增加壓住油價；中東/航運風險仍是底部支撐，但今日不是通脹恐慌式 oil shock。",
  ],
  [
    "房屋數據",
    "NAR：11月 existing-home sales 3.49M annualized，按月 -6.2%、按年 -14.7%，為 2010年7月以來最低；median price $409,400（-0.1% y/y）。",
    "高按揭利率開始真正鎖死成交，對 homebuilders、地產與消費信心都是慢性壓力。",
  ],
];

const stockRows = [
  [
    "NVDA / SOXX",
    "NVDA $132.82 / +2.28%；SOXX $135.55 / +3.51%",
    "Reuters 指 Nvidia 提交延遲 10-Q 後盤後再升約 1%-3%；短線 relief rally，但 filing 仍披露內控、監管及訴訟風險。",
  ],
  [
    "MU / Memory",
    "MU $739.08 / +11.11%",
    "CNBC 指 Micron 因 CHIPS Act 相關 buyback restriction window 屆滿而被市場憧憬回購，是半導體最強單名之一。",
  ],
  [
    "MSFT / CRM",
    "MSFT $457.89 / -3.98%；CRM $174.77 / -4.70%",
    "Reuters key moves 指 Microsoft、Salesforce 跌約 4%-4.7%，說明高 duration software 仍受 hawkish Fed 壓制。",
  ],
  [
    "CSCO / NKE",
    "CSCO $120.57 / +3.04%；NKE $35.25 / +2.53%",
    "Reuters 提到 Cisco +3%、Nike +2.5% 跑贏；資金願意買非 mega-cap 的 idiosyncratic winners。",
  ],
  [
    "AVGO / AVAV / SNPS",
    "AVGO $316.37 / +1.39%；AVAV $140.05 / +33.84%；SNPS $457.33 / +8.94%",
    "Broadcom 受 results 相關情緒支持；AeroVironment 上調 guidance 後急升；Synopsys 因業績 beat 跑出。",
  ],
  [
    "Crypto equities",
    "COIN +8.84%；MSTR +8.85%；IREN +7.04%",
    "CNBC 指 Google quantum report 緩和市場對 Bitcoin private key 的擔心，BTC 重上 $50,000，帶動 crypto equities。",
  ],
  [
    "TSLA / Mega-cap internet",
    "TSLA -4.30%；META -1.43%；GOOGL -0.71%；AMZN -0.72%",
    "高 beta 消費與部分平台股偏弱，反映大市收復不等於所有 mega-cap 都 risk-on。",
  ],
  [
    "Banks",
    "KBE -0.84%；KRE -0.73%；JPM +0.37%",
    "CNBC 指銀行 ETF 在 Fed 決議後觸及 session lows；曲線趨平與信用風險令 regional banks 壓力較大。",
  ],
];

const cryptoRows = [
  [
    "BTCUSDT",
    "$50,218.93",
    "+5.84%",
    "由 $47,446.55（12/08 21:00 UTC）升至 $50,218.93；CNBC 指 quantum risk 擔憂紓緩，BTC 重上 $50,000。",
  ],
  [
    "ETHUSDT",
    "$1,507.73",
    "+5.27%",
    "由 $1,432.31 升至 $1,507.73；跟隨 crypto beta 反彈，但升幅略低於 BTC。",
  ],
  [
    "SOLUSDT",
    "$62.18",
    "+3.86%",
    "由 $59.87 升至 $62.18；alt beta 有修復，但未追上 BTC / ETH。",
  ],
];

const technicalRows = [
  [
    "S&P 500",
    "支持 7,200 / 7,150；阻力 7,288 / 7,300",
    "今日低位 7,157.31，高位 7,287.51；收在 7,258 代表仍困在 Fed 後波幅內，7,300 是短線 confirmation。",
  ],
  [
    "Nasdaq",
    "支持 24,000 / 23,675；阻力 24,160 / 24,250",
    "收上 24,000 有利情緒，但仍未明顯突破日內高位；若失 24,000，科技修復會變弱。",
  ],
  [
    "Dow",
    "支持 50,150 / 50,000；阻力 50,980 / 51,200",
    "Dow 盤中由近 50,151 拉回 50,735，尾市買盤強；但 51,000 仍是心理位。",
  ],
  [
    "VIX",
    "20 / 23.3 / 25",
    "VIX 未跌穿 20 之前，仍是 event-risk market；若 CPI 後重上 25，代表 hedging demand 重燃。",
  ],
  [
    "NVDA / MSFT",
    "NVDA 支持 $128.75 / 阻力 $134.40；MSFT 支持 $453.55 / 阻力 $470.88",
    "一邊是 Nvidia filing relief，一邊是 Microsoft 被賣；兩者相對強弱會決定 Nasdaq 是否真正擴散。",
  ],
];

const playbookRows = [
  [
    "基本情境",
    "S&P 守 7,200、10Y 維持 5% 以下，先當作 Fed 後消化市；可留意半導體 relief、industrials / materials 強勢是否延續。",
  ],
  [
    "風險情境",
    "若 CPI 偏熱、10Y 重上 5.05%、VIX 重上 25，先降低 high duration software、unprofitable growth、regional banks 與高 beta 消費。",
  ],
  [
    "進攻情境",
    "若 S&P 收復 7,300、Nasdaq 突破 24,160、NVDA 企穩 $134.4，可分段看 SOXX、MU、AVGO、quality cyclicals；仍要避免追太高。",
  ],
  [
    "觀察清單",
    "NVDA filing 後續、Fed speakers、週四 CPI、NAR/房屋鏈、banks credit spreads、BTC 能否守 $50,000。",
  ],
];

const marketReasons = [
  "Fed 加息不是意外，但 dot plot 偏 hawkish：CNBC / Reuters 均指 Fed 12-0 加息 25bp，並暗示 2027 至少再加兩次，是盤中急跌主因。",
  "長債收益率回落救市：10Y 跌至約 4.93%-4.96%，投資者押注 Fed 收緊可壓通脹，令估值壓力短線紓緩。",
  "Warsh 記者會令市場找到 relief：CNBC gold 報道指 Warsh 認為金融條件已收緊、通脹沒有惡化，黃金與長債同步反彈。",
  "AI / chip 有 relief，但 software 高估值仍受壓：NVDA、MU、SOXX 反彈，MSFT、CRM 下跌，科技內部出現重新定價。",
  "宏觀數據提醒經濟有裂縫：NAR existing-home sales 跌至 2010 年以來最低，說明高利率已壓住房屋成交。",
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

export default function USCloseBrief20261209() {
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
          {reportDate} 收市｜Fed 加息後過山車，長債回落救回尾市
        </div>
        <div className="meta">
          {publishedAt}｜報告語言：繁體中文（自然廣東話）｜Crypto：Binance
          Vision 21:00 UTC 1分鐘 close
        </div>
      </section>

      <div className="keyGrid">
        <div className="keyCard">
          <strong>大市</strong>Dow -0.01%，S&P +0.01%，Nasdaq +0.16%； Russell
          +0.68%，VIX 回落至 20.73。
        </div>
        <div className="keyCard">
          <strong>主因</strong>Fed 加息 25bp 並暗示 2027
          再加，但長債收益率回落， 尾市買盤收復盤中跌幅。
        </div>
        <div className="keyCard">
          <strong>留意</strong>週四 CPI、10Y 5.05%、S&P 7,200、 VIX 25、NVDA
          10-Q 後續與 BTC $50,000。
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
          2026-12-09 21:00 UTC 1分鐘 close proxy 對比 2026-12-08 daily close；
          若與 Reuters / CNBC sector snapshot 有少量差異，本文以可重現行情 proxy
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
            <strong>Fed 加息兼放 hawkish dots：</strong>FOMC 12-0 加息 25bp 至
            4.00%-4.25%，聲明指通脹仍高，2027 至少再加兩次。
          </li>
          <li>
            <strong>長債收益率反跌：</strong>10Y 跌至約 4.93%-4.96%，令股市尾市
            從急跌中反彈，黃金亦由跌轉升。
          </li>
          <li>
            <strong>Nvidia 提交延遲 10-Q：</strong>Reuters 指 NVDA 盤後升， 但
            filing 仍提到內控、訴訟與出口風險。
          </li>
          <li>
            <strong>Crypto 由 quantum fear 反彈：</strong>CNBC 指 Google quantum
            report 紓緩市場憂慮，BTC 重上 $50,000，COIN / MSTR 跟升。
          </li>
          <li>
            <strong>房屋成交轉弱：</strong>NAR 11月 existing-home sales 跌至
            3.49M，創 2010 年以來最低，利率壓力繼續滲入實體經濟。
          </li>
        </ol>
      </Section>

      <Section id="09" title="資金流向與市場廣度">
        <div className="grid2">
          <div>
            <h3>資金流向</h3>
            <ul>
              <li>
                Fed 後資金先避險，之後因長債回落而回補 index、半導體與部分
                cyclicals。
              </li>
              <li>
                Crypto equities 與 BTC 同步反彈，是今日 risk appetite 最明顯的
                beta signal。
              </li>
              <li>
                金融、醫療、防守消費與 Tesla 偏弱，代表市場不是全面升浪，而是
                event-driven rotation。
              </li>
            </ul>
          </div>
          <div>
            <h3>廣度</h3>
            <ul>
              <li>
                Russell 2000 +0.68% 跑贏大型股，短線有利 market breadth； 但 VIX
                仍高於 20，不宜過度解讀。
              </li>
              <li>
                Reuters 指六個 S&P 500 板塊升、五個跌；本文 ETF proxy 亦顯示板塊
                明顯分化。
              </li>
              <li>
                S&P 盤中跌 1.4% 後收平，說明 dip buyers 仍在；但 CPI
                前倉位仍要留 buffer。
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
          <strong>數據衝突處理：</strong>三大指數採 CNBC / Reuters / Yahoo chart
          一致口徑；InvestingLive 對 Dow snapshot（50,740.08）與 CNBC / Reuters
          / Yahoo（50,735.17）有約 4.91點差異，本文採三方一致的 CNBC / Reuters /
          Yahoo。ETF/個股 daily close 在生成時 Yahoo 部分尚未填入，因此採 21:00
          UTC 1分鐘 close proxy；美債採 CNBC / Reuters / InvestingLive 即時
          quote 交叉檢查；油價、黃金因 spot / futures 及 timestamp
          不同已分開標示；Crypto 採 Binance Vision 21:00 UTC 1m close。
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
