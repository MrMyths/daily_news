import React from "react";

const reportDate = "2026-12-17";
const publishedAt =
  "香港時間 2026-12-18 09:00（週五更新；最新交易日為美股 12/17 收市）";

const disclaimer =
  "免責聲明：以上內容僅供教育及資訊參考，並不構成任何投資建議、招攬、要約或買賣任何金融產品的推薦。市場有風險，投資可升可跌，過往表現不代表未來回報。請按自身風險承受能力、投資目標及財務狀況獨立判斷，必要時諮詢持牌專業人士。";

const sources = [
  {
    name: "CNBC - Stock market news for Dec. 17, 2026",
    url: "https://www.cnbc.com/2026/12/16/stock-market-today-live-updates.html",
  },
  {
    name: "AP News - How major US stock indexes fared Thursday 12/17/2026",
    url: "https://apnews.com/article/wall-street-stocks-dow-nasdaq-b2472dc7c7411c261a8b7c7834f58d33",
  },
  {
    name: "AP News - S&P 500 soars 3.2% as AI stocks keep rallying",
    url: "https://apnews.com/article/stocks-markets-ai-oil-rates-6594b5c3c6efd1493441d36fc1199bab",
  },
  {
    name: "MarketWatch - US stocks end sharply higher as AI trade rallies",
    url: "https://www.marketwatch.com/livecoverage/stock-market-today-dow-s-p-500-nasdaq-tech-led-rebound-micron-results/card/u-s-stock-market-ends-sharply-higher-as-dow-surges-more-than-1-000-points-VB4i4ONL3LstFVWihJA5",
  },
  {
    name: "Newsquawk - US Market Wrap: Stocks rally in tech led rebound",
    url: "https://www.newsquawk.com/headlines/us-market-wrap-stocks-rally-in-tech-led-rebound-weighing-on-bonds",
  },
  {
    name: "Reuters/Investing.com - Trading Day: Nvidia supercharges Wall Street surge",
    url: "https://www.investing.com/news/economy-news/trading-day-nvidia-supercharges-wall-street-surge-5093771",
  },
  {
    name: "ETF.net - Nasdaq jumps 4%; chip stocks lift market",
    url: "https://etf.net/news/chip-stocks-lift-nasdaq-4-percent-2026-12-17",
  },
  {
    name: "NBC News - Tech stocks gain $1.5 trillion after Lutnick testimony",
    url: "https://www.nbcnews.com/business/markets/tech-stocks-gain-15-trillion-value-lutnick-says-unlikely-nvidia-chips-rcna615198",
  },
  {
    name: "Finviz Economic Calendar - Dec. 17, 2026 releases",
    url: "https://finviz.com/calendar/economic?dateFrom=2026-12-18",
  },
  {
    name: "Kitco/Reuters - Dollar retreats from 21-month peak",
    url: "https://www.kitco.com/news/off-the-wire/2026-12-17/dollar-retreats-21-month-peak-ahead-central-bank-decisions",
  },
  {
    name: "Kitco/Reuters - Gold gains as dollar weakens",
    url: "https://www.kitco.com/news/off-the-wire/2026-12-17/gold-gains-dollar-weakens-fed-rate-concerns-linger",
  },
  {
    name: "Binance Vision data API klines",
    url: "https://data-api.binance.vision/",
  },
];

const keyPoints = [
  "美股星期四連升第二日，而且係強勢 risk-on：S&P 500 +3.19% 收 7,196.60，Nasdaq +4.14% 收 24,420.18，Dow +1,057.37 點（+2.21%）收 48,973.79；三大指數重新轉為 2026 年正回報。",
  "AI / 半導體係主引擎：NVDA +11.75%、AMD +11.60%，SOXX +8.73%、SMH +8.33%、XLK +5.71%；CNBC / AP / Reuters 均指 Nvidia 相關風險降溫令買盤回流。",
  "升市有廣度但 leadership 很集中：全部 11 個 SPDR sector ETF 上升，惟市值加權 SPY +3.3% 明顯跑贏 equal-weight RSP +1.7%，代表大型科技仍是核心推力。",
  "宏觀訊號混合偏 hawkish：初領失業救濟 181K 低過預期、進口價 +0.8% 高過預期；但 housing starts / permits 均跌至 1.191M，Philly Fed 2.3 遜預期。",
  "美債和油價同步抽升：Newsquawk 指 2Y 4.796%、10Y 4.975%、30Y 5.366%；WTI settle $80.91、Brent $89.66，反映 risk-on 之餘，通脹/加息風險未消失。",
  "Crypto 用 Binance Vision 2026-12-17 21:00 UTC（4:00pm ET）計：BTC $46,143.69（24h +5.46%）、ETH $1,491.15（+10.37%）、SOL $58.05（+7.80%），今次跟隨科技 beta 反彈。",
];

