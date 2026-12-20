import React from "react";

const reportWeek = "2026-12-14 至 2026-12-18";
const reportDate = "2026-12-20";
const publishedAt =
  "香港時間 2026-12-20 09:10（週日版；週末無美股新交易；數據截至美股 12/18 收市；Crypto 採 Binance Vision 12/18 21:00 UTC 1m close）";

const disclaimer =
  "免責聲明：以上內容僅供教育及資訊參考，並不構成任何投資建議、招攬、要約或買賣任何金融產品的推薦。市場有風險，投資可升可跌，過往表現不代表未來回報。請按自身風險承受能力、投資目標及財務狀況獨立判斷，必要時諮詢持牌專業人士。";

const sources = [
  {
    name: "CNBC - Stock market news for Dec. 18, 2026",
    url: "https://www.cnbc.com/2026/12/17/stock-market-today-live-updates.html",
  },
  {
    name: "AP - How major US stock indexes fared Friday 12/18/2026",
    url: "https://apnews.com/article/wall-street-stocks-dow-nasdaq-d4b680a5fa081093dd08a4b022ae55ac",
  },
  {
    name: "Reuters via Investing.com - Stocks close higher for third day but Micron weighs on chip rally",
    url: "https://www.investing.com/news/stock-market-news/equities-climb-in-broad-rally-but-micron-warning-weighs-on-semis-5095535",
  },
  {
    name: "Morningstar - Weekly Markets Wrap: Stocks Gain 3.22% as Technology and Consumer Cyclicals Rise",
    url: "https://www.morningstar.com/markets/weekly-markets-wrap-stocks-gain-322-technology-consumer-cyclicals-rise",
  },
  {
    name: "BLS - Producer Price Index News Release, November 2026",
    url: "https://www.bls.gov/news.release/archives/ppi_12152026.htm",
  },
  {
    name: "U.S. Census Bureau - Advance Monthly Sales for Retail and Food Services, November 2026",
    url: "https://www.census.gov/retail/sales.html?cb=202607161232",
  },
  {
    name: "Federal Reserve - Industrial Production and Capacity Utilization, Nov. 2026",
    url: "https://www.federalreserve.gov/releases/g17/20261216/",
  },
  {
    name: "University of Michigan - Sentiment improves, while uncertainty keeps consumers cautious",
    url: "https://news.umich.edu/sentiment-improves-while-uncertainty-keeps-consumers-cautious/",
  },
  {
    name: "Reuters via Investing.com - U.S. equity fund flows week to Dec. 16",
    url: "https://www.investing.com/news/stock-market-news/bargain-hunting-in-beatendown-technology-funds-eases-us-equity-fund-outflows-in-week-to-december-16-5094610",
  },
  {
    name: "CNBC - Oracle Q2 FY2027 earnings report",
    url: "https://www.cnbc.com/2026/12/14/oracle-orcl-q2-earnings-report-2027.html",
  },
  {
    name: "CNBC - Micron Q1 FY2027 earnings report",
    url: "https://www.cnbc.com/2026/12/17/micron-mu-q1-earnings-report-2027.html",
  },
  {
    name: "CNBC - Oil gains more than 5% this week as Iranian tanker attacks spread",
    url: "https://www.cnbc.com/2026/12/18/oil-prices-brent-wti-crude-iran-war.html",
  },
  {
    name: "CNBC - Gold set for second weekly fall as hawkish Fed keeps investors wary",
    url: "https://www.cnbc.com/2026/12/18/gold-price-today-federal-reserve-metals.html",
  },
  {
    name: "Reuters via Investing.com - Inflation data headlines holiday-shortened week",
    url: "https://www.investing.com/news/economy-news/inflation-data-headlines-holidayshortened-week-as-investors-hope-for-santa-rally-5094619",
  },
  {
    name: "Yahoo Finance / market wrap - Treasury, DXY, gold and cross-asset weekly levels",
    url: "https://finance.yahoo.com/markets/articles/weekly-bond-spread-ai-rebound-001836444.html",
  },
  {
    name: "Binance Vision data API - public 1-minute klines",
    url: "https://data-api.binance.vision/",
  },
  {
    name: "FXStreet - Forecasting the upcoming week: US PCE inflation before the Christmas break",
    url: "https://www.fxstreet.com/analysis/forecasting-the-upcoming-week-us-pce-inflation-before-the-christmas-break-202612181729",
  },
];

