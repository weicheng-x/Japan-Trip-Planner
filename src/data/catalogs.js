// Currencies, Rail/Transit Pass Catalog, Curated Gourmet, Official Transit PDFs & Guides

window.CURRENCY_META = {
  SGD: { symbol: "S$", defaultRate: 122, name: "SGD" },
  USD: { symbol: "$", defaultRate: 155, name: "USD" },
  EUR: { symbol: "€", defaultRate: 168, name: "EUR" },
  GBP: { symbol: "£", defaultRate: 196, name: "GBP" },
  AUD: { symbol: "A$", defaultRate: 101, name: "AUD" },
  MYR: { symbol: "RM", defaultRate: 35, name: "MYR" },
  HKD: { symbol: "HK$", defaultRate: 20, name: "HKD" },
  TWD: { symbol: "NT$", defaultRate: 4.8, name: "TWD" },
  KRW: { symbol: "₩", defaultRate: 0.11, name: "KRW" }
};

window.JR_PASS_CATALOG = [
  { id: "none", nameEn: "No Rail Pass (Point-to-Point / IC Card Only)", nameJa: "鉄道パスなし（区間きっぷ・ICカード）", days: 0, price: 0, coversJr: false, nonJr: false },
  {
    id: "jreast10",
    nameEn: "JR East Pass (Tohoku Area • 10 Days)",
    nameJa: "JR EAST PASS（東北エリア・10日間）",
    days: 10,
    price: 48000,
    eligibleRegions: ["Tohoku", "Iwate-Aomori", "Aomori", "Miyagi", "Yamagata", "Tochigi-Ibaraki", "Saitama", "Gunma", "Tokyo"],
    requiresRegions: ["Tohoku", "Iwate-Aomori", "Aomori", "Miyagi", "Yamagata", "Tochigi-Ibaraki"]
  },
  {
    id: "jreast5",
    nameEn: "JR East Pass (Tohoku Area • 5 Days)",
    nameJa: "JR EAST PASS（東北エリア・5日間）",
    days: 5,
    price: 30000,
    eligibleRegions: ["Tohoku", "Iwate-Aomori", "Aomori", "Miyagi", "Yamagata", "Tochigi-Ibaraki", "Saitama", "Gunma", "Tokyo"],
    requiresRegions: ["Tohoku", "Iwate-Aomori", "Aomori", "Miyagi", "Yamagata", "Tochigi-Ibaraki"]
  },
  {
    id: "jrall7",
    nameEn: "Japan Rail Pass (Nationwide • 7 Days)",
    nameJa: "ジャパン・レール・パス（全国版・7日間）",
    days: 7,
    price: 50000,
    eligibleRegions: ["Hokkaido", "Tohoku", "Iwate-Aomori", "Aomori", "Miyagi", "Yamagata", "Tochigi-Ibaraki", "Saitama", "Gunma", "Tokyo", "Chubu", "Kansai", "Chugoku", "Shikoku", "Kyushu"]
  },
  {
    id: "jrall14",
    nameEn: "Japan Rail Pass (Nationwide • 14 Days)",
    nameJa: "ジャパン・レール・パス（全国版・14日間）",
    days: 14,
    price: 80000,
    eligibleRegions: ["Hokkaido", "Tohoku", "Iwate-Aomori", "Aomori", "Miyagi", "Yamagata", "Tochigi-Ibaraki", "Saitama", "Gunma", "Tokyo", "Chubu", "Kansai", "Chugoku", "Shikoku", "Kyushu"]
  },
  {
    id: "jrall21",
    nameEn: "Japan Rail Pass (Nationwide • 21 Days)",
    nameJa: "ジャパン・レール・パス（全国版・21日間）",
    days: 21,
    price: 100000,
    eligibleRegions: ["Hokkaido", "Tohoku", "Iwate-Aomori", "Aomori", "Miyagi", "Yamagata", "Tochigi-Ibaraki", "Saitama", "Gunma", "Tokyo", "Chubu", "Kansai", "Chugoku", "Shikoku", "Kyushu"]
  },
  {
    id: "hokuriku7",
    nameEn: "Hokuriku Arch Pass (Tokyo–Kanazawa–Kyoto–Osaka • 7d)",
    nameJa: "北陸アーチパス（東京〜金沢〜京都・大阪 7日間）",
    days: 7,
    price: 30000,
    eligibleRegions: ["Tokyo", "Chubu", "Kansai"],
    requiresRegions: ["Chubu"],
    excludeTokaidoShinkansen: true
  },
  {
    id: "kansaiHiroshima5",
    nameEn: "JR West Kansai-Hiroshima Area Pass (5 Days)",
    nameJa: "JR西日本 関西・広島エリアパス（5日間）",
    days: 5,
    price: 17000,
    eligibleRegions: ["Kansai", "Chugoku"],
    requiresRegions: ["Kansai", "Chugoku"],
    excludeTokaidoShinkansen: true
  },
  {
    id: "kansai5",
    nameEn: "JR West Kansai Wide Area Pass (5 Days)",
    nameJa: "JR西日本 関西ワイドエリアパス（5日間）",
    days: 5,
    price: 12000,
    eligibleRegions: ["Kansai"],
    requiresRegions: ["Kansai"],
    excludeTokaidoShinkansen: true
  },
  {
    id: "kyushu7",
    nameEn: "JR Kyushu Rail Pass (All Kyushu • 7 Days)",
    nameJa: "JR九州レールパス（全九州・7日間）",
    days: 7,
    price: 26000,
    eligibleRegions: ["Kyushu"],
    requiresRegions: ["Kyushu"]
  },
  {
    id: "kyushu5",
    nameEn: "JR Kyushu Rail Pass (All Kyushu • 5 Days)",
    nameJa: "JR九州レールパス（全九州・5日間）",
    days: 5,
    price: 24000,
    eligibleRegions: ["Kyushu"],
    requiresRegions: ["Kyushu"]
  },
  {
    id: "kyushu3",
    nameEn: "JR Kyushu Rail Pass (All Kyushu • 3 Days)",
    nameJa: "JR九州レールパス（全九州・3日間）",
    days: 3,
    price: 22000,
    eligibleRegions: ["Kyushu"],
    requiresRegions: ["Kyushu"]
  },
  {
    id: "kyushuNorth5",
    nameEn: "JR Kyushu Rail Pass (Northern Kyushu • 5 Days)",
    nameJa: "JR九州レールパス（北部九州・5日間）",
    days: 5,
    price: 15000,
    eligibleRegions: ["Kyushu"],
    requiresRegions: ["Kyushu"],
    excludeKeywords: ["kagoshima", "ibusuki", "miyazaki", "kirishima", "鹿児島", "指宿", "宮崎", "霧島"]
  },
  {
    id: "kyushuNorth3",
    nameEn: "JR Kyushu Rail Pass (Northern Kyushu • 3 Days)",
    nameJa: "JR九州レールパス（北部九州・3日間）",
    days: 3,
    price: 12000,
    eligibleRegions: ["Kyushu"],
    requiresRegions: ["Kyushu"],
    excludeKeywords: ["kagoshima", "ibusuki", "miyazaki", "kirishima", "鹿児島", "指宿", "宮崎", "霧島"]
  },
  {
    id: "kyushuSouth3",
    nameEn: "JR Kyushu Rail Pass (Southern Kyushu • 3 Days)",
    nameJa: "JR九州レールパス（南部九州・3日間）",
    days: 3,
    price: 11000, // JR Kyushu online rate, https://www.jrkyushu.co.jp/english/kyushurailpass/
    eligibleRegions: ["Kyushu"],
    requiresRegions: ["Kyushu"],
    excludeKeywords: ["hakata", "fukuoka", "sasebo", "nagasaki", "fukutsu", "博多", "福岡", "佐世保", "長崎", "福津"]
  },
  {
    id: "hokkaido7",
    nameEn: "JR Hokkaido Rail Pass (7 Days)",
    nameJa: "北海道レールパス（7日間）",
    days: 7,
    price: 26000,
    eligibleRegions: ["Hokkaido"],
    requiresRegions: ["Hokkaido"]
  },
  {
    id: "tokyosub3",
    nameEn: "Tokyo Subway 72-Hour Ticket (3 Days)",
    nameJa: "Tokyo Subway 72-hour Ticket（3日間）",
    days: 3,
    price: 1500,
    coversJr: false,
    nonJr: true,
    eligibleRegions: ["Tokyo"],
    requiresRegions: ["Tokyo"],
    nonJrKeywords: ["metro", "subway", "メトロ", "地下鉄", "都営"],
    maxDailyCovered: 1000
  },
  {
    id: "okinawaYui2",
    nameEn: "Okinawa Yui Rail 48-Hour Pass (2 Days • Naha)",
    nameJa: "沖縄ゆいレール 2日フリー乗車券（那覇市内）",
    days: 2,
    price: 1400,
    coversJr: false,
    nonJr: true,
    eligibleRegions: ["Okinawa"],
    requiresRegions: ["Okinawa"],
    nonJrKeywords: ["yui rail", "monorail", "ゆいレール"],
    maxDailyCovered: 1000
  }
];