const indexRows = [
  {
    asset: "Dow Jones",
    close: "48,973.79",
    change: "+1,057.37 / +2.21%",
    read: "大升逾千點，終於重返 2026 年正回報；但升幅仍落後 Nasdaq，證明資金焦點仍在科技。",
    source: "CNBC / AP / MarketWatch",
  },
  {
    asset: "S&P 500",
    close: "7,196.60",
    change: "+222.52 / +3.19%",
    read: "今年第二大單日升幅，CNBC 指兩日升幅為 2025 年 4 月以來最大；仍較歷史高位低約 8%。",
    source: "CNBC / AP / MarketWatch",
  },
  {
    asset: "Nasdaq Composite",
    close: "24,420.18",
    change: "+971.68 / +4.14%",
    read: "AI / chip short-covering 主導；Nasdaq 100 亦升約 4.4%，科技 beta 成為全市風向標。",
    source: "CNBC / AP / Yahoo Finance",
  },
  {
    asset: "Russell 2000",
    close: "2,667.86",
    change: "+61.09 / +2.34%",
    read: "小型股都有跟升，但弱過大型科技；若之後 RSP / Russell 追上，升市質素會更健康。",
    source: "CNBC quote / FinancialContent",
  },
  {
    asset: "VIX",
    close: "20.38",
    change: "-3.39 / -14.26%",
    read: "恐慌指數由 23.77 回落至 20 附近，hedging demand 明顯降溫；但未跌穿 20，波動仍未完全正常化。",
    source: "CNBC quote / market recap",
  },
];

const marketReasons = [
  "Nvidia 風險重估是第一推力：Reuters / NBC 指 Commerce Secretary Lutnick 的 Senate testimony 令市場覺得 Nvidia 直接違規風險下降，NVDA 單日升近 12%，帶動整個 AI trade 回補。",
  "AI demand 敘事被重新點燃：Yahoo / Reuters 指 Anthropic 擬融資約 $17B 買 Nvidia chips，加上 Nvidia 據報與 cloud providers 討論 Vera Rubin 200 revenue-sharing model，市場由擔心需求斷層轉回買長線需求。",
  "年底資金流可能放大升幅：Newsquawk 指 JPM 估計 quarter-end rebalancing 可能帶來約 $140B equity buying / bond selling，而 triple witching 前夕流動性可令 move 放大。",
  "Micron earnings 是雙刃劍：MU 正股收市 +7.24%，但 after-hours 因大幅 beat 後仍跌約 4.5%-5.5%，提醒市場對 AI memory boom 已定價很高。",
  "宏觀沒有完全配合：claims 強、進口價熱，令 FedWatch 仍指 January 約 83% chance 加息；同時 housing / Philly Fed 轉弱，反映高利率已壓住利率敏感行業。",
  "油價急升把通脹風險帶回桌面：Hormuz tanker attacks 推 WTI / Brent 大升，令美債 bear flattening；科技股升得越急，10Y 接近 5% 就越需要留意。",
];

const sectorRows = [
  [
    "SOXX / Semis",
    "+8.73%",
    "最強",
    "Nvidia、AMD、Broadcom、Micron 帶動；SMH +8.33%，AI supply chain 成為全日主線。",
  ],
  [
    "Technology / XLK",
    "+5.71%",
    "強",
    "ETF.net / Newsquawk 均指科技大幅跑贏，是 S&P 500 單日 +3% 的主要來源。",
  ],
  [
    "Energy / XLE",
    "+2.62%",
    "偏強",
    "WTI +$2.97、Brent +$3.48；地緣風險推高油價，能源板塊成為非科技第二梯隊。",
  ],
  [
    "Industrials / XLI",
    "+2.20%",
    "偏強",
    "risk-on 與 rebalancing 支持 cyclicals，但 housing / Philly Fed 弱數據限制中線信心。",
  ],
  [
    "Communication Services / XLC",
    "+2.13%",
    "偏強",
    "GOOGL +5.23%、META +3.82%，平台股跟隨 AI 與 mega-cap beta 反彈。",
  ],
  [
    "Financials / XLF",
    "+2.03%",
    "偏強",
    "收益率升支持銀行淨息差想像，但曲線 bear flattening 亦暗示政策壓力未退。",
  ],
  [
    "Utilities / XLU",
    "+1.80%",
    "中性",
    "連防守高息板塊都有反彈，代表廣度不差；但長端收益率升會限制估值。",
  ],
  [
    "Consumer Discretionary / XLY",
    "+1.80%",
    "中性偏好",
    "TSLA +3.43%、AMZN 亦受 risk appetite 支持；仍落後科技核心。",
  ],
  [
    "Materials / XLB",
    "+1.10%",
    "中性",
    "美元回落對材料有少少幫助，但全球增長數據未夠強。",
  ],
  [
    "Real Estate / XLRE",
    "+1.00%",
    "中性",
    "即使 housing data 弱、10Y 逼近 5%，超賣後仍有承接，質素一般。",
  ],
  [
    "Health Care / XLV",
    "+0.80%",
    "防守",
    "跟升但明顯跑輸；資金由防守轉去 AI / cyclicals。",
  ],
  [
    "Consumer Staples / XLP",
    "+0.30%",
    "弱",
    "全部 sector 中最落後，典型 risk-on 換馬；若市場回吐，staples 或再變避險。",
  ],
];

