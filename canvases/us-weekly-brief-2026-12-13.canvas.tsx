import React from "react";

const reportWeek = "2026-12-07 至 2026-12-11";
const reportDate = "2026-12-13";
const publishedAt =
  "香港時間 2026-12-13 09:00（週日版；數據截至美股 12/11 收市；週末未有新美股收盤；Crypto 採 Binance Vision 12/11 21:00 UTC 1m close）";

const disclaimer =
  "免責聲明：以上內容僅供教育及資訊參考，並不構成任何投資建議、招攬、要約或買賣任何金融產品的推薦。市場有風險，投資可升可跌，過往表現不代表未來回報。請按自身風險承受能力、投資目標及財務狀況獨立判斷，必要時諮詢持牌專業人士。";

const sources = [
  {
    name: "Reuters via Investing.com - Nasdaq, S&P 500 end higher with pause in tech selling, decline in oil",
    url: "https://www.investing.com/news/economy-news/us-stock-futures-inch-lower-after-ai-ratehike-bets-drive-selloff-5081520",
  },
  {
    name: "CNBC - Stock market news for Dec. 11, 2026",
    url: "https://www.cnbc.com/2026/12/10/stock-market-today-live-updates.html",
  },
  {
    name: "CNBC Investing Club - AI financing fears and a hawkish Fed hammer stocks",
    url: "https://www.cnbc.com/investingclub/2026/12/12/ai-financing-fears-and-a-hawkish-fed-hammer-stocks-heres-what-were-buying-and-selling.html",
  },
  {
    name: "Schwab Network - Week in Review: As Markets Tumble, Did Fed Go Too Far?",
    url: "https://schwabnetwork.com/articles/week-in-review-as-markets-tumble-did-fed-go-too-far",
  },
  {
    name: "AP News - How major US stock indexes fared Friday 12/11/2026",
    url: "https://apnews.com/article/wall-street-stocks-dow-nasdaq-33be69a04075b597a0b49321d8698ea1",
  },
  {
    name: "Morningstar - Weekly Markets Wrap: Stocks Lose 3.27% as Energy and Utilities Fall",
    url: "https://www.morningstar.com/markets/weekly-markets-wrap-stocks-lose-327-energy-utilities-fall",
  },
  {
    name: "BLS - Consumer Price Index News Release, November 2026",
    url: "https://www.bls.gov/news.release/archives/cpi_12102026.htm",
  },
  {
    name: "Federal Reserve - Chairman Warsh press conference transcript, Dec. 9, 2026",
    url: "https://www.federalreserve.gov/mediacenter/files/FOMCpresconf20261209.pdf",
  },
  {
    name: "Reuters via Investing.com - US equity funds post weekly outflows on AI and rate concerns",
    url: "https://www.investing.com/news/economy-news/us-equity-funds-post-weekly-outflows-on-ai-and-rate-concerns-5081765",
  },
  {
    name: "CNBC - Gold rebounds as dollar, Treasury yields retreat",
    url: "https://www.cnbc.com/2026/12/11/gold-heads-for-weekly-loss-on-firm-dollar-fed-tightening-outlook.html",
  },
  {
    name: "CNBC - Stock market next week: Outlook for Dec. 14-18, 2026",
    url: "https://www.cnbc.com/2026/12/11/stock-market-next-week-outlook-for-dec-14-18-2026-.html",
  },
  {
    name: "CNBC - Broadcom Q4 2026 earnings report",
    url: "https://www.cnbc.com/2026/12/09/broadcom-avgo-q4-2026-earnings-report.html",
  },
  {
    name: "Yahoo Finance chart API - daily and 1-minute market data",
    url: "https://query1.finance.yahoo.com/v8/finance/chart/%5EGSPC",
  },
  {
    name: "Binance Vision data API - public 1-minute klines",
    url: "https://data-api.binance.vision/",
  },
];