// Pure Immutable Catalog Lookup Tables (sync/matching logic lives in src/services/catalog-sync.js)

window.AREA_TO_TABELOG_SLUG = {
  // Region / city keyword fallbacks -> Tabelog prefecture URL slug
  tokyo: "tokyo", shinjuku: "tokyo", shibuya: "tokyo", ginza: "tokyo", asakusa: "tokyo", toyosu: "tokyo", suidobashi: "tokyo",
  kyoto: "kyoto", uji: "kyoto", arashiyama: "kyoto", gion: "kyoto",
  osaka: "osaka", namba: "osaka", dotonbori: "osaka", umeda: "osaka",
  kobe: "hyogo", arima: "hyogo", himeji: "hyogo", kinosaki: "hyogo", awaji: "hyogo", hyogo: "hyogo",
  nara: "nara", nara_pref: "nara",
  sapporo: "hokkaido", otaru: "hokkaido", hakodate: "hokkaido", noboribetsu: "hokkaido", asahikawa: "hokkaido", chitose: "hokkaido", rebun: "hokkaido", furano: "hokkaido", niseko: "hokkaido", hokkaido: "hokkaido",
  sendai: "miyagi", matsushima: "miyagi", miyagi: "miyagi",
  aomori: "aomori", hachinohe: "aomori", hirosaki: "aomori", mutsu: "aomori", oirase: "aomori",
  morioka: "iwate", iwate: "iwate", hiraizumi: "iwate",
  nyuto: "akita", akita: "akita", tazawako: "akita",
  yamagata: "yamagata", ginzan: "yamagata", zao: "yamagata", tsuruoka: "yamagata", kaminoyama: "yamagata", tendo: "yamagata", yamadera: "yamagata",
  aizu: "fukushima", fukushima: "fukushima",
  nikko: "tochigi", kinugawa: "tochigi", tochigi: "tochigi",
  kusatsu: "gunma", takasaki: "gunma", gunma: "gunma",
  yokohama: "kanagawa", kamakura: "kanagawa", hakone: "kanagawa", enoshima: "kanagawa", kanagawa: "kanagawa",
  kawaguchiko: "yamanashi", fujikawaguchiko: "yamanashi", yamanashi: "yamanashi",
  shizuoka: "shizuoka", atami: "shizuoka", izu: "shizuoka", hamamatsu: "shizuoka", shimoda: "shizuoka", fujikawa: "shizuoka",
  nagano: "nagano", matsumoto: "nagano", hakuba: "nagano", azumino: "nagano", karuizawa: "nagano",
  niigata: "niigata", sado: "niigata",
  kanazawa: "ishikawa", kaga: "ishikawa", ishikawa: "ishikawa",
  takayama: "gifu", shirakawa: "gifu", hida: "gifu", gifu: "gifu",
  nagoya: "aichi", aichi: "aichi",
  ise: "mie", shima: "mie", mie: "mie",
  koyasan: "wakayama", wakayama: "wakayama", shirahama: "wakayama",
  tottori: "tottori",
  matsue: "shimane", izumo: "shimane", shimane: "shimane",
  okayama: "okayama", kurashiki: "okayama",
  hiroshima: "hiroshima", miyajima: "hiroshima", onomichi: "hiroshima",
  shimonoseki: "yamaguchi", yamaguchi: "yamaguchi",
  takamatsu: "kagawa", naoshima: "kagawa", kagawa: "kagawa",
  matsuyama: "ehime", dogo: "ehime", ehime: "ehime",
  fukuoka: "fukuoka", hakata: "fukuoka", dazaifu: "fukuoka", fukutsu: "fukuoka",
  beppu: "oita", yufuin: "oita", oita: "oita",
  nagasaki: "nagasaki", sasebo: "nagasaki",
  kumamoto: "kumamoto", aso: "kumamoto", kurokawa: "kumamoto",
  miyazaki: "miyazaki", takachiho: "miyazaki", aoshima: "miyazaki", nichinan: "miyazaki",
  kagoshima: "kagoshima", ibusuki: "kagoshima", kirishima: "kagoshima", yakushima: "kagoshima",
  okinawa: "okinawa", naha: "okinawa", ishigaki: "okinawa", miyako: "okinawa", taketomi: "okinawa", onna: "okinawa"
};