const macroRows = [
  [
    "就業",
    "Newsquawk / Finviz：截至 12/12 初領失業救濟 181K（預期 195K，前值 193K），四週平均 187K，連續申領 1.683M。",
    "勞工市場仍緊，支持 Fed 繼續偏鷹；但 Oxford Economics 提醒 cyberattacks / holiday seasonality 可能令數據較嘈。",
  ],
  [
    "進出口價格",
    "進口價 +0.8% m/m（預期 -0.4%），ex-fuel +0.9%；出口價 -0.7% m/m。",
    "進口通脹高過預期，配合油價急升，令 January hike pricing 更有支撐。",
  ],
  [
    "房屋數據",
    "Housing starts -7.1% 至 1.191M（預期 1.255M）；building permits -8.2% 至 1.191M（預期 1.315M）；pending home sales -0.6%。",
    "高息最直接壓住房屋；如果持續，Q4 GDP 會被 residential investment 拖低。",
  ],
  [
    "Philly Fed",
    "December manufacturing index 2.3（預期 12，前值 6.3）；new orders 由 -0.4 跳至 21.5，prices paid 由 58.2 降至 51.3。",
    "headline 弱但細項有分歧：需求未完全死，價格壓力仍高，對市場不是單純好消息。",
  ],
  [
    "Fed / FedWatch",
    "Newsquawk：CME FedWatch pricing Jan +21.3bp、Mar +39.3bp、Apr +46.8bp、Sep +54.8bp；Kitco/Reuters 指 January 25bp hike 機率約 82.7%-83%。",
    "市場仍在押 Fed 繼續加息；科技股反彈如果要延續，最好見到收益率停止上衝。",
  ],
  [
    "美債",
    "Newsquawk settlement：2Y 4.796%（+8.5bp）、10Y 4.975%（+7.2bp）、30Y 5.366%（+6.3bp）。",
    "股票升、債跌，是 risk-on + inflation concern；10Y 接近 5% 是 growth multiple 的壓力位。",
  ],
  [
    "美元",
    "Newsquawk：DXY 約 106.033；Kitco/Reuters 指美元由 21 個月高位 106.65 回落至約 106.24。",
    "美元回落幫到黃金和風險資產，但仍在高位，未算宏觀環境全面放鬆。",
  ],
  [
    "黃金",
    "Kitco/Reuters：spot gold 約 $3,679.65（+0.6%）、Feb gold futures 約 $3,698.80（+1.6%）；Newsquawk 指 precious metals 全線反彈。",
    "美元回落帶動金價，但高收益率和加息預期限制上行。",
  ],
  [
    "原油",
    "Newsquawk：WTI settle $80.91（+$2.97）、Brent settle $89.66（+$3.48），因 Hormuz tanker attacks 和地緣風險升溫。",
    "油價升利好能源股，但亦會推高通脹預期，令 Fed 壓力回來。",
  ],
];

const cryptoRows = [
  [
    "BTC",
    "$46,143.69",
    "+5.46%",
    "跟隨 Nasdaq / AI risk-on 反彈，重上 $46k；若能守住 $45k，短線情緒改善。",
  ],
  [
    "ETH",
    "$1,491.15",
    "+10.37%",
    "高 beta 表現明顯跑贏 BTC，說明資金由避險轉回風險鏈上資產。",
  ],
  [
    "SOL",
    "$58.05",
    "+7.80%",
    "彈回 $58 附近，但仍未重奪 $60，後續要看 ETH beta 能否延續。",
  ],
];