const quickTakeaways = [
  "今週一句講晒：上週 Fed 轉鷹後，市場週初仍弱，但週三至週五靠 AI / tech oversold rebound、Oracle 交功課、semis 回補，三大指數全週轉升。",
  "三大指數由低位反彈：Dow 週五 +600.84 點 / +1.23%，全週 +1.19%；S&P 500 週五 +1.46%，全週 +3.33%；Nasdaq 週五 +1.92%，全週 +5.51%。",
  "反彈力度集中在科技：SOX 全週 +11.20%，Reuters 指半導體指數週三至週四兩日急升 15.2%，是 2002 年以來最大兩日升幅。",
  "但不是完全解除警報：Nasdaq 仍約低過高位 10%，S&P 500 仍較 10/6 高位低約 6.6%；反彈是強力修復，未必等於風險全部消失。",
  "通脹訊號好壞參半：PPI headline -0.1% m/m 受汽油拖低，但核心 PPI +0.4%，高過預期；零售 sales headline 持平，但 control group +0.7%，消費底層仍有韌性。",
  "長息與美元沒有配合股市：10Y 由約 4.88% 升至 4.98%，DXY 連升第八週至約 106.3-106.5，金價因此第二週下跌。",
  "油價反彈不是需求好，而是供應風險：Brent 全週約 +6.2% 至 $90 附近，WTI 約 +5.2% 至 $81.25，主因是中東油輪襲擊令 risk premium 回來。",
  "資金流未完全轉牛：LSEG Lipper 顯示截至 12/16 一週，美股基金仍淨流出 $8.1bn，但科技基金吸入 $8.39bn，反映資金是買跌深 tech，多過全面 risk-on。",
  "Crypto 分化：Binance Vision 21:00 UTC 快照顯示 BTC 全週 -1.70%，ETH +4.49%，SOL +2.32%；相比 Nasdaq，BTC 今週未跟足高 beta 反彈。",
  "下週只有三個完整交易日，重點是 12/23 PCE、GDP、durable goods、personal income/spending；薄成交會放大波動，Santa rally 要靠 PCE 不再嚇人。",
];

const indexRows = [
  [
    "DJIA",
    "49,574.63",
    "週五 +600.84 / +1.23%；全週 +580.75 / +1.19%",
    "藍籌由週初轉弱後反彈，但升幅落後 Nasdaq。49,000 重新企穩是好事，下一步要看 50,000 心理位能否收復。",
  ],
  [
    "S&P 500",
    "7,301.33",
    "週五 +104.73 / +1.46%；全週 +235.16 / +3.33%",
    "Reuters / AP / CNBC 採 7,301.33；個別週度表格有 7,304.71 差異，本文優先用三大新聞社一致收市口徑。",
  ],
  [
    "Nasdaq Composite",
    "24,888.18",
    "週五 +468.00 / +1.92%；全週 +1,300.22 / +5.51%",
    "AI / tech oversold rebound 是主引擎。雖然升幅靚，但仍在 correction territory 附近，未算完全修復估值壓力。",
  ],
  [
    "Russell 2000",
    "2,687.17",
    "週五 +19.31 / +0.72%；全週 +1.55%",
    "小型股有跟升但力度一般。高利率和 credit risk 未走，2,700 附近仍是短線阻力。",
  ],
  [
    "PHLX SOX",
    "10,194.41",
    "週五 +0.14%；全週 +11.20%",
    "Semis 是全週火車頭。Micron 週五跌令升勢降溫，但 Oracle / Nvidia / AMD 帶動 AI hardware 修復。",
  ],
  [
    "VIX",
    "17.39",
    "週五 -2.99 / -14.67%；全週 -25.20%",
    "恐慌指數急跌，代表 short-vol / risk-on 回來。若 VIX 守在 18 以下，年底反彈較易延續；重上 21 就要小心。",
  ],
];