const quickTakeaways = [
  "週日更新註記：週末未有新美股收盤，最新完整市場數據仍截至美股 12/11 收市；本文補入 12/12 週末回顧來源作交叉核對。",
  "今週一句講晒：Fed 重新加息、CPI 黏性未消、AI 融資憂慮再起，美股連續第二週受壓；週五科技有反彈，但未足以扭轉全週跌勢。",
  "三大指數全週跌幅明顯：Dow -3.48%、S&P 500 -3.16%、Nasdaq -2.48%。Reuters 用約數寫 Dow -3.5%、S&P -3.2%、Nasdaq -2.5%，方向一致。",
  "週五不是全面反攻：Nasdaq +1.09%、S&P 500 +0.28%，但 Dow -0.31%；資金只是回補部份科技跌幅，能源、金融與 neocloud 仍弱。",
  "Morningstar 指美股 total market 全週 -3.27%，884 間覆蓋公司中約 80% 下跌；即不是單一 mega-cap 事件，而是 breadth 轉差。",
  "板塊最兩極：通訊服務靠 META 撐住，XLC 4pm proxy +2.73%；能源 XLE -6.49%、公用 XLU -5.83%、材料 XLB -5.16% 最弱。",
  "Fed 是核心壓力：12/9 FOMC 一致加息 25bp 至 4.00%-4.25%，點陣圖中位數暗示 2027 年還有約兩次加息，8 位官員甚至看到三次。",
  "CPI 表面降溫但不夠鴿：BLS 指 11 月 headline CPI -0.1% m/m、+3.7% y/y；core +0.2% m/m、+2.9% y/y。汽油拖低 headline，但 services / shelter 仍令 Fed 難放鬆。",
  "AI trade 未解除警報：Nscale 暫停 West Virginia data center、Nvidia 相關合規/融資 headline、neocloud 股再跌，市場開始追問 AI capex 的資金成本與回報。",
  "Crypto 同步 risk-off：Binance Vision 21:00 UTC 顯示 BTC $46,437.55（全週 -4.68%）、ETH $1,433.81（-6.61%）、SOL $56.03（-10.06%）。",
  "下週關鍵：PPI、retail sales、industrial production、housing starts、jobless claims、Michigan sentiment final，加上 Oracle / Micron 業績，會直接測試『通脹可否降溫、AI 需求可否續航』。",
];

const indexRows = [
  [
    "DJIA",
    "48,993.88",
    "週五 -154.71 / -0.31%；全週 -1,766.91 / -3.48%",
    "Dow 受金融、能源與工業拖累，藍籌防守性不夠。若 49,000 失而不復得，短線情緒仍偏弱。",
  ],
  [
    "S&P 500",
    "7,066.17",
    "週五 +19.60 / +0.28%；全週 -230.90 / -3.16%",
    "週五回穩但仍錄得第二週下跌。7,000 是心理位，真正修復要企回 7,150-7,200。",
  ],
  [
    "Nasdaq Composite",
    "23,587.96",
    "週五 +253.62 / +1.09%；全週 -598.82 / -2.48%",
    "科技反彈主要是前一日暴跌後回補，仍未解決 AI 融資與估值重估問題。",
  ],
  [
    "Russell 2000",
    "2,646.16",
    "週五 -0.26%；全週 -4.57%",
    "小型股跌幅大過大盤，反映高利率與信用風險仍壓住風險胃納。",
  ],
  [
    "PHLX SOX",
    "9,167.84",
    "週五 +4.24%；全週 -2.08%",
    "半導體週五 bounce 明顯，但 NVDA 全週仍 -8.01%，AI chip trade 未算真正翻身。",
  ],
  [
    "VIX",
    "23.25",
    "週五 -11.36%；全週 +7.29%",
    "恐慌較週四回落，但仍高過上週。若不能跌穿 20-21，市場風險溢價仍偏高。",
  ],
];

const whyMarketMoved = [
  [
    "Fed 由暫停想像變回加息現實",
    "Fed 12/9 一致加息 25bp 至 4.00%-4.25%，Warsh 指 inflation remains elevated；點陣圖顯示 2027 年仍有約兩次加息。高估值股最怕 discount rate 再上。",
  ],
  [
    "CPI headline 被汽油壓低，但 core 未舒服",
    "BLS：headline CPI -0.1% m/m 是因 energy -4.6%、gasoline -8.6%；但 core +0.2% m/m、shelter +0.4%，市場覺得 Fed 仍有理由 hawkish。",
  ],
  [
    "AI 融資疑慮由單日 headline 變成週度主線",
    "Nscale 暫停 data center 加深市場對 AI capex funding gap 的擔心。Reuters / CNBC 指週四 AI 相關股急跌，週五只是局部修復。",
  ],
  [
    "油價急跌是好壞參半",
    "WTI 全週約 -7.46%、Brent 約 -9.70%。通脹角度是 relief，但能源股被拖低；市場同時擔心需求與地緣風險定價退潮。",
  ],
  [
    "資金流轉為防守",
    "LSEG Lipper / Reuters：截至 12/9 一週，美股基金淨流出 $20.92bn，money market +$8.98bn。跌市不只是價格波動，亦見風險資金撤出。",
  ],
];