window.LEGACY_KEY_TO_PACKS = {
  Tokyo: [{ type: "city", key: "tokyo" }],
  Kyoto: [{ type: "city", key: "kyoto" }],
  Osaka: [{ type: "city", key: "osaka" }],
  Kobe: [{ type: "city", key: "kobe" }],
  Kanazawa: [{ type: "city", key: "kanazawa" }],
  Takayama: [{ type: "city", key: "takayama" }],
  Hiroshima: [{ type: "city", key: "hiroshima" }, { type: "city", key: "miyajima" }],
  Sapporo: [{ type: "city", key: "sapporo" }, { type: "city", key: "otaru" }],
  Noboribetsu: [{ type: "city", key: "noboribetsu" }],
  Hakodate: [{ type: "city", key: "hakodate" }],
  Fukuoka: [{ type: "city", key: "fukuoka" }],
  Beppu: [{ type: "city", key: "beppu" }],
  Kumamoto: [{ type: "city", key: "kumamoto" }],
  Okinawa: [{ type: "city", key: "naha" }, { type: "city", key: "onna_son" }],
  Ishigaki: [{ type: "city", key: "ishigaki" }, { type: "city", key: "taketomi" }],
  Onsen: [{ type: "city", key: "hakone" }, { type: "city", key: "kawaguchiko" }],
  Hakone: [{ type: "city", key: "hakone" }],
  Aomori: [{ type: "city", key: "shin_aomori" }, { type: "city", key: "hirosaki" }, { type: "pref", key: "aomori" }],
  Sendai: [{ type: "city", key: "sendai" }, { type: "city", key: "matsushima" }],
  IzuShizuoka: [{ type: "city", key: "atami" }, { type: "city", key: "izu" }, { type: "city", key: "shizuoka" }],
  GunmaAlps: [{ type: "city", key: "matsumoto" }, { type: "city", key: "kusatsu_onsen" }, { type: "city", key: "takasaki" }],
  Hokkaido: [{ type: "pref", key: "hokkaido" }],
  Kyushu: [{ type: "pref", key: "fukuoka" }, { type: "city", key: "beppu" }, { type: "city", key: "kumamoto" }],
  Kansai: [{ type: "pref", key: "kyoto" }, { type: "pref", key: "osaka" }, { type: "pref", key: "nara" }, { type: "city", key: "kobe" }]
};