const whyMarketMoved = [
  [
    "Oversold tech 反彈加 Oracle 交功課",
    "Oracle Q2 revenue +38% 至 $22.1bn，cloud revenue +80%，cloud infrastructure +146%；市場將它解讀為 AI demand 未死，只是融資與執行要交代清楚。",
  ],
  [
    "半導體兩日急彈，拉起 Nasdaq",
    "Reuters 指 chip index 週三至週四兩日 +15.2%，是 2002 年以來最大兩日升幅；Nvidia 全週約 +11%，AMD 約 +22%，帶動 growth beta 回補。",
  ],
  [
    "Micron 好業績但壓住 Friday semis",
    "Micron revenue / EPS beat，Q2 guide 亦高過市場，但出口管制、中國消費弱、data-center regulation 等需求風險令股價週五跌約 6%。",
  ],
  [
    "宏觀沒有完全放綠燈",
    "Headline PPI 跌 0.1% 令人舒服，但 core PPI +0.4%；retail control group +0.7% 又顯示消費仍韌。市場一邊買股，一邊維持 Fed 2027 再加息風險。",
  ],
  [
    "年尾倉位與 tax-loss selling 放緩",
    "Reuters 引述市場人士指 oversold names 反彈和 tax-loss selling 放緩支持升市；12/18 亦是大型期權到期日，但收市前未見造成明顯壓力。",
  ],
];

const topNews = [
  [
    "1",
    "美股三日急彈，S&P / Nasdaq 錄 2025 年 4 月以來最佳三日表現",
    "CNBC / Reuters：S&P 500 由週二收市至週五升 5.9%，Nasdaq 升 7.7%；三大指數全週轉升，Dow 和 S&P 結束兩週連跌。",
  ],
  [
    "2",
    "Oracle 業績令 AI cloud 信心短線修復",
    "Oracle Q2 FY2027 revenue $22.1bn，高過預期；cloud infrastructure revenue +146%。但 RPO 由 $664bn 降至 $638bn、free cash flow 負 $24.4bn，仍是估值辯論焦點。",
  ],
  [
    "3",
    "Micron beat 仍跌，提醒市場 AI memory trade 估值已很滿",
    "Micron Q1 revenue $63.61bn、adjusted EPS $39.93 均勝預期，Q2 guide 亦好；但公司提及出口管制、中國 consumer weakness 和 data-center regulation，股價反跌。",
  ],
  [
    "4",
    "PPI / retail sales 給 Fed 兩難訊號",
    "BLS：PPI -0.1% m/m、+5.7% y/y，但核心 +0.4%、+4.9% y/y。Census：retail sales 0.0%，control group +0.7%。即係 headline 有降溫，底層需求/價格仍未冷透。",
  ],
  [
    "5",
    "油價因中東油輪襲擊反彈，金價被強美元和高息壓住",
    "CNBC / Reuters：Brent 週收約 $90、WTI $81.25，均全週升逾 5%；同時 DXY 連升第八週、10Y 近 4.98%，令 gold 錄第二週跌幅。",
  ],
];

const heatMapRows = [
  [
    "Technology",
    "WiseView +7.83%；Morningstar technology +6.76%；SOX +11.20%",
    "深綠燈",
    "今週最強。AI / semis / Oracle rebound 撐起市場，但越接近年尾薄成交，越要分清楚 short-covering 同基本面改善。",
  ],
  [
    "Communication Services",
    "WiseView +2.70%；資金流 communication services +$750mn",
    "綠燈",
    "跟 growth beta 反彈，但不及 tech。若 Nasdaq 企穩，通訊服務可繼續做相對強勢；若 tech 回吐，通常一齊震。",
  ],
  [
    "Consumer Discretionary / Cyclicals",
    "WiseView +2.08%；Morningstar consumer cyclicals +2.81%",
    "綠燈",
    "Darden、Carnival 等消費相關股帶動，retail control group 強亦幫忙。不過高息與信用壓力仍是中線風險。",
  ],
  [
    "Energy",
    "WiseView +2.13%；WTI +約5.2%、Brent +約6.2%",
    "綠燈但波動",
    "升幅由地緣供應風險帶動，不是需求突然轉強。油價若回落，能源股容易吐回 risk premium。",
  ],
  [
    "Utilities / Real Estate",
    "Utilities +2.77%；Real estate +1.68%",
    "相對綠燈",
    "防守與 rate-sensitive 板塊有反彈，但 10Y 升至接近 5%，令估值承壓。只適合作為 barbell 一邊，不宜當成無風險。",
  ],
  [
    "Financials / Industrials",
    "Financials +1.16%；Industrials +1.50%",
    "黃燈",
    "跟大市升，但不是領導。高息、信用風險和工業生產 -0.1% 令 cyclical beta 仍有天花板。",
  ],
  [
    "Consumer Staples / Health Care",
    "Staples -0.16%；Health care -0.76%",
    "黃紅燈",
    "防守板塊落後，說明資金短線轉去 growth rebound；但若 PCE 或 Fed 風險再起，可能重新有防守需求。",
  ],
  [
    "Materials",
    "WiseView -1.71%；Morningstar basic materials -1.18%",
    "紅燈",
    "美元強、全球需求疑慮和 commodity 分化令材料最弱。DXY 不回落，材料股難做主線。",
  ],
  [
    "Crypto beta",
    "BTC -1.70%；ETH +4.49%；SOL +2.32%（Binance Vision 21:00 UTC）",
    "黃燈",
    "ETH / SOL 有修復，但 BTC 未跟 Nasdaq 升，代表 crypto liquidity 未完全配合 risk-on。",
  ],
];