const topNews = [
  [
    "1",
    "Fed 加息 25bp，2027 年續加預期升溫",
    "Reuters / Fed transcript：政策利率升至 4.00%-4.25%；中位數預測 2027 年底 fed funds 約 4.6%，9 位官員看兩次加息、8 位看三次。",
  ],
  [
    "2",
    "CPI 降但不夠鴿，core 與 shelter 仍黏",
    "BLS：11 月 CPI -0.1% m/m、+3.7% y/y；core +0.2% m/m、+2.9% y/y；shelter +0.4%。市場將它解讀為 Fed 未必可以停手。",
  ],
  [
    "3",
    "AI data center 融資憂慮壓住科技股",
    "CNBC / Reuters：Nscale 暫停 linked to Anthropic 的 West Virginia data center；Nvidia 亦被出口管制/合規 headline 纏繞。科技週五反彈但全週仍跌。",
  ],
  [
    "4",
    "能源股隨油價急跌成最大拖累",
    "CNBC / Kitco / Yahoo：Brent、WTI 週五大跌，Yahoo 週度顯示 Brent -9.70%、WTI -7.46%；XLE 4pm proxy 全週 -6.49%。",
  ],
  [
    "5",
    "下週 Oracle / Micron 成 AI 壓力測試",
    "CNBC next-week calendar：Oracle 12/14、Micron 12/17 報業績。市場會看 cloud / memory demand、capex、融資成本與 free cash flow，而不只是 EPS beat。",
  ],
];

const heatMapRows = [
  [
    "Communication Services",
    "XLC 4pm proxy +2.73%；Morningstar sector +2.56%",
    "綠燈",
    "META 全週約 +9.87% 撐住板塊，是少數真正逆市位置。但如果 Nasdaq 再失守，通訊服務未必可獨善其身。",
  ],
  [
    "Real Estate",
    "XLRE 4pm proxy -1.78%；Morningstar real estate -1.88%",
    "相對綠燈",
    "長債收益率回落幫助 rate-sensitive 資產，但仍是高息環境，不能當成無風險防守。",
  ],
  [
    "Technology",
    "XLK 4pm proxy -2.92%；SOXX -2.78%；SOX -2.08%",
    "黃燈",
    "週五 bounce 修復了部份跌幅，但 NVDA -8.01%、AMD -6.74%，AI chip 仍在消化融資與估值疑慮。",
  ],
  [
    "Financials",
    "XLF 4pm proxy -3.77%；S&P 500 bank index 跌入 bear market 區域",
    "黃紅燈",
    "銀行同時受高利率、信用憂慮與 risk-off 壓力。Reuters 指 S&P bank index 較 8 月高位低 20.6%。",
  ],
  [
    "Consumer Discretionary",
    "XLY 4pm proxy -3.89%",
    "黃燈",
    "消費股等待 12/16 retail sales。若消費強，Fed 擔心；若消費弱，盈利擔心，兩邊都不易炒。",
  ],
  [
    "Industrials",
    "XLI 4pm proxy -4.19%",
    "黃紅燈",
    "工業同 Russell 一樣反映 cyclical beta 被壓；下週 industrial production / PMI 會影響判斷。",
  ],
  [
    "Materials",
    "XLB 4pm proxy -5.16%",
    "紅燈",
    "美元偏強和 growth scare 同時不利材料。若 DXY 未回落，資源股難有持續反彈。",
  ],
  [
    "Utilities",
    "XLU 4pm proxy -5.83%；Morningstar utilities -5.86%",
    "紅燈",
    "防守板塊都跌，說明高利率令 bond proxy 估值受壓；公用事業的高負債模式亦被市場重估。",
  ],
  [
    "Energy",
    "XLE 4pm proxy -6.49%；Morningstar energy -6.65%",
    "深紅燈",
    "油價急跌直接打擊能源股。短線除非地緣風險重燃，否則板塊仍偏弱。",
  ],
  [
    "Crypto beta",
    "BTC -4.68%、ETH -6.61%、SOL -10.06%（Binance Vision）",
    "紅燈",
    "SOL 跌幅最大，反映 alt beta 更弱。Crypto 未能提供分散風險效果，仍跟 liquidity / growth 情緒走。",
  ],
];