const stockRows = [
  [
    "NVDA",
    "$137.77 / +11.75%",
    "全日最大主角；Lutnick testimony 與 Anthropic / cloud model 報道令最壞情境被重新定價，但 Reuters 提醒調查和 export-control 風險仍未完。",
  ],
  [
    "AMD",
    "$507.18 / +11.60%",
    "跟隨 Nvidia beta 大升，反映市場重新買 AI accelerator demand，而不只是單一公司消息。",
  ],
  [
    "MU",
    "$859.81 / +7.24%",
    "收市前受 AI memory optimism 支持；但 earnings beat 後 after-hours 跌約 5%，顯示高預期下容易 sell-the-news。",
  ],
  [
    "AVGO / QCOM",
    "$389.05 +7.87% / $168.01 +6.87%",
    "AI networking / handset-chip beta 同步受惠，半導體升幅有廣度。",
  ],
  [
    "ORCL",
    "$120.01 / +6.75%",
    "FERC 批准 Oracle-OpenAI New Mexico data centre pipeline，配合 AI infrastructure 情緒反彈。",
  ],
  [
    "GOOGL / META",
    "$279.92 +5.23% / $703.80 +3.82%",
    "Communication services 跟升；AI 平台與廣告 mega-cap 被資金重新買入。",
  ],
  [
    "MSFT / AAPL",
    "$439.20 +4.00% / $328.73 +0.66%",
    "Microsoft 跟隨大型科技反彈；Apple 只小升，雖有 Micron deal 背景但不是今日最強 beta。",
  ],
  [
    "TSLA / AMZN",
    "$376.03 +3.43% / 暫無可靠收市價",
    "Consumer discretionary 有跟升但跑輸 chip complex；AMZN 精確收市價來源未夠一致，故不硬填。",
  ],
  [
    "MRNA / MRK",
    "MRNA 約 +11.84% / MRK 上升",
    "Newsquawk 指 mRNA cancer therapy with Keytruda Phase 2 interim efficacy threshold met，醫療板塊內有個股催化。",
  ],
  [
    "LEN / Housing names",
    "暫無可靠收市價",
    "Lennar Q4 earnings / Q1 new orders outlook disappointing，加上 housing starts / permits 轉弱，利率敏感股仍要小心。",
  ],
];

const newsItems = [
  "Dow 升逾 1,000 點、Nasdaq 升 4.14%：CNBC / AP / MarketWatch 指 AI trade 反彈令三大指數重新轉正。",
  "Lutnick Senate testimony 舒緩 Nvidia 直接違規擔憂：Reuters / NBC 指市場把最差情景剔走，但調查與中國 export-control 風險仍存在。",
  "Anthropic 據報洽談 $17B debt package 購買 Nvidia chips；Nvidia 據報研究與 cloud providers revenue-sharing，以配合 Vera Rubin 200 chips。",
  "Micron regular session +7.24%，after-hours 因 earnings beat 後仍跌約 5%，反映 AI memory trade 估值已高。",
  "宏觀數據兩極：初領失業救濟與進口價偏 hawkish，housing / Philly Fed 偏弱；油價因 Hormuz tanker attacks 大升。",
];

const flowRows = [
  "資金由防守轉向 AI beta：XLK +5.71%、SOXX +8.73%，XLP 只有 +0.30%。",
  "市值加權跑贏 equal-weight：ETF.net 指 SPY +3.3%、RSP +1.7%，代表升市仍靠大市值科技股。",
  "VIX 跌至 20.38，option hedging pressure 降溫；若跌穿 20，年底追風險資產機會較高。",
  "債券被沽：10Y 升至 4.975%、TLT 類長債下跌，顯示股市反彈不是由寬鬆預期帶動。",
  "Crypto 與黃金同步反彈，說明美元回落帶來跨資產喘息；但 DXY 仍高於 106，未算完全轉勢。",
];

const technicalRows = [
  [
    "S&P 500",
    "7,000 / 7,196 / 7,250",
    "已強勢重奪 7,000；若企穩 7,150-7,200，下一步看 7,250-7,300。跌穿 7,000 則代表今日多數是 short-covering。",
  ],
  [
    "Nasdaq Composite",
    "24,000 / 24,420 / 25,000",
    "收近高位而且升穿 24,000，短線 momentum 改善；25,000 是下一個心理關口。",
  ],
  [
    "Dow",
    "48,500 / 48,974 / 49,500",
    "千點升幅後重返正回報；要追上 tech，需要 industrial / financial 同步延續。",
  ],
  [
    "Russell 2000",
    "2,620 / 2,668 / 2,700",
    "小型股守 2,650 以上有利升市廣度；若再落回 2,620，代表資金仍不信 cyclicals。",
  ],
  [
    "VIX",
    "20 / 20.38 / 23",
    "20 是短線分水嶺；跌穿 20 表示 volatility regime 正常化，升回 23 則反彈易失速。",
  ],
  [
    "10Y",
    "4.90% / 4.975% / 5.00%",
    "5% 是今日最大宏觀壓力位；若突破，AI names 的估值反彈會被測試。",
  ],
  [
    "DXY",
    "105.7 / 106.0 / 106.65",
    "美元回落但仍高；若重上 106.65，黃金、crypto 和海外盈利換算會受壓。",
  ],
  [
    "BTC",
    "$45,000 / $46,144 / $48,000",
    "重上 $45k 是好訊號；若 ETH 繼續跑贏，代表 crypto beta 重新啟動。",
  ],
];