const flowRows = [
  [
    "U.S. equity funds",
    "LSEG Lipper / Reuters：截至 12/16 一週淨流出 $8.1bn，少過前週 $20.37bn",
    "資金流改善但仍是 outflow。升市暫時似由跌深買盤和 short-covering 支持，多過全面新錢入場。",
  ],
  [
    "Technology funds",
    "Technology sector funds +$8.39bn，結束三週流出",
    "最重要訊號：市場不是平均買所有股票，而是回頭買被打殘的科技 / AI earnings revision story。",
  ],
  [
    "Size / style",
    "Small-cap funds +$2.63bn；large-cap -$15.62bn；mid-cap -$4.22bn",
    "指數升由 mega tech 價格帶動，但 fund flow 未見大型股全面流入。小型股有 bargain hunting，但利率壓力仍在。",
  ],
  [
    "Sector funds",
    "Healthcare +$2.67bn、financials +$911mn、communication services +$750mn",
    "資金有防守與 quality 配置，並非只追高 beta。Healthcare 股價本週弱，但資金流有承接。",
  ],
  [
    "Bond funds",
    "U.S. bond funds -$3.62bn；short/intermediate government & Treasury +$2.95bn",
    "投資者仍偏短久期 / 政府債安全區。10Y 接近 5% 下，長債 duration 風險未被積極買入。",
  ],
  [
    "Money market funds",
    "Money market -$29.19bn，結束兩週流入",
    "現金流出有助風險資產，但未能直接證明全數流入股票；年底再平衡和稅務因素都會影響。",
  ],
];

const macroRows = [
  [
    "Fed / rates",
    "12/9 FOMC 後 fed funds target 4.00%-4.25%；本週 Fed 官員言論仍偏重抗通脹，市場仍消化 2027 再加息風險",
    "白話講：股市彈，不代表 Fed 已轉軚。只要 core inflation 黏，估值天花板仍在。",
  ],
  [
    "PPI",
    "BLS：final demand PPI -0.1% m/m、+5.7% y/y；final demand less foods, energy and trade +0.4% m/m、+4.9% y/y",
    "汽油令 headline 好看，但核心壓力反而黏。這是『好消息入面有壞消息』，所以長息未有配合下跌。",
  ],
  [
    "Retail sales",
    "Census：November retail and food services sales $748.7bn，m/m 0.0%、y/y +6.2%；control group +0.7%",
    "Headline 被汽油站收入 -5.3% 壓低；底層消費仍強，對盈利是好事，對 Fed 則未必是好事。",
  ],
  [
    "Industrial production",
    "Fed G.17：industrial production -0.1% m/m；capacity utilization 76.7%，低過長期平均 79.4%",
    "實體經濟不是過熱到全面爆燈。這令市場相信盈利有壓力但未至衰退，偏向 soft landing / choppy growth。",
  ],
  [
    "Consumer sentiment",
    "University of Michigan final December sentiment 56.4，高過 preliminary 55.7 及 November 51.5；1-year inflation expectations 3.5%",
    "消費者情緒改善，但高物價仍困擾。AI 被更多受訪者提及，亦有人擔心 bubble，這和股市主線一致。",
  ],
  [
    "Treasury yields",
    "10Y 約 4.98%，全週升約 10bp；2Y 約 4.82%，30Y 約 5.37%",
    "長息升但股市照彈，說明反彈主要來自 earnings / positioning，而不是 discount rate 改善。若 10Y 重上 5%，growth 又會受考驗。",
  ],
  [
    "Dollar",
    "DXY 約 106.3-106.5，全週 +約0.7%-0.9%，連升第八週",
    "美元強通常壓 commodity、gold、crypto 和跨國企業換算收益。DXY 未回落前，risk-on 會有阻力。",
  ],
  [
    "Oil",
    "Brent 約 $90.01-$90.02，全週 +約6.2%；WTI $81.25，全週 +約5.2%",
    "中東油輪襲擊令風險溢價回來，但 Reuters 引述 JPMorgan 指區內出口仍有韌性，所以油價上行不是單程路。",
  ],
  [
    "Gold",
    "CNBC：spot gold 週五跌約 1.6% 至 $3,635.69；Kitco / Yahoo 口徑指全週跌約 2%-2.5%",
    "金價受強美元、高息和 hawkish Fed 壓住。避險需求有，但 non-yielding asset 在 10Y 接近 5% 時較難跑出。",
  ],
];