const flowRows = [
  [
    "U.S. equity funds",
    "Reuters / LSEG Lipper：截至 12/9 一週淨流出 $20.92bn，為三週內第二次淨賣出",
    "AI 與加息疑慮已反映在 fund flow，不只是新聞情緒。若下週繼續流出，反彈承接會偏弱。",
  ],
  [
    "Large / mid / small cap funds",
    "Large-cap -$13.14bn；mid-cap -$1.97bn；small-cap -$1.34bn",
    "風險降低是 across-the-board。大型股不再一定有資金護城河，中小型股更受信用與利率壓力。",
  ],
  [
    "Sector funds",
    "Financials -$790mn、industrials -$584mn、technology -$327mn；real estate +$674mn",
    "資金短線偏好 rate-sensitive relief 多過 cyclical / tech beta。留意 real estate 是否只是長息回落帶來的短炒。",
  ],
  [
    "Bond funds",
    "U.S. bond funds -$3.02bn；但 short/intermediate government & Treasury +$3.2bn",
    "投資者不是全面買債，而是偏短久期與相對安全。高息環境下，duration 風險仍被控制。",
  ],
  [
    "Money market funds",
    "Money market +$8.98bn，連續第二週流入",
    "現金收益率仍有吸引力。這會令股票反彈需要更強催化，否則資金未必急住回場。",
  ],
  [
    "Breadth",
    "Morningstar：884 間覆蓋公司中 170 間升、710 間跌，約 80% 下跌",
    "大市 breadth 差，代表下跌不是只由幾隻大型股造成。選股要看相對強弱，不能只看指數跌幅。",
  ],
];

const macroRows = [
  [
    "Fed / policy rate",
    "Fed 一致加息 25bp 至 4.00%-4.25%；Warsh：inflation remains elevated，政策行動是為支持回到 2% 目標",
    "白話講：Fed put 不在場。股市跌不代表 Fed 會即刻救，因政策主線仍是抗通脹。",
  ],
  [
    "Dot plot / 2027",
    "Reuters：2027 年中位數預期再加約 50bp；9 位官員看兩次 25bp，8 位看三次；Warsh 未提交自己的 dot",
    "最傷市場的是『2027 年仍要加』這個訊號。估值要重新用較高 discount rate 計。",
  ],
  [
    "CPI",
    "BLS：headline CPI -0.1% m/m、+3.7% y/y；core +0.2% m/m、+2.9% y/y；energy -4.6%、gasoline -8.6%、shelter +0.4%",
    "汽油令 headline 好看，但 core / shelter 仍不夠冷。這解釋為何 in-line CPI 仍未令市場鬆一口氣。",
  ],
  [
    "Treasury yields",
    "Yahoo：10Y yield 由 5.022% 跌至 4.883%；30Y 由 5.378% 跌至 5.267%。Morningstar 亦指 10Y 約由 5.01% 跌至 4.88%",
    "債券有避險買盤，但 10Y 仍接近 4.9%，對 growth multiple 仍是壓力。若跌穿 4.75% 才較有利反彈延續。",
  ],
  [
    "Dollar",
    "Yahoo DXY：105.493，週五 -0.17%、全週 +0.57%；Reuters / CNA 週四曾見美元急升",
    "美元仍偏強，壓住 commodity、crypto 與海外收入換算。DXY 未轉弱前，risk-on 力度有限。",
  ],
  [
    "Oil",
    "Yahoo：WTI $76.95，全週 -7.46%；Brent $82.74，全週 -9.70%。CNBC 週五盤中亦報 Brent / WTI 大跌逾 5%",
    "油價跌可降 inflation fear，但能源股與通脹預期同跌，市場同時讀到需求/地緣風險重估。",
  ],
  [
    "Gold",
    "Yahoo gold futures $3,753.40，週五 +0.20%、全週 -0.79%；CNBC / Kitco 不同時間點指 spot gold 週五反彈但仍錄 weekly loss",
    "金價有避險反彈，但高利率與美元強限制上行。本文採 futures close，同時標示 CNBC / Kitco spot timing 差異。",
  ],
  [
    "Next data",
    "12/15 PPI；12/16 retail sales、industrial production、PMI；12/17 housing starts、claims、Philly Fed；12/18 leading indicators、Michigan sentiment final",
    "下週數據如果偏熱，January hike odds 會升；如果偏冷，要分清楚是『通脹降溫』還是『需求轉弱』。",
  ],
];