const playbookRows = [
  [
    "AI rally follow-through",
    "留意 NVDA / SOXX 能否連續第三日守住升幅；若 Micron after-hours 弱勢拖累 chip ETF，今日升幅可能部分回吐。",
  ],
  [
    "10Y 測試 5%",
    "如果 10Y 升穿 5% 而 Nasdaq 仍升，代表資金真心追 AI；若 Nasdaq 轉弱，就避免追高高 duration growth。",
  ],
  [
    "Oil shock 延續",
    "WTI 若企穩 $80 上方，能源股相對有支持，但大市會重新擔心通脹和 Fed。",
  ],
  [
    "VIX 跌穿 20",
    "可以把 watchlist 由純防守轉回 quality growth / AI infrastructure，但仍分注，不一次過追滿。",
  ],
  [
    "RSP / Russell 追落後",
    "若 equal-weight 和 Russell 繼續補升，代表升市變闊，S&P 7,200 以上較容易守。",
  ],
  [
    "美元反彈",
    "DXY 若回到 106.65 高位，黃金和 crypto 可能先回吐，亦會壓跨國 mega-cap。",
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

export default function USCloseBrief20261217() {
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
          {reportDate} 收市｜AI 帶動急彈，但債息和油價提醒 Fed 風險未完
        </div>
        <div className="meta">
          {publishedAt}｜報告語言：繁體中文（自然廣東話）｜Crypto：Binance
          Vision 21:00 UTC 1分鐘 close
        </div>
      </section>

      <div className="keyGrid">
        <div className="keyCard">
          <strong>大市</strong>S&P 7,196.60（+3.19%）、Nasdaq
          24,420.18（+4.14%）、Dow 48,973.79（+2.21%）；Russell +2.34%、VIX
          -14.26%。
        </div>
        <div className="keyCard">
          <strong>主因</strong>Nvidia / AI trade 風險重估、年底 rebalancing
          買盤、全部 11 個 sector 跟升；但 leadership 仍集中大型科技。
        </div>
        <div className="keyCard">
          <strong>留意</strong>S&P 7,200、Nasdaq 25,000、10Y 5%、WTI $80、Micron
          after-hours 對 chip sentiment 的影響。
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
          口徑：sector 以 ETF.net / SPDR ETF close 為主；Newsquawk S&P sector
          口徑顯示 technology +5.5%、communication services
          +3.81%。兩者方向一致，數字差異來自 ETF 與 S&P sector calculation /
          timestamp。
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
          1-minute klines；24h 對比 2026-12-16 21:00 UTC。直接 Binance spot API
          在部分地區可能受限制，因此以 data-api.binance.vision 作可重現 proxy。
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
          {newsItems.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ol>
      </Section>

      <Section id="09" title="資金流向與市場廣度">
        <div className="grid2">
          <div>
            <h3>資金流向</h3>
            <ul>
              {flowRows.slice(0, 3).map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div>
            <h3>廣度</h3>
            <ul>
              {flowRows.slice(3).map((item) => (
                <li key={item}>{item}</li>
              ))}
              <li>
                Reuters/Investing 指 all 11 S&P sectors 上升；但 SPY 明顯跑贏
                RSP，升市仍偏 mega-cap driven。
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
          收市口徑（S&P 500 7,196.60；Dow 48,973.79；Nasdaq
          24,420.18）。Newsquawk equity close 有四捨五入 / sector calculation
          差異（例如 SPX
          7,199、+3.23%），本文將其用作宏觀與板塊佐證而非三大指數主口徑。Sector
          以 ETF.net / SPDR ETF close 為主，並列 Newsquawk sector 方向。油價採
          Newsquawk settlement；美元與黃金採 Newsquawk / Kitco-Reuters。Crypto
          採 Binance Vision 2026-12-17 21:00 UTC 1m close，24h 變動對比
          2026-12-16 21:00 UTC。無可靠精確收市價的個股已寫「暫無可靠數據」。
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