const stockRows = [
  [
    "ORCL",
    "全週約 +23%-24%；Q2 revenue $22.1bn、adjusted EPS $2.04；cloud infrastructure +146%",
    "今週 AI confidence 的關鍵修復點。好處是 growth 兌現，壞處是 RPO 下降、負 FCF 和 debt-funded capex 仍要解釋。",
  ],
  [
    "NVDA / AMD / SOX",
    "NVDA 全週約 +10.7%-11%；AMD 約 +22%；SOX +11.20%",
    "半導體由 oversold 轉 squeeze。若下週 PCE 不熱，反彈可延續；若長息上 5%，估值敏感度又會回來。",
  ],
  [
    "MU",
    "Q1 revenue $63.61bn、adjusted EPS $39.93 勝預期；週五跌約 6.2%，但全週仍約 +6.6%",
    "數字靚但預期更高。市場擔心 export controls、China weakness、data-center rules 和 2028 後 supply-demand 會否轉差。",
  ],
  [
    "Cybersecurity：CRWD / ZS / PANW / IHAK",
    "CNBC：CRWD、ZS、PANW 週五升約 6%-7%；IHAK +5.31%",
    "AI-powered cyberattacks 和 post-quantum security 令 cybersecurity 成為 Friday 亮點。若企業 IT budget 有韌性，這條線可延續。",
  ],
  [
    "ANT / CRWV / NBIS",
    "Morningstar：Anthropic +28.07%、CoreWeave +37.01%、Nebius +25.96%",
    "上週弱的 AI infrastructure proxy 今週大反彈。這是 high beta 修復，不宜視作融資風險已消失。",
  ],
  [
    "Energy：XOM / CVX 相關",
    "能源板塊跟油價回升；Brent / WTI 全週升逾 5%",
    "短線由供應風險推動。若油輪風險降溫或庫存/需求數據轉弱，能源股會較快回吐。",
  ],
  [
    "Losers：LEN / NKE / WGO / BMY",
    "Common Sense / Morningstar：Lennar 約 -15.7%，Nike 約 -7.1%，Winnebago -22.46%，Bristol Myers 約 -8.2%",
    "跌幅集中在 housing、consumer discretionary 弱點和個別 healthcare。反彈市內仍有基本面懲罰。",
  ],
  [
    "AAPL / MSFT / GOOGL / META",
    "大型 platform 整體跟 tech 反彈，但來源未見一致精確週變幅",
    "本週主角不是傳統 mega-cap，而是 semis、Oracle、cybersecurity 和跌深 AI infrastructure。無可靠一致精確週變幅則不硬報。",
  ],
];

const cryptoRows = [
  [
    "BTC",
    "$45,649.21",
    "-$788.34 / -1.70%",
    "Binance Vision BTCUSDT 2026-12-18 21:00 UTC 1m close；對比 2026-12-11 21:00 UTC $46,437.55。屬美股 4pm ET 附近快照，非 crypto 官方收市。",
  ],
  [
    "ETH",
    "$1,498.22",
    "+$64.41 / +4.49%",
    "Binance Vision ETHUSDT 2026-12-18 21:00 UTC 1m close；對比 $1,433.81。ETH 跟 risk-on 修復較多，但仍受美元強限制。",
  ],
  [
    "SOL",
    "$57.33",
    "+$1.30 / +2.32%",
    "Binance Vision SOLUSDT 2026-12-18 21:00 UTC 1m close；對比 $56.03。SOL 有反彈但不算爆發，反映 alt beta 未完全重燃。",
  ],
];