const stockRows = [
  [
    "NVDA",
    "4pm proxy $127.53；全週 -8.01%；週五 +1.4% 左右（Reuters），但未修復週四急跌",
    "AI 風暴眼。市場不只看晶片需求，亦看 neocloud 融資、出口管制合規與客戶 capex 可持續性。",
  ],
  [
    "AMD / MU / SOXX",
    "AMD -6.74%；MU +4.08%；SOXX -2.78%（Yahoo 4pm proxy）",
    "半導體內部分化大。MU 受下週 earnings 期待支撐，但 SOXX 未重上上週水平前，不宜當全面轉強。",
  ],
  [
    "META / AMZN / MSFT / GOOGL",
    "META +9.87%；AMZN -0.78%；MSFT -2.25%；GOOGL -5.76%（4pm proxy）",
    "通訊服務較強主要靠 META；hyperscaler 仍被 AI capex ROI 問題壓住。之後 earnings guidance 比單日股價更重要。",
  ],
  [
    "CRWV / NBIS / IREN",
    "CRWV -14.93%；NBIS -17.14%；IREN -16.68%",
    "Neocloud 是今週弱點之一。當融資成本上升，市場先賣資產負債表壓力最大的 AI infrastructure 代理。",
  ],
  [
    "CVX / XOM",
    "CVX -6.49%；XOM -6.00%",
    "油價急跌拖累油巨頭。短線除非 Brent 快速重上 $86-$88，能源股反彈會較吃力。",
  ],
  [
    "COIN / MSTR",
    "COIN +6.81%；MSTR -6.55%；BTC -4.68%",
    "COIN 逆市較硬，但 MSTR 跟 BTC / 槓桿情緒更弱。Crypto proxy 要分開看，不可只用 BTC 方向概括。",
  ],
  [
    "AVGO",
    "CNBC：Q4 revenue $35.44bn、adjusted EPS $3.91，Q1 revenue guide $38.7bn，FY2027 AI revenue guide raised to $125bn",
    "基本面仍強，是 AI trade 中較能交功課的一員；但市場短線仍會用估值與 capex sustainability 來壓 multiple。",
  ],
  [
    "ORCL / MU 下週",
    "Oracle 12/14、Micron 12/17 報業績",
    "這兩份業績會成為 AI infrastructure 的壓力測試：Oracle 看 cloud backlog / financing，Micron 看 memory pricing / AI server demand。",
  ],
];

const cryptoRows = [
  [
    "BTC",
    "$46,437.55",
    "-$2,278.28 / -4.68%",
    "Binance Vision BTCUSDT 2026-12-11 21:00 UTC 1m close；對比 2026-12-04 21:00 UTC $48,715.83。不是精準交易所官方收市，屬美股 4pm ET 附近快照。",
  ],
  [
    "ETH",
    "$1,433.81",
    "-$101.43 / -6.61%",
    "Binance Vision ETHUSDT 2026-12-11 21:00 UTC 1m close；對比 2026-12-04 21:00 UTC $1,535.24。ETH 跌幅大過 BTC，risk beta 偏弱。",
  ],
  [
    "SOL",
    "$56.03",
    "-$6.27 / -10.06%",
    "Binance Vision SOLUSDT 2026-12-11 21:00 UTC 1m close；對比 2026-12-04 21:00 UTC $62.30。SOL 是三者中最弱，代表 alt beta 去槓桿較深。",
  ],
];

const earningsEvents = [
  "12/14（Mon）：Oracle earnings。重點不是 EPS beat，而是 OCI growth、remaining performance obligations、capex、debt funding 和 free cash flow。",
  "12/15（Tue）：PPI、Empire State、ADP weekly employment。PPI 若偏熱，January hike odds 會再上，growth stocks 壓力會回來。",
  "12/16（Wed）：Retail sales、industrial production、capacity utilization、S&P Global flash PMI、NAHB。消費與生產若太強，Fed 更 hawkish；太弱則盈利風險升。",
  "12/17（Thu）：Housing starts、building permits、jobless claims、Philly Fed、pending home sales；同日 Nike、Micron、Cintas、General Mills 等業績。",
  "12/18（Fri）：Current account、Leading Indicators、Michigan sentiment final；同時留意 quarterly options / futures expiry 帶來的波動。",
  "政策 headline：Fed 官員若繼續強調 services inflation 或 2027 年兩至三次加息，10Y / DXY 可能再壓估值。",
  "Crypto weekend watch：BTC 能否守住 $46k-$47k；若跌穿 $45k，SOL / MSTR / 高 beta proxy 下週開市或再受壓。",
];

