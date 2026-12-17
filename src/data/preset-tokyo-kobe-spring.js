// Built-in Spring Preset: 11-Day Tokyo to Kobe — Tokaido Sakura & Hidden Gems (2027-03-27 to 2027-04-06)

(function() {
  function tbEn(slug, q) {
    return `https://tabelog.com/en/${slug}/rstLst/?sw=${encodeURIComponent(q)}`;
  }
  function tbJa(slug, q) {
    return `https://tabelog.com/${slug}/rstLst/?vs=1&sw=${encodeURIComponent(q)}`;
  }

  function buildFoodPair(items) {
    function localized(suffix,search) {
      return items.map((item,i)=>({
        id:`food_${i+1}`,
        region:item["reg"+suffix],
        dish:item["dish"+suffix],
        place:item["place"+suffix],
        url:item.url,
        tabelogUrl:search(item.slug,item["tbQuery"+suffix]),
        tabelogScore:item.score,
        transitLevel:item.lvl || "easy",
        transitText:item["tr"+suffix],
        sourceTag:item["tag"+suffix],
        note:item["note"+suffix],
        tried:false
      }));
    }
    return {en:localized("En",tbEn),ja:localized("Ja",tbJa)};
  }

  window.buildTokyoKobeSpringPreset = function() {
    const { addDaysYmd, buildBilingualDays, buildBilingualHotelMeta, buildPrep } = window.PRESET_HELPERS;
    const start = "2027-03-27";

    const { enDays, jaDays } = buildBilingualDays(start, [
      {
        regEn: "Tokyo", regJa: "東京",
        titleEn: "Arrive Tokyo (HND/NRT) → Ueno Park Sakura & Yanaka Ginza Old-Town",
        titleJa: "東京到着（羽田/成田）→ 上野恩賜公園の桜並木＆谷中銀座レトロ散策",
        subEn: "Check in near Ueno, stroll 1,000 cherry trees in Ueno Park & sunset steps at Yanaka Ginza",
        subJa: "上野拠点にチェックイン後、上野公園の桜並木と下町情緒あふれる谷中銀座・夕やけだんだんへ",
        stay: 16500, travelBase: 48000, travelActualAdd: 1200, fun: 9500,
        hotelEn: "Mitsui Garden Hotel Ueno", hotelJa: "三井ガーデンホテル上野",
        hotelUrl: "https://www.gardenhotels.co.jp/ueno/eng/", jrOnly: 1200, totalAllLegs: 1200,
        legsEn: ["International Flight ✈️ Tokyo (¥48,000 est.)", "Keisei Skyliner / Tokyo Monorail → Ueno + JR Yamanote (¥1,200)"],
        legsJa: ["国際線フライト ✈️ 東京（約¥48,000）", "京成スカイライナー / 東京モノレール → 上野・山手線（¥1,200）"],
        tipEn: "Ueno puts you 10 minutes from Yanaka Ginza's preserved shitamachi alleys and directly on the Keisei Skyliner & JR lines.",
        tipJa: "上野拠点なら成田からのスカイライナー直結＆谷中銀座・六義園への移動も抜群にスムーズです。"
      },
      {
        regEn: "Tokyo", regJa: "東京",
        titleEn: "Tokyo Hidden Gems: Rikugien Weeping Sakura, Koishikawa Korakuen & Nezu Shrine",
        titleJa: "東京隠れ名所：六義園のしだれ桜・小石川後楽園＆根津神社",
        subEn: "Edo-period strolling gardens at peak bloom, vermilion torii tunnels & Meguro River evening petals",
        subJa: "江戸大名庭園の圧巻しだれ桜と根津神社の千本鳥居を巡り、夕方は目黒川の夜桜散策へ",
        stay: 16500, travelBase: 0, travelActualAdd: 800, fun: 12500,
        hotelEn: "Mitsui Garden Hotel Ueno", hotelJa: "三井ガーデンホテル上野",
        hotelUrl: "https://www.gardenhotels.co.jp/ueno/eng/", jrOnly: 0, totalAllLegs: 800,
        legsEn: ["Tokyo Subway 24-Hour Ticket (¥800 • Non-JR)"],
        legsJa: ["Tokyo Subway 24-hour Ticket（¥800 • JR以外）"],
        tipEn: "Arrive at Rikugien Garden by 09:00 to photograph the giant weeping cherry tree before midday crowds, then return for evening illumination.",
        tipJa: "六義園の巨大しだれ桜は朝9時の開園直後が狙い目！夜はライトアップで幻想的な姿に変わります。"
      },
      {
        regEn: "Tokyo", regJa: "東京・川越",
        titleEn: "Kawagoe 'Little Edo' Day Trip: Kurazukuri Street, Shingashi River Sakura & Kitain",
        titleJa: "小江戸・川越日帰り：蔵造りの町並み・新河岸川の桜並木＆喜多院",
        subEn: "30-min train to Edo-era clay-walled warehouses, Hikawa Shrine sakura river & sweet potato treats",
        subJa: "池袋から約30分の小江戸・川越へ。氷川神社裏の新河岸川桜並木と時の鐘・さつまいもスイーツ",
        stay: 16500, travelBase: 0, travelActualAdd: 1600, fun: 11500,
        hotelEn: "Mitsui Garden Hotel Ueno", hotelJa: "三井ガーデンホテル上野",
        hotelUrl: "https://www.gardenhotels.co.jp/ueno/eng/", jrOnly: 400, totalAllLegs: 1600,
        legsEn: ["Ueno ↔ Ikebukuro ↔ Kawagoe (Tobu Tojo Kawagoe Discount Pass ¥1,600)"],
        legsJa: ["上野 ↔ 池袋 ↔ 川越（東武東上線 川越割引パス ¥1,600）"],
        tipEn: "Walk behind Kawagoe Hikawa Shrine to the Shingashi River for one of Kanto's most photogenic cherry-blossom tunnels.",
        tipJa: "川越氷川神社裏手の新河岸川沿いは、川面に花びらが舞う関東屈指の穴場桜名所です。"
      },
      {
        regEn: "Shuzenji / Izu", regJa: "修善寺・伊豆",
        titleEn: "Tokyo → Shuzenji Onsen (Izu): Bamboo Path, Shuzenji Temple & Hot Spring Ryokan",
        titleJa: "東京 → 伊豆・修善寺温泉：竹林の小径・修禅寺＆老舗温泉旅館泊",
        subEn: "Direct Limited Express Odoriko to 'Little Kyoto of Izu', Katsura River footbaths & kaiseki dinner",
        subJa: "特急踊り子号で伊豆の小京都・修善寺へ。竹林の小径・独鈷の湯・桂川沿いの桜と温泉会席を堪能",
        stay: 29000, travelBase: 4700, travelActualAdd: 500, fun: 10000,
        hotelEn: "Shuzenji Onsen Kikuya", hotelJa: "湯回廊 菊屋（修善寺温泉）",
        hotelUrl: "https://dormy-hotels.com/en/resort/hotels/kikuya/", jrOnly: 4100, totalAllLegs: 5200,
        legsEn: ["Tokyo → Shuzenji (Limited Express Odoriko Direct ¥4,700)", "Shuzenji Stn → Onsen Town Bus (¥500 • Non-JR)"],
        legsJa: ["東京 → 修善寺（特急踊り子 直通 ¥4,700）", "修善寺駅 → 修善寺温泉バス（¥500 • JR以外）"],
        tipEn: "Forward your large suitcase from Tokyo straight to Hotel Granvia Kyoto via Yamato Takkyubin so you travel light into Izu!",
        tipJa: "大きなスーツケースは東京から京都のホテルへ宅急便で送り、修善寺は身軽に1泊温泉旅を楽しみましょう。"
      },
      {
        regEn: "Hikone / Omi-Hachiman", regJa: "彦根・近江八幡 → 京都",
        titleEn: "Shuzenji → Mishima → Hikone Castle & Omi-Hachiman (Lake Biwa) → Kyoto",
        titleJa: "修善寺 → 三島 → 彦根城の桜＆近江八幡水郷めぐり（琵琶湖）→ 京都泊",
        subEn: "Tokaido Shinkansen to Lake Biwa's National Treasure castle moat sakura & merchant canals, then Kyoto",
        subJa: "三島から東海道新幹線で琵琶湖畔へ。国宝・彦根城の濠沿い桜と近江八幡の八幡堀散策後、京都へ",
        stay: 18500, travelBase: 12100, travelActualAdd: 600, fun: 11000,
        hotelEn: "Hotel Granvia Kyoto", hotelJa: "ホテルグランヴィア京都",
        hotelUrl: "https://www.granviakyoto.com/", jrOnly: 11500, totalAllLegs: 12700,
        legsEn: ["Shuzenji → Mishima (Izuhakone Railway ¥600 • Non-JR)", "Mishima → Maibara → Hikone → Omi-Hachiman → Kyoto (Hikari Shinkansen + JR Biwako ¥12,100)"],
        legsJa: ["修善寺 → 三島（伊豆箱根鉄道駿豆線 ¥600 • JR以外）", "三島 → 米原 → 彦根 → 近江八幡 → 京都（新幹線ひかり＋JR琵琶湖線 ¥12,100）"],
        tipEn: "Store daypacks in JR Hikone Station lockers; Hikone Castle's moat framed by 1,100 Somei-Yoshino cherry trees is breathtaking.",
        tipJa: "JR彦根駅のコインロッカーに荷物を預けて観光。お堀に映る国宝・彦根城と約1,100本の桜は圧巻です。"
      },
      {
        regEn: "Kyoto", regJa: "京都",
        titleEn: "Kyoto Sakura Classics: Philosopher's Path, Keage Incline, Nanzen-ji & Gion",
        titleJa: "京都桜王道：蹴上インクライン・南禅寺・哲学の道＆祇園白川夜桜",
        subEn: "Early morning railway sakura at Keage Incline, canal-side Philosopher's Path & lantern-lit Gion Shirakawa",
        subJa: "早朝の蹴上インクラインから南禅寺水路閣、桜のトンネル哲学の道を歩き、夕暮れは祇園白川へ",
        stay: 18500, travelBase: 0, travelActualAdd: 1100, fun: 13000,
        hotelEn: "Hotel Granvia Kyoto", hotelJa: "ホテルグランヴィア京都",
        hotelUrl: "https://www.granviakyoto.com/", jrOnly: 0, totalAllLegs: 1100,
        legsEn: ["Kyoto Subway & Bus 1-Day Pass (¥1,100 • Non-JR)"],
        legsJa: ["京都市営地下鉄・バス1日券（¥1,100 • JR以外）"],
        tipEn: "Reach Keage Incline before 07:30 for crowd-free railway sakura photos, then walk north along Nanzen-ji to Philosopher's Path.",
        tipJa: "蹴上インクラインは朝7:30前がベスト！そのまま南禅寺〜哲学の道へ北上する徒歩ルートが最高です。"
      },
      {
        regEn: "Kyoto / Uji", regJa: "京都・宇治・鞍馬貴船",
        titleEn: "Kyoto Hidden Gems: Kurama-to-Kibune Forest Hike & Uji Byodoin Matcha Afternoon",
        titleJa: "京都隠れ名所：鞍馬〜貴船の山岳ハイク＆宇治平等院・本場抹茶巡り",
        subEn: "Morning cedar-forest trail from Kurama-dera to Kibune Shrine, afternoon UNESCO Byodoin & Uji riverside tea",
        subJa: "午前は叡山電車で鞍馬寺〜貴船神社の清流参道へ、午後はJR奈良線で宇治・平等院鳳凰堂と極上抹茶",
        stay: 18500, travelBase: 600, travelActualAdd: 1400, fun: 12500,
        hotelEn: "Hotel Granvia Kyoto", hotelJa: "ホテルグランヴィア京都",
        hotelUrl: "https://www.granviakyoto.com/", jrOnly: 600, totalAllLegs: 2000,
        legsEn: ["Keihan + Eizan Railway (Kyoto ↔ Kurama / Kibune ¥1,400 • Non-JR)", "JR Nara Line (Kyoto ↔ Uji ¥600)"],
        legsJa: ["京阪＋叡山電車（京都 ↔ 鞍馬・貴船 ¥1,400 • JR以外）", "JR奈良線（京都 ↔ 宇治 ¥600）"],
        tipEn: "Wear comfortable walking shoes for the 1.5-hour Kurama-to-Kibune cedar ridge trail; finish with stone-milled Uji matcha parfaits.",
        tipJa: "鞍馬〜貴船の木の根道ハイクは約1.5時間。歩きやすい靴で巡り、午後は宇治川沿いで挽きたて抹茶パフェを。"
      },
      {
        regEn: "Osaka", regJa: "大阪・箕面",
        titleEn: "Kyoto → Osaka: Minoo Falls Forest Walk & Dotonbori Neon Evening",
        titleJa: "京都 → 大阪：箕面大滝の渓流ハイク＆道頓堀グルメナイト",
        subEn: "Drop bags in Namba, escape to Minoo Park's 33m waterfall & return for takoyaki & okonomiyaki",
        subJa: "なんばに荷物を預けて北摂の秘境・箕面大滝へ森林浴散策。夜は道頓堀・法善寺横丁で粉もん満喫",
        stay: 15500, travelBase: 600, travelActualAdd: 800, fun: 13500,
        hotelEn: "Cross Hotel Osaka (Dotonbori / Namba)", hotelJa: "クロスホテル大阪（道頓堀・なんば）",
        hotelUrl: "https://cross-osaka.orixhotelsandresorts.com/", jrOnly: 600, totalAllLegs: 1400,
        legsEn: ["Kyoto → Osaka (JR Special Rapid ¥600)", "Hankyu Takarazuka / Minoo Line (Umeda ↔ Minoo ¥800 • Non-JR)"],
        legsJa: ["京都 → 大阪（JR新快速 ¥600）", "阪急宝塚線・箕面線（梅田 ↔ 箕面 ¥800 • JR以外）"],
        tipEn: "Sample crispy sweet-fried momiji (maple leaf) tempura along the paved 2.8 km riverside trail to Minoo Falls.",
        tipJa: "箕面駅から大滝までの2.8km遊歩道は舗装済みで歩きやすく、名物「もみじの天ぷら」食べ歩きが定番。"
      },
      {
        regEn: "Osaka", regJa: "大阪",
        titleEn: "Osaka: Osaka Castle Nishinomaru Sakura, Kuromon Market & Umeda Sky Building",
        titleJa: "大阪終日：大阪城西の丸庭園の桜・黒門市場＆梅田スカイビル",
        subEn: "300 cherry trees framing Osaka Castle keep, fresh market seafood, Shinsekai kushikatsu & sunset skyline",
        subJa: "約300本の桜が彩る大阪城西の丸庭園から黒門市場の食べ歩き、新世界串カツ＆梅田空中庭園夜景へ",
        stay: 15500, travelBase: 0, travelActualAdd: 900, fun: 14000,
        hotelEn: "Cross Hotel Osaka (Dotonbori / Namba)", hotelJa: "クロスホテル大阪（道頓堀・なんば）",
        hotelUrl: "https://cross-osaka.orixhotelsandresorts.com/", jrOnly: 0, totalAllLegs: 900,
        legsEn: ["Osaka Metro 1-Day Pass (¥900 • Non-JR)"],
        legsJa: ["Osaka Metro 1日乗車券（¥900 • JR以外）"],
        tipEn: "Visit Osaka Castle Nishinomaru Garden in the morning for clear castle-and-sakura photos, then walk to Kuromon Market for lunch.",
        tipJa: "午前中に大阪城西の丸庭園で天守閣と桜の絶景を撮影し、ランチは黒門市場や道頓堀で食い倒れ！"
      },
      {
        regEn: "Kobe / Arima", regJa: "神戸・有馬温泉",
        titleEn: "Osaka → Kobe: Kitano Ijinkan, Nada Sake Breweries, Arima Onsen & Harborland",
        titleJa: "大阪 → 神戸：北野異人館・灘五郷酒蔵・有馬温泉「金泉」＆ハーバーランド夜景",
        subEn: "Historic hillside mansions, Japan's premier sake district, ancient iron-rich Arima Onsen & Kobe Beef dinner",
        subJa: "異国情緒の北野異人館・日本一の酒どころ灘の酒蔵巡り・日本三古泉の有馬温泉＆極上神戸牛ディナー",
        stay: 15000, travelBase: 500, travelActualAdd: 1800, fun: 16500,
        hotelEn: "remm plus Kobe Sannomiya", hotelJa: "レムプラス神戸三宮",
        hotelUrl: "https://www.hankyu-hotel.com/en/hotel/remm/kobe-sannomiya", jrOnly: 500, totalAllLegs: 2300,
        legsEn: ["Osaka → Sannomiya (JR Special Rapid / Hankyu ¥500)", "Kobe City Loop + Subway/Kobe Electric Railway to Arima Onsen & Nada (¥1,800 • Non-JR)"],
        legsJa: ["大阪 → 三ノ宮（JR新快速 / 阪急 ¥500）", "神戸シティループ＋地下鉄・神戸電鉄（有馬温泉・灘五郷往復 ¥1,800 • JR以外）"],
        tipEn: "Use the direct 30-min highway bus or subway+train from Sannomiya to Arima Onsen for a golden 'Kinsen' soak before Kobe Beef dinner.",
        tipJa: "三宮から有馬温泉へは直通バスまたは地下鉄・神鉄で約30分。金泉で温まった後は三宮で神戸牛ディナー！"
      },
      {
        regEn: "Kobe", regJa: "神戸 → 関西空港",
        titleEn: "Kobe Harbor / Motomachi Morning → Kansai International Airport (KIX) Departure",
        titleJa: "神戸ハーバーランド・元町中華街散策 → 関西国際空港（KIX）出発帰国",
        subEn: "Morning bakery & Nankinmachi stroll, then direct Sannomiya Airport Limousine Bus or Kobe Bay Shuttle to KIX",
        subJa: "神戸の老舗ベーカリーと南京町で最後の散策後、三宮発リムジンバスまたはベイ・シャトルで関西空港へ",
        stay: 0, travelBase: 48000, travelActualAdd: 2200, fun: 8500,
        hotelEn: "Departure Day (Kansai International Airport)", hotelJa: "帰国・出発日（関西国際空港）",
        hotelUrl: "", jrOnly: 0, totalAllLegs: 2200,
        legsEn: ["Kobe Sannomiya → KIX Direct Limousine Bus (65 min, ¥2,200 • Non-JR)", "International Return Flight ✈️ Home (¥48,000 est.)"],
        legsJa: ["神戸三宮 → 関西国際空港 直通リムジンバス（約65分 ¥2,200 • JR以外）", "国際線帰国便 ✈️（約¥48,000）"],
        tipEn: "The direct Sannomiya → KIX Limousine Bus departs right outside Sannomiya Station with zero transfers—or take the 30-min Kobe-KIX Bay Shuttle ferry!",
        tipJa: "三宮駅前から関西空港直通リムジンバス（約65分）が乗換なしで超便利！神戸空港発30分のベイ・シャトルも人気です。"
      }
    ]);

    const { enHotelMeta, jaHotelMeta, enStayBookingRefs, jaStayBookingRefs } = buildBilingualHotelMeta(start, [
      {
        startDay: 1, nights: 3, rate: 16500,
        nameEn: "Mitsui Garden Hotel Ueno", nameJa: "三井ガーデンホテル上野",
        regEn: "Tokyo", regJa: "東京（上野）",
        url: "https://www.gardenhotels.co.jp/ueno/eng/",
        accEn: "2-min walk from JR Ueno Station Asakusa Exit & Tokyo Metro Exit 1",
        accJa: "JR上野駅浅草口より徒歩2分・東京メトロ1番出口徒歩1分",
        hiEn: "4★ station-front Tokyo base steps from Ueno Park sakura, Yanaka Ginza, Rikugien & Keisei Skyliner.",
        hiJa: "上野公園の桜・谷中銀座・六義園や成田スカイライナーへのアクセス抜群な4つ星拠点。"
      },
      {
        startDay: 4, nights: 1, rate: 29000,
        nameEn: "Shuzenji Onsen Kikuya", nameJa: "湯回廊 菊屋（修善寺温泉）",
        regEn: "Shuzenji / Izu", regJa: "修善寺・伊豆",
        url: "https://dormy-hotels.com/en/resort/hotels/kikuya/",
        accEn: "8-min bus from Shuzenji Station to Shuzenji Onsen stop",
        accJa: "修善寺駅より東海バス8分「修善寺温泉」下車すぐ",
        hiEn: "Historic 4★ ryokan beloved by author Natsume Soseki, featuring private outdoor hot spring baths & seasonal Izu kaiseki.",
        hiJa: "夏目漱石ゆかりの老舗温泉宿。無料貸切露天風呂と伊豆の旬会席が魅力。",
        luxury: true
      },
      {
        startDay: 5, nights: 3, rate: 18500,
        nameEn: "Hotel Granvia Kyoto", nameJa: "ホテルグランヴィア京都",
        regEn: "Kyoto", regJa: "京都",
        url: "https://www.granviakyoto.com/",
        accEn: "Directly inside JR Kyoto Station Central Gate",
        accJa: "JR京都駅中央口直結",
        hiEn: "4★ landmark hotel directly above Shinkansen, JR Nara Line (Uji), and subway/bus terminals for effortless sakura touring.",
        hiJa: "新幹線・JR奈良線（宇治）・市バス乗場すべて駅直結の4つ星ハイクラス拠点。"
      },
      {
        startDay: 8, nights: 2, rate: 15500,
        nameEn: "Cross Hotel Osaka (Dotonbori / Namba)", nameJa: "クロスホテル大阪（道頓堀・なんば）",
        regEn: "Osaka", regJa: "大阪（なんば）",
        url: "https://cross-osaka.orixhotelsandresorts.com/",
        accEn: "3-min walk from Osaka Metro Namba Station Exit 14",
        accJa: "大阪メトロなんば駅14番出口より徒歩3分・道頓堀すぐ",
        hiEn: "4★ stylish Midosuji hotel steps from Dotonbori, Kuromon Market, and direct subway links to Umeda & Osaka Castle.",
        hiJa: "御堂筋沿いで道頓堀・黒門市場へ徒歩すぐ。梅田・大阪城方面へも地下鉄直結。"
      },
      {
        startDay: 10, nights: 1, rate: 15000,
        nameEn: "remm plus Kobe Sannomiya", nameJa: "レムプラス神戸三宮",
        regEn: "Kobe", regJa: "神戸（三宮）",
        url: "https://www.hankyu-hotel.com/en/hotel/remm/kobe-sannomiya",
        accEn: "Directly connected to Hankyu Kobe-Sannomiya Station East Exit (1-min to JR Sannomiya)",
        accJa: "阪急神戸三宮駅東改札口直結・JR三ノ宮駅徒歩1分",
        hiEn: "4★ high-floor panoramic rooms directly above Sannomiya transit hub, Arima Onsen buses & KIX Limousine Bus stop.",
        hiJa: "三宮駅直結の高層階ホテル。北野・有馬温泉・関空リムジンバス乗り場すべて徒歩圏内。"
      }
    ]);

    const food = buildFoodPair([
      // Tokyo & Kawagoe (4)
      {
        regEn: "Tokyo", regJa: "東京（上野・谷中）", slug: "tokyo",
        dishEn: "Edo-Style Unagi (Charcoal-Grilled Eel) & Kimo-sui", dishJa: "江戸前うなぎ蒲焼＆肝吸い（創業200年老舗）",
        placeEn: "Izuei Honten (Ueno Shinobazu Pond)", placeJa: "伊豆栄 本店（上野・不忍池畔）",
        url: "https://www.izuei.co.jp/", tbQueryEn: "Izuei Honten Ueno", tbQueryJa: "伊豆栄 本店 上野",
        score: "★ 3.68", lvl: "easy",
        trEn: "🟢 5-min walk from JR Ueno Station", trJa: "🟢 JR上野駅より徒歩5分",
        tagEn: "Tokyo Heritage", tagJa: "上野・江戸老舗",
        noteEn: "300-year-old Ueno institution serving melt-in-the-mouth steamed-and-grilled unaju overlooking Shinobazu Pond.",
        noteJa: "江戸中期創業の上野名店。不忍池の桜を望みながら味わうふっくら江戸前うな重。"
      },
      {
        regEn: "Tokyo", regJa: "東京（谷中銀座）", slug: "tokyo",
        dishEn: "Wagyu Menchi-Katsu & Old-Town Street Croquettes", dishJa: "谷中銀座名物 肉汁たっぷり和牛メンチカツ",
        placeEn: "Niku no Suzuki (Yanaka Ginza)", placeJa: "肉のすずき（谷中銀座商店街）",
        url: "https://www.yanakaginza.com/", tbQueryEn: "Niku no Suzuki Yanaka", tbQueryJa: "肉のすずき 谷中",
        score: "★ 3.63", lvl: "easy",
        trEn: "🟢 5-min walk from JR Nippori Station", trJa: "🟢 JR日暮里駅より徒歩5分",
        tagEn: "Hidden Gem", tagJa: "谷中食べ歩き",
        noteEn: "Crispy golden-fried 'Genki Menchi-Katsu' made with premium minced beef—the signature Yanaka Ginza stroll snack.",
        noteJa: "夕やけだんだんを下った谷中銀座の行列店。揚げたてジューシーな「元気メンチカツ」が絶品。"
      },
      {
        regEn: "Tokyo", regJa: "東京（駒込・六義園）", slug: "tokyo",
        dishEn: "Artisan Hand-Pulled Soba & Seasonal Tempura", dishJa: "六義園そば 手打ち二八蕎麦＆春の山菜天ぷら",
        placeEn: "Komagome Soba Komatsu-an", placeJa: "駒込 小松庵総本家",
        url: "https://www.komatsuan.com/", tbQueryEn: "Komatsuan Komagome", tbQueryJa: "小松庵 駒込",
        score: "★ 3.61", lvl: "easy",
        trEn: "🟢 4-min walk from JR Komagome Station (near Rikugien)", trJa: "🟢 JR駒込駅より徒歩4分（六義園すぐ）",
        tagEn: "Garden Lunch", tagJa: "六義園ランチ",
        noteEn: "Stone-milled buckwheat soba paired with crisp spring bamboo-shoot and wild-herb tempura steps from Rikugien.",
        noteJa: "大正創業の老舗蕎麦処。六義園のしだれ桜鑑賞前後に味わう石臼挽き蕎麦と春野菜天ぷら。"
      },
      {
        regEn: "Tokyo / Kawagoe", regJa: "川越（小江戸）", slug: "saitama",
        dishEn: "Kawagoe Charcoal Unaju & Sweet Potato Kaiseki", dishJa: "川越名物 炭火焼きうな重（創業200年・小川菊）",
        placeEn: "Ogakiku (Kawagoe Kurazukuri Street)", placeJa: "うなぎ 小川菊（川越・蔵造り通り）",
        url: "https://www.ogakiku.com/", tbQueryEn: "Ogakiku Kawagoe", tbQueryJa: "小川菊 川越",
        score: "★ 3.74", lvl: "easy",
        trEn: "🟢 8-min walk from Hon-Kawagoe Station", trJa: "🟢 本川越駅より徒歩8分",
        tagEn: "Kawagoe Icon", tagJa: "小江戸・川越名店",
        noteEn: "Seven generations of secret-tare charcoal-grilled eel served inside a historic Taisho-era wooden townhouse.",
        noteJa: "文化4年創業、7代続く秘伝のタレが香る川越屈指のうなぎ名店。大正ロマン建築も必見。"
      },

      // Shuzenji / Izu (3)
      {
        regEn: "Shuzenji / Izu", regJa: "修善寺・伊豆", slug: "shizuoka",
        dishEn: "Freshly Grated Izu Wasabi & Hand-Cut Soba", dishJa: "伊豆天城産 生わさび一本付き手打ち蕎麦",
        placeEn: "Zenpu-tei Nakano (Shuzenji Bamboo Path)", placeJa: "禅風亭 なゝ番（修善寺温泉）",
        url: "https://www.shuzenji-kankou.com/", tbQueryEn: "Zenputei Nanaban Shuzenji", tbQueryJa: "禅風亭 なゝ番 修善寺",
        score: "★ 3.62", lvl: "bus",
        trEn: "🟡 8-min bus from Shuzenji Stn (near Shuzenji Temple)", trJa: "🟡 修善寺駅からバス8分（修禅寺門前）",
        tagEn: "Izu Specialty", tagJa: "修善寺名物",
        noteEn: "Grate your own whole fresh Amagi spring-water wasabi root directly onto chilled hand-cut soba noodles.",
        noteJa: "伊豆天城の清流で育った本わさびを自分で擦り下ろして味わう修善寺定番の「禅寺そば」。"
      },
      {
        regEn: "Shuzenji / Izu", regJa: "修善寺・伊豆", slug: "shizuoka",
        dishEn: "Izu Kinmedai (Golden-Eye Snapper) & Seasonal Kaiseki", dishJa: "伊豆金目鯛の煮付け＆季節の温泉懐石",
        placeEn: "Shuzenji Onsen Kikuya Dining", placeJa: "湯回廊 菊屋（修善寺温泉）",
        url: "https://dormy-hotels.com/en/resort/hotels/kikuya/", tbQueryEn: "Shuzenji Kikuya", tbQueryJa: "修善寺 菊屋",
        score: "★ 3.64", lvl: "bus",
        trEn: "🟡 8-min bus from Shuzenji Stn", trJa: "🟡 修善寺駅からバス8分",
        tagEn: "Ryokan Kaiseki", tagJa: "老舗旅館会席",
        noteEn: "Suruga Bay seafood, sweet-soy simmered Izu kinmedai snapper, and local Amagi wild boar hot pot.",
        noteJa: "駿河湾の海の幸・伊豆名物金目鯛の姿煮・天城軍鶏など伊豆の旬を堪能する会席料理。"
      },
      {
        regEn: "Shuzenji / Izu", regJa: "修善寺・伊豆", slug: "shizuoka",
        dishEn: "Craft Beer & Wood-Fired Izu Taproom Plates", dishJa: "修善寺クラフトビール「ベアードビール」タップルーム",
        placeEn: "Baird Brewery Gardens Shuzenji", placeJa: "ベアード・ブルワリーガーデン修善寺",
        url: "https://bairdbeer.com/", tbQueryEn: "Baird Brewery Shuzenji", tbQueryJa: "ベアードブルワリー 修善寺",
        score: "★ 3.58", lvl: "bus",
        trEn: "🟡 10-min bus/taxi from Shuzenji Station", trJa: "🟡 修善寺駅からバス・タクシー約10分",
        tagEn: "Hidden Gem", tagJa: "伊豆クラフトビール",
        noteEn: "Riverside timber taproom pouring 20+ fresh craft ales brewed with pure Izu mountain spring water.",
        noteJa: "狩野川沿いの自然に囲まれた醸造所直結タップルーム。伊豆の湧き水仕込みの限定樽生が充実。"
      },

      // Hikone / Omi-Hachiman (3)
      {
        regEn: "Hikone / Omi-Hachiman", regJa: "彦根・近江八幡", slug: "shiga",
        dishEn: "Omi Beef Sukiyaki & Charcoal Steak (Japan's Oldest Wagyu)", dishJa: "日本三大和牛・近江牛すき焼き＆炭火ステーキ",
        placeEn: "Sennaritei Kyara (Hikone Castle Road)", placeJa: "千成亭 伽羅（彦根・夢京橋キャッスルロード）",
        url: "https://www.sennaritei.jp/", tbQueryEn: "Sennaritei Kyara Hikone", tbQueryJa: "千成亭 伽羅 彦根",
        score: "★ 3.67", lvl: "easy",
        trEn: "🟢 15-min walk from JR Hikone Stn (5-min from Castle)", trJa: "🟢 JR彦根駅徒歩15分（彦根城すぐ）",
        tagEn: "Omi Wagyu", tagJa: "近江牛名店",
        noteEn: "Unforgettable A5 Omi Wagyu sukiyaki and nigiri served inside a restored Edo-period machiya along Castle Road.",
        noteJa: "夢京橋キャッスルロードの古民家で味わう極上A5近江牛のすき焼き・近江牛握り。"
      },
      {
        regEn: "Hikone / Omi-Hachiman", regJa: "彦根・近江八幡", slug: "shiga",
        dishEn: "Fresh-Baked Baumkuchen & Wagashi in Grass-Roofed Atelier", dishJa: "焼きたてバームクーヘン＆近江和菓子（ラ コリーナ近江八幡）",
        placeEn: "La Collina Omihachiman (Club Harie / Taneya)", placeJa: "ラ コリーナ近江八幡（クラブハリエ／たねや）",
        url: "https://taneya.jp/la_collina/", tbQueryEn: "La Collina Omihachiman", tbQueryJa: "ラ コリーナ 近江八幡",
        score: "★ 3.72", lvl: "bus",
        trEn: "🟡 10-min Ohmi Bus from JR Omi-Hachiman Stn", trJa: "🟡 JR近江八幡駅から近江鉄道バス10分",
        tagEn: "Architectural Cafe", tagJa: "近江八幡必訪",
        noteEn: "Terunobu Fujimori's iconic grass-roofed pastry wonderland serving warm, fluffy oven-fresh Club Harie baumkuchen.",
        noteJa: "建築家・藤森照信氏設計の草屋根スイーツ拠点。焼きたてふわふわバームクーヘンが絶品！"
      },
      {
        regEn: "Hikone / Omi-Hachiman", regJa: "彦根・近江八幡", slug: "shiga",
        dishEn: "Omi-Hachiman Traditional Red Konnyaku & Omi Beef Bowl", dishJa: "近江八幡名物 近江牛ひつまぶし＆赤こんにゃく膳",
        placeEn: "Omi Beef Tiffany (Omi-Hachiman)", placeJa: "レストラン ティファニー（近江八幡・カネ吉山本直営）",
        url: "https://www.oumigyuu.co.jp/tiffany/", tbQueryEn: "Restaurant Tiffany Omihachiman", tbQueryJa: "ティファニー 近江八幡",
        score: "★ 3.69", lvl: "easy",
        trEn: "🟢 5-min walk from JR Omi-Hachiman Station", trJa: "🟢 JR近江八幡駅より徒歩5分",
        tagEn: "Butcher-Direct", tagJa: "老舗精肉店直営",
        noteEn: "Run by century-old Omi beef butcher Kanekichi Yamamoto—tender Omi sirloin lunch sets at unbeatable value.",
        noteJa: "明治29年創業の老舗精肉店直営。とろける近江牛ステーキやすき焼きランチが駅近で味わえます。"
      },

      // Kyoto / Uji (4)
      {
        regEn: "Kyoto / Uji", regJa: "京都（南禅寺・岡崎）", slug: "kyoto",
        dishEn: "Kyoto Nanzen-ji Yudofu (Simmered Silken Tofu) in Garden Villa", dishJa: "南禅寺名物 湯豆腐＆京野菜精進料理",
        placeEn: "Nanzenji Junsei (Philosopher's Path / Nanzen-ji)", placeJa: "南禅寺 順正（国登録有形文化財）",
        url: "https://www.to-fu.co.jp/en/", tbQueryEn: "Nanzenji Junsei Kyoto", tbQueryJa: "南禅寺 順正 京都",
        score: "★ 3.64", lvl: "easy",
        trEn: "🟢 8-min walk from Keage Subway Station", trJa: "🟢 地下鉄蹴上駅より徒歩8分",
        tagEn: "Kyoto Classic", tagJa: "南禅寺名物",
        noteEn: "Silky handmade Kyoto tofu simmered in kombu broth beside a serene Meiji-era pond garden just off Philosopher's Path.",
        noteJa: "蹴上インクライン・南禅寺散策のランチに最適。明治期の庭園を望みながら味わう極上湯豆腐。"
      },
      {
        regEn: "Kyoto / Uji", regJa: "京都・宇治", slug: "kyoto",
        dishEn: "Stone-Milled Uji Matcha Parfait & Matcha Soba", dishJa: "挽きたて宇治抹茶パフェ＆茶そば（安政元年創業）",
        placeEn: "Nakamura Tokichi Honten (Uji)", placeJa: "中村藤吉本店（宇治本店）",
        url: "https://tokichi.jp/english/", tbQueryEn: "Nakamura Tokichi Honten Uji", tbQueryJa: "中村藤吉本店 宇治",
        score: "★ 3.76", lvl: "easy",
        trEn: "🟢 1-min walk from JR Uji Station", trJa: "🟢 JR宇治駅より徒歩1分",
        tagEn: "Uji Tea Icon", tagJa: "宇治抹茶の聖地",
        noteEn: "Founded in 1854—bamboo-tube Nama-cha jelly parfaits and fragrant Uji matcha soba in a historic tea merchant courtyard.",
        noteJa: "安政元年創業の宇治茶老舗。竹筒入りの生茶ゼリイと濃厚抹茶パフェは宇治旅のハイライト。"
      },
      {
        regEn: "Kyoto / Uji", regJa: "京都（祇園・先斗町）", slug: "kyoto",
        dishEn: "Kyoto Obanzai & Charcoal-Grilled Duck Ramen", dishJa: "京都・鴨出汁ラーメン＆九条ねぎ（祇園）",
        placeEn: "Gion Duck Noodles (Gion Shirakawa)", placeJa: "Gion Duck Noodles（祇園白川）",
        url: "https://gion-duck-noodles.com/", tbQueryEn: "Gion Duck Noodles Kyoto", tbQueryJa: "Gion Duck Noodles 祇園",
        score: "★ 3.71", lvl: "easy",
        trEn: "🟢 4-min walk from Gion-Shijo Station", trJa: "🟢 京阪祇園四条駅より徒歩4分",
        tagEn: "Gion Gourmet", tagJa: "祇園行列店",
        noteEn: "French-inspired Kishu duck broth over whole-grain rye noodles with rare-roasted duck breast & berry sauce.",
        noteJa: "紀州鴨の旨味を凝縮した黄金スープと全粒粉麺。祇園白川の夜桜散策後にぴったりの一杯。"
      },
      {
        regEn: "Kyoto / Uji", regJa: "京都（貴船）", slug: "kyoto",
        dishEn: "Kibune Mountain River Ayu & Sansai Soba", dishJa: "貴船渓流・鮎の塩焼き＆山菜そば",
        placeEn: "Hirobun / Torii Chaya (Kibune Shrine)", placeJa: "貴船 鳥居茶屋（貴船神社すぐ）",
        url: "https://www.toriijaya.com/", tbQueryEn: "Toriijaya Kibune Kyoto", tbQueryJa: "鳥居茶屋 貴船",
        score: "★ 3.55", lvl: "bus",
        trEn: "🟡 5-min bus from Kibuneguchi Stn (Eizan Railway)", trJa: "🟡 叡山電車貴船口駅からバス5分",
        tagEn: "Mountain Stop", tagJa: "貴船神社ランチ",
        noteEn: "Warm mountain-herb soba and grilled sweetfish (ayu) right beside Kibune Shrine's iconic red-lantern staircase.",
        noteJa: "鞍馬〜貴船ハイクのご褒美に。貴船神社鳥居すぐそばで味わう名物「鮎茶漬け」と山菜そば。"
      },

      // Osaka (3)
      {
        regEn: "Osaka", regJa: "大阪（道頓堀・なんば）", slug: "osaka",
        dishEn: "Osaka Fluffy Okonomiyaki & Yakisoba", dishJa: "大阪・道頓堀 ふわとろ老舗お好み焼き",
        placeEn: "Mizuno (Dotonbori)", placeJa: "美津の（道頓堀）",
        url: "https://www.mizuno-osaka.com/", tbQueryEn: "Mizuno Dotonbori Osaka", tbQueryJa: "美津の 道頓堀",
        score: "★ 3.73", lvl: "easy",
        trEn: "🟢 4-min walk from Namba Station", trJa: "🟢 なんば駅より徒歩4分",
        tagEn: "Michelin Bib", tagJa: "ミシュラン掲載",
        noteEn: "1945 Dotonbori legend famous for its flourless 100% mountain-yam 'Yamaimo-yaki' seared right in front of you.",
        noteJa: "1945年創業の道頓堀名店。小麦粉を使わず山芋100%で焼き上げる名物「山芋焼」が必食。"
      },
      {
        regEn: "Osaka", regJa: "大阪（道頓堀・難波）", slug: "osaka",
        dishEn: "Dashi-Rich Takoyaki (Octopus Balls)", dishJa: "ミシュラン掲載・出汁香る絶品たこ焼き",
        placeEn: "Takoyaki Wanaka Sennichimae Honten", placeJa: "たこ焼道楽 わなか 千日前本店",
        url: "https://takoyaki-wanaka.com/", tbQueryEn: "Wanaka Sennichimae Osaka", tbQueryJa: "わなか 千日前本店",
        score: "★ 3.69", lvl: "easy",
        trEn: "🟢 3-min walk from Namba Station", trJa: "🟢 なんば駅より徒歩3分",
        tagEn: "Osaka Icon", tagJa: "なんば名物",
        noteEn: "Crisp copper-griddle exterior with molten dashi-rich center—order the 'Oiri' 4-flavor tasting box.",
        noteJa: "熱伝導抜群の銅板で焼き上げる外カリッ中トロッの名店。4種食べ比べ「おおいり」が人気。"
      },
      {
        regEn: "Osaka", regJa: "大阪（新世界・なんば）", slug: "osaka",
        dishEn: "Crispy Osaka Kushikatsu (Deep-Fried Skewers)", dishJa: "大阪名物 元祖串かつ（二度漬け禁止ソース）",
        placeEn: "Kushikatsu Daruma (Shinsekai / Dotonbori)", placeJa: "元祖串かつ だるま（新世界総本店／道頓堀店）",
        url: "https://www.kushikatu-daruma.com/", tbQueryEn: "Kushikatsu Daruma Osaka", tbQueryJa: "串かつ だるま 大阪",
        score: "★ 3.58", lvl: "easy",
        trEn: "🟢 3-min walk from Dobutsuen-mae / Namba Stn", trJa: "🟢 動物園前駅・なんば駅より徒歩3分",
        tagEn: "Osaka Classic", tagJa: "大阪ソウルフード",
        noteEn: "Feather-light panko batter skewers of beef, lotus root, quail egg & mochi paired with tangy-sweet secret sauce.",
        noteJa: "昭和4年創業。きめ細かい衣でサクッと軽い串かつと秘伝ソースは大阪の夜に欠かせません。"
      },

      // Kobe / Arima (4)
      {
        regEn: "Kobe / Arima", regJa: "神戸（三宮・北野）", slug: "hyogo",
        dishEn: "A5 Certified Kobe Beef Teppanyaki", dishJa: "A5ランク認定 神戸牛鉄板焼きステーキ",
        placeEn: "Steakland Kobe-kan / Mouriya Sannomiya", placeJa: "神戸ステーキ 彩ダイニング／モーリヤ三宮店",
        url: "https://www.mouriya.co.jp/en/", tbQueryEn: "Mouriya Sannomiya Kobe", tbQueryJa: "モーリヤ 三宮 神戸",
        score: "★ 3.74", lvl: "easy",
        trEn: "🟢 4-min walk from Sannomiya Station", trJa: "🟢 三宮駅より徒歩4分",
        tagEn: "Kobe Beef", tagJa: "神戸牛老舗",
        noteEn: "Established 1885—certified Tajima-lineage Kobe Beef seared over iron teppan with crisp garlic chips & Ako sea salt.",
        noteJa: "明治18年創業の神戸牛老舗。熟練シェフが目の前で焼き上げる極上サーロインと赤穂の塩。"
      },
      {
        regEn: "Kobe / Arima", regJa: "神戸（灘五郷）", slug: "hyogo",
        dishEn: "Nada Sake Brewery Tasting & Kasujiru Sake-Lees Lunch", dishJa: "灘五郷・蔵元直送しぼりたて生原酒＆酒蔵ランチ",
        placeEn: "Kobe Shushinkan (Fukuju Brewery — Nobel Prize Sake)", placeJa: "神戸酒心館（福寿・蔵元ショップ＆さかばやし）",
        url: "https://www.shushinkan.co.jp/en/", tbQueryEn: "Kobe Shushinkan Sakabayashi", tbQueryJa: "神戸酒心館 さかばやし",
        score: "★ 3.68", lvl: "easy",
        trEn: "🟢 8-min walk from Hanshin Ishiyagawa Station", trJa: "🟢 阪神石屋川駅より徒歩8分",
        tagEn: "Nada Brewery", tagJa: "灘五郷名蔵",
        noteEn: "Home of Fukuju Junmai Ginjo (served at Nobel Prize banquets)—enjoy brewery tastings and seasonal handmade soba.",
        noteJa: "ノーベル賞公式晩餐会提供酒『福寿』の蔵元。搾りたて生酒の試飲と蔵元料亭ランチが絶品。"
      },
      {
        regEn: "Kobe / Arima", regJa: "有馬温泉（神戸）", slug: "hyogo",
        dishEn: "Crisp Tansan Senbei & Arima Sansho Pepper Soba", dishJa: "有馬名物 できたて炭酸煎餅＆有馬山椒そば",
        placeEn: "Mitsumori Honpo / Dosan (Arima Onsen)", placeJa: "三ツ森本舗／土山人 有馬店（有馬温泉）",
        url: "https://www.dosanjin.com/", tbQueryEn: "Dosanjin Arima Onsen", tbQueryJa: "土山人 有馬",
        score: "★ 3.66", lvl: "bus",
        trEn: "🟡 5-min walk from Arima Onsen Station", trJa: "🟡 神戸電鉄 有馬温泉駅より徒歩5分",
        tagEn: "Onsen Gourmet", tagJa: "有馬温泉名店",
        noteEn: "Refined soba topped with fragrant Arima sansho pepper and sudachi citrus, followed by warm 5-second crisp tansan senbei.",
        noteJa: "名物「すだち蕎麦」や有馬山椒が香る本格蕎麦と、温泉街の焼きたて炭酸煎餅食べ歩き。"
      },
      {
        regEn: "Kobe / Arima", regJa: "神戸（元町・三宮）", slug: "hyogo",
        dishEn: "Kobe Artisan Bakery & Nankinmachi Pork Buns", dishJa: "神戸老舗ベーカリー＆南京町「老祥記」元祖豚饅頭",
        placeEn: "Roshoki (Nankinmachi) / Freundlieb Kobe", placeJa: "元祖豚饅頭 老祥記（南京町）／フロインドリーブ",
        url: "https://roushouki.com/", tbQueryEn: "Roshoki Kobe Nankinmachi", tbQueryJa: "老祥記 神戸 南京町",
        score: "★ 3.72", lvl: "easy",
        trEn: "🟢 4-min walk from JR Motomachi Station", trJa: "🟢 JR元町駅より徒歩4分",
        tagEn: "Kobe Icon", tagJa: "神戸元町名物",
        noteEn: "1915 birthplace of Japan's steamed pork bun (butaman)—juicy bite-sized buns made fresh all morning in Kobe Chinatown.",
        noteJa: "大正4年創業、日本の豚まん発祥の店。旨味たっぷりの小ぶりな豚饅頭は神戸最終朝の定番。"
      }
    ]);

    const access = {
      en: [
        { id: "acc_1", area: "Tokyo", day: "Days 1–3", place: "Tokyo Metro & Toei Subway Route Map PDF (24/48/72h Pass)", url: "https://www.tokyometro.jp/en/subwaymap/", note: "Full bilingual subway network covering Ueno, Yanaka, Komagome (Rikugien), Ikebukuro & Meguro." },
        { id: "acc_2", area: "Kawagoe", day: "Day 3", place: "Tobu Railway Kawagoe Discount Pass & Loop Bus Map", url: "https://www.tobu.co.jp/en/ticket/kawagoe/", note: "30-min express from Ikebukuro to Kawagoe + Koedo Loop Bus map for Kurazukuri & Hikawa Shrine." },
        { id: "acc_3", area: "Shuzenji / Izu", day: "Days 4–5", place: "JR East Odoriko Express & Izuhakone Sunzu Line / Tokai Bus", url: "https://www.izuhakone.co.jp/railway/en/", note: "Direct Tokyo → Shuzenji Odoriko timetable plus Shuzenji ↔ Mishima Shinkansen transfer guide." },
        { id: "acc_4", area: "Lake Biwa / Shiga", day: "Day 5", place: "JR West Biwako Line (Maibara • Hikone • Omi-Hachiman • Kyoto)", url: "https://www.westjr.co.jp/global/en/timetable/", note: "Frequent Special Rapid trains link Maibara Shinkansen, Hikone Castle, Omi-Hachiman & Kyoto." },
        { id: "acc_5", area: "Kyoto / Uji / Kurama", day: "Days 6–7", place: "Kyoto Subway & Bus Map PDF + Eizan Railway (Kurama / Kibune)", url: "https://www2.city.kyoto.lg.jp/kotsu/webguide/en/", note: "Official Kyoto transit PDF plus Keihan/Eizan Railway route to Kurama-dera & Kibune Shrine." },
        { id: "acc_6", area: "Osaka & Minoo", day: "Days 8–9", place: "Osaka Metro Route Map PDF & Hankyu Minoo Line", url: "https://subway.osakametro.co.jp/en/guide/routemap.php", note: "Complete Osaka Metro diagram plus 25-min Hankyu Railway ride from Osaka-Umeda to Minoo Falls." },
        { id: "acc_7", area: "Kobe / Arima / KIX", day: "Days 10–11", place: "Kobe City Loop Bus, Arima Onsen Access & Sannomiya ↔ KIX Airport Bus", url: "https://www.kate.co.jp/en/timetable/detail/KB", note: "Direct 65-min Sannomiya → KIX Limousine Bus timetable plus Kobe City Loop & Arima transit." }
      ],
      ja: [
        { id: "acc_1", area: "東京", day: "Day 1–3", place: "東京メトロ・都営地下鉄 路線図PDF（Tokyo Subway Ticket）", url: "https://www.tokyometro.jp/station/pdf/index.html", note: "上野・日暮里（谷中）・駒込（六義園）・池袋・目黒を網羅する公式路線図PDF。" },
        { id: "acc_2", area: "川越", day: "Day 3", place: "東武東上線 川越割引パス＆小江戸巡回バス路線図", url: "https://www.tobu.co.jp/odekake/ticket/kawagoe/", note: "池袋〜川越往復割引乗車券と蔵造り・氷川神社への巡回バス案内。" },
        { id: "acc_3", area: "修善寺・伊豆", day: "Day 4–5", place: "特急踊り子・伊豆箱根鉄道駿豆線＆東海バス案内", url: "https://www.izuhakone.co.jp/railway/", note: "東京〜修善寺直通踊り子と修善寺〜三島（新幹線接続）の時刻・路線案内。" },
        { id: "acc_4", area: "琵琶湖・滋賀", day: "Day 5", place: "JR西日本 琵琶湖線（米原・彦根・近江八幡・京都）", url: "https://www.jr-odekake.net/", note: "米原新幹線接続から彦根城・近江八幡・京都を結ぶ新快速・普通時刻表。" },
        { id: "acc_5", area: "京都・宇治・鞍馬", day: "Day 6–7", place: "京都市営地下鉄・市バス路線図PDF＆叡山電車案内", url: "https://www.city.kyoto.lg.jp/kotsu/", note: "蹴上・哲学の道・祇園の市バス地下鉄PDFと鞍馬・貴船方面の叡山電車案内。" },
        { id: "acc_6", area: "大阪・箕面", day: "Day 8–9", place: "Osaka Metro 路線図PDF＆阪急箕面線アクセス", url: "https://subway.osakametro.co.jp/guide/routemap.php", note: "なんば・大阪城・梅田の地下鉄路線図と大阪梅田〜箕面大滝の阪急電車案内。" },
        { id: "acc_7", area: "神戸・有馬・関空", day: "Day 10–11", place: "神戸シティループ・有馬温泉アクセス＆三宮〜関西空港リムジンバス", url: "https://www.kate.co.jp/timetable/detail/KB", note: "三宮駅前から関西国際空港へ直通約65分のリムジンバス時刻表＆神戸市内交通。" }
      ]
    };

    const guides = {
      en: [
        { id: "gd_1", area: "Tokyo & Kawagoe", day: "Days 1–3", location: "GO TOKYO Official Sakura & Rikugien / Yanaka Guide", url: "https://www.gotokyo.org/en/", note: "Real-time Tokyo cherry blossom bloom status, Rikugien weeping sakura illumination & Yanaka walking maps." },
        { id: "gd_2", area: "Kawagoe", day: "Day 3", location: "Koedo Kawagoe Official Tourism Guide", url: "https://koedo.or.jp/en/", note: "Kurazukuri warehouse district, Toki no Kane bell tower, Kitain Temple & Shingashi River sakura." },
        { id: "gd_3", area: "Shuzenji / Izu", day: "Day 4", location: "Izu City & Shuzenji Onsen Official Travel Guide", url: "https://kanko.city.izu.shizuoka.jp/", note: "Shuzenji Bamboo Path, Katsura River bridges, Tokko-no-Yu footbath & Izu Peninsula hot spring map." },
        { id: "gd_4", area: "Hikone & Omi-Hachiman", day: "Day 5", location: "Biwako Visitors Bureau (Hikone Castle & Omi-Hachiman)", url: "https://en.biwako-visitors.jp/", note: "National Treasure Hikone Castle sakura moat, Genkyuen Garden & Omi-Hachiman Hachiman-bori canal boats." },
        { id: "gd_5", area: "Kyoto / Uji / Kurama", day: "Days 6–7", location: "Kyoto City Official Travel Guide (Sakura & Hidden Gems)", url: "https://kyoto.travel/en/", note: "Philosopher's Path, Keage Incline, Kurama-Kibune trail map & Uji Byodoin Temple visitor hours." },
        { id: "gd_6", area: "Osaka & Minoo", day: "Days 8–9", location: "OSAKA-INFO Official Guide (Minoo Falls & Osaka Castle)", url: "https://osaka-info.jp/en/", note: "Minoo Park waterfall trail, Osaka Castle Nishinomaru Sakura Garden, Kuromon Market & Dotonbori." },
        { id: "gd_7", area: "Kobe & Arima Onsen", day: "Days 10–11", location: "Feel KOBE Official Guide (Kitano, Nada Sake & Arima Onsen)", url: "https://www.feel-kobe.jp/en/", note: "Kitano Ijinkan Western mansions, Nada Five Sake Districts map, Arima Kinsen/Ginsen baths & Harborland." }
      ],
      ja: [
        { id: "gd_1", area: "東京・谷中・六義園", day: "Day 1–3", location: "GO TOKYO 東京観光公式サイト（桜・庭園案内）", url: "https://www.gotokyo.org/jp/", note: "上野公園・六義園しだれ桜ライトアップ・谷中銀座・小石川後楽園の開花＆散策ガイド。" },
        { id: "gd_2", area: "川越", day: "Day 3", location: "小江戸川越観光協会 公式サイト", url: "https://koedo.or.jp/", note: "蔵造りの町並み・時の鐘・喜多院・川越氷川神社裏の新河岸川桜並木モデルコース。" },
        { id: "gd_3", area: "修善寺・伊豆", day: "Day 4", location: "伊豆市観光情報サイト（修善寺温泉ガイド）", url: "https://kanko.city.izu.shizuoka.jp/", note: "竹林の小径・修禅寺・独鈷の湯・桂橋めぐり＆日帰り温泉マップ。" },
        { id: "gd_4", area: "彦根・近江八幡", day: "Day 5", location: "びわこビジターズビューロー（彦根城・近江八幡）", url: "https://www.biwako-visitors.jp/", note: "国宝彦根城の桜まつり・玄宮園・近江八幡の八幡堀水郷めぐり公式観光ガイド。" },
        { id: "gd_5", area: "京都・宇治・鞍馬貴船", day: "Day 6–7", location: "京都観光Navi（京都市観光協会公式）", url: "https://ja.kyoto.travel/", note: "蹴上インクライン・哲学の道・鞍馬〜貴船ハイキング＆宇治平等院の最新桜情報。" },
        { id: "gd_6", area: "大阪・箕面", day: "Day 8–9", location: "OSAKA-INFO 大阪公式観光情報（箕面大滝・大阪城）", url: "https://osaka-info.jp/", note: "箕面大滝ハイキングコース・大阪城西の丸庭園の桜・黒門市場・道頓堀ガイド。" },
        { id: "gd_7", area: "神戸・有馬温泉", day: "Day 10–11", location: "Feel KOBE 神戸公式観光サイト（北野・灘五郷・有馬）", url: "https://www.feel-kobe.jp/", note: "北野異人館街・灘五郷酒蔵めぐり・有馬温泉の金泉銀泉＆神戸ハーバーランド夜景ガイド。" }
      ]
    };

    const prep = buildPrep({
      en: [
        { id: "tk1", title: "Book Direct Odoriko Express (Tokyo → Shuzenji) & SmartEX Shinkansen", sub: "Reserve seats 1 month ahead for peak sakura week (late March–early April); request E-seats out of Mishima for Mt. Fuji" },
        { id: "tk2", title: "Arrange Yamato Takkyubin Luggage Forwarding (Tokyo → Kyoto)", sub: "Ship main suitcases on Day 3 evening so you enjoy Shuzenji Onsen & Hikone Castle completely hands-free" },
        { id: "tk3", title: "Reserve Shuzenji Ryokan & Kobe Beef Dinner Early", sub: "Peak spring cherry blossom dates sell out 2–3 months ahead for ryokans and popular teppanyaki counters" }
      ],
      ja: [
        { id: "tk1", title: "特急踊り子（東京→修善寺）＆東海道新幹線（スマートEX）予約", sub: "3月末〜4月初旬の桜満開期は1ヶ月前発売と同時に指定席確保が安心" },
        { id: "tk2", title: "東京→京都間のスーツケース宅配便（宅急便）手配", sub: "Day 3夜に荷物を京都へ送れば、修善寺温泉と彦根城・近江八幡を身軽に満喫できます" },
        { id: "tk3", title: "修善寺の温泉旅館＆神戸牛ディナーの事前予約", sub: "春の桜シーズンは人気旅館と三宮の神戸牛専門店が早々に満席になります" }
      ]
    });

    return {
      id: "tokyoKobe11",
      startDate: start,
      endDate: addDaysYmd(start, 10).ymd,
      titleEn: "Tokyo to Kobe: Tokaido Sakura & Hidden Gems",
      titleJa: "東京〜神戸：東海道桜＆隠れ名所",
      subtitleEn: "Sat, Mar 27 – Tue, Apr 6, 2027 • 11 Days (5 Bases / 10 Nights) • Tokyo, Shuzenji, Hikone, Kyoto, Osaka & Kobe",
      subtitleJa: "2027年3月27日(土)〜4月6日(火) • 11日間（5拠点10泊）• 東京・修善寺・彦根・京都・大阪・神戸",
      selectedPassId: "none",
      passStartDay: 4,
      dataEn: { days: enDays, hotelMeta: enHotelMeta, stayBookingRefs: enStayBookingRefs, food: food.en, access: access.en, guides: guides.en, prep: prep.en },
      dataJa: { days: jaDays, hotelMeta: jaHotelMeta, stayBookingRefs: jaStayBookingRefs, food: food.ja, access: access.ja, guides: guides.ja, prep: prep.ja }
    };
  };
})();