const earningsEvents = [
  "12/22（Tue）：Conference Board consumer confidence。若情緒繼續改善，會支持 Santa rally，但亦可能令 Fed 不能太快放鬆。",
  "12/23（Wed）：核心焦點日。Q3 GDP final、durable goods、personal income / spending、PCE price index、new home sales 同日公布。",
  "PCE 是 Fed 最重要通脹指標。市場預期 core PCE 約 +0.2% m/m、+3.3% y/y；若高過預期，January hike odds 可能再上。",
  "12/24（Thu）：weekly jobless claims；美股 1pm ET 提早收市，債市 2pm ET 提早收市。薄成交下單一數據可放大波動。",
  "12/25（Fri）：Christmas，美股休市。年底倉位、稅務、fund rebalancing 會比平時更影響價格。",
  "企業業績相對清淡；焦點由 earnings 轉去 PCE、長息、美元、AI headline 和 year-end flow。",
];

const technicalRows = [
  [
    "S&P 500",
    "支撐 7,200 / 7,150 / 7,000；阻力 7,350 / 7,500",
    "收 7,301.33。重上 7,300 是短線好訊號；若跌回 7,150 下方，今週 rebound 會變成 bull trap 風險。",
  ],
  [
    "Nasdaq Composite",
    "支撐 24,400 / 24,000 / 23,600；阻力 25,000 / 25,500",
    "收 24,888.18，接近 25,000。要真正改善，要突破 25,000 後不即日回落。",
  ],
  [
    "Russell 2000",
    "支撐 2,650 / 2,600；阻力 2,700 / 2,770",
    "收 2,687.17。小型股未算強，2,700 是短線分界。",
  ],
  [
    "SOX",
    "支撐 9,800 / 9,500；阻力 10,300 / 10,700",
    "全週急升後容易震。若 MU 後續未拖垮，SOX 企 10,000 上方代表 AI hardware trade 仍有買盤。",
  ],
  [
    "VIX",
    "下方 16 / 15；上方 18 / 21",
    "17.39 已明顯降溫。若下週 PCE 後仍低於 18，Santa rally 條件較好；重上 21 則防守。",
  ],
  [
    "10Y Treasury",
    "4.90% / 5.00% / 5.10%",
    "10Y 約 4.98%。5% 是心理關口，升穿會重新壓 growth multiple；跌回 4.90% 下方才較支持延續反彈。",
  ],
  [
    "BTC / ETH / SOL",
    "BTC $45k / $47k / $50k；ETH $1,450 / $1,500 / $1,550；SOL $55 / $60",
    "BTC 未能跟足 Nasdaq，$45k 不能失。ETH 若企穩 $1,500，crypto beta 才算較健康。",
  ],
];