const technicalRows = [
  [
    "S&P 500",
    "支撐 7,000 / 6,900 / 6,800；阻力 7,150 / 7,300",
    "收 7,066.17，剛守 7,000。只要未重上 7,150-7,200，反彈仍屬修復，不是重新轉牛。",
  ],
  [
    "Nasdaq Composite",
    "支撐 23,300 / 23,000 / 22,600；阻力 23,900 / 24,200",
    "收 23,587.96。週五 bounce 有用，但要企回 24,000 附近才算 AI trade 止血。",
  ],
  [
    "Russell 2000",
    "支撐 2,600 / 2,550；阻力 2,700 / 2,770",
    "收 2,646.16。小型股未有資金主動買入，先看能否重上 2,700。",
  ],
  [
    "VIX",
    "下方 21 / 20；上方 26 / 30",
    "收 23.25。低過 21 才算壓力降溫；若重上 26，市場又會回到週四 stress 狀態。",
  ],
  [
    "10Y Treasury",
    "4.75% / 4.88% / 5.00%",
    "10Y 約 4.883%。跌穿 4.75% 對 growth valuation 有幫助；重上 5.00% 則科技反彈會受壓。",
  ],
  [
    "Oil",
    "WTI $75 / $77 / $80；Brent $80 / $83 / $86",
    "油價急跌後容易反彈，但能源股要見 WTI 企回 $80 才較有承接。",
  ],
  [
    "BTC / ETH / SOL",
    "BTC $45k / $47k / $50k；ETH $1,400 / $1,500；SOL $55 / $60",
    "Crypto 要先守住 12/11 快照附近。若 BTC 連 $45k 都失守，美股高 beta risk appetite 通常不會好。",
  ],
];

const watchPlan = [
  [
    "Bull case",
    "PPI / retail sales 溫和、10Y 跌穿 4.75%、VIX 跌穿 21、Oracle / Micron 對 AI demand 與資金安排講得清楚、S&P 500 收復 7,150",
    "可逐步加回 quality tech / communication services / real estate relief；semis 只揀相對強者，避免追 neocloud 弱股。",
  ],
  [
    "Base case",
    "通脹數據不冷不熱、10Y 在 4.75%-5.00%、VIX 21-26、S&P 500 在 6,900-7,150 震盪",
    "維持 barbell：短債/現金 + quality large cap。反彈先減弱股，保留子彈等 12/23 PCE 前更清楚訊號。",
  ],
  [
    "Bear case",
    "PPI 或 retail sales 偏熱、Fed 官員再推兩至三次加息、10Y 重上 5%、VIX 重上 26-30、Oracle / Micron 指引令 AI funding worry 加深",
    "先降 AI infrastructure、能源高 beta、small caps、crypto proxies；不急於接刀，等 VIX 回落和 credit / funding headline 穩定。",
  ],
  [
    "Crypto plan",
    "BTC 守 $46k-$47k 並重上 $50k 是較健康；跌穿 $45k 則 SOL / MSTR 壓力加大",
    "Crypto 今週未能分散風險，只適合小注戰術反彈；未見美元轉弱前，不宜加槓桿。",
  ],
];

function Card({
  title,
  children,
  wide,
}: {
  title: string;
  children: React.ReactNode;
  wide?: boolean;
}) {
  return (
    <section className={wide ? "card wide" : "card"}>
      <h2>{title}</h2>
      {children}
    </section>
  );
}