window.WIZARD_CITIES = [
  { key: "Tokyo", icon: "🗼", labelEn: "🗼 Tokyo", labelJa: "🗼 東京", regEn: "Tokyo", regJa: "東京", hotelEn: "Mitsui Garden Hotel Nihonbashi Premier", hotelJa: "三井ガーデンホテル日本橋プレミア", foodKeys: ["Tokyo"], accessKeys: ["Tokyo"], guideKeys: ["Tokyo"] },
  { key: "Kyoto", icon: "⛩️", labelEn: "⛩️ Kyoto", labelJa: "⛩️ 京都", regEn: "Kyoto", regJa: "京都", hotelEn: "Mitsui Garden Hotel Kyoto Shijo", hotelJa: "三井ガーデンホテル京都四条", foodKeys: ["Kyoto"], accessKeys: ["Kansai"], guideKeys: ["Kyoto"] },
  { key: "Osaka", icon: "🏮", labelEn: "🏮 Osaka", labelJa: "🏮 大阪", regEn: "Osaka", regJa: "大阪", hotelEn: "Cross Hotel Osaka", hotelJa: "クロスホテル大阪", foodKeys: ["Osaka"], accessKeys: ["Kansai"], guideKeys: ["Osaka"] },
  { key: "Hiroshima", icon: "🦌", labelEn: "🦌 Hiroshima", labelJa: "🦌 広島", regEn: "Hiroshima", regJa: "広島", hotelEn: "Hotel Granvia Hiroshima", hotelJa: "ホテルグランヴィア広島", foodKeys: ["Hiroshima"], accessKeys: ["Kansai"], guideKeys: ["Hiroshima"] },
  { key: "Hakone", icon: "♨️", labelEn: "♨️ Hakone", labelJa: "♨️ 箱根", regEn: "Hakone", regJa: "箱根", hotelEn: "Hakone Kowakien Ten-yu", hotelJa: "箱根小涌園 天悠", foodKeys: ["Hakone"], accessKeys: ["Hakone"], guideKeys: ["Hakone"] },
  { key: "Kanazawa", icon: "🏯", labelEn: "🏯 Kanazawa", labelJa: "🏯 金沢", regEn: "Kanazawa", regJa: "金沢", hotelEn: "Mitsui Garden Hotel Kanazawa", hotelJa: "三井ガーデンホテル金沢", foodKeys: ["Kanazawa"], accessKeys: ["Kanazawa"], guideKeys: ["Kanazawa"] },
  { key: "Takayama", icon: "🏔️", labelEn: "🏔️ Takayama", labelJa: "🏔️ 高山", regEn: "Takayama", regJa: "高山", hotelEn: "Mercure Hida Takayama", hotelJa: "メルキュール飛騨高山", foodKeys: ["Takayama"], accessKeys: ["Kanazawa", "GunmaAlps"], guideKeys: ["Takayama"] },
  { key: "Aomori", icon: "🍎", labelEn: "🍎 Aomori", labelJa: "🍎 青森", regEn: "Aomori", regJa: "青森", hotelEn: "Daiwa Roynet Hotel Aomori", hotelJa: "ダイワロイネットホテル青森", foodKeys: ["Aomori"], accessKeys: ["Aomori"], guideKeys: ["Aomori"] },
  { key: "Fukuoka", icon: "🍜", labelEn: "🍜 Fukuoka", labelJa: "🍜 福岡", regEn: "Fukuoka", regJa: "福岡", hotelEn: "Mitsui Garden Hotel Fukuoka Gion", hotelJa: "三井ガーデンホテル福岡祇園", foodKeys: ["Fukuoka"], accessKeys: ["Kyushu"], guideKeys: ["Fukuoka"] },
  { key: "Sapporo", icon: "❄️", labelEn: "❄️ Sapporo", labelJa: "❄️ 札幌", regEn: "Sapporo", regJa: "札幌", hotelEn: "Cross Hotel Sapporo", hotelJa: "クロスホテル札幌", foodKeys: ["Sapporo"], accessKeys: ["Hokkaido"], guideKeys: ["Sapporo"] },
  { key: "Okinawa", icon: "🌺", labelEn: "🌺 Okinawa", labelJa: "🌺 沖縄", regEn: "Okinawa", regJa: "沖縄", hotelEn: "Hotel Collective Naha Okinawa", hotelJa: "ホテル コレクティブ 那覇", foodKeys: ["Okinawa", "Ishigaki"], accessKeys: ["Okinawa"], guideKeys: ["Okinawa", "Ishigaki"] },
  { key: "Sendai", icon: "🎋", labelEn: "🎋 Sendai", labelJa: "🎋 仙台", regEn: "Sendai", regJa: "仙台", hotelEn: "Hotel Metropolitan Sendai East", hotelJa: "ホテルメトロポリタン仙台イースト", foodKeys: ["Sendai"], accessKeys: ["Sendai"], guideKeys: ["Sendai"] }
];