const watchPlan = [
  [
    "Bull case",
    "Core PCE 不熱、10Y 跌回 4.90% 以下、DXY 回落、VIX 低於 18、S&P 500 守 7,300、Nasdaq 突破 25,000",
    "可繼續持有 quality tech / cybersecurity / AI infrastructure 中資產負債表較強者；追高要分段，避免一次過加滿。",
  ],
  [
    "Base case",
    "PCE 接近預期、10Y 4.90%-5.05%、VIX 16-21、S&P 500 7,150-7,350 震盪",
    "維持 barbell：現金/短債 + quality growth。已急彈的 semis 可用移動止盈，弱勢材料/healthcare 不急於撈底。",
  ],
  [
    "Bear case",
    "Core PCE 高過預期、10Y 升穿 5.10%、DXY 再創新高、VIX 重上 21、S&P 500 跌穿 7,150",
    "減高 beta AI infrastructure、unprofitable growth、crypto proxy；保留現金，等 PCE/Fed pricing 消化後再部署。",
  ],
  [
    "Crypto plan",
    "BTC 守 $45k 並重上 $47k 是基本要求；ETH 企穩 $1,500 才算較強；SOL 要上 $60 才有 alt beta 訊號",
    "Crypto 今週不是主升資產，只適合小注跟蹤；美元未轉弱前，不宜加槓桿。",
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

export default function USWeeklyBrief20261220() {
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
            radial-gradient(circle at top left, rgba(22, 163, 74, 0.14), transparent 32%),
            linear-gradient(180deg, #f8fafc 0%, #e2e8f0 100%);
        }
        .hero {
          border-radius: 28px;
          padding: 34px;
          color: #fff;
          background:
            linear-gradient(135deg, rgba(15, 23, 42, 0.98), rgba(20, 83, 45, 0.92)),
            radial-gradient(circle at 88% 18%, rgba(34, 197, 94, 0.24), transparent 28%);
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
          color: #dcfce7;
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
          color: #dcfce7;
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
        .score span { display: block; color: #bbf7d0; font-size: 13px; }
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
          color: #166534;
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
          color: #14532d;
          background: #f0fdf4;
          font-weight: 800;
        }
        tr:nth-child(even) td { background: #f8fafc; }
        a { color: #15803d; text-decoration: none; }
        a:hover { text-decoration: underline; }
        .callout {
          margin-top: 16px;
          padding: 16px;
          border-left: 5px solid #16a34a;
          border-radius: 16px;
          background: #f0fdf4;
          color: #14532d;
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
        <h1>AI 科技急彈撐起年尾反攻，但高息同強美元仍未放手</h1>
        <p className="subtitle">
          今週市場由「Fed 轉鷹後要不要再殺估值」變成「跌深 AI / tech
          可不可以修復」。週末未有新的美股現貨交易，今版重點是用 12/18
          收市後可得來源重查數據，週初仍有壓力，但 Oracle 交出 cloud 增長、semis
          出現強力 short-covering，加上年尾 tax-loss selling
          放緩，三大指數全週轉升。 不過核心 PPI 黏、10Y 接近
          5%、美元連升第八週，代表這次反彈仍要通過下週 PCE 考試先算穩陣。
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
            <strong>+3.33%</strong>
          </div>
          <div>
            <span>Nasdaq weekly</span>
            <strong>+5.51%</strong>
          </div>
          <div>
            <span>SOX weekly</span>
            <strong>+11.20%</strong>
          </div>
          <div>
            <span>BTC weekly</span>
            <strong>-1.70%</strong>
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
            一句到尾：今週反彈好強，但不是因為利率放鬆，而是 AI / tech oversold
            修復。下週 PCE、10Y 5% 和 Nasdaq 25,000 係三條生死線。
          </div>
        </Card>

        <Card title="2｜大市一眼睇" wide>
          <DataTable
            headers={["指標", "週五收市", "一週變動", "解讀"]}
            rows={indexRows}
          />
          <p className="small">
            指數採 AP / Reuters / CNBC 收市口徑交叉核對。WiseView 對 S&amp;P 500
            給出 7,304.71 / +3.38% 的週度表格，與三大新聞社 7,301.33 / +3.33%
            有輕微差異；本文優先採 AP / Reuters / CNBC 一致口徑並標示差異。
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
          <p className="small">
            市場廣度方面，Morningstar 指 878 隻覆蓋美股中 434 隻上升、440
            隻下跌，升跌家數接近五五波；S&amp;P 500 內部則 273 隻週升、225
            隻週跌。即指數升幅看似強，但全市場 breadth 未算壓倒性。
          </p>
        </Card>

        <Card title="7｜宏觀白話版" wide>
          <DataTable
            headers={["宏觀項目", "最新數據 / 來源", "白話解讀"]}
            rows={macroRows}
          />
          <div className="callout warn">
            數據衝突說明：指數週度變幅在 AP / Reuters / CNBC
            與個別第三方表格有輕微差異， 本文採三大新聞社一致收市口徑；gold spot
            / futures 因截取時間不同有差異， 本文同時標示 CNBC spot 與 Kitco /
            Yahoo 週度口徑。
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
            headers={["幣種", "12/18 21:00 UTC", "一週變動", "來源與註記"]}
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
            今週反彈的質素比上週好，因為不是單日一兩隻 mega-cap 拉升，而是
            tech、semis、 cybersecurity、部份 AI infrastructure
            一齊修復。不過最關鍵的矛盾未解決： 核心通脹仍黏、10Y 接近
            5%、美元強，令估值仍要付出更高 discount rate。 所以操作上可以承認
            momentum 轉好，但不要假設 Fed 風險已消失。下週 PCE 若溫和，Santa
            rally 有機會延續；若 PCE 熱或 10Y 上穿 5.10%，今週追入的 高 beta
            會最快被沽。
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
            報告日期：{reportDate}。週日版資料截至 12/18
            美股收市；如來源未能提供可靠數據，
            本文相應欄位會寫明「暫無可靠數據」。Crypto 價格使用 Binance Vision
            public 1-minute klines 在 21:00 UTC，即美股 4:00pm ET 附近快照；並非
            crypto 官方收市價。
          </p>
        </Card>
      </div>
    </main>
  );
}