function DataTable({ headers, rows }: { headers: string[]; rows: string[][] }) {
  return (
    <div className="tableWrap">
      <table>
        <thead>
          <tr>
            {headers.map((header) => (
              <th key={header}>{header}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, rowIndex) => (
            <tr key={`${row[0]}-${rowIndex}`}>
              {row.map((cell, cellIndex) => (
                <td key={`${row[0]}-${cellIndex}`}>{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function USWeeklyBrief20261213() {
  return (
    <main className="page">
      <style>{`
        * { box-sizing: border-box; }
        body { margin: 0; background: #eef2f7; color: #0f172a; }
        .page {
          min-height: 100vh;
          padding: 36px;
          font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "Noto Sans TC", "PingFang TC", "Microsoft JhengHei", sans-serif;
          background:
            radial-gradient(circle at top left, rgba(220, 38, 38, 0.16), transparent 32%),
            linear-gradient(180deg, #f8fafc 0%, #e2e8f0 100%);
        }
        .hero {
          border-radius: 28px;
          padding: 34px;
          color: #fff;
          background:
            linear-gradient(135deg, rgba(15, 23, 42, 0.98), rgba(127, 29, 29, 0.92)),
            radial-gradient(circle at 88% 18%, rgba(251, 191, 36, 0.24), transparent 28%);
          box-shadow: 0 24px 80px rgba(15, 23, 42, 0.22);
          margin-bottom: 24px;
        }
        .eyebrow {
          display: inline-flex;
          padding: 7px 12px;
          border-radius: 999px;
          background: rgba(255, 255, 255, 0.14);
          border: 1px solid rgba(255, 255, 255, 0.2);
          font-size: 13px;
          letter-spacing: 0.08em;
          text-transform: uppercase;
        }
        h1 {
          margin: 18px 0 12px;
          font-size: clamp(30px, 5vw, 56px);
          line-height: 1.03;
          letter-spacing: -0.04em;
        }
        .subtitle {
          max-width: 1120px;
          margin: 0;
          color: #fee2e2;
          font-size: 18px;
          line-height: 1.72;
        }
        .meta, .score {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
          margin-top: 20px;
        }
        .pill {
          display: inline-flex;
          align-items: center;
          border-radius: 999px;
          padding: 8px 12px;
          color: #fee2e2;
          background: rgba(255, 255, 255, 0.12);
          border: 1px solid rgba(255, 255, 255, 0.2);
          font-size: 13px;
        }
        .score {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 12px;
          margin-top: 24px;
        }
        .score div {
          border-radius: 18px;
          padding: 16px;
          background: rgba(255, 255, 255, 0.12);
          border: 1px solid rgba(255, 255, 255, 0.2);
        }
        .score span { display: block; color: #fecaca; font-size: 13px; }
        .score strong { display: block; margin-top: 4px; font-size: 27px; }
        .grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 20px;
        }
        .card {
          border: 1px solid rgba(148, 163, 184, 0.28);
          border-radius: 24px;
          padding: 24px;
          background: rgba(255, 255, 255, 0.92);
          box-shadow: 0 18px 40px rgba(15, 23, 42, 0.08);
          break-inside: avoid;
        }
        .wide { grid-column: 1 / -1; }
        h2 {
          margin: 0 0 16px;
          color: #0f172a;
          font-size: 23px;
          letter-spacing: -0.02em;
        }
        h3 {
          margin: 20px 0 10px;
          color: #991b1b;
          font-size: 18px;
        }
        ul { margin: 0; padding-left: 22px; }
        li { margin: 8px 0; line-height: 1.72; }
        .tableWrap { width: 100%; overflow-x: auto; }
        table {
          width: 100%;
          border-collapse: collapse;
          font-size: 14px;
          line-height: 1.58;
        }
        th, td {
          border-bottom: 1px solid #e2e8f0;
          padding: 11px 10px;
          text-align: left;
          vertical-align: top;
        }
        th {
          color: #7f1d1d;
          background: #fef2f2;
          font-weight: 800;
        }
        tr:nth-child(even) td { background: #f8fafc; }
        a { color: #b91c1c; text-decoration: none; }
        a:hover { text-decoration: underline; }
        .callout {
          margin-top: 16px;
          padding: 16px;
          border-left: 5px solid #dc2626;
          border-radius: 16px;
          background: #fef2f2;
          color: #7f1d1d;
          line-height: 1.7;
          font-weight: 650;
        }
        .callout.warn {
          border-left-color: #f59e0b;
          background: #fffbeb;
          color: #92400e;
        }
        .small { color: #64748b; font-size: 13px; line-height: 1.65; }
        .disclaimer {
          margin-top: 12px;
          padding: 14px;
          border-radius: 16px;
          background: #0f172a;
          color: #e2e8f0;
          line-height: 1.75;
        }
        @media print {
          .page { padding: 18px; background: #fff; }
          .hero, .card { box-shadow: none; }
          .card { page-break-inside: avoid; }
        }
        @media (max-width: 900px) {
          .page { padding: 18px; }
          .grid, .score { grid-template-columns: 1fr; }
        }
      `}</style>

      <header className="hero">
        <div className="eyebrow">美股周報懶人包｜週日版</div>
        <h1>週末版：Fed 轉鷹加 AI 融資疑慮，美股連續第二週受壓</h1>
        <p className="subtitle">
          今週市場焦點由「年尾 rally」轉成「高息環境下，AI capex
          到底點樣埋單」。週末未有新收市數據，最新可核對市場價格仍是 12/11
          美股收市；週五 Nasdaq 有反彈，油價急跌亦稍為紓緩通脹憂慮，但三大指數
          全週仍跌，資金流轉向現金，crypto 同步弱。白話講：可以有 technical
          bounce，但未到放心加風險。
        </p>
        <div className="meta">
          <span className="pill">週期：{reportWeek}</span>
          <span className="pill">發布：{publishedAt}</span>
          <span className="pill">格式：週報 / 繁體中文 / 廣東話語氣</span>
          <span className="pill">
            Crypto：Binance Vision 21:00 UTC 1m close
          </span>
        </div>
        <div className="score">
          <div>
            <span>S&amp;P 500 weekly</span>
            <strong>-3.16%</strong>
          </div>
          <div>
            <span>Nasdaq weekly</span>
            <strong>-2.48%</strong>
          </div>
          <div>
            <span>Dow weekly</span>
            <strong>-3.48%</strong>
          </div>
          <div>
            <span>BTC weekly</span>
            <strong>-4.68%</strong>
          </div>
        </div>
      </header>

      <div className="grid">
        <Card title="1｜30 秒重點" wide>
          <ul>
            {quickTakeaways.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <div className="callout">
            一句到尾：週日版沒有新收市價，下週先看 7,000 / VIX 21 / 10Y
            4.75%-5.00% / Oracle-Micron
            業績四條線。四條線未改善前，反彈只當修復。
          </div>
        </Card>

        <Card title="2｜大市一眼睇" wide>
          <DataTable
            headers={["指標", "週五收市", "一週變動", "解讀"]}
            rows={indexRows}
          />
          <p className="small">
            指數採 CNBC / AP / Reuters 與 Yahoo chart 交叉核對。ETF 與個股因
            Yahoo 日線在查詢時 12/11 close 尚未全部落地，本文用 2026-12-11 21:00
            UTC 1-minute close 作 4:00pm ET proxy
            並明確標示；若來源為約數，優先使用 Yahoo / Morningstar 精確週變幅。
          </p>
        </Card>

        <Card title="3｜市場升跌原因">
          <DataTable headers={["驅動", "今週點解重要"]} rows={whyMarketMoved} />
        </Card>

        <Card title="4｜5 大新聞">
          <DataTable headers={["#", "新聞", "重點"]} rows={topNews} />
        </Card>

        <Card title="5｜熱度圖 / 板塊紅綠燈" wide>
          <DataTable
            headers={["板塊 / 主題", "數據", "燈號", "解讀"]}
            rows={heatMapRows}
          />
        </Card>

        <Card title="6｜資金流向與市場廣度" wide>
          <DataTable headers={["項目", "數據", "解讀"]} rows={flowRows} />
        </Card>

        <Card title="7｜宏觀白話版" wide>
          <DataTable
            headers={["宏觀項目", "最新數據 / 來源", "白話解讀"]}
            rows={macroRows}
          />
          <div className="callout warn">
            數據衝突說明：Reuters / CNBC 對週度指數多用約數；Morningstar 與
            Yahoo chart 提供較精確週變幅。Gold spot、futures
            因截取時間不同有差異，本文採 futures close，同時標示 CNBC / Kitco
            spot 口徑。
          </div>
        </Card>

        <Card title="8｜重點股票" wide>
          <DataTable
            headers={["股票 / 主題", "表現", "解讀"]}
            rows={stockRows}
          />
        </Card>

        <Card title="9｜財報與事件焦點">
          <ul>
            {earningsEvents.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </Card>

        <Card title="10｜Crypto：BTC / ETH / SOL">
          <DataTable
            headers={["幣種", "12/11 21:00 UTC", "一週變動", "來源與註記"]}
            rows={cryptoRows}
          />
        </Card>

        <Card title="11｜技術位" wide>
          <DataTable
            headers={["市場", "關鍵位", "解讀"]}
            rows={technicalRows}
          />
        </Card>

        <Card title="12｜下週交易計劃 / 觀察清單、操作提示與最終觀點" wide>
          <DataTable
            headers={["情境", "觸發條件", "操作提示"]}
            rows={watchPlan}
          />
          <h3>最終觀點</h3>
          <p className="small">
            這一週最重要不是跌幅，而是市場重新把「Fed 仍會加息」和「AI
            融資不是免費」放回估值模型。通訊服務與少數 AI
            基本面強股仍有相對強勢，但能源、公用、材料、neocloud 與小型股顯示
            risk appetite 未真正修復。下週如果 PPI / retail sales 溫和、Oracle /
            Micron 能交代資金與需求，才有條件做較像樣的年尾反彈；
            否則保持現金與短久期，等波動回落再加倉。
          </p>
          <div className="disclaimer">{disclaimer}</div>
        </Card>

        <Card title="來源連結" wide>
          <ul>
            {sources.map((source) => (
              <li key={source.url}>
                <a href={source.url}>{source.name}</a>
              </li>
            ))}
          </ul>
          <p className="small">
            報告日期：{reportDate}。週日版資料截至 12/11
            美股收市；如來源未能提供可靠數據，本文相應欄位會寫明
            「暫無可靠數據」；本期關鍵數據均有可用來源，惟 ETF / 個股週變幅採
            Yahoo 1-minute proxy，已在表格註明。
          </p>
        </Card>
      </div>
    </main>
  );
}
