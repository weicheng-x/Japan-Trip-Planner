// Pre-seeded 16-Day Kyushu Nature, Shrines & 36+3 Preset (Canonical v3 Schema · v3.3.0)
(function() {
  const KYUSHU_FEB2027_PRESET = {
  "id": "userpreset_kyushu_unique_feb2027_v2",
  "labelEn": "[Winter] Kyushu Nature, Shrines & 36+3 (16 days)",
  "labelJa": "[冬] 九州の自然・神社＆36ぷらす3 (16日間)",
  "createdAt": "2026-12-11T02:15:00.000Z",
  "startDate": "2027-02-20",
  "endDate": "2027-03-07",
  "customTitleEn": "Kyushu Nature, Shrines & 36+3",
  "customTitleJa": "九州の自然・神社＆36ぷらす3",
  "customSubtitleEn": "Solo Car-Free · Miyajidake Path of Light · Dazaifu & Kamado · Sakurajima & Kirishima-Jingu · 36+3 Black Route · Takachiho · Yamamizuki · Mt. Aso · Kamishikimi Shrine",
  "customSubtitleJa": "一人旅・車なし｜宮地嶽光の道・太宰府＆竈門・桜島＆霧島神宮・36ぷらす3黒の路・高千穂峡・山みず木・阿蘇・上色見熊野座神社",
  "currencyCode": "SGD",
  "fxRate": 124.66,
  "paxCount": 1,
  "budgetMode": "group",
  "shareHotelRoom": true,
  "budgetTargetJpy": 550000,
  "taxFreeEnabled": false,
  "selectedPassId": "none",
  "passStartDay": 1,
  "customPassPrice": null,
  "syncedLocalTransit": false,
  "syncedRailPassCost": 0,
  "syncedRailPassNameEn": null,
  "syncedRailPassNameJa": null,
  "prepDone": {
    "prep_yamamizuki": true
  },
  "customMapLocations": [],
  "mapScopeMode": "schedule",
  "shoppingList": [
    {
      "id": "shop_miyajidake",
      "name": "Miyajidake 'Hikari no Michi' Goshuincho + Gold-Ink 2-Page Spread",
      "store": "Miyajidake Shrine (Fukutsu)",
      "price": 4000,
      "qty": 1,
      "bought": false,
      "url": "https://miyajidake.shop-pro.jp/?pid=194260351"
    },
    {
      "id": "shop_dazaifu_kamado",
      "name": "Dazaifu Tenmangu + Kamado Shrine Goshuin Stamps",
      "store": "Dazaifu / Mt. Homan",
      "price": 1000,
      "qty": 1,
      "bought": false,
      "url": "https://www.dazaifutenmangu.or.jp/en/"
    },
    {
      "id": "shop_kirishima",
      "name": "National Treasure Kirishima-Jingu 2-Page Goshuin",
      "store": "Kirishima-Jingu Shrine",
      "price": 1000,
      "qty": 1,
      "bought": false,
      "url": "https://kirishimajingu.or.jp/"
    },
    {
      "id": "shop_aoshima_udo",
      "name": "Aoshima Shrine + Udo-Jingu Rabbit Kirie Goshuin",
      "store": "Nichinan Coast (Miyazaki)",
      "price": 2000,
      "qty": 1,
      "bought": false,
      "url": "https://www.udojingu.or.jp/"
    },
    {
      "id": "shop_sakura_jingu",
      "name": "Sakura Jingū Seasonal Kawazu-Zakura Goshuin",
      "store": "Sakura Jingū (Setagaya, Tokyo)",
      "price": 1000,
      "qty": 1,
      "bought": false,
      "url": "https://www.sakura.jingu.net/"
    },
    {
      "id": "shop_miyazaki_mango",
      "name": "Miyazaki Mango Langue de Chat (12 pcs)",
      "store": "Miyazaki Station / Airport",
      "price": 1600,
      "qty": 1,
      "bought": false,
      "url": "https://www.kanko-miyazaki.jp/en"
    },
    {
      "id": "shop_fugetsudo",
      "name": "Fugetsudo Satsumadori Sablé Box",
      "store": "Kagoshima-Chuo Station",
      "price": 1800,
      "qty": 1,
      "bought": false,
      "url": "https://www.fugetsudo.biz/"
    }
  ],
  "dataEn": {
    "days": [
      {
        "day": 1,
        "dow": "Sat",
        "date": "2027-02-20",
        "region": "Tokyo",
        "routeJp": "Day 1: Arrive NRT (SQ12 1A) → Suidobashi",
        "routeEn": "Narita Arrival & Easy Check-In via Keisei Access Express",
        "stay": 14200,
        "travelBase": 1410,
        "travelActualAdd": 0,
        "fun": 5500,
        "hotel": "APA Hotel Suidobashi Ekimae",
        "hotelUrl": "https://www.apahotel.com/hotel/shutoken/tokyo/suidobashi-ekimae/",
        "jrOnly": 0,
        "totalAllLegs": 1410,
        "passCovered": false,
        "legs": [
          "Keisei Access Express Narita T1 → Higashi-Nihombashi → Toei Mita Suidobashi (¥1,410)"
        ],
        "tip": "Cheapest direct rail from NRT (~¥1,410 vs Skyliner/N'EX). Rest early before Day 2 Tokyo + evening FUK flight.",
        "timeSlots": [
          {
            "id": "d1_s1",
            "timeFrom": "17:05",
            "timeTo": "18:15",
            "locFrom": "Changi (SIN)",
            "locTo": "Narita Airport T1",
            "category": "travel",
            "desc": "Land NRT (SQ12 First Class 1A), immigration & IC card prep",
            "placeName": "Narita International Airport",
            "linkType": "access",
            "linkId": "acc_keisei"
          },
          {
            "id": "d1_s2",
            "timeFrom": "18:30",
            "timeTo": "19:50",
            "locFrom": "Narita Airport T1",
            "locTo": "Suidobashi Stn",
            "category": "travel",
            "desc": "Keisei Access Express → Higashi-Nihombashi → Toei Mita Line to Suidobashi",
            "placeName": "Suidobashi Station",
            "linkType": "access",
            "linkId": "acc_keisei"
          },
          {
            "id": "d1_s3",
            "timeFrom": "20:00",
            "timeTo": "20:30",
            "locFrom": "Suidobashi Stn",
            "locTo": "APA Hotel Suidobashi",
            "category": "stay",
            "desc": "Check in at APA Hotel Suidobashi Ekimae & unpack",
            "placeName": "APA Hotel Suidobashi Ekimae",
            "linkType": "hotel",
            "linkId": "0"
          },
          {
            "id": "d1_s4",
            "timeFrom": "20:35",
            "timeTo": "21:45",
            "locFrom": "Suidobashi",
            "locTo": "Suidobashi",
            "category": "meal",
            "desc": "Light arrival dinner (ramen / teishoku) & convenience store prep for Day 2",
            "placeName": "Suidobashi Dining",
            "linkType": "food"
          }
        ]
      },
      {
        "day": 2,
        "dow": "Sun",
        "date": "2027-02-21",
        "region": "Fukuoka",
        "routeJp": "Day 2: Tokyo Gardens/Shrines → HND→FUK → Hakata",
        "routeEn": "Full Tokyo Daytime + Pre-Curfew Skymark Flight to Fukuoka",
        "stay": 12000,
        "travelBase": 14560,
        "travelActualAdd": 0,
        "fun": 9500,
        "hotel": "APA Hotel & Resort Hakata Ekihigashi",
        "hotelUrl": "https://www.apahotel.com/resort/hakataeki-higashi/",
        "jrOnly": 400,
        "totalAllLegs": 2060,
        "passCovered": false,
        "legs": [
          "Tokyo local rail (¥1,100)",
          "Keikyu Line → Haneda T1 (¥700)",
          "Skymark HND 18:55 → FUK 20:55 (¥12,500, 20kg bag incl.)",
          "Fukuoka Subway FUK → Hakata (¥260)"
        ],
        "tip": "Skymark 18:55→20:55 leaves a 60-min buffer before FUK's strict 22:00 curfew. Store luggage at Suidobashi APA or Shinagawa locker.",
        "timeSlots": [
          {
            "id": "d2_s1",
            "timeFrom": "09:30",
            "timeTo": "11:45",
            "locFrom": "Suidobashi",
            "locTo": "Sakura Jingu",
            "category": "sightseeing",
            "desc": "Sakura Jingū early Kawazu-zakura blossoms, seasonal goshuin & Setagaya stroll",
            "placeName": "Sakura Jingū Shrine",
            "linkType": "guide",
            "linkId": "guide_sakura_jingu"
          },
          {
            "id": "d2_s2",
            "timeFrom": "12:00",
            "timeTo": "13:15",
            "locFrom": "Sakura-Shinmachi",
            "locTo": "Harajuku / Omotesando",
            "category": "meal",
            "desc": "Tokyo lunch near Harajuku / Omotesando",
            "placeName": "Harajuku Dining",
            "linkType": "food"
          },
          {
            "id": "d2_s3",
            "timeFrom": "13:30",
            "timeTo": "16:00",
            "locFrom": "Harajuku",
            "locTo": "Meiji Jingu",
            "category": "sightseeing",
            "desc": "Meiji Jingu forested approach, main sanctuary & inner garden walk",
            "placeName": "Meiji Jingu Shrine",
            "linkType": "guide"
          },
          {
            "id": "d2_s4",
            "timeFrom": "16:45",
            "timeTo": "20:55",
            "locFrom": "Shinagawa / HND",
            "locTo": "Fukuoka Airport (FUK)",
            "category": "travel",
            "desc": "Keikyu Line to Haneda T1 → Skymark HND 18:55 → FUK 20:55 (20kg bag incl.) + Subway to Hakata",
            "placeName": "Haneda / Fukuoka Airport",
            "linkType": "access"
          },
          {
            "id": "d2_s5",
            "timeFrom": "21:10",
            "timeTo": "21:35",
            "locFrom": "Hakata Stn",
            "locTo": "APA Hakata Ekihigashi",
            "category": "stay",
            "desc": "Check in at APA Hotel & Resort Hakata Ekihigashi (2N)",
            "placeName": "APA Hotel & Resort Hakata Ekihigashi",
            "linkType": "hotel",
            "linkId": "1"
          },
          {
            "id": "d2_s6",
            "timeFrom": "21:45",
            "timeTo": "22:45",
            "locFrom": "Hakata",
            "locTo": "Hakata Issou",
            "category": "meal",
            "desc": "Late-night creamy Hakata Issou tonkotsu ramen",
            "placeName": "Hakata Issou Hakata Station East",
            "linkType": "food"
          }
        ]
      },
      {
        "day": 3,
        "dow": "Mon",
        "date": "2027-02-22",
        "region": "Fukuoka",
        "routeJp": "Day 3: Miyajidake Shrine 'Hikari no Michi' (Path of Light)",
        "routeEn": "NON-NEGOTIABLE 258.3° Dead-Center Sunset (18:09) & Paid Seat",
        "stay": 12000,
        "travelBase": 1240,
        "travelActualAdd": 0,
        "fun": 13500,
        "hotel": "APA Hotel & Resort Hakata Ekihigashi",
        "hotelUrl": "https://www.apahotel.com/resort/hakataeki-higashi/",
        "jrOnly": 840,
        "totalAllLegs": 1240,
        "passCovered": false,
        "legs": [
          "JR Kagoshima Line Hakata ↔ Fukuma (¥840 RT)",
          "Nishitetsu Bus Fukuma ↔ Miyajidake (¥400 RT)"
        ],
        "tip": "On-site check-in window is 09:30–16:00 JST at General Info (not a hard 09:30 cutoff); return to waiting room by 16:15 for 16:30 ceremony before 18:09 sunset.",
        "timeSlots": [
          {
            "id": "d3_s1",
            "timeFrom": "08:30",
            "timeTo": "09:30",
            "locFrom": "JR Hakata",
            "locTo": "Miyajidake Shrine",
            "category": "travel",
            "desc": "JR Kagoshima Line Hakata → Fukuma + Nishitetsu Bus to Miyajidake",
            "placeName": "Miyajidake Shrine",
            "linkType": "access"
          },
          {
            "id": "d3_s2",
            "timeFrom": "09:30",
            "timeTo": "12:15",
            "locFrom": "Miyajidake",
            "locTo": "Miyajidake Oku-no-Miya",
            "category": "sightseeing",
            "desc": "Miyajidake Paid-Seat check-in, giant shimenawa, Oku-no-Miya 8 Shrines & gold-ink Goshuin",
            "placeName": "Miyajidake Shrine",
            "linkType": "guide"
          },
          {
            "id": "d3_s3",
            "timeFrom": "12:30",
            "timeTo": "14:00",
            "locFrom": "Miyajidake Approach",
            "locTo": "Fukutsu Coast",
            "category": "meal",
            "desc": "Matsugae-mochi & Fukutsu coastal seafood lunch with sea view",
            "placeName": "Fukutsu Coastal Dining",
            "linkType": "food"
          },
          {
            "id": "d3_s4",
            "timeFrom": "15:30",
            "timeTo": "18:30",
            "locFrom": "Miyajidake Approach",
            "locTo": "Miyajidake Main Steps",
            "category": "sightseeing",
            "desc": "Hikari no Michi (Path of Light) 258.3° Sunset Alignment (18:09)",
            "placeName": "Miyajidake Shrine Path of Light",
            "linkType": "guide"
          },
          {
            "id": "d3_s5",
            "timeFrom": "18:45",
            "timeTo": "19:45",
            "locFrom": "Miyajidake",
            "locTo": "JR Hakata",
            "category": "travel",
            "desc": "Return Nishitetsu Bus + JR Fukuma → Hakata Station",
            "placeName": "JR Hakata Station",
            "linkType": "access"
          },
          {
            "id": "d3_s6",
            "timeFrom": "20:00",
            "timeTo": "21:30",
            "locFrom": "Hakata",
            "locTo": "Hakata",
            "category": "meal",
            "desc": "Celebratory Hakata motsunabe or yakitori dinner",
            "placeName": "Hakata Motsunabe",
            "linkType": "food"
          }
        ]
      },
      {
        "day": 4,
        "dow": "Tue",
        "date": "2027-02-23",
        "region": "Kagoshima",
        "routeJp": "Day 4: Dazaifu Tenmangu + Kamado Shrine → Shinkansen → Kagoshima",
        "routeEn": "Emperor's Birthday Holiday: Peak Plum Blossoms & Forest Shrine → South to Kagoshima",
        "stay": 11000,
        "travelBase": 12650,
        "travelActualAdd": 0,
        "fun": 7500,
        "hotel": "APA Hotel Kagoshima Chuo Ekimae",
        "hotelUrl": "https://www.apahotel.com/hotel/kyushu-okinawa/kagoshima/kagoshimachuo-ekimae/",
        "jrOnly": 11130,
        "totalAllLegs": 12650,
        "passCovered": false,
        "legs": [
          "Nishitetsu Rail/Bus Hakata ↔ Dazaifu + Mahoroba Bus to Kamado Shrine (¥1,520)",
          "Kyushu Shinkansen Sakura Hakata → Kagoshima-Chuo (¥11,130)"
        ],
        "tip": "Leave suitcase at Hakata APA until afternoon. Dazaifu plum trees peak late Feb; Kamado Shrine is 10 min up by Mahoroba bus. Shinkansen pre-app opens Sat Jan 16 09:00 SGT (general Jan 23).",
        "timeSlots": [
          {
            "id": "d4_s1",
            "timeFrom": "08:15",
            "timeTo": "09:00",
            "locFrom": "Hakata",
            "locTo": "Dazaifu Stn",
            "category": "travel",
            "desc": "Check out Hakata APA, store luggage at Hakata locker & Nishitetsu train to Dazaifu",
            "placeName": "Dazaifu Station",
            "linkType": "access"
          },
          {
            "id": "d4_s2",
            "timeFrom": "09:00",
            "timeTo": "11:00",
            "locFrom": "Dazaifu Stn",
            "locTo": "Dazaifu Tenmangu",
            "category": "sightseeing",
            "desc": "Dazaifu Tenmangu plum blossoms (Tobiume) & freshly grilled Umegae-mochi",
            "placeName": "Dazaifu Tenmangu Shrine",
            "linkType": "guide"
          },
          {
            "id": "d4_s3",
            "timeFrom": "11:15",
            "timeTo": "12:50",
            "locFrom": "Dazaifu",
            "locTo": "Kamado Shrine",
            "category": "sightseeing",
            "desc": "Mahoroba bus up Mt. Homan to Homangu Kamado Shrine & forest overlook",
            "placeName": "Homangu Kamado Shrine",
            "linkType": "guide"
          },
          {
            "id": "d4_s4",
            "timeFrom": "13:15",
            "timeTo": "14:20",
            "locFrom": "Dazaifu / Hakata",
            "locTo": "Hakata Station",
            "category": "meal",
            "desc": "Quick lunch & pick up station ekiben / luggage at Hakata",
            "placeName": "Hakata Station",
            "linkType": "food"
          },
          {
            "id": "d4_s5",
            "timeFrom": "14:45",
            "timeTo": "16:25",
            "locFrom": "JR Hakata",
            "locTo": "Kagoshima-Chuo",
            "category": "travel",
            "desc": "Kyushu Shinkansen Sakura: Hakata → Kagoshima-Chuo",
            "placeName": "Kagoshima-Chuo Station",
            "linkType": "access"
          },
          {
            "id": "d4_s6",
            "timeFrom": "16:45",
            "timeTo": "17:30",
            "locFrom": "Kagoshima-Chuo",
            "locTo": "APA Kagoshima Chuo",
            "category": "stay",
            "desc": "Check in at APA Hotel Kagoshima Chuo Ekimae (3N)",
            "placeName": "APA Hotel Kagoshima Chuo Ekimae",
            "linkType": "hotel",
            "linkId": "2"
          },
          {
            "id": "d4_s7",
            "timeFrom": "18:00",
            "timeTo": "19:45",
            "locFrom": "Kagoshima",
            "locTo": "Kagoshima",
            "category": "meal",
            "desc": "Kagoshima Kurobuta (black pork) tonkatsu dinner",
            "placeName": "Kurobuta Tonkatsu Kagoshima",
            "linkType": "food"
          }
        ]
      },
      {
        "day": 5,
        "dow": "Wed",
        "date": "2027-02-24",
        "region": "Kagoshima",
        "routeJp": "Day 5: Sakurajima Active Volcano & Sengan-en Garden",
        "routeEn": "Volcanic Lava Trails, Yunohira Observatory & Shimadzu Bay Garden",
        "stay": 11000,
        "travelBase": 2100,
        "travelActualAdd": 0,
        "fun": 8500,
        "hotel": "APA Hotel Kagoshima Chuo Ekimae",
        "hotelUrl": "https://www.apahotel.com/hotel/kyushu-okinawa/kagoshima/kagoshimachuo-ekimae/",
        "jrOnly": 0,
        "totalAllLegs": 2100,
        "passCovered": false,
        "legs": [
          "Sakurajima Ferry RT (¥500)",
          "Sakurajima Island View Bus + Kagoshima City Tram/Bus (¥1,600)"
        ],
        "tip": "Unhurried volcano & garden day. Sengan-en frames Sakurajima directly across Kinko Bay.",
        "timeSlots": [
          {
            "id": "d5_s1",
            "timeFrom": "08:45",
            "timeTo": "09:30",
            "locFrom": "Kagoshima-Chuo",
            "locTo": "Sakurajima Port",
            "category": "travel",
            "desc": "Kagoshima City Tram to Suizokukan-guchi & 15-min Sakurajima Ferry across Kinko Bay",
            "placeName": "Sakurajima Ferry Terminal",
            "linkType": "access"
          },
          {
            "id": "d5_s2",
            "timeFrom": "09:40",
            "timeTo": "12:45",
            "locFrom": "Sakurajima Port",
            "locTo": "Yunohira Observatory",
            "category": "sightseeing",
            "desc": "Sakurajima Island View Bus: Nagisa Lava Trail, Arimura Lava Lookout & Yunohira Observatory",
            "placeName": "Sakurajima Yunohira Observatory",
            "linkType": "guide"
          },
          {
            "id": "d5_s3",
            "timeFrom": "13:00",
            "timeTo": "14:15",
            "locFrom": "Sakurajima",
            "locTo": "Kagoshima City",
            "category": "meal",
            "desc": "Ferry return & Kagoshima kurobuta / seafood lunch",
            "placeName": "Kagoshima Dining",
            "linkType": "food"
          },
          {
            "id": "d5_s4",
            "timeFrom": "14:30",
            "timeTo": "17:00",
            "locFrom": "Kagoshima",
            "locTo": "Sengan-en",
            "category": "sightseeing",
            "desc": "Sengan-en volcanic bay garden, Shimadzu villa & Iso Coast Sakurajima vista",
            "placeName": "Sengan-en Garden",
            "linkType": "guide"
          },
          {
            "id": "d5_s5",
            "timeFrom": "17:30",
            "timeTo": "18:15",
            "locFrom": "Kagoshima-Chuo",
            "locTo": "Amu Plaza / Fugetsudo",
            "category": "shopping",
            "desc": "Pick up Fugetsudo Satsumadori Sablé box & local tea souvenirs",
            "placeName": "Fugetsudo Kagoshima-Chuo",
            "linkType": "shopping"
          },
          {
            "id": "d5_s6",
            "timeFrom": "18:30",
            "timeTo": "20:15",
            "locFrom": "Kagoshima",
            "locTo": "Kagoshima",
            "category": "meal",
            "desc": "Kagoshima black pork shabu-shabu & satsuma-age dinner",
            "placeName": "Kagoshima Shabu-Shabu",
            "linkType": "food"
          }
        ]
      },
      {
        "day": 6,
        "dow": "Thu",
        "date": "2027-02-25",
        "region": "Kagoshima",
        "routeJp": "Day 6: Zero-Onsen Kirishima-Jingu & Maruo Falls Day Trip",
        "routeEn": "National Treasure Cedar Shrine (2-Page Goshuin) — Luggage Stays at APA",
        "stay": 11000,
        "travelBase": 5180,
        "travelActualAdd": 0,
        "fun": 7000,
        "hotel": "APA Hotel Kagoshima Chuo Ekimae",
        "hotelUrl": "https://www.apahotel.com/hotel/kyushu-okinawa/kagoshima/kagoshimachuo-ekimae/",
        "jrOnly": 4180,
        "totalAllLegs": 5180,
        "passCovered": false,
        "legs": [
          "JR Limited Express Kirishima Kagoshima-Chuo ↔ Kirishima-Jingu (¥4,180 RT)",
          "Kagoshima Kotsu Bus Kirishima-Jingu Stn ↔ Shrine & Maruo Falls (¥1,000)"
        ],
        "tip": "Zero-onsen nature & shrine day trip (skip all Kirishima baths). Optional clear-sky Takachiho-gawara extension only if weather is crisp.",
        "timeSlots": [
          {
            "id": "d6_s1",
            "timeFrom": "08:30",
            "timeTo": "09:45",
            "locFrom": "Kagoshima-Chuo",
            "locTo": "Kirishima-Jingu",
            "category": "travel",
            "desc": "JR Kirishima Limited Express → Kirishima-Jingu Stn + local bus uphill",
            "placeName": "Kirishima-Jingu Station",
            "linkType": "access"
          },
          {
            "id": "d6_s2",
            "timeFrom": "09:50",
            "timeTo": "12:15",
            "locFrom": "Kirishima-Jingu",
            "locTo": "Kirishima-Jingu Shrine",
            "category": "sightseeing",
            "desc": "National Treasure Kirishima-Jingu vermilion sanctuary, sacred cedar & 2-page Goshuin",
            "placeName": "Kirishima-Jingu Shrine",
            "linkType": "guide"
          },
          {
            "id": "d6_s3",
            "timeFrom": "12:20",
            "timeTo": "13:15",
            "locFrom": "Kirishima",
            "locTo": "Kirishima",
            "category": "meal",
            "desc": "Kirishima handmade soba & black pork lunch",
            "placeName": "Kirishima Local Soba",
            "linkType": "food"
          },
          {
            "id": "d6_s4",
            "timeFrom": "13:20",
            "timeTo": "15:40",
            "locFrom": "Kirishima-Jingu",
            "locTo": "Maruo Falls",
            "category": "sightseeing",
            "desc": "Maruo Falls (zero-onsen nature walk) & optional clear-sky Takachiho-gawara crater trail",
            "placeName": "Maruo Falls Kirishima",
            "linkType": "guide"
          },
          {
            "id": "d6_s5",
            "timeFrom": "16:15",
            "timeTo": "17:45",
            "locFrom": "Kirishima-Jingu",
            "locTo": "Kagoshima-Chuo",
            "category": "travel",
            "desc": "Return bus & JR Kirishima Limited Express → Kagoshima APA",
            "placeName": "Kagoshima-Chuo Station",
            "linkType": "access"
          },
          {
            "id": "d6_s6",
            "timeFrom": "18:30",
            "timeTo": "20:00",
            "locFrom": "Kagoshima-Chuo",
            "locTo": "Kagoshima",
            "category": "meal",
            "desc": "Kagoshima ramen or izakaya dinner near Kagoshima-Chuo",
            "placeName": "Kagoshima-Chuo Dining",
            "linkType": "food"
          }
        ]
      },
      {
        "day": 7,
        "dow": "Fri",
        "date": "2027-02-26",
        "region": "Miyazaki",
        "routeJp": "Day 7: JR Kyushu '36+3' Friday Black Route → Miyazaki",
        "routeEn": "Flagship Car 5 Green Seat-Only (11:22–15:40) + Osumi-Okawara Stop",
        "stay": 16500,
        "travelBase": 7630,
        "travelActualAdd": 0,
        "fun": 9000,
        "hotel": "APA Hotel Miyazaki Eki Tachibanadori",
        "hotelUrl": "https://www.apahotel.com/hotel/kyushu-okinawa/miyazaki/miyazakieki-tachibanadori/",
        "jrOnly": 7630,
        "totalAllLegs": 7630,
        "passCovered": false,
        "legs": [
          "JR Kyushu '36+3' Friday Black Route Car 5 Green Seat-Only (30 seats): 11:22 Kagoshima-Chuo → 15:40 Miyazaki (¥7,630)"
        ],
        "tip": "Car 5 has 30 seats (sole seat-only car). Verify Feb 26 calendar Dec 16 10:00 SGT; pre-app Tue Jan 19 09:00 SGT; general sale Tue Jan 26 09:00 SGT. Optional: pre-order Friday 'Kareigawa' ekiben. Fallback: JR Kirishima.",
        "timeSlots": [
          {
            "id": "d7_s1",
            "timeFrom": "09:30",
            "timeTo": "10:50",
            "locFrom": "APA Kagoshima",
            "locTo": "Kagoshima-Chuo Stn",
            "category": "stay",
            "desc": "Check out APA Kagoshima, grab coffee & station snacks before boarding",
            "placeName": "Kagoshima-Chuo Station",
            "linkType": "hotel",
            "linkId": "2"
          },
          {
            "id": "d7_s2",
            "timeFrom": "11:22",
            "timeTo": "15:40",
            "locFrom": "Kagoshima-Chuo",
            "locTo": "Miyazaki Stn",
            "category": "travel",
            "desc": "JR Kyushu 36+3 Friday Black Route (Car 5 Green Seat-Only, scenic stops & onboard lounge)",
            "placeName": "JR Kyushu 36+3 Train",
            "linkType": "access"
          },
          {
            "id": "d7_s3",
            "timeFrom": "15:55",
            "timeTo": "16:45",
            "locFrom": "Miyazaki Stn",
            "locTo": "APA Miyazaki",
            "category": "stay",
            "desc": "Check in at APA Hotel Miyazaki Eki Tachibanadori (2N) & refresh",
            "placeName": "APA Hotel Miyazaki Eki Tachibanadori",
            "linkType": "hotel",
            "linkId": "3"
          },
          {
            "id": "d7_s4",
            "timeFrom": "17:00",
            "timeTo": "17:50",
            "locFrom": "Miyazaki Stn",
            "locTo": "Amu Plaza Miyazaki",
            "category": "shopping",
            "desc": "Browse Miyazaki mango sweets (Langue de Chat) & Hyuganatsu souvenirs",
            "placeName": "Miyazaki Station",
            "linkType": "shopping"
          },
          {
            "id": "d7_s5",
            "timeFrom": "18:00",
            "timeTo": "20:00",
            "locFrom": "Miyazaki",
            "locTo": "Ogura Honten",
            "category": "meal",
            "desc": "Original Miyazaki Chicken Nanban dinner at Ogura Honten",
            "placeName": "Ogura Honten Miyazaki",
            "linkType": "food"
          }
        ]
      },
      {
        "day": 8,
        "dow": "Sat",
        "date": "2027-02-27",
        "region": "Miyazaki",
        "routeJp": "Day 8: Nichinan Coast — Aoshima Shrine & Udo-Jingu Cave Shrine",
        "routeEn": "Devil's Washboard, Pacific Cliff Cave & Single Suitcase Forward to Tokyo",
        "stay": 16500,
        "travelBase": 4500,
        "travelActualAdd": 0,
        "fun": 8500,
        "hotel": "APA Hotel Miyazaki Eki Tachibanadori",
        "hotelUrl": "https://www.apahotel.com/hotel/kyushu-okinawa/miyazaki/miyazakieki-tachibanadori/",
        "jrOnly": 0,
        "totalAllLegs": 4500,
        "passCovered": false,
        "legs": [
          "Digital Visit Miyazaki Bus Pass via my route / Klook / KKday (¥2,000 — saves ¥500 vs paper)",
          "Yamato Takkyubin Suitcase Forward: Miyazaki APA → Tokyo Nishishinjuku APA (¥2,500, 2-day transit)"
        ],
        "tip": "Umisachi Yamasachi is suspended Dec 2026–Spring 2027. Yamato 2-day transit (翌々日) arrives Tokyo by Tue Mar 2 even if dispatched Sun Feb 28.",
        "timeSlots": [
          {
            "id": "d8_s1",
            "timeFrom": "08:30",
            "timeTo": "09:15",
            "locFrom": "Miyazaki Stn",
            "locTo": "Aoshima",
            "category": "travel",
            "desc": "JR Nichinan Line / Miyazaki Kotsu bus south to Aoshima Coast",
            "placeName": "Aoshima Station",
            "linkType": "access"
          },
          {
            "id": "d8_s2",
            "timeFrom": "09:15",
            "timeTo": "11:30",
            "locFrom": "Aoshima",
            "locTo": "Aoshima Shrine",
            "category": "sightseeing",
            "desc": "Subtropical Aoshima Island Shrine & Devil Washboard wave-cut rock coast",
            "placeName": "Aoshima Shrine",
            "linkType": "guide"
          },
          {
            "id": "d8_s3",
            "timeFrom": "11:40",
            "timeTo": "12:30",
            "locFrom": "Aoshima",
            "locTo": "Nichinan Coast",
            "category": "meal",
            "desc": "Fresh Miyazaki bonito / seafood bowl lunch along Nichinan Coast",
            "placeName": "Aoshima Seafood Dining",
            "linkType": "food"
          },
          {
            "id": "d8_s4",
            "timeFrom": "12:45",
            "timeTo": "15:45",
            "locFrom": "Aoshima",
            "locTo": "Udo-Jingu",
            "category": "sightseeing",
            "desc": "Udo-Jingu ocean cliff-cave shrine, Undama lucky clay balls & Rabbit Kirie Goshuin",
            "placeName": "Udo-Jingu Shrine",
            "linkType": "guide"
          },
          {
            "id": "d8_s5",
            "timeFrom": "16:00",
            "timeTo": "17:30",
            "locFrom": "Udo-Jingu",
            "locTo": "APA Miyazaki",
            "category": "stay",
            "desc": "Return Miyazaki Kotsu bus to Miyazaki & ship main suitcase via Yamato Takkyubin to Tokyo Nishishinjuku APA",
            "placeName": "APA Hotel Miyazaki Eki Tachibanadori",
            "linkType": "hotel",
            "linkId": "3"
          },
          {
            "id": "d8_s6",
            "timeFrom": "18:30",
            "timeTo": "20:15",
            "locFrom": "Miyazaki",
            "locTo": "Tachibanadori",
            "category": "meal",
            "desc": "Miyazaki charcoal-grilled Jidori chicken (Sumibiyaki) dinner",
            "placeName": "Miyazaki Jidori Sumibiyaki",
            "linkType": "food"
          }
        ]
      },
      {
        "day": 9,
        "dow": "Sun",
        "date": "2027-02-28",
        "region": "Takachiho",
        "routeJp": "Day 9: Kagura Liner → Takachiho Gorge → Takachiho-go → Kumamoto",
        "routeEn": "08:30 Express Bus, Manai Falls Rowboat & 16:57 Bus to Kumamoto",
        "stay": 10500,
        "travelBase": 6600,
        "travelActualAdd": 0,
        "fun": 11500,
        "hotel": "APA Hotel Kumamoto Sakuramachi Bus Terminal Minami",
        "hotelUrl": "https://www.apahotel.com/hotel/kyushu-okinawa/kumamoto/kumamoto-nichigin/",
        "jrOnly": 0,
        "totalAllLegs": 6600,
        "passCovered": false,
        "legs": [
          "Kagura Liner Miyazaki 08:30 → Takachiho BC 10:55 (¥3,500, 36 seats w/ toilet & USB)",
          "Takachiho local taxi/shuttle (¥500)",
          "Takachiho-go 16:57 → Kumamoto Sakuramachi BT 19:50 (¥2,600, ONLY afternoon bus)"
        ],
        "tip": "Sun Feb 28 is a Full Advance-Reservation Day (完全予約制日 — ZERO walk-ups!). Book boat Sun Feb 14 08:00 SGT on eipro.jp (¥5,100, 3D Secure, 15-min timer, sliding cancel fees 20% at 6d → 100% at 2d).",
        "timeSlots": [
          {
            "id": "d9_s1",
            "timeFrom": "08:30",
            "timeTo": "10:55",
            "locFrom": "Miyazaki Stn",
            "locTo": "Takachiho Bus Center",
            "category": "travel",
            "desc": "Check out Miyazaki APA & ride Kagura Liner Express Bus to Takachiho",
            "placeName": "Takachiho Bus Center",
            "linkType": "access"
          },
          {
            "id": "d9_s2",
            "timeFrom": "11:15",
            "timeTo": "13:30",
            "locFrom": "Takachiho Bus Center",
            "locTo": "Takachiho Gorge",
            "category": "sightseeing",
            "desc": "Takachiho Gorge rowboat beneath Manai Falls & basalt gorge rim walk",
            "placeName": "Takachiho Gorge",
            "linkType": "guide"
          },
          {
            "id": "d9_s3",
            "timeFrom": "13:35",
            "timeTo": "14:25",
            "locFrom": "Takachiho Gorge",
            "locTo": "Takachiho",
            "category": "meal",
            "desc": "Takachiho beef or flowing nagashi-somen lunch beside the gorge",
            "placeName": "Takachiho Gorge Dining",
            "linkType": "food"
          },
          {
            "id": "d9_s4",
            "timeFrom": "14:30",
            "timeTo": "16:30",
            "locFrom": "Takachiho",
            "locTo": "Takachiho Shrine",
            "category": "sightseeing",
            "desc": "Takachiho Shrine ancient cedar grove (+ optional taxi to Amano Iwato Shrine)",
            "placeName": "Takachiho Shrine",
            "linkType": "guide"
          },
          {
            "id": "d9_s5",
            "timeFrom": "16:57",
            "timeTo": "19:50",
            "locFrom": "Takachiho Bus Center",
            "locTo": "Kumamoto Sakuramachi",
            "category": "travel",
            "desc": "Takachiho-go Express Bus across Kyushu mountains → Kumamoto Sakuramachi BT",
            "placeName": "Kumamoto Sakuramachi Bus Terminal",
            "linkType": "access"
          },
          {
            "id": "d9_s6",
            "timeFrom": "20:00",
            "timeTo": "21:15",
            "locFrom": "Sakuramachi",
            "locTo": "APA Kumamoto",
            "category": "stay",
            "desc": "Check in APA Hotel Kumamoto Sakuramachi Bus Terminal Minami & Kumamoto garlic-oil ramen",
            "placeName": "APA Hotel Kumamoto Sakuramachi Bus Terminal Minami",
            "linkType": "hotel",
            "linkId": "4"
          }
        ]
      },
      {
        "day": 10,
        "dow": "Mon",
        "date": "2027-03-01",
        "region": "Kurokawa Onsen",
        "routeJp": "Day 10: Kyushu Odan Bus → Yamamizuki (Type C, Booked) & Yuakari",
        "routeEn": "Trip's Only Onsen Stay: Stream-View Bath, Kaiseki + Basashi & Bamboo Lanterns",
        "stay": 67650,
        "travelBase": 2800,
        "travelActualAdd": 0,
        "fun": 3000,
        "hotel": "Yamamizuki (山みず木) — Type C [BOOKED]",
        "hotelUrl": "https://www.489pro-x.com/ja/s/yamamizuki/",
        "jrOnly": 0,
        "totalAllLegs": 2800,
        "passCovered": false,
        "legs": [
          "Kyushu Odan Bus #3: 08:35 Kumamoto Sakuramachi BT [Stop 6] → 11:15 Kurokawa Onsen (¥2,800, book 2 mo prior Jan 1 on J-Bus)"
        ],
        "tip": "CONFIRMED BOOKING (¥67,650, Type C + basashi). 08:35→11:15 bus fits Yamamizuki pickup (10:30–17:00) cleanly; reserve pickup/drop-off in advance.",
        "timeSlots": [
          {
            "id": "d10_s1",
            "timeFrom": "08:35",
            "timeTo": "11:15",
            "locFrom": "Kumamoto Sakuramachi",
            "locTo": "Kurokawa Onsen",
            "category": "travel",
            "desc": "Check out APA & board Kyushu Odan Bus #3 (08:35) to Kurokawa Onsen",
            "placeName": "Kurokawa Onsen Bus Stop",
            "linkType": "access"
          },
          {
            "id": "d10_s2",
            "timeFrom": "11:25",
            "timeTo": "13:00",
            "locFrom": "Kurokawa Onsen",
            "locTo": "Kurokawa Village",
            "category": "meal",
            "desc": "Local Kumamoto cafe / soba lunch & dorayaki sweets in Kurokawa village",
            "placeName": "Kurokawa Onsen Village",
            "linkType": "food"
          },
          {
            "id": "d10_s3",
            "timeFrom": "13:00",
            "timeTo": "14:45",
            "locFrom": "Kurokawa Village",
            "locTo": "Kurokawa Onsen",
            "category": "sightseeing",
            "desc": "Cedar-lined hot spring village stroll, bamboo Yuakari lanterns & Yamamizuki shuttle pickup",
            "placeName": "Kurokawa Onsen",
            "linkType": "guide"
          },
          {
            "id": "d10_s4",
            "timeFrom": "15:00",
            "timeTo": "18:00",
            "locFrom": "Kurokawa Onsen",
            "locTo": "Yamamizuki Ryokan",
            "category": "stay",
            "desc": "15:00 Check-in Yamamizuki (Type C, Booked) & riverside open-air stream rotenburo bath",
            "placeName": "Yamamizuki Ryokan Kurokawa",
            "linkType": "hotel",
            "linkId": "5"
          },
          {
            "id": "d10_s5",
            "timeFrom": "18:15",
            "timeTo": "21:00",
            "locFrom": "Yamamizuki",
            "locTo": "Yamamizuki",
            "category": "meal",
            "desc": "Seasonal ryokan kaiseki dinner with Kumamoto basashi & evening Yuakari bamboo lantern walk",
            "placeName": "Yamamizuki Ryokan Kurokawa",
            "linkType": "food"
          }
        ]
      },
      {
        "day": 11,
        "dow": "Tue",
        "date": "2027-03-02",
        "region": "Kumamoto",
        "routeJp": "Day 11: 10:45 Kyushu Odan Bus → Mt. Aso (Kusasenri & Crater) → Kumamoto",
        "routeEn": "Aso Caldera Plateau, Volcano Museum & Evening Return to Kumamoto APA",
        "stay": 10000,
        "travelBase": 5250,
        "travelActualAdd": 0,
        "fun": 7500,
        "hotel": "APA Hotel Kumamoto Sakuramachi Bus Terminal Minami",
        "hotelUrl": "https://www.apahotel.com/hotel/kyushu-okinawa/kumamoto/kumamoto-nichigin/",
        "jrOnly": 1150,
        "totalAllLegs": 5250,
        "passCovered": false,
        "legs": [
          "Kyushu Odan Bus #2: 10:45 Kurokawa → 11:33 Aso Stn (¥1,500, book 2 mo prior Jan 2 on J-Bus)",
          "Sanko Aso Tozan Line RT (¥1,400, non-reserved)",
          "JR Hohi Line / Bus Aso → Kumamoto (¥2,350)"
        ],
        "tip": "ALERT: Mt. Aso is at Volcanic Alert Level 2 (1km crater zone closed since Sept 1, 2026); Sanjo Square, Kusasenri & Volcano Museum remain open. Check aso-volcano.jp morning of Mar 2.",
        "timeSlots": [
          {
            "id": "d11_s1",
            "timeFrom": "08:00",
            "timeTo": "10:15",
            "locFrom": "Yamamizuki",
            "locTo": "Kurokawa Bus Stop",
            "category": "stay",
            "desc": "Morning riverside bath, Japanese ryokan breakfast & shuttle to Kurokawa bus stop",
            "placeName": "Yamamizuki Ryokan Kurokawa",
            "linkType": "hotel",
            "linkId": "5"
          },
          {
            "id": "d11_s2",
            "timeFrom": "10:45",
            "timeTo": "11:33",
            "locFrom": "Kurokawa Onsen",
            "locTo": "JR Aso Station",
            "category": "travel",
            "desc": "Kyushu Odan Bus: Kurokawa Onsen (10:45) → JR Aso Station (11:33)",
            "placeName": "JR Aso Station",
            "linkType": "access"
          },
          {
            "id": "d11_s3",
            "timeFrom": "11:50",
            "timeTo": "13:00",
            "locFrom": "Aso Stn",
            "locTo": "Kusasenri Plateau",
            "category": "meal",
            "desc": "Aso caldera bus up to Kusasenri & Kumamoto Akaushi (red beef) donburi lunch",
            "placeName": "Kusasenri-ga-hama Aso",
            "linkType": "food"
          },
          {
            "id": "d11_s4",
            "timeFrom": "13:00",
            "timeTo": "16:00",
            "locFrom": "Kusasenri",
            "locTo": "Mt. Aso Crater",
            "category": "sightseeing",
            "desc": "Kusasenri Plateau, Aso Volcano Museum & Nakadake Crater Rim (Level 2 status check)",
            "placeName": "Mt. Aso Nakadake Crater",
            "linkType": "guide"
          },
          {
            "id": "d11_s5",
            "timeFrom": "16:30",
            "timeTo": "18:30",
            "locFrom": "JR Aso Station",
            "locTo": "Kumamoto Sakuramachi",
            "category": "travel",
            "desc": "JR Hohi Line / Sanko Bus return to Kumamoto City",
            "placeName": "Kumamoto Sakuramachi",
            "linkType": "access"
          },
          {
            "id": "d11_s6",
            "timeFrom": "18:45",
            "timeTo": "20:30",
            "locFrom": "Sakuramachi",
            "locTo": "APA Kumamoto",
            "category": "stay",
            "desc": "Check in APA Kumamoto Sakuramachi & Kumamoto local dinner",
            "placeName": "APA Hotel Kumamoto Sakuramachi Bus Terminal Minami",
            "linkType": "hotel",
            "linkId": "6"
          }
        ]
      },
      {
        "day": 12,
        "dow": "Wed",
        "date": "2027-03-03",
        "region": "Tokyo",
        "routeJp": "Day 12: Kamishikimi Kumanoimasu Shrine → Takamori-go → KMJ→HND",
        "routeEn": "Minami-Aso Mossy Lantern Shrine & Evening Flight to Tokyo",
        "stay": 16700,
        "travelBase": 20520,
        "travelActualAdd": 0,
        "fun": 7000,
        "hotel": "APA Hotel & Resort Nishishinjuku Gochome Eki Tower",
        "hotelUrl": "https://www.apahotel.com/resort/nishishinjuku-gochome-ekimae-tower/",
        "jrOnly": 760,
        "totalAllLegs": 5520,
        "passCovered": false,
        "legs": [
          "JR Hohi Line Kumamoto → Tateno (¥760)",
          "Minamiaso Railway Tateno → Takamori (¥550, post-Oct 2026 fare)",
          "Takamori Stn ↔ Kamishikimi Shrine Taxi RT (¥2,000; 14:08 Town Bus loops via Kyukamura)",
          "Sanko Takamori-go Bus 15:00 Takamori Stn → 16:03 KMJ Airport (¥1,500, non-reserved, LAST of 3/day)",
          "ANA Super Value KMJ ~20:25 → HND ~22:00 (¥15,000, 20kg bag)",
          "Keikyu + Toei Oedo HND → Nishishinjuku-gochome (¥710; last weekday train 23:29 JST → 00:38)"
        ],
        "tip": "15:00 Takamori-go (→16:03 KMJ) is the LAST non-reserved airport bus (sole bus backup: reserved 18:16 Takachiho-go → 19:05 KMJ). Take a ~¥1,000 taxi back from Kamishikimi Shrine so you don't cut it tight.",
        "timeSlots": [
          {
            "id": "d12_s1",
            "timeFrom": "08:30",
            "timeTo": "10:30",
            "locFrom": "Kumamoto",
            "locTo": "Takamori Stn",
            "category": "travel",
            "desc": "Check out APA Kumamoto; JR Hohi Line → Tateno → scenic Minamiaso Railway → Takamori",
            "placeName": "Takamori Station",
            "linkType": "access"
          },
          {
            "id": "d12_s2",
            "timeFrom": "10:45",
            "timeTo": "13:15",
            "locFrom": "Takamori Stn",
            "locTo": "Kamishikimi Shrine",
            "category": "sightseeing",
            "desc": "Kamishikimi Kumanoimasu Shrine moss-covered lantern steps & Ugeto-iwa sacred rock arch",
            "placeName": "Kamishikimi Kumanoimasu Shrine",
            "linkType": "guide"
          },
          {
            "id": "d12_s3",
            "timeFrom": "13:20",
            "timeTo": "14:40",
            "locFrom": "Takamori",
            "locTo": "Takamori",
            "category": "meal",
            "desc": "Traditional charcoal-grilled Takamori Dengaku lunch",
            "placeName": "Takamori Dengaku",
            "linkType": "food"
          },
          {
            "id": "d12_s4",
            "timeFrom": "15:00",
            "timeTo": "16:03",
            "locFrom": "Takamori",
            "locTo": "Aso Kumamoto Airport",
            "category": "travel",
            "desc": "Direct Sanko Takamori-go Bus (15:00 last bus) → Aso Kumamoto Airport (KMJ)",
            "placeName": "Aso Kumamoto Airport",
            "linkType": "access"
          },
          {
            "id": "d12_s5",
            "timeFrom": "17:30",
            "timeTo": "23:10",
            "locFrom": "KMJ Airport",
            "locTo": "Nishishinjuku",
            "category": "travel",
            "desc": "Airport dinner, ANA KMJ 20:25 → HND 22:00 + Keikyu/Oedo Line to Nishishinjuku",
            "placeName": "Haneda Airport / Nishishinjuku",
            "linkType": "access"
          },
          {
            "id": "d12_s6",
            "timeFrom": "23:15",
            "timeTo": "23:45",
            "locFrom": "Nishishinjuku",
            "locTo": "APA Nishishinjuku",
            "category": "stay",
            "desc": "Late check-in APA Hotel & Resort Nishishinjuku Gochome Eki Tower (4N) & retrieve shipped suitcase",
            "placeName": "APA Hotel & Resort Nishishinjuku Gochome Eki Tower",
            "linkType": "hotel",
            "linkId": "7"
          }
        ]
      },
      {
        "day": 13,
        "dow": "Thu",
        "date": "2027-03-04",
        "region": "Tokyo",
        "routeJp": "Day 13: Tokyo Flexible Day 1 (Gardens, Shrines & Plum Blossoms)",
        "routeEn": "Shinjuku Gyoen, Koishikawa Korakuen & Weather-Swappable Fuji Slot",
        "stay": 16700,
        "travelBase": 1200,
        "travelActualAdd": 0,
        "fun": 9500,
        "hotel": "APA Hotel & Resort Nishishinjuku Gochome Eki Tower",
        "hotelUrl": "https://www.apahotel.com/resort/nishishinjuku-gochome-ekimae-tower/",
        "jrOnly": 600,
        "totalAllLegs": 1200,
        "passCovered": false,
        "legs": [
          "Tokyo Metro / Toei / JR local transit (¥1,200)"
        ],
        "tip": "Swap with Day 14 if Mar 4 has the clearest Mt. Fuji visibility forecast.",
        "timeSlots": [
          {
            "id": "d13_s1",
            "timeFrom": "09:30",
            "timeTo": "12:30",
            "locFrom": "Nishishinjuku",
            "locTo": "Shinjuku Gyoen",
            "category": "sightseeing",
            "desc": "Shinjuku Gyoen National Garden winter-spring plum groves & traditional Japanese garden",
            "placeName": "Shinjuku Gyoen National Garden",
            "linkType": "guide"
          },
          {
            "id": "d13_s2",
            "timeFrom": "12:45",
            "timeTo": "13:50",
            "locFrom": "Shinjuku",
            "locTo": "Shinjuku / Yotsuya",
            "category": "meal",
            "desc": "Relaxed Tokyo ramen, tonkatsu, or soba lunch",
            "placeName": "Shinjuku Dining",
            "linkType": "food"
          },
          {
            "id": "d13_s3",
            "timeFrom": "14:15",
            "timeTo": "16:45",
            "locFrom": "Shinjuku",
            "locTo": "Nezu Shrine & Yanaka",
            "category": "sightseeing",
            "desc": "Nezu Shrine vermilion torii tunnels & retro Yanaka Ginza old-town walk",
            "placeName": "Nezu Shrine Tokyo",
            "linkType": "guide"
          },
          {
            "id": "d13_s4",
            "timeFrom": "17:00",
            "timeTo": "18:30",
            "locFrom": "Yanaka / Ueno",
            "locTo": "Shinjuku",
            "category": "shopping",
            "desc": "Coffee break & Tokyo neighborhood craft / snack browsing",
            "placeName": "Yanaka Ginza",
            "linkType": "shopping"
          },
          {
            "id": "d13_s5",
            "timeFrom": "19:00",
            "timeTo": "20:45",
            "locFrom": "Shinjuku",
            "locTo": "Nishishinjuku",
            "category": "meal",
            "desc": "West Shinjuku izakaya or sushi dinner",
            "placeName": "Nishishinjuku Dining",
            "linkType": "food"
          }
        ]
      },
      {
        "day": 14,
        "dow": "Fri",
        "date": "2027-03-05",
        "region": "Shizuoka",
        "routeJp": "Day 14: Weather-Swappable Mt. Fuji / EXPASA Fujikawa Day Trip",
        "routeEn": "Clear-Sky Mt. Fuji Views from EXPASA Fujikawa Starbucks & Shizuoka Coast",
        "stay": 16700,
        "travelBase": 11550,
        "travelActualAdd": 0,
        "fun": 9500,
        "hotel": "APA Hotel & Resort Nishishinjuku Gochome Eki Tower",
        "hotelUrl": "https://www.apahotel.com/resort/nishishinjuku-gochome-ekimae-tower/",
        "jrOnly": 5540,
        "totalAllLegs": 11550,
        "passCovered": false,
        "legs": [
          "JR Tokaido / Kodama Tokyo ↔ Shin-Fuji / Fujikawa RT (¥10,350)",
          "Local Fujikawa bus/taxi (¥1,200)"
        ],
        "tip": "Check Fuji live cams the night before; swap freely with Day 13 or Day 15 for crystal-clear blue skies.",
        "timeSlots": [
          {
            "id": "d14_s1",
            "timeFrom": "08:00",
            "timeTo": "10:15",
            "locFrom": "Tokyo Stn",
            "locTo": "JR Fujikawa / Shin-Fuji",
            "category": "travel",
            "desc": "JR Tokaido / Kodama Shinkansen: Tokyo → Shin-Fuji / Fujikawa (weather-swappable Mt. Fuji day)",
            "placeName": "JR Fujikawa Station",
            "linkType": "access"
          },
          {
            "id": "d14_s2",
            "timeFrom": "10:25",
            "timeTo": "11:45",
            "locFrom": "Fujikawa Stn",
            "locTo": "EXPASA Fujikawa",
            "category": "meal",
            "desc": "Morning coffee on the panoramic EXPASA Fujikawa Starbucks Mt. Fuji terrace",
            "placeName": "Starbucks EXPASA Fujikawa",
            "linkType": "food"
          },
          {
            "id": "d14_s3",
            "timeFrom": "12:15",
            "timeTo": "14:30",
            "locFrom": "Fujikawa",
            "locTo": "Miho-no-Matsubara",
            "category": "sightseeing",
            "desc": "Miho-no-Matsubara UNESCO pine-lined coast & Mt. Fuji oceanfront views",
            "placeName": "Miho-no-Matsubara Shizuoka",
            "linkType": "guide"
          },
          {
            "id": "d14_s4",
            "timeFrom": "14:40",
            "timeTo": "16:00",
            "locFrom": "Shimizu / Shizuoka",
            "locTo": "Shizuoka Stn",
            "category": "meal",
            "desc": "Shizuoka seafood bowl or dark-broth Shizuoka oden late lunch",
            "placeName": "Shizuoka Station Dining",
            "linkType": "food"
          },
          {
            "id": "d14_s5",
            "timeFrom": "16:30",
            "timeTo": "18:45",
            "locFrom": "Shizuoka",
            "locTo": "Nishishinjuku",
            "category": "travel",
            "desc": "Return Shinkansen / JR to Tokyo Nishishinjuku APA",
            "placeName": "APA Hotel & Resort Nishishinjuku Gochome Eki Tower",
            "linkType": "access"
          },
          {
            "id": "d14_s6",
            "timeFrom": "19:15",
            "timeTo": "20:45",
            "locFrom": "Nishishinjuku",
            "locTo": "Shinjuku",
            "category": "meal",
            "desc": "Relaxed Shinjuku dinner after Mt. Fuji excursion",
            "placeName": "Shinjuku Dining",
            "linkType": "food"
          }
        ]
      },
      {
        "day": 15,
        "dow": "Sat",
        "date": "2027-03-06",
        "region": "Tokyo",
        "routeJp": "Day 15: Tokyo Flexible Day 3 (Final Souvenirs & Farewell Dinner)",
        "routeEn": "Rikugien / Hamarikyu Gardens, Packing & Final Tokyo Evening",
        "stay": 16700,
        "travelBase": 1200,
        "travelActualAdd": 0,
        "fun": 11900,
        "hotel": "APA Hotel & Resort Nishishinjuku Gochome Eki Tower",
        "hotelUrl": "https://www.apahotel.com/resort/nishishinjuku-gochome-ekimae-tower/",
        "jrOnly": 600,
        "totalAllLegs": 1200,
        "passCovered": false,
        "legs": [
          "Tokyo Metro / JR local transit (¥1,200)"
        ],
        "tip": "Final souvenir run and packing before Sunday Mar 7 departure.",
        "timeSlots": [
          {
            "id": "d15_s1",
            "timeFrom": "10:00",
            "timeTo": "12:15",
            "locFrom": "Nishishinjuku",
            "locTo": "Hamarikyu Gardens",
            "category": "sightseeing",
            "desc": "Hamarikyu tidal pond gardens & matcha tea at Nakajima-no-Ochaya teahouse",
            "placeName": "Hamarikyu Gardens Tokyo",
            "linkType": "guide"
          },
          {
            "id": "d15_s2",
            "timeFrom": "12:30",
            "timeTo": "13:45",
            "locFrom": "Shiodome / Ginza",
            "locTo": "Ginza",
            "category": "meal",
            "desc": "Ginza / Tsukiji sushi or tempura lunch",
            "placeName": "Ginza Dining",
            "linkType": "food"
          },
          {
            "id": "d15_s3",
            "timeFrom": "14:00",
            "timeTo": "16:00",
            "locFrom": "Ginza",
            "locTo": "Rikugien Garden",
            "category": "sightseeing",
            "desc": "Rikugien Edo strolling garden or Imperial Palace East Gardens afternoon walk",
            "placeName": "Rikugien Garden Tokyo",
            "linkType": "guide"
          },
          {
            "id": "d15_s4",
            "timeFrom": "16:15",
            "timeTo": "17:45",
            "locFrom": "Ginza / Shinjuku",
            "locTo": "Shinjuku",
            "category": "shopping",
            "desc": "Final Tokyo souvenir & tax-free shopping (matcha, sweets, skincare)",
            "placeName": "Shinjuku Shopping",
            "linkType": "shopping"
          },
          {
            "id": "d15_s5",
            "timeFrom": "18:15",
            "timeTo": "20:30",
            "locFrom": "Shinjuku / Ginza",
            "locTo": "Tokyo",
            "category": "meal",
            "desc": "Farewell Tokyo celebration dinner (omakase / wagyu yakiniku)",
            "placeName": "Tokyo Farewell Dinner",
            "linkType": "food"
          }
        ]
      },
      {
        "day": 16,
        "dow": "Sun",
        "date": "2027-03-07",
        "region": "Tokyo",
        "routeJp": "Day 16: Depart Tokyo (NRT / HND) → Singapore",
        "routeEn": "Cheapest Rail Transfer to Airport & Homebound Flight",
        "stay": 0,
        "travelBase": 2210,
        "travelActualAdd": 0,
        "fun": 6000,
        "hotel": "Departure Day (No Stay)",
        "hotelUrl": "",
        "jrOnly": 0,
        "totalAllLegs": 2210,
        "passCovered": false,
        "legs": [
          "Toei Oedo + Keisei Access Express → Narita Airport (¥2,210)"
        ],
        "tip": "RAIL PASS VERDICT: Point-to-point (selectedPassId: none) saves ¥3,450–¥7,520 vs JR Kyushu 3d/5d/7d passes. Fun budget includes ¥3,000 International Tourist Tax. All-in Grand Total: ¥507,050 (S$4,067.46 @ 124.66).",
        "timeSlots": [
          {
            "id": "d16_s1",
            "timeFrom": "09:15",
            "timeTo": "10:15",
            "locFrom": "APA Nishishinjuku",
            "locTo": "Nishishinjuku",
            "category": "stay",
            "desc": "Final luggage packing & check out APA Hotel Nishishinjuku Gochome Eki Tower",
            "placeName": "APA Hotel & Resort Nishishinjuku Gochome Eki Tower",
            "linkType": "hotel",
            "linkId": "7"
          },
          {
            "id": "d16_s2",
            "timeFrom": "10:30",
            "timeTo": "12:15",
            "locFrom": "Nishishinjuku",
            "locTo": "Narita Airport (NRT)",
            "category": "travel",
            "desc": "Toei Oedo / Keisei Access Express (or N-EX) transfer to Narita Airport",
            "placeName": "Narita International Airport",
            "linkType": "access",
            "linkId": "acc_keisei"
          },
          {
            "id": "d16_s3",
            "timeFrom": "12:30",
            "timeTo": "13:45",
            "locFrom": "Narita Airport",
            "locTo": "NRT Duty-Free",
            "category": "shopping",
            "desc": "Check in bags, last-minute duty-free snacks & lounge relaxation",
            "placeName": "Narita Airport Duty-Free",
            "linkType": "shopping"
          },
          {
            "id": "d16_s4",
            "timeFrom": "14:00",
            "timeTo": "15:30",
            "locFrom": "Narita Airport",
            "locTo": "Singapore (SIN)",
            "category": "travel",
            "desc": "Board return flight Tokyo → Singapore",
            "placeName": "Narita International Airport",
            "linkType": "access"
          }
        ]
      }
    ],
    "hotelMeta": {
      "apa hotel suidobashi ekimae": {
        "url": "https://www.apahotel.com/hotel/shutoken/tokyo/suidobashi-ekimae/",
        "access": "Near Tokyo Station",
        "highlights": "2-min walk from JR Suidobashi / Mita Line; easy arrival from NRT via Keisei Access Express."
      },
      "apa hotel & resort hakata ekihigashi": {
        "url": "https://www.apahotel.com/resort/hakataeki-higashi/",
        "access": "Near Fukuoka Station",
        "highlights": "2-min walk from Hakata Stn Chikushi Exit; includes Fukuoka accommodation tax."
      },
      "apa hotel kagoshima chuo ekimae": {
        "url": "https://www.apahotel.com/hotel/kyushu-okinawa/kagoshima/kagoshimachuo-ekimae/",
        "access": "Near Kagoshima Station",
        "highlights": "3-night base opposite Kagoshima-Chuo Stn; main suitcase stays here during Day 6 Kirishima-Jingu day trip."
      },
      "apa hotel miyazaki eki tachibanadori": {
        "url": "https://www.apahotel.com/hotel/kyushu-okinawa/miyazaki/miyazakieki-tachibanadori/",
        "access": "Near Miyazaki Station",
        "highlights": "Late-Feb NPB spring-training surge rate; forward main suitcase to Tokyo APA on Feb 27 night."
      },
      "apa hotel kumamoto sakuramachi bus terminal minami": {
        "url": "https://www.apahotel.com/hotel/kyushu-okinawa/kumamoto/kumamoto-nichigin/",
        "access": "Near Kumamoto Station",
        "highlights": "1 night after Mt. Aso; easy morning JR Hohi Line departure for Day 12 Kamishikimi Kumanoimasu Shrine."
      },
      "yamamizuki (山みず木) — type c [booked]": {
        "url": "https://www.489pro-x.com/ja/s/yamamizuki/",
        "access": "Near Kurokawa Onsen Station",
        "highlights": "CONFIRMED: Type C room with stream-view semi-open-air bath, Standard Plan + basashi add-on (¥67,650). Only onsen stay on trip. Reserve bus-stop pickup (10:30–17:00) & drop-off (09:00–16:00) in advance."
      },
      "apa hotel & resort nishishinjuku gochome eki tower": {
        "url": "https://www.apahotel.com/resort/nishishinjuku-gochome-ekimae-tower/",
        "access": "Near Tokyo Station",
        "highlights": "1-min walk from Toei Oedo Nishishinjuku-gochome Stn; includes Tokyo accommodation tax; receives Miyazaki suitcase."
      }
    },
    "stayBookingRefs": {
      "2027-03-01|yamamizuki (山みず木) — type c [booked]": "Booked (Type C · Half-Board)"
    },
    "food": [
      {
        "id": "food_hakata_issou",
        "region": "Fukuoka",
        "dish": "Creamy Tonkotsu 'Pork Cappuccino' Ramen",
        "place": "Hakata Issou (Hakata Ekihigashi Main)",
        "url": "https://www.hakata-issou.com/",
        "tabelogScore": "★3.74",
        "tabelogUrl": "https://tabelog.com/fukuoka/A4001/A400101/40032701/",
        "transitLevel": "easy",
        "transitText": "🟢 3-min walk from Hakata APA",
        "sourceTag": "Kyushu Curated",
        "note": "Creamy Tonkotsu 'Pork Cappuccino' Ramen",
        "tried": false
      },
      {
        "id": "food_dazaifu_umegae",
        "region": "Fukuoka",
        "dish": "Fresh Grilled Umegae-mochi & Matcha",
        "place": "Kasanoya (Dazaifu Tenmangu Sandō)",
        "url": "https://www.dazaifutenmangu.or.jp/en/",
        "tabelogScore": "★3.65",
        "tabelogUrl": "https://tabelog.com/fukuoka/A4003/A400301/40000180/",
        "transitLevel": "easy",
        "transitText": "🟢 2-min walk from Dazaifu Stn",
        "sourceTag": "Kyushu Curated",
        "note": "Fresh Grilled Umegae-mochi & Matcha",
        "tried": false
      },
      {
        "id": "food_kagoshima_kurobuta",
        "region": "Kagoshima",
        "dish": "Kurobuta Black Pork Rosu Tonkatsu",
        "place": "Kurokatsu-tei (Kagoshima-Chuo Main)",
        "url": "https://www.senganen.jp/",
        "tabelogScore": "★3.71",
        "tabelogUrl": "https://tabelog.com/kagoshima/A4601/A460101/46000438/",
        "transitLevel": "easy",
        "transitText": "🟢 5-min walk from Kagoshima-Chuo Stn",
        "sourceTag": "Kyushu Curated",
        "note": "Kurobuta Black Pork Rosu Tonkatsu",
        "tried": false
      },
      {
        "id": "food_miyazaki_nanban",
        "region": "Miyazaki",
        "dish": "Original Miyazaki Chicken Nanban",
        "place": "Ogura Honten (Miyazaki Tachibanadori)",
        "url": "https://www.kanko-miyazaki.jp/en",
        "tabelogScore": "★3.62",
        "tabelogUrl": "https://tabelog.com/miyazaki/A4501/A450101/45000012/",
        "transitLevel": "easy",
        "transitText": "🟢 10-min walk from Miyazaki APA",
        "sourceTag": "Kyushu Curated",
        "note": "Original Miyazaki Chicken Nanban",
        "tried": false
      },
      {
        "id": "food_takachiho_beef",
        "region": "Takachiho",
        "dish": "A5 Takachiho Wagyu Yakiniku Lunch",
        "place": "Takachiho Gyu Restaurant Nagomi",
        "url": "https://takachiho-kanko.info/boat/",
        "tabelogScore": "★3.58",
        "tabelogUrl": "https://tabelog.com/miyazaki/A4505/A450502/45001122/",
        "transitLevel": "bus",
        "transitText": "🟡 5-min walk from Takachiho Bus Center",
        "sourceTag": "Kyushu Curated",
        "note": "A5 Takachiho Wagyu Yakiniku Lunch",
        "tried": false
      },
      {
        "id": "food_yamamizuki_kaiseki",
        "region": "Kurokawa Onsen",
        "dish": "Seasonal Kaiseki & Kumamoto Basashi",
        "place": "Yamamizuki Dining (Standard Plan + Basashi)",
        "url": "https://yamamizuki.com/",
        "tabelogScore": "★3.68",
        "tabelogUrl": "https://tabelog.com/kumamoto/A4302/A430203/43004925/",
        "transitLevel": "easy",
        "transitText": "🟢 In-house at Yamamizuki",
        "sourceTag": "Kyushu Curated",
        "note": "Seasonal Kaiseki & Kumamoto Basashi",
        "tried": false
      },
      {
        "id": "food_aso_akaushi",
        "region": "Kumamoto",
        "dish": "Aso Red Beef (Akaushi) Donburi",
        "place": "Imakin Shokudo / Aso Station Akaushi",
        "url": "https://www.aso-volcano.jp/eng/",
        "tabelogScore": "★3.70",
        "tabelogUrl": "https://tabelog.com/kumamoto/A4302/A430201/43000237/",
        "transitLevel": "easy",
        "transitText": "🟢 Near Aso Stn / Uchinomaki",
        "sourceTag": "Kyushu Curated",
        "note": "Aso Red Beef (Akaushi) Donburi",
        "tried": false
      },
      {
        "id": "food_tokyo_ramen",
        "region": "Tokyo",
        "dish": "Artisanal Shoyu Ramen & Izakaya",
        "place": "Ramen Break / Shinjuku & Suidobashi Classics",
        "url": "https://www.gotokyo.org/en/",
        "tabelogScore": "★3.72",
        "tabelogUrl": "https://tabelog.com/tokyo/A1304/A130401/13000795/",
        "transitLevel": "easy",
        "transitText": "🟢 Walking distance from APA Tokyo branches",
        "sourceTag": "Kyushu Curated",
        "note": "Artisanal Shoyu Ramen & Izakaya",
        "tried": false
      }
    ],
    "access": [
      {
        "id": "acc_keisei",
        "area": "Tokyo",
        "day": "Rail",
        "place": "Keisei Access Express (NRT ↔ Tokyo)",
        "url": "https://www.keisei.co.jp/keisei/tetudou/skyliner/us/index.php",
        "note": "Cheapest direct rail from Narita Terminal 1 to Suidobashi / Nishishinjuku (~¥1,410)."
      },
      {
        "id": "acc_skymark",
        "area": "Fukuoka",
        "day": "Flight",
        "place": "Skymark Airlines (HND → FUK)",
        "url": "https://www.skymark.co.jp/en/",
        "note": "Evening ~18:55 HND→20:55 FUK (~¥12,500, 20kg bag incl., 60m buffer before FUK 22:00 curfew)."
      },
      {
        "id": "acc_fuk_subway",
        "area": "Fukuoka",
        "day": "Subway",
        "place": "Fukuoka City Subway (FUK ↔ Hakata)",
        "url": "https://subway.city.fukuoka.lg.jp/eng/",
        "note": "5-min ride from Fukuoka Airport to Hakata Stn (¥260)."
      },
      {
        "id": "acc_nishitetsu",
        "area": "Fukuoka",
        "day": "Rail/Bus",
        "place": "Nishitetsu Rail & Bus (Miyajidake / Dazaifu)",
        "url": "https://www.nishitetsu.jp/en/",
        "note": "Fukuma↔Miyajidake bus & Tenjin↔Dazaifu + Mahoroba bus to Kamado Shrine."
      },
      {
        "id": "acc_kagoshima_kotsu",
        "area": "Kagoshima",
        "day": "Ferry/Bus",
        "place": "Kagoshima City Tram, Ferry & Island View",
        "url": "https://www.kotsu-city-kagoshima.jp/en/",
        "note": "Sakurajima Ferry (15m, ¥250 OW) + Sakurajima Island View loop bus."
      },
      {
        "id": "acc_jr36p3",
        "area": "Miyazaki",
        "day": "D&S Train",
        "place": "JR Kyushu '36+3' Friday Black Route",
        "url": "https://www.jrkyushu-36plus3.jp/api/uploads/26120201.pdf",
        "note": "11:22 Kagoshima-Chuo → Osumi-Okawara → 15:40 Miyazaki. Car 5 Green Seat-Only (30 seats, ~¥7,630). Dec 16, 2026 10:00 SGT/11:00 JST calendar drop; Jan 19 09:00 SGT pre-app; Jan 26 09:00 SGT general sale."
      },
      {
        "id": "acc_jr_pass",
        "area": "Kyushu",
        "day": "Reference",
        "place": "JR Kyushu Official Rail Pass Portal",
        "url": "https://www.jrkyushu.co.jp/english/railpass/railpass.html",
        "note": "Point-to-point beats All Kyushu 3d/5d/7d passes by ¥3,450–¥7,520 on this route (selectedPassId: none)."
      },
      {
        "id": "acc_miyakoh",
        "area": "Miyazaki",
        "day": "Bus",
        "place": "Miyazaki Kotsu (Nichinan & Kagura Liner)",
        "url": "https://www.miyakoh.co.jp/news/2026/11/1212-3.html",
        "note": "Digital Visit Miyazaki Bus Pass (¥2,000 via my route/Klook/KKday vs ¥2,500 paper) & Sun 08:30 Kagura Liner (¥3,500, 36 seats, launched Nov 19, 2026 15:00 JST on Highwaybus.com)."
      },
      {
        "id": "acc_takachiho_bus",
        "area": "Takachiho",
        "day": "Highway Bus",
        "place": "Sanko Bus 'Takachiho-go' (Takachiho → Kumamoto)",
        "url": "https://www.sankobus.jp/bus/takachiho/",
        "note": "16:57 Takachiho BC → 19:50 Kumamoto Sakuramachi BT (ONLY afternoon bus; 1 mo prior = Thu Jan 28, 2027 on Highwaybus.com; Nov 1, 2026 fare rev.)."
      },
      {
        "id": "acc_oudan_bus",
        "area": "Kurokawa Onsen",
        "day": "Highway Bus",
        "place": "Sanko Bus 'Kyushu Odan Bus' (Kumamoto ↔ Kurokawa ↔ Aso)",
        "url": "https://www.sankobus.jp/bus/kosoku-reserve/",
        "note": "2 MONTHS prior on J-Bus (発車オーライネット, NOT Highwaybus.com!): Fri Jan 1 for Mar 1 (08:35→11:15, ¥2,800) & Sat Jan 2 for Mar 2 (10:45→11:33, ¥1,500). Use unique password (Oct 15, 2026 breach notice)."
      },
      {
        "id": "acc_aso_bus",
        "area": "Kumamoto",
        "day": "Mountain Bus",
        "place": "Sanko Bus Mt. Aso Kako Line (Aso Stn ↔ Sanjo)",
        "url": "https://www.sankobus.jp/bus/asosen/",
        "note": "Non-reserved (9–10x/day). Alert Level 2 active since Sept 1, 2026 (1km crater zone closed; Sanjo Square, Kusasenri & Volcano Museum open)."
      },
      {
        "id": "acc_minamiaso",
        "area": "Kumamoto",
        "day": "Local Rail",
        "place": "Minamiaso Railway (Tateno ↔ Takamori)",
        "url": "https://www.mt-torokko.com/",
        "note": "Scenic caldera railway to Takamori Stn (¥550 post-Oct 1, 2026 fare hike; Mar 13, 2027 timetable change is after Mar 3)."
      },
      {
        "id": "acc_takamori_bus",
        "area": "Kumamoto",
        "day": "Airport Bus",
        "place": "Sanko Bus 'Takamori-go' (Takamori → KMJ Airport)",
        "url": "https://www.sankobus.jp/bus/takamori/",
        "note": "Non-reserved (first-come-first-served), ONLY 3/day from Takamori Stn: 05:45, 08:30, 15:00 → 16:03 KMJ (¥1,500). Sole bus backup: reserved 18:16 Takachiho-go → 19:05 KMJ."
      },
      {
        "id": "acc_ana_kmj",
        "area": "Tokyo",
        "day": "Flight/Rail",
        "place": "ANA Super Value (KMJ → HND) & Keikyu Line",
        "url": "https://www.ana.co.jp/en/jp/",
        "note": "Evening ~20:25 KMJ→22:00 HND (~¥15,000, 20kg bag; compare vs dynamic JAL Explorer Pass). Last weekday Keikyu+Oedo train HND→Nishishinjuku-gochome departs 23:29 JST (arr 00:38, ¥710)."
      },
      {
        "id": "acc_jr_central",
        "area": "Shizuoka",
        "day": "Rail",
        "place": "JR Central (Tokyo ↔ Shin-Fuji / Fujikawa)",
        "url": "https://global.jr-central.co.jp/en/",
        "note": "Weather-swappable Day 14 Mt. Fuji / EXPASA Fujikawa Starbucks day trip."
      }
    ],
    "guides": [
      {
        "id": "guide_miyajidake",
        "area": "Fukuoka",
        "day": "Fukuoka",
        "location": "Miyajidake Shrine — Hikari no Michi (Path of Light)",
        "url": "https://www.miyajidake.or.jp/",
        "note": "Official shrine portal for Feb 22 dead-center sunset (18:09), 09:30 paid-seat check-in, and Path of Light goshuin."
      },
      {
        "id": "guide_dazaifu",
        "area": "Fukuoka",
        "day": "Fukuoka",
        "location": "Dazaifu Tenmangu (Peak Plum Blossoms)",
        "url": "https://www.dazaifutenmangu.or.jp/en/",
        "note": "6,000 plum trees in late February; pair with mountainside Homangu Kamado Shrine."
      },
      {
        "id": "guide_kamado",
        "area": "Fukuoka",
        "day": "Fukuoka",
        "location": "Homangu Kamado Shrine (Mt. Homan)",
        "url": "https://kamadojinja.or.jp/",
        "note": "Forest shrine perched on Mt. Homan, 10 min by Mahoroba bus from Dazaifu Stn."
      },
      {
        "id": "guide_senganen",
        "area": "Kagoshima",
        "day": "Kagoshima",
        "location": "Sengan-en Garden & Sakurajima View",
        "url": "https://www.senganen.jp/",
        "note": "Historic Shimadzu estate framing Sakurajima volcano across Kinko Bay."
      },
      {
        "id": "guide_kirishima",
        "area": "Kagoshima",
        "day": "Kagoshima",
        "location": "National Treasure Kirishima-Jingu Shrine",
        "url": "https://kirishimajingu.or.jp/",
        "note": "Ancient cedar forest shrine & iconic 2-page goshuin spread; zero-onsen day trip from Kagoshima APA."
      },
      {
        "id": "guide_kirishima_area",
        "area": "Kagoshima",
        "day": "Kagoshima",
        "location": "Kirishima Nature & Maruo Falls Guide",
        "url": "https://kirishimakankou.com/",
        "note": "Maruo Falls & optional clear-sky Takachiho-gawara volcanic plain trail info."
      },
      {
        "id": "guide_aoshima",
        "area": "Miyazaki",
        "day": "Miyazaki",
        "location": "Aoshima Shrine & Devil's Washboard",
        "url": "https://aoshima-jinja.jp/",
        "note": "Subtropical island shrine ringed by corrugated wave-cut rock formations."
      },
      {
        "id": "guide_udo",
        "area": "Miyazaki",
        "day": "Miyazaki",
        "location": "Udo-Jingu Cliff-Cave Shrine",
        "url": "https://www.udojingu.or.jp/",
        "note": "Vermilion main hall tucked inside a Pacific sea cave; undama clay-ball toss & rabbit kirie goshuin."
      },
      {
        "id": "guide_takachiho",
        "area": "Takachiho",
        "day": "Takachiho",
        "location": "Takachiho Gorge Rowboat Official Booking",
        "url": "https://takachiho-kanko.info/boat/",
        "note": "Book rowboat slot 2 weeks ahead (09:00 JST) for Manai Falls gorge paddling."
      },
      {
        "id": "guide_amano_iwato",
        "area": "Takachiho",
        "day": "Takachiho",
        "location": "Amano Iwato Shrine & Amano Yasukawara",
        "url": "https://amanoiwato-jinja.jp/",
        "note": "Optional taxi extension from Takachiho Gorge if pacing permits before 16:57 bus."
      },
      {
        "id": "guide_yamamizuki",
        "area": "Kurokawa Onsen",
        "day": "Kurokawa Onsen",
        "location": "Yamamizuki Official Site (Kurokawa Onsen)",
        "url": "https://yamamizuki.com/",
        "note": "Booked Type C stream-view room; check bus-stop shuttle reservation & Yuakari lantern map."
      },
      {
        "id": "guide_kurokawa",
        "area": "Kurokawa Onsen",
        "day": "Kurokawa Onsen",
        "location": "Kurokawa Onsen Yuakari Bamboo Lanterns",
        "url": "https://www.kurokawaonsen.or.jp/en/",
        "note": "Winter bamboo-lantern illumination along Tanoharu River (Dec–Mar dusk to 21:30)."
      },
      {
        "id": "guide_aso",
        "area": "Kumamoto",
        "day": "Kumamoto",
        "location": "Mt. Aso Nakadake Crater Live Status",
        "url": "https://www.aso-volcano.jp/eng/",
        "note": "Check real-time volcanic gas / entry restriction status before boarding Aso Kako Line bus."
      },
      {
        "id": "guide_kamishikimi",
        "area": "Kumamoto",
        "day": "Kumamoto",
        "location": "Kamishikimi Kumanoimasu Shrine (Minami-Aso)",
        "url": "https://kumamoto.guide/en/spots/detail/209",
        "note": "Nearly 100 moss-draped stone lanterns & Ugeto-iwa sacred rock arch; Day 12 nature swap."
      },
      {
        "id": "guide_takamori",
        "area": "Kumamoto",
        "day": "Kumamoto",
        "location": "Takamori Town & Minami-Aso Access",
        "url": "https://www.town.kumamoto-takamori.lg.jp/",
        "note": "Takamori Stn bag drop, local taxi & Takamori-go direct bus to KMJ Airport."
      },
      {
        "id": "guide_shizuoka",
        "area": "Shizuoka",
        "day": "Shizuoka",
        "location": "Explore Shizuoka — Mt. Fuji & Fujikawa",
        "url": "https://exploreshizuoka.jp/en/",
        "note": "Clear-sky Mt. Fuji views from EXPASA Fujikawa Starbucks & Miho-no-Matsubara."
      },
      {
        "id": "guide_sakura_jingu",
        "area": "Tokyo",
        "day": "Tokyo",
        "location": "Sakura Jingū Shrine (Setagaya)",
        "url": "https://www.sakura.jingu.net/",
        "note": "Early-blooming Kawazu-zakura ribbons & seasonal pink goshuin in Tokyo."
      },
      {
        "id": "guide_tokyo",
        "area": "Tokyo",
        "day": "Tokyo",
        "location": "GO TOKYO Official Travel Guide",
        "url": "https://www.gotokyo.org/en/",
        "note": "Tokyo gardens, shrines, and late-winter plum/Kawazu-zakura spots."
      }
    ],
    "prep": [
      {
        "id": "prep_miyajidake",
        "title": "[BOOK NOW] Miyajidake 'Hikari no Michi' Paid Seat (Mon Feb 22, ¥6,000)",
        "sub": "IN STOCK NOW on ColorMe Shop. Check-in window 09:30–16:00 JST (waiting room by 16:15, ceremony 16:30). Non-refundable; use Hakata APA address or Amazon Pay on JP checkout form.",
        "url": "https://miyajidake.shop-pro.jp/?pid=194260351"
      },
      {
        "id": "prep_hotels",
        "title": "[BOOK NOW] 7 APA Hotel Stays (14 Nights — Prioritize Miyazaki & Hakata!)",
        "sub": "Miyazaki Feb 26–28 collides with Hawks/Orix/Giants 2nd-team NPB camp closing weekend; Hakata Feb 21–23 hits Emperor's Birthday holiday. Free-cancel day before arrival; avoid APA card maintenance Mon Feb 9 00:00–04:00 SGT (01:00–05:00 JST).",
        "url": "https://www.apahotel.com/hotel/kyushu-okinawa/miyazaki/miyazakieki-tachibanadori/"
      },
      {
        "id": "prep_flights",
        "title": "[BOOK NOW] Domestic Flights: HND→FUK (Feb 21) & KMJ→HND (Mar 3)",
        "sub": "Compare Skymark (~18:55 HND→20:55 FUK, 60m buffer before FUK 22:00 curfew) & ANA (~20:25 KMJ→22:00 HND; last weekday Keikyu+Oedo train departs 23:29 JST) against dynamic JAL Japan Explorer Pass (2×23kg bags).",
        "url": "https://www.skymark.co.jp/en/"
      },
      {
        "id": "prep_kagura",
        "title": "[BOOK NOW / FALLBACK JAN 28] Sun Feb 28 Kagura Liner (Miyazaki → Takachiho, ¥3,500)",
        "sub": "Launched Nov 19, 2026 15:00 JST on Highwaybus.com (08:30→10:55, 36 seats w/ toilet & USB). Check now; if date is gated to 1 mo prior, book Thu Jan 28 07:00–08:00 SGT (08:00–09:00 JST).",
        "url": "https://www.miyakoh.co.jp/news/2026/11/1212-3.html"
      },
      {
        "id": "prep_36p3_cal",
        "title": "Wed Dec 16, 2026 (10:00 SGT / 11:00 JST): Verify '36+3' Feb 26 Calendar",
        "sub": "Official JR Kyushu PDF confirms Feb 25–Mar 29 calendar & Car 3/6 private room lunch plans (solo ¥32,100/¥39,000) release Dec 16 11:00 JST.",
        "url": "https://www.jrkyushu-36plus3.jp/api/uploads/26120201.pdf"
      },
      {
        "id": "prep_oudan",
        "title": "Fri Jan 1 & Sat Jan 2, 2027 (08:00 SGT / 09:00 JST): Book Kyushu Odan Bus (2 Mo Prior!)",
        "sub": "Opens 2 MONTHS prior on J-Bus (発車オーライネット, NOT Highwaybus.com!). Mar 1: 08:35→11:15 (3号); Mar 2: 10:45→11:33 (2号). Use unique password (Oct 15, 2026 breach notice).",
        "url": "https://www.sankobus.jp/bus/kosoku-reserve/"
      },
      {
        "id": "prep_btc",
        "title": "Sat Jan 9, 2027: SQ12 First Class 'Book the Cook' Opens (6 Weeks Prior)",
        "sub": "Pre-order main course via Singapore Airlines Manage Booking (closes 24h prior on Fri Feb 19).",
        "url": "https://www.gotokyo.org/en/"
      },
      {
        "id": "prep_shinkansen",
        "title": "Sat Jan 16 (Pre-App) / Sat Jan 23 (General) 09:00 SGT: Kyushu Shinkansen (Feb 23 Holiday)",
        "sub": "Hakata→Kagoshima-Chuo on Emperor's Birthday. JR Kyushu pre-app (事前申込) opens 1 week early at 10:00 JST; general sale Jan 23 10:00 JST.",
        "url": "https://www.jrkyushu.co.jp/english/railpass/railpass.html"
      },
      {
        "id": "prep_36p3_seat",
        "title": "Tue Jan 19 (Pre-App) / Tue Jan 26 (General) 09:00 SGT: '36+3' Car 5 Green Seat-Only (~¥7,630)",
        "sub": "30 seats (sole seat-only car). Test JR Kyushu Web Member ID early (JP phone/address format); bring exact physical credit card for pickup. Optional: pre-order Friday 'Kareigawa' ekiben.",
        "url": "https://www.jrkyushu-36plus3.jp/"
      },
      {
        "id": "prep_takachiho_bus",
        "title": "Thu Jan 28, 2027 (07:00–08:00 SGT / 08:00–09:00 JST): Book 16:57 Takachiho-go Bus",
        "sub": "Strictly 1 month prior on Highwaybus.com. ONLY afternoon bus from Takachiho BC → Kumamoto Sakuramachi BT (16:57→19:50).",
        "url": "https://www.sankobus.jp/bus/takachiho/"
      },
      {
        "id": "prep_takachiho_boat",
        "title": "Sun Feb 14, 2027 (08:00 SGT / 09:00 JST): Book Takachiho Gorge Rowboat (¥5,100)",
        "sub": "Sun Feb 28 is a Full Advance-Reservation Day (完全予約制日 — ZERO walk-ups!). 3D Secure + 15-min checkout timer on eipro.jp. Dec 1, 2026 cancel fees: 20% at 6d → 100% at 2d (09:00 JST).",
        "url": "https://eipro.jp/takachiho1/terms/view/toppage"
      },
      {
        "id": "prep_yamamizuki",
        "title": "Confirm Yamamizuki Shuttle Pickup/Drop-off (BOOKED Type C, ¥67,650)",
        "sub": "Reserve Kurokawa Bus Stop pickup (10:30–17:00; 08:35 bus arrives 11:15) on Mar 1 & drop-off (09:00–16:00) on Mar 2 for 10:45 Kyushu Odan Bus.",
        "url": "https://www.489pro-x.com/ja/s/yamamizuki/"
      },
      {
        "id": "prep_takkyubin",
        "title": "Sat Feb 27 Night: Ship Main Suitcase Miyazaki APA → Tokyo Nishishinjuku APA (¥2,500)",
        "sub": "Yamato 2-day transit (翌々日): even if dispatched Sun Feb 28, arrives Tue Mar 2 (1 day before Mar 3 check-in). Confirm front-desk cutoff on Feb 26.",
        "url": "https://www.apahotel.com/resort/nishishinjuku-gochome-ekimae-tower/"
      }
    ]
  },
  "dataJa": {
    "days": [
      {
        "day": 1,
        "dow": "土",
        "date": "2027-02-20",
        "region": "東京",
        "routeJp": "Day 1：成田到着（SQ12 1A）→ 水道橋アパ",
        "routeEn": "Narita Arrival & Easy Check-In via Keisei Access Express",
        "stay": 14200,
        "travelBase": 1410,
        "travelActualAdd": 0,
        "fun": 5500,
        "hotel": "アパホテル〈水道橋駅前〉",
        "hotelUrl": "https://www.apahotel.com/hotel/shutoken/tokyo/suidobashi-ekimae/",
        "jrOnly": 0,
        "totalAllLegs": 1410,
        "passCovered": false,
        "legs": [
          "Keisei Access Express Narita T1 → Higashi-Nihombashi → Toei Mita Suidobashi (¥1,410)"
        ],
        "tip": "Cheapest direct rail from NRT (~¥1,410 vs Skyliner/N'EX). Rest early before Day 2 Tokyo + evening FUK flight.",
        "timeSlots": [
          {
            "id": "d1_s1",
            "timeFrom": "17:05",
            "timeTo": "18:15",
            "locFrom": "シンガポール",
            "locTo": "成田空港 第1T",
            "category": "travel",
            "desc": "成田到着（SQ12 ファーストクラス 1A）・入国手続き＆ICカード準備",
            "placeName": "成田国際空港",
            "linkType": "access",
            "linkId": "acc_keisei"
          },
          {
            "id": "d1_s2",
            "timeFrom": "18:30",
            "timeTo": "19:50",
            "locFrom": "成田空港 第1T",
            "locTo": "水道橋駅",
            "category": "travel",
            "desc": "京成アクセス特急 → 東日本橋 → 都営三田線で水道橋へ移動",
            "placeName": "水道橋駅",
            "linkType": "access",
            "linkId": "acc_keisei"
          },
          {
            "id": "d1_s3",
            "timeFrom": "20:00",
            "timeTo": "20:30",
            "locFrom": "水道橋駅",
            "locTo": "アパホテル水道橋駅前",
            "category": "stay",
            "desc": "アパホテル〈水道橋駅前〉チェックイン・荷ほどき",
            "placeName": "アパホテル〈水道橋駅前〉",
            "linkType": "hotel",
            "linkId": "0"
          },
          {
            "id": "d1_s4",
            "timeFrom": "20:35",
            "timeTo": "21:45",
            "locFrom": "水道橋",
            "locTo": "水道橋",
            "category": "meal",
            "desc": "水道橋周辺で軽めの到着ディナー＆翌日の準備",
            "placeName": "水道橋グルメ",
            "linkType": "food"
          }
        ]
      },
      {
        "day": 2,
        "dow": "日",
        "date": "2027-02-21",
        "region": "福岡",
        "routeJp": "Day 2：東京（桜神宮・明治神宮）→ 羽田→福岡 → 博多",
        "routeEn": "Full Tokyo Daytime + Pre-Curfew Skymark Flight to Fukuoka",
        "stay": 12000,
        "travelBase": 14560,
        "travelActualAdd": 0,
        "fun": 9500,
        "hotel": "アパホテル＆リゾート〈博多駅東〉",
        "hotelUrl": "https://www.apahotel.com/resort/hakataeki-higashi/",
        "jrOnly": 400,
        "totalAllLegs": 2060,
        "passCovered": false,
        "legs": [
          "Tokyo local rail (¥1,100)",
          "Keikyu Line → Haneda T1 (¥700)",
          "Skymark HND 18:55 → FUK 20:55 (¥12,500, 20kg bag incl.)",
          "Fukuoka Subway FUK → Hakata (¥260)"
        ],
        "tip": "Skymark 18:55→20:55 leaves a 60-min buffer before FUK's strict 22:00 curfew. Store luggage at Suidobashi APA or Shinagawa locker.",
        "timeSlots": [
          {
            "id": "d2_s1",
            "timeFrom": "09:30",
            "timeTo": "11:45",
            "locFrom": "水道橋",
            "locTo": "桜神宮",
            "category": "sightseeing",
            "desc": "世田谷・桜神宮の早咲き河津桜と季節限定御朱印＆周辺散策",
            "placeName": "桜神宮",
            "linkType": "guide",
            "linkId": "guide_sakura_jingu"
          },
          {
            "id": "d2_s2",
            "timeFrom": "12:00",
            "timeTo": "13:15",
            "locFrom": "桜新町",
            "locTo": "原宿・表参道",
            "category": "meal",
            "desc": "原宿・表参道エリアで東京ランチ",
            "placeName": "原宿・表参道",
            "linkType": "food"
          },
          {
            "id": "d2_s3",
            "timeFrom": "13:30",
            "timeTo": "16:00",
            "locFrom": "原宿",
            "locTo": "明治神宮",
            "category": "sightseeing",
            "desc": "明治神宮の杜・本殿参拝＆御苑散策",
            "placeName": "明治神宮",
            "linkType": "guide"
          },
          {
            "id": "d2_s4",
            "timeFrom": "16:45",
            "timeTo": "20:55",
            "locFrom": "品川・羽田",
            "locTo": "福岡空港（FUK）",
            "category": "travel",
            "desc": "京急線で羽田第1Tへ → スカイマーク HND 18:55 → FUK 20:55 ＋ 地下鉄で博多へ",
            "placeName": "羽田空港・福岡空港",
            "linkType": "access"
          },
          {
            "id": "d2_s5",
            "timeFrom": "21:10",
            "timeTo": "21:35",
            "locFrom": "博多駅",
            "locTo": "アパホテル博多駅東",
            "category": "stay",
            "desc": "アパホテル＆リゾート〈博多駅東〉チェックイン（2泊）",
            "placeName": "アパホテル＆リゾート〈博多駅東〉",
            "linkType": "hotel",
            "linkId": "1"
          },
          {
            "id": "d2_s6",
            "timeFrom": "21:45",
            "timeTo": "22:45",
            "locFrom": "博多",
            "locTo": "博多一双",
            "category": "meal",
            "desc": "深夜の濃厚泡系豚骨「博多一双 博多駅東本店」",
            "placeName": "博多一双 博多駅東本店",
            "linkType": "food"
          }
        ]
      },
      {
        "day": 3,
        "dow": "月",
        "date": "2027-02-22",
        "region": "福岡",
        "routeJp": "Day 3：宮地嶽神社「光の道」（18:09日没・特別席）",
        "routeEn": "NON-NEGOTIABLE 258.3° Dead-Center Sunset (18:09) & Paid Seat",
        "stay": 12000,
        "travelBase": 1240,
        "travelActualAdd": 0,
        "fun": 13500,
        "hotel": "アパホテル＆リゾート〈博多駅東〉",
        "hotelUrl": "https://www.apahotel.com/resort/hakataeki-higashi/",
        "jrOnly": 840,
        "totalAllLegs": 1240,
        "passCovered": false,
        "legs": [
          "JR Kagoshima Line Hakata ↔ Fukuma (¥840 RT)",
          "Nishitetsu Bus Fukuma ↔ Miyajidake (¥400 RT)"
        ],
        "tip": "On-site check-in window is 09:30–16:00 JST at General Info (not a hard 09:30 cutoff); return to waiting room by 16:15 for 16:30 ceremony before 18:09 sunset.",
        "timeSlots": [
          {
            "id": "d3_s1",
            "timeFrom": "08:30",
            "timeTo": "09:30",
            "locFrom": "JR博多駅",
            "locTo": "宮地嶽神社",
            "category": "travel",
            "desc": "JR鹿児島本線 博多→福間 ＋ 西鉄バスで宮地嶽神社へ",
            "placeName": "宮地嶽神社",
            "linkType": "access"
          },
          {
            "id": "d3_s2",
            "timeFrom": "09:30",
            "timeTo": "12:15",
            "locFrom": "宮地嶽神社",
            "locTo": "奥之宮八社",
            "category": "sightseeing",
            "desc": "有料観覧席受付・大注連縄・奥之宮八社めぐり＆金字見開き御朱印",
            "placeName": "宮地嶽神社",
            "linkType": "guide"
          },
          {
            "id": "d3_s3",
            "timeFrom": "12:30",
            "timeTo": "14:00",
            "locFrom": "宮地嶽参道",
            "locTo": "福津海岸",
            "category": "meal",
            "desc": "名物松ヶ枝餅＆福津海岸沿いで海鮮ランチ・休憩",
            "placeName": "福津海岸",
            "linkType": "food"
          },
          {
            "id": "d3_s4",
            "timeFrom": "15:30",
            "timeTo": "18:30",
            "locFrom": "宮地嶽参道",
            "locTo": "宮地嶽神社大階段",
            "category": "sightseeing",
            "desc": "宮地嶽神社「光の道」258.3° 夕日鑑賞（日没18:09）",
            "placeName": "宮地嶽神社 光の道",
            "linkType": "guide"
          },
          {
            "id": "d3_s5",
            "timeFrom": "18:45",
            "timeTo": "19:45",
            "locFrom": "宮地嶽神社",
            "locTo": "JR博多駅",
            "category": "travel",
            "desc": "西鉄バス＆JR福間駅から博多駅へ帰着",
            "placeName": "JR博多駅",
            "linkType": "access"
          },
          {
            "id": "d3_s6",
            "timeFrom": "20:00",
            "timeTo": "21:30",
            "locFrom": "博多",
            "locTo": "博多",
            "category": "meal",
            "desc": "博多もつ鍋・焼き鳥でお祝いディナー",
            "placeName": "博多グルメ",
            "linkType": "food"
          }
        ]
      },
      {
        "day": 4,
        "dow": "火",
        "date": "2027-02-23",
        "region": "鹿児島",
        "routeJp": "Day 4：太宰府天満宮・竈門神社 → 新幹線 → 鹿児島",
        "routeEn": "Emperor's Birthday Holiday: Peak Plum Blossoms & Forest Shrine → South to Kagoshima",
        "stay": 11000,
        "travelBase": 12650,
        "travelActualAdd": 0,
        "fun": 7500,
        "hotel": "アパホテル〈鹿児島中央駅前〉",
        "hotelUrl": "https://www.apahotel.com/hotel/kyushu-okinawa/kagoshima/kagoshimachuo-ekimae/",
        "jrOnly": 11130,
        "totalAllLegs": 12650,
        "passCovered": false,
        "legs": [
          "Nishitetsu Rail/Bus Hakata ↔ Dazaifu + Mahoroba Bus to Kamado Shrine (¥1,520)",
          "Kyushu Shinkansen Sakura Hakata → Kagoshima-Chuo (¥11,130)"
        ],
        "tip": "Leave suitcase at Hakata APA until afternoon. Dazaifu plum trees peak late Feb; Kamado Shrine is 10 min up by Mahoroba bus. Shinkansen pre-app opens Sat Jan 16 09:00 SGT (general Jan 23).",
        "timeSlots": [
          {
            "id": "d4_s1",
            "timeFrom": "08:15",
            "timeTo": "09:00",
            "locFrom": "博多",
            "locTo": "太宰府駅",
            "category": "travel",
            "desc": "博多アパチェックアウト・ロッカー預け＆西鉄電車で太宰府へ",
            "placeName": "太宰府駅",
            "linkType": "access"
          },
          {
            "id": "d4_s2",
            "timeFrom": "09:00",
            "timeTo": "11:00",
            "locFrom": "太宰府駅",
            "locTo": "太宰府天満宮",
            "category": "sightseeing",
            "desc": "太宰府天満宮の飛梅鑑賞＆焼きたて梅ヶ枝餅食べ歩き",
            "placeName": "太宰府天満宮",
            "linkType": "guide"
          },
          {
            "id": "d4_s3",
            "timeFrom": "11:15",
            "timeTo": "12:50",
            "locFrom": "太宰府",
            "locTo": "宝満宮竈門神社",
            "category": "sightseeing",
            "desc": "まほろば号バスで宝満山麓の竈門神社参拝＆森の展望",
            "placeName": "宝満宮竈門神社",
            "linkType": "guide"
          },
          {
            "id": "d4_s4",
            "timeFrom": "13:15",
            "timeTo": "14:20",
            "locFrom": "太宰府・博多",
            "locTo": "博多駅",
            "category": "meal",
            "desc": "博多駅でランチ＆荷物ピックアップ・駅弁調達",
            "placeName": "博多駅",
            "linkType": "food"
          },
          {
            "id": "d4_s5",
            "timeFrom": "14:45",
            "timeTo": "16:25",
            "locFrom": "JR博多駅",
            "locTo": "鹿児島中央駅",
            "category": "travel",
            "desc": "九州新幹線さくら：博多 → 鹿児島中央",
            "placeName": "鹿児島中央駅",
            "linkType": "access"
          },
          {
            "id": "d4_s6",
            "timeFrom": "16:45",
            "timeTo": "17:30",
            "locFrom": "鹿児島中央駅",
            "locTo": "アパホテル鹿児島中央駅前",
            "category": "stay",
            "desc": "アパホテル〈鹿児島中央駅前〉チェックイン（3泊）",
            "placeName": "アパホテル〈鹿児島中央駅前〉",
            "linkType": "hotel",
            "linkId": "2"
          },
          {
            "id": "d4_s7",
            "timeFrom": "18:00",
            "timeTo": "19:45",
            "locFrom": "鹿児島",
            "locTo": "鹿児島",
            "category": "meal",
            "desc": "本場・鹿児島黒豚とんかつディナー",
            "placeName": "鹿児島黒豚とんかつ",
            "linkType": "food"
          }
        ]
      },
      {
        "day": 5,
        "dow": "水",
        "date": "2027-02-24",
        "region": "鹿児島",
        "routeJp": "Day 5：桜島（活火山）＆仙厳園",
        "routeEn": "Volcanic Lava Trails, Yunohira Observatory & Shimadzu Bay Garden",
        "stay": 11000,
        "travelBase": 2100,
        "travelActualAdd": 0,
        "fun": 8500,
        "hotel": "アパホテル〈鹿児島中央駅前〉",
        "hotelUrl": "https://www.apahotel.com/hotel/kyushu-okinawa/kagoshima/kagoshimachuo-ekimae/",
        "jrOnly": 0,
        "totalAllLegs": 2100,
        "passCovered": false,
        "legs": [
          "Sakurajima Ferry RT (¥500)",
          "Sakurajima Island View Bus + Kagoshima City Tram/Bus (¥1,600)"
        ],
        "tip": "Unhurried volcano & garden day. Sengan-en frames Sakurajima directly across Kinko Bay.",
        "timeSlots": [
          {
            "id": "d5_s1",
            "timeFrom": "08:45",
            "timeTo": "09:30",
            "locFrom": "鹿児島中央",
            "locTo": "桜島港",
            "category": "travel",
            "desc": "市電で水族館口へ＆桜島フェリー（15分）で錦江湾横断",
            "placeName": "桜島フェリー",
            "linkType": "access"
          },
          {
            "id": "d5_s2",
            "timeFrom": "09:40",
            "timeTo": "12:45",
            "locFrom": "桜島港",
            "locTo": "湯之平展望所",
            "category": "sightseeing",
            "desc": "サクラジマアイランドビュー周遊：溶岩なぎさ遊歩道・有村溶岩展望所・湯之平展望所",
            "placeName": "桜島 湯之平展望所",
            "linkType": "guide"
          },
          {
            "id": "d5_s3",
            "timeFrom": "13:00",
            "timeTo": "14:15",
            "locFrom": "桜島",
            "locTo": "鹿児島市内",
            "category": "meal",
            "desc": "フェリー帰港＆鹿児島黒豚・地魚ランチ",
            "placeName": "鹿児島ランチ",
            "linkType": "food"
          },
          {
            "id": "d5_s4",
            "timeFrom": "14:30",
            "timeTo": "17:00",
            "locFrom": "鹿児島",
            "locTo": "仙巌園",
            "category": "sightseeing",
            "desc": "島津家別邸・仙巌園＆磯海岸から桜島絶景鑑賞",
            "placeName": "仙巌園",
            "linkType": "guide"
          },
          {
            "id": "d5_s5",
            "timeFrom": "17:30",
            "timeTo": "18:15",
            "locFrom": "鹿児島中央",
            "locTo": "風月堂・アミュプラザ",
            "category": "shopping",
            "desc": "風月堂さつまどりサブレ＆知覧茶お土産購入",
            "placeName": "風月堂 鹿児島中央",
            "linkType": "shopping"
          },
          {
            "id": "d5_s6",
            "timeFrom": "18:30",
            "timeTo": "20:15",
            "locFrom": "鹿児島",
            "locTo": "鹿児島",
            "category": "meal",
            "desc": "黒豚しゃぶしゃぶ＆さつま揚げディナー",
            "placeName": "鹿児島黒豚しゃぶしゃぶ",
            "linkType": "food"
          }
        ]
      },
      {
        "day": 6,
        "dow": "木",
        "date": "2027-02-25",
        "region": "鹿児島",
        "routeJp": "Day 6：国宝 霧島神宮＆丸尾滝（温泉なし日帰り）",
        "routeEn": "National Treasure Cedar Shrine (2-Page Goshuin) — Luggage Stays at APA",
        "stay": 11000,
        "travelBase": 5180,
        "travelActualAdd": 0,
        "fun": 7000,
        "hotel": "アパホテル〈鹿児島中央駅前〉",
        "hotelUrl": "https://www.apahotel.com/hotel/kyushu-okinawa/kagoshima/kagoshimachuo-ekimae/",
        "jrOnly": 4180,
        "totalAllLegs": 5180,
        "passCovered": false,
        "legs": [
          "JR Limited Express Kirishima Kagoshima-Chuo ↔ Kirishima-Jingu (¥4,180 RT)",
          "Kagoshima Kotsu Bus Kirishima-Jingu Stn ↔ Shrine & Maruo Falls (¥1,000)"
        ],
        "tip": "Zero-onsen nature & shrine day trip (skip all Kirishima baths). Optional clear-sky Takachiho-gawara extension only if weather is crisp.",
        "timeSlots": [
          {
            "id": "d6_s1",
            "timeFrom": "08:30",
            "timeTo": "09:45",
            "locFrom": "鹿児島中央",
            "locTo": "霧島神宮",
            "category": "travel",
            "desc": "JR特急きりしま → 霧島神宮駅 ＋ 路線バスで霧島神宮へ",
            "placeName": "霧島神宮駅",
            "linkType": "access"
          },
          {
            "id": "d6_s2",
            "timeFrom": "09:50",
            "timeTo": "12:15",
            "locFrom": "霧島神宮",
            "locTo": "霧島神宮",
            "category": "sightseeing",
            "desc": "国宝・霧島神宮参拝、ご神木鑑賞＆見開き御朱印拝受",
            "placeName": "霧島神宮",
            "linkType": "guide"
          },
          {
            "id": "d6_s3",
            "timeFrom": "12:20",
            "timeTo": "13:15",
            "locFrom": "霧島",
            "locTo": "霧島",
            "category": "meal",
            "desc": "霧島手打ちそば・黒豚ランチ",
            "placeName": "霧島そば",
            "linkType": "food"
          },
          {
            "id": "d6_s4",
            "timeFrom": "13:20",
            "timeTo": "15:40",
            "locFrom": "霧島神宮",
            "locTo": "丸尾滝",
            "category": "sightseeing",
            "desc": "丸尾滝散策（温泉なし自然コース）＆晴天時は高千穂河原へ",
            "placeName": "丸尾滝",
            "linkType": "guide"
          },
          {
            "id": "d6_s5",
            "timeFrom": "16:15",
            "timeTo": "17:45",
            "locFrom": "霧島神宮",
            "locTo": "鹿児島中央",
            "category": "travel",
            "desc": "路線バス＆JR特急きりしまで鹿児島アパへ帰着",
            "placeName": "鹿児島中央駅",
            "linkType": "access"
          },
          {
            "id": "d6_s6",
            "timeFrom": "18:30",
            "timeTo": "20:00",
            "locFrom": "鹿児島中央",
            "locTo": "鹿児島",
            "category": "meal",
            "desc": "鹿児島中央駅周辺で鹿児島ラーメン・郷土居酒屋ディナー",
            "placeName": "鹿児島中央グルメ",
            "linkType": "food"
          }
        ]
      },
      {
        "day": 7,
        "dow": "金",
        "date": "2027-02-26",
        "region": "宮崎",
        "routeJp": "Day 7：JR九州「36ぷらす3」金曜・黒の路 → 宮崎",
        "routeEn": "Flagship Car 5 Green Seat-Only (11:22–15:40) + Osumi-Okawara Stop",
        "stay": 16500,
        "travelBase": 7630,
        "travelActualAdd": 0,
        "fun": 9000,
        "hotel": "アパホテル〈宮崎駅橘通〉",
        "hotelUrl": "https://www.apahotel.com/hotel/kyushu-okinawa/miyazaki/miyazakieki-tachibanadori/",
        "jrOnly": 7630,
        "totalAllLegs": 7630,
        "passCovered": false,
        "legs": [
          "JR Kyushu '36+3' Friday Black Route Car 5 Green Seat-Only (30 seats): 11:22 Kagoshima-Chuo → 15:40 Miyazaki (¥7,630)"
        ],
        "tip": "Car 5 has 30 seats (sole seat-only car). Verify Feb 26 calendar Dec 16 10:00 SGT; pre-app Tue Jan 19 09:00 SGT; general sale Tue Jan 26 09:00 SGT. Optional: pre-order Friday 'Kareigawa' ekiben. Fallback: JR Kirishima.",
        "timeSlots": [
          {
            "id": "d7_s1",
            "timeFrom": "09:30",
            "timeTo": "10:50",
            "locFrom": "アパ鹿児島",
            "locTo": "鹿児島中央駅",
            "category": "stay",
            "desc": "チェックアウト＆駅構内でコーヒー・軽食調達",
            "placeName": "鹿児島中央駅",
            "linkType": "hotel",
            "linkId": "2"
          },
          {
            "id": "d7_s2",
            "timeFrom": "11:22",
            "timeTo": "15:40",
            "locFrom": "鹿児島中央",
            "locTo": "宮崎駅",
            "category": "travel",
            "desc": "JR九州D&S列車「36ぷらす3」金曜・黒の路（5号車グリーン席のみ）乗車",
            "placeName": "JR九州 36ぷらす3",
            "linkType": "access"
          },
          {
            "id": "d7_s3",
            "timeFrom": "15:55",
            "timeTo": "16:45",
            "locFrom": "宮崎駅",
            "locTo": "アパ宮崎駅橘通",
            "category": "stay",
            "desc": "アパホテル〈宮崎駅橘通〉チェックイン（2泊）",
            "placeName": "アパホテル〈宮崎駅橘通〉",
            "linkType": "hotel",
            "linkId": "3"
          },
          {
            "id": "d7_s4",
            "timeFrom": "17:00",
            "timeTo": "17:50",
            "locFrom": "宮崎駅",
            "locTo": "アミュプラザみやざき",
            "category": "shopping",
            "desc": "宮崎マンゴーラングドシャ・日向夏お土産購入",
            "placeName": "宮崎駅",
            "linkType": "shopping"
          },
          {
            "id": "d7_s5",
            "timeFrom": "18:00",
            "timeTo": "20:00",
            "locFrom": "宮崎",
            "locTo": "おぐら本店",
            "category": "meal",
            "desc": "元祖チキン南蛮「味のおぐら本店」ディナー",
            "placeName": "おぐら本店 宮崎",
            "linkType": "food"
          }
        ]
      },
      {
        "day": 8,
        "dow": "土",
        "date": "2027-02-27",
        "region": "宮崎",
        "routeJp": "Day 8：日南海岸（青島神社・鵜戸神宮）＆東京へ荷物発送",
        "routeEn": "Devil's Washboard, Pacific Cliff Cave & Single Suitcase Forward to Tokyo",
        "stay": 16500,
        "travelBase": 4500,
        "travelActualAdd": 0,
        "fun": 8500,
        "hotel": "アパホテル〈宮崎駅橘通〉",
        "hotelUrl": "https://www.apahotel.com/hotel/kyushu-okinawa/miyazaki/miyazakieki-tachibanadori/",
        "jrOnly": 0,
        "totalAllLegs": 4500,
        "passCovered": false,
        "legs": [
          "Digital Visit Miyazaki Bus Pass via my route / Klook / KKday (¥2,000 — saves ¥500 vs paper)",
          "Yamato Takkyubin Suitcase Forward: Miyazaki APA → Tokyo Nishishinjuku APA (¥2,500, 2-day transit)"
        ],
        "tip": "Umisachi Yamasachi is suspended Dec 2026–Spring 2027. Yamato 2-day transit (翌々日) arrives Tokyo by Tue Mar 2 even if dispatched Sun Feb 28.",
        "timeSlots": [
          {
            "id": "d8_s1",
            "timeFrom": "08:30",
            "timeTo": "09:15",
            "locFrom": "宮崎駅",
            "locTo": "青島",
            "category": "travel",
            "desc": "JR日南線・宮崎交通バスで青島海岸へ移動",
            "placeName": "青島駅",
            "linkType": "access"
          },
          {
            "id": "d8_s2",
            "timeFrom": "09:15",
            "timeTo": "11:30",
            "locFrom": "青島",
            "locTo": "青島神社",
            "category": "sightseeing",
            "desc": "亜熱帯植物に囲まれた青島神社＆鬼の洗濯板散策",
            "placeName": "青島神社",
            "linkType": "guide"
          },
          {
            "id": "d8_s3",
            "timeFrom": "11:40",
            "timeTo": "12:30",
            "locFrom": "青島",
            "locTo": "日南海岸",
            "category": "meal",
            "desc": "日南海岸沿いで新鮮カツオ・海鮮丼ランチ",
            "placeName": "青島グルメ",
            "linkType": "food"
          },
          {
            "id": "d8_s4",
            "timeFrom": "12:45",
            "timeTo": "15:45",
            "locFrom": "青島",
            "locTo": "鵜戸神宮",
            "category": "sightseeing",
            "desc": "断崖洞窟の鵜戸神宮・運玉投げ＆うさぎ切り絵御朱印",
            "placeName": "鵜戸神宮",
            "linkType": "guide"
          },
          {
            "id": "d8_s5",
            "timeFrom": "16:00",
            "timeTo": "17:30",
            "locFrom": "鵜戸神宮",
            "locTo": "アパ宮崎駅橘通",
            "category": "stay",
            "desc": "宮崎駅へ帰着＆大型スーツケースをヤマト宅急便で東京西新宿アパへ発送",
            "placeName": "アパホテル〈宮崎駅橘通〉",
            "linkType": "hotel",
            "linkId": "3"
          },
          {
            "id": "d8_s6",
            "timeFrom": "18:30",
            "timeTo": "20:15",
            "locFrom": "宮崎",
            "locTo": "橘通",
            "category": "meal",
            "desc": "宮崎名物・地鶏炭火焼ディナー",
            "placeName": "宮崎地鶏炭火焼",
            "linkType": "food"
          }
        ]
      },
      {
        "day": 9,
        "dow": "日",
        "date": "2027-02-28",
        "region": "高千穂",
        "routeJp": "Day 9：かぐらライナー → 高千穂峡 → たかちほ号 → 熊本",
        "routeEn": "08:30 Express Bus, Manai Falls Rowboat & 16:57 Bus to Kumamoto",
        "stay": 10500,
        "travelBase": 6600,
        "travelActualAdd": 0,
        "fun": 11500,
        "hotel": "アパホテル〈熊本桜町バスターミナル南〉",
        "hotelUrl": "https://www.apahotel.com/hotel/kyushu-okinawa/kumamoto/kumamoto-nichigin/",
        "jrOnly": 0,
        "totalAllLegs": 6600,
        "passCovered": false,
        "legs": [
          "Kagura Liner Miyazaki 08:30 → Takachiho BC 10:55 (¥3,500, 36 seats w/ toilet & USB)",
          "Takachiho local taxi/shuttle (¥500)",
          "Takachiho-go 16:57 → Kumamoto Sakuramachi BT 19:50 (¥2,600, ONLY afternoon bus)"
        ],
        "tip": "Sun Feb 28 is a Full Advance-Reservation Day (完全予約制日 — ZERO walk-ups!). Book boat Sun Feb 14 08:00 SGT on eipro.jp (¥5,100, 3D Secure, 15-min timer, sliding cancel fees 20% at 6d → 100% at 2d).",
        "timeSlots": [
          {
            "id": "d9_s1",
            "timeFrom": "08:30",
            "timeTo": "10:55",
            "locFrom": "宮崎駅",
            "locTo": "高千穂バスセンター",
            "category": "travel",
            "desc": "宮崎アパチェックアウト＆特急バス「かぐらライナー」で高千穂へ",
            "placeName": "高千穂バスセンター",
            "linkType": "access"
          },
          {
            "id": "d9_s2",
            "timeFrom": "11:15",
            "timeTo": "13:30",
            "locFrom": "高千穂",
            "locTo": "高千穂峡",
            "category": "sightseeing",
            "desc": "高千穂峡・真名井の滝貸しボート＆渓谷遊歩道散策",
            "placeName": "高千穂峡",
            "linkType": "guide"
          },
          {
            "id": "d9_s3",
            "timeFrom": "13:35",
            "timeTo": "14:25",
            "locFrom": "高千穂峡",
            "locTo": "高千穂",
            "category": "meal",
            "desc": "高千穂牛または流しそうめんランチ",
            "placeName": "高千穂グルメ",
            "linkType": "food"
          },
          {
            "id": "d9_s4",
            "timeFrom": "14:30",
            "timeTo": "16:30",
            "locFrom": "高千穂",
            "locTo": "高千穂神社",
            "category": "sightseeing",
            "desc": "高千穂神社参拝（希望時はタクシーで天岩戸神社へ）",
            "placeName": "高千穂神社",
            "linkType": "guide"
          },
          {
            "id": "d9_s5",
            "timeFrom": "16:57",
            "timeTo": "19:50",
            "locFrom": "高千穂バスセンター",
            "locTo": "熊本桜町BT",
            "category": "travel",
            "desc": "特急バス「たかちほ号」16:57発 → 熊本桜町バスターミナル 19:50着",
            "placeName": "熊本桜町バスターミナル",
            "linkType": "access"
          },
          {
            "id": "d9_s6",
            "timeFrom": "20:00",
            "timeTo": "21:15",
            "locFrom": "桜町",
            "locTo": "アパ熊本桜町",
            "category": "stay",
            "desc": "アパホテル〈熊本桜町バスターミナル南〉チェックイン＆熊本ラーメン",
            "placeName": "アパホテル〈熊本桜町バスターミナル南〉",
            "linkType": "hotel",
            "linkId": "4"
          }
        ]
      },
      {
        "day": 10,
        "dow": "月",
        "date": "2027-03-01",
        "region": "黒川温泉",
        "routeJp": "Day 10：九州横断バス → 黒川温泉「山みず木」（予約済）＆湯あかり",
        "routeEn": "Trip's Only Onsen Stay: Stream-View Bath, Kaiseki + Basashi & Bamboo Lanterns",
        "stay": 67650,
        "travelBase": 2800,
        "travelActualAdd": 0,
        "fun": 3000,
        "hotel": "黒川温泉 山みず木（タイプC・予約済）",
        "hotelUrl": "https://www.489pro-x.com/ja/s/yamamizuki/",
        "jrOnly": 0,
        "totalAllLegs": 2800,
        "passCovered": false,
        "legs": [
          "Kyushu Odan Bus #3: 08:35 Kumamoto Sakuramachi BT [Stop 6] → 11:15 Kurokawa Onsen (¥2,800, book 2 mo prior Jan 1 on J-Bus)"
        ],
        "tip": "CONFIRMED BOOKING (¥67,650, Type C + basashi). 08:35→11:15 bus fits Yamamizuki pickup (10:30–17:00) cleanly; reserve pickup/drop-off in advance.",
        "timeSlots": [
          {
            "id": "d10_s1",
            "timeFrom": "08:35",
            "timeTo": "11:15",
            "locFrom": "熊本桜町BT",
            "locTo": "黒川温泉",
            "category": "travel",
            "desc": "チェックアウト＆九州横断バス3号（08:35発）で黒川温泉へ",
            "placeName": "黒川温泉バス停",
            "linkType": "access"
          },
          {
            "id": "d10_s2",
            "timeFrom": "11:25",
            "timeTo": "13:00",
            "locFrom": "黒川温泉",
            "locTo": "黒川温泉街",
            "category": "meal",
            "desc": "黒川温泉街で地元そば・カフェランチ＆どら焼き食べ歩き",
            "placeName": "黒川温泉街",
            "linkType": "food"
          },
          {
            "id": "d10_s3",
            "timeFrom": "13:00",
            "timeTo": "14:45",
            "locFrom": "黒川温泉街",
            "locTo": "黒川温泉",
            "category": "sightseeing",
            "desc": "温泉街散策・湯あかり竹灯籠スポット確認＆山みず木送迎ピックアップ",
            "placeName": "黒川温泉",
            "linkType": "guide"
          },
          {
            "id": "d10_s4",
            "timeFrom": "15:00",
            "timeTo": "18:00",
            "locFrom": "黒川温泉",
            "locTo": "山みず木",
            "category": "stay",
            "desc": "15:00 山みず木（タイプC予約済）チェックイン＆渓流沿い露天風呂",
            "placeName": "山みず木（黒川温泉）",
            "linkType": "hotel",
            "linkId": "5"
          },
          {
            "id": "d10_s5",
            "timeFrom": "18:15",
            "timeTo": "21:00",
            "locFrom": "山みず木",
            "locTo": "山みず木",
            "category": "meal",
            "desc": "季節の会席料理＋熊本馬刺しディナー＆夜の湯あかり竹灯籠散策",
            "placeName": "山みず木（黒川温泉）",
            "linkType": "food"
          }
        ]
      },
      {
        "day": 11,
        "dow": "火",
        "date": "2027-03-02",
        "region": "熊本",
        "routeJp": "Day 11：九州横断バス10:45 → 阿蘇山（草千里・火口）→ 熊本",
        "routeEn": "Aso Caldera Plateau, Volcano Museum & Evening Return to Kumamoto APA",
        "stay": 10000,
        "travelBase": 5250,
        "travelActualAdd": 0,
        "fun": 7500,
        "hotel": "アパホテル〈熊本桜町バスターミナル南〉",
        "hotelUrl": "https://www.apahotel.com/hotel/kyushu-okinawa/kumamoto/kumamoto-nichigin/",
        "jrOnly": 1150,
        "totalAllLegs": 5250,
        "passCovered": false,
        "legs": [
          "Kyushu Odan Bus #2: 10:45 Kurokawa → 11:33 Aso Stn (¥1,500, book 2 mo prior Jan 2 on J-Bus)",
          "Sanko Aso Tozan Line RT (¥1,400, non-reserved)",
          "JR Hohi Line / Bus Aso → Kumamoto (¥2,350)"
        ],
        "tip": "ALERT: Mt. Aso is at Volcanic Alert Level 2 (1km crater zone closed since Sept 1, 2026); Sanjo Square, Kusasenri & Volcano Museum remain open. Check aso-volcano.jp morning of Mar 2.",
        "timeSlots": [
          {
            "id": "d11_s1",
            "timeFrom": "08:00",
            "timeTo": "10:15",
            "locFrom": "山みず木",
            "locTo": "黒川温泉バス停",
            "category": "stay",
            "desc": "朝風呂＆旅館の和朝食後、送迎で黒川温泉バス停へ",
            "placeName": "山みず木（黒川温泉）",
            "linkType": "hotel",
            "linkId": "5"
          },
          {
            "id": "d11_s2",
            "timeFrom": "10:45",
            "timeTo": "11:33",
            "locFrom": "黒川温泉",
            "locTo": "JR阿蘇駅",
            "category": "travel",
            "desc": "九州横断バス：黒川温泉（10:45）→ JR阿蘇駅（11:33）",
            "placeName": "JR阿蘇駅",
            "linkType": "access"
          },
          {
            "id": "d11_s3",
            "timeFrom": "11:50",
            "timeTo": "13:00",
            "locFrom": "阿蘇駅",
            "locTo": "草千里ヶ浜",
            "category": "meal",
            "desc": "阿蘇火口線バスで草千里へ＆熊本名物あか牛丼ランチ",
            "placeName": "草千里ヶ浜",
            "linkType": "food"
          },
          {
            "id": "d11_s4",
            "timeFrom": "13:00",
            "timeTo": "16:00",
            "locFrom": "草千里",
            "locTo": "阿蘇中岳火口",
            "category": "sightseeing",
            "desc": "草千里ヶ浜・阿蘇火山博物館＆中岳火口見学（噴火警戒レベル2確認）",
            "placeName": "阿蘇中岳火口",
            "linkType": "guide"
          },
          {
            "id": "d11_s5",
            "timeFrom": "16:30",
            "timeTo": "18:30",
            "locFrom": "JR阿蘇駅",
            "locTo": "熊本桜町",
            "category": "travel",
            "desc": "JR豊肥本線・産交バスで熊本市街へ帰着",
            "placeName": "熊本桜町",
            "linkType": "access"
          },
          {
            "id": "d11_s6",
            "timeFrom": "18:45",
            "timeTo": "20:30",
            "locFrom": "桜町",
            "locTo": "アパ熊本桜町",
            "category": "stay",
            "desc": "アパホテル〈熊本桜町バスターミナル南〉チェックイン＆熊本ディナー",
            "placeName": "アパホテル〈熊本桜町バスターミナル南〉",
            "linkType": "hotel",
            "linkId": "6"
          }
        ]
      },
      {
        "day": 12,
        "dow": "水",
        "date": "2027-03-03",
        "region": "東京",
        "routeJp": "Day 12：上色見熊野座神社 → たかもり号 → 熊本→羽田 → 西新宿",
        "routeEn": "Minami-Aso Mossy Lantern Shrine & Evening Flight to Tokyo",
        "stay": 16700,
        "travelBase": 20520,
        "travelActualAdd": 0,
        "fun": 7000,
        "hotel": "アパホテル＆リゾート〈西新宿五丁目駅タワー〉",
        "hotelUrl": "https://www.apahotel.com/resort/nishishinjuku-gochome-ekimae-tower/",
        "jrOnly": 760,
        "totalAllLegs": 5520,
        "passCovered": false,
        "legs": [
          "JR Hohi Line Kumamoto → Tateno (¥760)",
          "Minamiaso Railway Tateno → Takamori (¥550, post-Oct 2026 fare)",
          "Takamori Stn ↔ Kamishikimi Shrine Taxi RT (¥2,000; 14:08 Town Bus loops via Kyukamura)",
          "Sanko Takamori-go Bus 15:00 Takamori Stn → 16:03 KMJ Airport (¥1,500, non-reserved, LAST of 3/day)",
          "ANA Super Value KMJ ~20:25 → HND ~22:00 (¥15,000, 20kg bag)",
          "Keikyu + Toei Oedo HND → Nishishinjuku-gochome (¥710; last weekday train 23:29 JST → 00:38)"
        ],
        "tip": "15:00 Takamori-go (→16:03 KMJ) is the LAST non-reserved airport bus (sole bus backup: reserved 18:16 Takachiho-go → 19:05 KMJ). Take a ~¥1,000 taxi back from Kamishikimi Shrine so you don't cut it tight.",
        "timeSlots": [
          {
            "id": "d12_s1",
            "timeFrom": "08:30",
            "timeTo": "10:30",
            "locFrom": "熊本",
            "locTo": "高森駅",
            "category": "travel",
            "desc": "チェックアウト＆JR豊肥線→立野→南阿蘇鉄道トロッコ区間→高森駅",
            "placeName": "高森駅",
            "linkType": "access"
          },
          {
            "id": "d12_s2",
            "timeFrom": "10:45",
            "timeTo": "13:15",
            "locFrom": "高森駅",
            "locTo": "上色見熊野座神社",
            "category": "sightseeing",
            "desc": "苔むす灯籠参道の上色見熊野座神社＆穿戸岩（うげといわ）参拝",
            "placeName": "上色見熊野座神社",
            "linkType": "guide"
          },
          {
            "id": "d12_s3",
            "timeFrom": "13:20",
            "timeTo": "14:40",
            "locFrom": "高森",
            "locTo": "高森",
            "category": "meal",
            "desc": "南阿蘇名物・囲炉裏炭火焼「高森田楽」ランチ",
            "placeName": "高森田楽",
            "linkType": "food"
          },
          {
            "id": "d12_s4",
            "timeFrom": "15:00",
            "timeTo": "16:03",
            "locFrom": "高森",
            "locTo": "阿蘇くまもと空港",
            "category": "travel",
            "desc": "産交直行バス「たかもり号」（15:00最終便）→ 阿蘇くまもと空港（KMJ）",
            "placeName": "阿蘇くまもと空港",
            "linkType": "access"
          },
          {
            "id": "d12_s5",
            "timeFrom": "17:30",
            "timeTo": "23:10",
            "locFrom": "熊本空港",
            "locTo": "西新宿",
            "category": "travel",
            "desc": "空港ディナー後、ANA KMJ 20:25 → HND 22:00 ＋ 京急・大江戸線で西新宿へ",
            "placeName": "羽田空港・西新宿",
            "linkType": "access"
          },
          {
            "id": "d12_s6",
            "timeFrom": "23:15",
            "timeTo": "23:45",
            "locFrom": "西新宿",
            "locTo": "アパ西新宿五丁目",
            "category": "stay",
            "desc": "アパホテル＆リゾート〈西新宿五丁目駅タワー〉チェックイン（4泊）・宅急便受取",
            "placeName": "アパホテル＆リゾート〈西新宿五丁目駅タワー〉",
            "linkType": "hotel",
            "linkId": "7"
          }
        ]
      },
      {
        "day": 13,
        "dow": "木",
        "date": "2027-03-04",
        "region": "東京",
        "routeJp": "Day 13：東京フリー①（新宿御苑・根津神社・梅巡り）",
        "routeEn": "Shinjuku Gyoen, Koishikawa Korakuen & Weather-Swappable Fuji Slot",
        "stay": 16700,
        "travelBase": 1200,
        "travelActualAdd": 0,
        "fun": 9500,
        "hotel": "アパホテル＆リゾート〈西新宿五丁目駅タワー〉",
        "hotelUrl": "https://www.apahotel.com/resort/nishishinjuku-gochome-ekimae-tower/",
        "jrOnly": 600,
        "totalAllLegs": 1200,
        "passCovered": false,
        "legs": [
          "Tokyo Metro / Toei / JR local transit (¥1,200)"
        ],
        "tip": "Swap with Day 14 if Mar 4 has the clearest Mt. Fuji visibility forecast.",
        "timeSlots": [
          {
            "id": "d13_s1",
            "timeFrom": "09:30",
            "timeTo": "12:30",
            "locFrom": "西新宿",
            "locTo": "新宿御苑",
            "category": "sightseeing",
            "desc": "新宿御苑の梅林・日本庭園をゆったり散策",
            "placeName": "新宿御苑",
            "linkType": "guide"
          },
          {
            "id": "d13_s2",
            "timeFrom": "12:45",
            "timeTo": "13:50",
            "locFrom": "新宿",
            "locTo": "新宿・四谷",
            "category": "meal",
            "desc": "新宿・四谷エリアで東京ランチ",
            "placeName": "新宿ランチ",
            "linkType": "food"
          },
          {
            "id": "d13_s3",
            "timeFrom": "14:15",
            "timeTo": "16:45",
            "locFrom": "新宿",
            "locTo": "根津神社・谷中銀座",
            "category": "sightseeing",
            "desc": "根津神社の千本鳥居＆下町レトロな谷中銀座散策",
            "placeName": "根津神社",
            "linkType": "guide"
          },
          {
            "id": "d13_s4",
            "timeFrom": "17:00",
            "timeTo": "18:30",
            "locFrom": "谷中・上野",
            "locTo": "新宿",
            "category": "shopping",
            "desc": "カフェ休憩＆雑貨・和菓子ショッピング",
            "placeName": "谷中銀座",
            "linkType": "shopping"
          },
          {
            "id": "d13_s5",
            "timeFrom": "19:00",
            "timeTo": "20:45",
            "locFrom": "新宿",
            "locTo": "西新宿",
            "category": "meal",
            "desc": "西新宿で寿司または居酒屋ディナー",
            "placeName": "西新宿グルメ",
            "linkType": "food"
          }
        ]
      },
      {
        "day": 14,
        "dow": "金",
        "date": "2027-03-05",
        "region": "静岡",
        "routeJp": "Day 14：富士山・EXPASA富士川スタバ日帰り（天候入替可）",
        "routeEn": "Clear-Sky Mt. Fuji Views from EXPASA Fujikawa Starbucks & Shizuoka Coast",
        "stay": 16700,
        "travelBase": 11550,
        "travelActualAdd": 0,
        "fun": 9500,
        "hotel": "アパホテル＆リゾート〈西新宿五丁目駅タワー〉",
        "hotelUrl": "https://www.apahotel.com/resort/nishishinjuku-gochome-ekimae-tower/",
        "jrOnly": 5540,
        "totalAllLegs": 11550,
        "passCovered": false,
        "legs": [
          "JR Tokaido / Kodama Tokyo ↔ Shin-Fuji / Fujikawa RT (¥10,350)",
          "Local Fujikawa bus/taxi (¥1,200)"
        ],
        "tip": "Check Fuji live cams the night before; swap freely with Day 13 or Day 15 for crystal-clear blue skies.",
        "timeSlots": [
          {
            "id": "d14_s1",
            "timeFrom": "08:00",
            "timeTo": "10:15",
            "locFrom": "東京駅",
            "locTo": "富士川・新富士",
            "category": "travel",
            "desc": "JR東海道線・こだま新幹線で富士川へ（晴天振替OKの富士山日帰り）",
            "placeName": "JR富士川駅",
            "linkType": "access"
          },
          {
            "id": "d14_s2",
            "timeFrom": "10:25",
            "timeTo": "11:45",
            "locFrom": "富士川駅",
            "locTo": "EXPASA富士川",
            "category": "meal",
            "desc": "EXPASA富士川スタバの富士山絶景テラスでモーニングコーヒー",
            "placeName": "スターバックス EXPASA富士川",
            "linkType": "food"
          },
          {
            "id": "d14_s3",
            "timeFrom": "12:15",
            "timeTo": "14:30",
            "locFrom": "富士川",
            "locTo": "三保松原",
            "category": "sightseeing",
            "desc": "世界遺産・三保松原の松並木と海越しの富士山絶景",
            "placeName": "三保松原",
            "linkType": "guide"
          },
          {
            "id": "d14_s4",
            "timeFrom": "14:40",
            "timeTo": "16:00",
            "locFrom": "清水・静岡",
            "locTo": "静岡駅",
            "category": "meal",
            "desc": "静岡海鮮丼または黒はんぺん・静岡おでんランチ",
            "placeName": "静岡駅グルメ",
            "linkType": "food"
          },
          {
            "id": "d14_s5",
            "timeFrom": "16:30",
            "timeTo": "18:45",
            "locFrom": "静岡",
            "locTo": "西新宿",
            "category": "travel",
            "desc": "新幹線・JRで東京西新宿アパへ帰着",
            "placeName": "アパホテル＆リゾート〈西新宿五丁目駅タワー〉",
            "linkType": "access"
          },
          {
            "id": "d14_s6",
            "timeFrom": "19:15",
            "timeTo": "20:45",
            "locFrom": "西新宿",
            "locTo": "新宿",
            "category": "meal",
            "desc": "富士山日帰り後の新宿ディナー",
            "placeName": "新宿グルメ",
            "linkType": "food"
          }
        ]
      },
      {
        "day": 15,
        "dow": "土",
        "date": "2027-03-06",
        "region": "東京",
        "routeJp": "Day 15：東京フリー③（庭園散策・お土産・送別ディナー）",
        "routeEn": "Rikugien / Hamarikyu Gardens, Packing & Final Tokyo Evening",
        "stay": 16700,
        "travelBase": 1200,
        "travelActualAdd": 0,
        "fun": 11900,
        "hotel": "アパホテル＆リゾート〈西新宿五丁目駅タワー〉",
        "hotelUrl": "https://www.apahotel.com/resort/nishishinjuku-gochome-ekimae-tower/",
        "jrOnly": 600,
        "totalAllLegs": 1200,
        "passCovered": false,
        "legs": [
          "Tokyo Metro / JR local transit (¥1,200)"
        ],
        "tip": "Final souvenir run and packing before Sunday Mar 7 departure.",
        "timeSlots": [
          {
            "id": "d15_s1",
            "timeFrom": "10:00",
            "timeTo": "12:15",
            "locFrom": "西新宿",
            "locTo": "浜離宮恩賜庭園",
            "category": "sightseeing",
            "desc": "浜離宮恩賜庭園＆中島の御茶屋で抹茶休憩",
            "placeName": "浜離宮恩賜庭園",
            "linkType": "guide"
          },
          {
            "id": "d15_s2",
            "timeFrom": "12:30",
            "timeTo": "13:45",
            "locFrom": "汐留・銀座",
            "locTo": "銀座",
            "category": "meal",
            "desc": "銀座・築地で寿司または天ぷらランチ",
            "placeName": "銀座ランチ",
            "linkType": "food"
          },
          {
            "id": "d15_s3",
            "timeFrom": "14:00",
            "timeTo": "16:00",
            "locFrom": "銀座",
            "locTo": "六義園",
            "category": "sightseeing",
            "desc": "六義園または皇居東御苑で午後の庭園散策",
            "placeName": "六義園",
            "linkType": "guide"
          },
          {
            "id": "d15_s4",
            "timeFrom": "16:15",
            "timeTo": "17:45",
            "locFrom": "銀座・新宿",
            "locTo": "新宿",
            "category": "shopping",
            "desc": "最終お土産＆免税ショッピング（抹茶・お菓子・コスメ）",
            "placeName": "新宿ショッピング",
            "linkType": "shopping"
          },
          {
            "id": "d15_s5",
            "timeFrom": "18:15",
            "timeTo": "20:30",
            "locFrom": "新宿・銀座",
            "locTo": "東京",
            "category": "meal",
            "desc": "旅の締めくくり東京フェアウェルディナー",
            "placeName": "東京ディナー",
            "linkType": "food"
          }
        ]
      },
      {
        "day": 16,
        "dow": "日",
        "date": "2027-03-07",
        "region": "東京",
        "routeJp": "Day 16：東京出発（成田／羽田）→ シンガポール帰国",
        "routeEn": "Cheapest Rail Transfer to Airport & Homebound Flight",
        "stay": 0,
        "travelBase": 2210,
        "travelActualAdd": 0,
        "fun": 6000,
        "hotel": "帰国日（宿泊なし）",
        "hotelUrl": "",
        "jrOnly": 0,
        "totalAllLegs": 2210,
        "passCovered": false,
        "legs": [
          "Toei Oedo + Keisei Access Express → Narita Airport (¥2,210)"
        ],
        "tip": "RAIL PASS VERDICT: Point-to-point (selectedPassId: none) saves ¥3,450–¥7,520 vs JR Kyushu 3d/5d/7d passes. Fun budget includes ¥3,000 International Tourist Tax. All-in Grand Total: ¥507,050 (S$4,067.46 @ 124.66).",
        "timeSlots": [
          {
            "id": "d16_s1",
            "timeFrom": "09:15",
            "timeTo": "10:15",
            "locFrom": "アパ西新宿五丁目",
            "locTo": "西新宿",
            "category": "stay",
            "desc": "荷造り＆アパホテル＆リゾート〈西新宿五丁目駅タワー〉チェックアウト",
            "placeName": "アパホテル＆リゾート〈西新宿五丁目駅タワー〉",
            "linkType": "hotel",
            "linkId": "7"
          },
          {
            "id": "d16_s2",
            "timeFrom": "10:30",
            "timeTo": "12:15",
            "locFrom": "西新宿",
            "locTo": "成田空港（NRT）",
            "category": "travel",
            "desc": "都営大江戸線・京成アクセス特急（またはN-EX）で成田空港へ移動",
            "placeName": "成田国際空港",
            "linkType": "access",
            "linkId": "acc_keisei"
          },
          {
            "id": "d16_s3",
            "timeFrom": "12:30",
            "timeTo": "13:45",
            "locFrom": "成田空港",
            "locTo": "成田免税店",
            "category": "shopping",
            "desc": "チェックイン・免税お土産購入＆ラウンジで出発前休憩",
            "placeName": "成田空港免税店",
            "linkType": "shopping"
          },
          {
            "id": "d16_s4",
            "timeFrom": "14:00",
            "timeTo": "15:30",
            "locFrom": "成田空港",
            "locTo": "シンガポール",
            "category": "travel",
            "desc": "東京 → シンガポール帰国便搭乗",
            "placeName": "成田国際空港",
            "linkType": "access"
          }
        ]
      }
    ],
    "hotelMeta": {
      "アパホテル〈水道橋駅前〉": {
        "url": "https://www.apahotel.com/hotel/shutoken/tokyo/suidobashi-ekimae/",
        "access": "東京駅周辺",
        "highlights": "JR水道橋駅・都営三田線徒歩2分。成田空港から京成アクセス特急でスムーズ。"
      },
      "アパホテル＆リゾート〈博多駅東〉": {
        "url": "https://www.apahotel.com/resort/hakataeki-higashi/",
        "access": "福岡駅周辺",
        "highlights": "博多駅筑紫口徒歩2分。福岡市宿泊税込。"
      },
      "アパホテル〈鹿児島中央駅前〉": {
        "url": "https://www.apahotel.com/hotel/kyushu-okinawa/kagoshima/kagoshimachuo-ekimae/",
        "access": "鹿児島駅周辺",
        "highlights": "鹿児島中央駅すぐの3連泊拠点。Day 6 霧島神宮日帰り中も荷物を預け可能。"
      },
      "アパホテル〈宮崎駅橘通〉": {
        "url": "https://www.apahotel.com/hotel/kyushu-okinawa/miyazaki/miyazakieki-tachibanadori/",
        "access": "宮崎駅周辺",
        "highlights": "2月下旬プロ野球春季キャンプ期レート。2/27夜に東京アパへスーツケース発送。"
      },
      "アパホテル〈熊本桜町バスターミナル南〉": {
        "url": "https://www.apahotel.com/hotel/kyushu-okinawa/kumamoto/kumamoto-nichigin/",
        "access": "熊本駅周辺",
        "highlights": "阿蘇観光後の1泊拠点。翌朝JR豊肥本線で上色見熊野座神社へ。"
      },
      "黒川温泉 山みず木（タイプc・予約済）": {
        "url": "https://www.489pro-x.com/ja/s/yamamizuki/",
        "access": "黒川温泉駅周辺",
        "highlights": "予約確定：渓流沿い半露天付タイプC・標準プラン＋馬刺し追加（¥67,650）。旅唯一の温泉宿。黒川バス停送迎（迎え10:30–17:00／送り09:00–16:00）を事前予約。"
      },
      "アパホテル＆リゾート〈西新宿五丁目駅タワー〉": {
        "url": "https://www.apahotel.com/resort/nishishinjuku-gochome-ekimae-tower/",
        "access": "東京駅周辺",
        "highlights": "都営大江戸線西新宿五丁目駅徒歩1分。東京都宿泊税込。宮崎発の宅急便受取先。"
      }
    },
    "stayBookingRefs": {},
    "food": [
      {
        "id": "food_hakata_issou",
        "region": "福岡",
        "dish": "泡系豚骨ラーメン（豚骨カプチーノ）",
        "place": "博多一双 博多駅東本店",
        "url": "https://www.hakata-issou.com/",
        "tabelogScore": "★3.74",
        "tabelogUrl": "https://tabelog.com/fukuoka/A4001/A400101/40032701/",
        "transitLevel": "easy",
        "transitText": "🟢 博多アパから徒歩3分",
        "sourceTag": "九州厳選",
        "note": "泡系豚骨ラーメン（豚骨カプチーノ）",
        "tried": false
      },
      {
        "id": "food_dazaifu_umegae",
        "region": "福岡",
        "dish": "焼きたて梅ヶ枝餅＆抹茶セット",
        "place": "かさの家（太宰府天満宮参道）",
        "url": "https://www.dazaifutenmangu.or.jp/",
        "tabelogScore": "★3.65",
        "tabelogUrl": "https://tabelog.com/fukuoka/A4003/A400301/40000180/",
        "transitLevel": "easy",
        "transitText": "🟢 太宰府駅から徒歩2分",
        "sourceTag": "九州厳選",
        "note": "焼きたて梅ヶ枝餅＆抹茶セット",
        "tried": false
      },
      {
        "id": "food_kagoshima_kurobuta",
        "region": "鹿児島",
        "dish": "鹿児島黒豚ロースかつ定食",
        "place": "黒かつ亭 中央駅本店",
        "url": "https://www.senganen.jp/",
        "tabelogScore": "★3.71",
        "tabelogUrl": "https://tabelog.com/kagoshima/A4601/A460101/46000438/",
        "transitLevel": "easy",
        "transitText": "🟢 鹿児島中央駅から徒歩5分",
        "sourceTag": "九州厳選",
        "note": "鹿児島黒豚ロースかつ定食",
        "tried": false
      },
      {
        "id": "food_miyazaki_nanban",
        "region": "宮崎",
        "dish": "元祖チキン南蛮",
        "place": "おぐら 本店（宮崎橘通）",
        "url": "https://www.miyakoh.co.jp/",
        "tabelogScore": "★3.62",
        "tabelogUrl": "https://tabelog.com/miyazaki/A4501/A450101/45000012/",
        "transitLevel": "easy",
        "transitText": "🟢 宮崎アパから徒歩10分",
        "sourceTag": "九州厳選",
        "note": "元祖チキン南蛮",
        "tried": false
      },
      {
        "id": "food_takachiho_beef",
        "region": "高千穂",
        "dish": "A5高千穂牛焼肉ランチ",
        "place": "高千穂牛レストラン 和（なごみ）",
        "url": "https://takachiho-kanko.info/boat/",
        "tabelogScore": "★3.58",
        "tabelogUrl": "https://tabelog.com/miyazaki/A4505/A450502/45001122/",
        "transitLevel": "bus",
        "transitText": "🟡 高千穂バスセンターから徒歩5分",
        "sourceTag": "九州厳選",
        "note": "A5高千穂牛焼肉ランチ",
        "tried": false
      },
      {
        "id": "food_yamamizuki_kaiseki",
        "region": "黒川温泉",
        "dish": "季節の会席料理＆熊本馬刺し",
        "place": "山みず木 食事処（標準＋馬刺し）",
        "url": "https://yamamizuki.com/",
        "tabelogScore": "★3.68",
        "tabelogUrl": "https://tabelog.com/kumamoto/A4302/A430203/43004925/",
        "transitLevel": "easy",
        "transitText": "🟢 山みず木館内",
        "sourceTag": "九州厳選",
        "note": "季節の会席料理＆熊本馬刺し",
        "tried": false
      },
      {
        "id": "food_aso_akaushi",
        "region": "熊本",
        "dish": "阿蘇あか牛丼",
        "place": "いまきん食堂／阿蘇駅あか牛丼",
        "url": "https://www.aso-volcano.jp/",
        "tabelogScore": "★3.70",
        "tabelogUrl": "https://tabelog.com/kumamoto/A4302/A430201/43000237/",
        "transitLevel": "easy",
        "transitText": "🟢 阿蘇駅・内牧エリア",
        "sourceTag": "九州厳選",
        "note": "阿蘇あか牛丼",
        "tried": false
      },
      {
        "id": "food_tokyo_ramen",
        "region": "東京",
        "dish": "淡麗醤油ラーメン・居酒屋グルメ",
        "place": "新宿・水道橋エリア名店",
        "url": "https://www.gotokyo.org/jp/",
        "tabelogScore": "★3.72",
        "tabelogUrl": "https://tabelog.com/tokyo/A1304/A130401/13000795/",
        "transitLevel": "easy",
        "transitText": "🟢 東京アパ各拠点から徒歩圏",
        "sourceTag": "九州厳選",
        "note": "淡麗醤油ラーメン・居酒屋グルメ",
        "tried": false
      }
    ],
    "access": [
      {
        "id": "acc_keisei",
        "area": "東京",
        "day": "鉄道",
        "place": "京成アクセス特急（成田空港 ↔ 都内）",
        "url": "https://www.keisei.co.jp/",
        "note": "成田空港第1ターミナルから水道橋・西新宿方面へ最安直通（約¥1,410）。"
      },
      {
        "id": "acc_skymark",
        "area": "福岡",
        "day": "国内線",
        "place": "スカイマーク（羽田 → 福岡）",
        "url": "https://www.skymark.co.jp/en/",
        "note": "羽田18:55発→福岡20:55着（約¥12,500・20kg受託込・22:00門限まで60分余裕）。"
      },
      {
        "id": "acc_fuk_subway",
        "area": "福岡",
        "day": "地下鉄",
        "place": "福岡市地下鉄 空港線（福岡空港 ↔ 博多）",
        "url": "https://subway.city.fukuoka.lg.jp/",
        "note": "福岡空港駅から博多駅までわずか5分（¥260）。"
      },
      {
        "id": "acc_nishitetsu",
        "area": "福岡",
        "day": "鉄道・バス",
        "place": "西鉄電車・バス（宮地嶽・太宰府）",
        "url": "https://www.nishitetsu.jp/en/",
        "note": "福間駅↔宮地嶽神社バス、天神↔太宰府駅＆まほろば号（竈門神社）。"
      },
      {
        "id": "acc_kagoshima_kotsu",
        "area": "鹿児島",
        "day": "フェリー・バス",
        "place": "桜島フェリー＆鹿児島市電・アイランドビュー",
        "url": "https://www.kotsu-city-kagoshima.jp/",
        "note": "桜島フェリー（15分・片道¥250）＆桜島周遊バス。"
      },
      {
        "id": "acc_jr36p3",
        "area": "宮崎",
        "day": "D&S列車",
        "place": "JR九州「36ぷらす3」金曜・黒の路",
        "url": "https://www.jrkyushu-36plus3.jp/api/uploads/26120201.pdf",
        "note": "鹿児島中央11:22発→大隅大川原→宮崎15:40着。5号車グリーン席（30席・約¥7,630）。12/16 11:00運行確認・1/19事前申込・1/26 10:00一般発売。"
      },
      {
        "id": "acc_jr_pass",
        "area": "九州",
        "day": "参考",
        "place": "JR九州レールパス公式案内",
        "url": "https://www.jrkyushu.co.jp/english/railpass/railpass.html",
        "note": "本ルートは都度購入が全九州パスより¥3,450〜¥7,520お得（selectedPassId: none）。"
      },
      {
        "id": "acc_miyakoh",
        "area": "宮崎",
        "day": "バス",
        "place": "宮崎交通（日南海岸・かぐらライナー）",
        "url": "https://www.miyakoh.co.jp/news/2026/11/1212-3.html",
        "note": "デジタルVISIT MIYAZAKI PASS（¥2,000）＆日曜08:30かぐらライナー（¥3,500・36席・11/19発売開始）。"
      },
      {
        "id": "acc_takachiho_bus",
        "area": "高千穂",
        "day": "高速バス",
        "place": "九州産交バス「たかちほ号」（高千穂 → 熊本）",
        "url": "https://www.sankobus.jp/bus/takachiho/",
        "note": "高千穂BC 16:57発→熊本桜町BT 19:50着（午後最終便・1ヶ月前1/28ハイウェイバスドットコム発売）。"
      },
      {
        "id": "acc_oudan_bus",
        "area": "黒川温泉",
        "day": "高速バス",
        "place": "九州産交バス「九州横断バス」（熊本 ↔ 黒川 ↔ 阿蘇）",
        "url": "https://www.sankobus.jp/bus/kosoku-reserve/",
        "note": "2ヶ月前より発車オーライネットで予約（1/1・1/2発売）。Day 10 08:35→11:15（¥2,800）、Day 11 10:45→11:33（¥1,500）。"
      },
      {
        "id": "acc_aso_bus",
        "area": "熊本",
        "day": "路線バス",
        "place": "産交バス 阿蘇登山線（阿蘇駅 ↔ 阿蘇山上）",
        "url": "https://www.sankobus.jp/bus/asosen/",
        "note": "予約不要（9〜10本/日）。2026/9/1より噴火警戒レベル2（火口1km規制中、山上広場・草千里は可）。"
      },
      {
        "id": "acc_minamiaso",
        "area": "熊本",
        "day": "ローカル線",
        "place": "南阿蘇鉄道（立野 ↔ 高森）",
        "url": "https://www.mt-torokko.com/",
        "note": "立野→高森（2026/10/1改定運賃¥550）。3/13ダイヤ改正前の冬ダイヤで通常運行。"
      },
      {
        "id": "acc_takamori_bus",
        "area": "熊本",
        "day": "空港バス",
        "place": "産交バス「たかもり号」（高森 → 阿蘇くまもと空港）",
        "url": "https://www.sankobus.jp/bus/takamori/",
        "note": "予約不要・先着順。高森駅発15:00→空港16:03が最終（¥1,500）。代替は要予約18:16たかちほ号→19:05着。"
      },
      {
        "id": "acc_ana_kmj",
        "area": "東京",
        "day": "国内線・鉄道",
        "place": "ANAスーパーバリュー（熊本→羽田）＆京急線",
        "url": "https://www.ana.co.jp/en/jp/",
        "note": "熊本20:25発→羽田22:00着（約¥15,000・20kg込）。羽田→西新宿五丁目平日終電は23:29発（00:38着・¥710）。"
      },
      {
        "id": "acc_jr_central",
        "area": "静岡",
        "day": "鉄道",
        "place": "JR東海（東京 ↔ 新富士・富士川）",
        "url": "https://jr-central.co.jp/",
        "note": "天候入替可能なDay 14 富士山・EXPASA富士川スタバ日帰りルート。"
      }
    ],
    "guides": [
      {
        "id": "guide_miyajidake",
        "area": "福岡",
        "day": "福岡",
        "location": "宮地嶽神社「光の道」公式案内",
        "url": "https://www.miyajidake.or.jp/",
        "note": "2/22 18:09日没・09:30特別席受付・光の道御朱印帳の公式案内。"
      },
      {
        "id": "guide_dazaifu",
        "area": "福岡",
        "day": "福岡",
        "location": "太宰府天満宮（梅の見頃）",
        "url": "https://www.dazaifutenmangu.or.jp/",
        "note": "約6,000本の梅が咲く2月下旬の名所。竈門神社とセットで参拝。"
      },
      {
        "id": "guide_kamado",
        "area": "福岡",
        "day": "福岡",
        "location": "宝満宮 竈門神社",
        "url": "https://kamadojinja.or.jp/",
        "note": "宝満山麓の森に佇む神社。太宰府駅からまほろば号で10分。"
      },
      {
        "id": "guide_senganen",
        "area": "鹿児島",
        "day": "鹿児島",
        "location": "仙厳園＆桜島ビュー",
        "url": "https://www.senganen.jp/",
        "note": "錦江湾越しに桜島を借景とする島津家別邸。"
      },
      {
        "id": "guide_kirishima",
        "area": "鹿児島",
        "day": "鹿児島",
        "location": "国宝 霧島神宮",
        "url": "https://kirishimajingu.or.jp/",
        "note": "老杉の森に包まれた国宝社殿と見開き御朱印。鹿児島アパから日帰り。"
      },
      {
        "id": "guide_kirishima_area",
        "area": "鹿児島",
        "day": "鹿児島",
        "location": "霧島観光協会（丸尾滝・高千穂河原）",
        "url": "https://kirishimakankou.com/",
        "note": "丸尾滝および晴天時の高千穂河原ハイク情報。"
      },
      {
        "id": "guide_aoshima",
        "area": "宮崎",
        "day": "宮崎",
        "location": "青島神社＆鬼の洗濯板",
        "url": "https://aoshima-jinja.jp/",
        "note": "亜熱帯植物と奇岩「鬼の洗濯板」に囲まれた海辺の神社。"
      },
      {
        "id": "guide_udo",
        "area": "宮崎",
        "day": "宮崎",
        "location": "鵜戸神宮（海食洞の本殿）",
        "url": "https://www.udojingu.or.jp/",
        "note": "断崖の海食洞に鎮座する朱塗りの本殿。運玉投げ＆切り絵御朱印。"
      },
      {
        "id": "guide_takachiho",
        "area": "高千穂",
        "day": "高千穂",
        "location": "高千穂峡 貸しボート公式予約",
        "url": "https://takachiho-kanko.info/boat/",
        "note": "真名井の滝を見上げる貸しボート。乗船2週間前09:00〜予約開始。"
      },
      {
        "id": "guide_amano_iwato",
        "area": "高千穂",
        "day": "高千穂",
        "location": "天岩戸神社・天安河原",
        "url": "https://amanoiwato-jinja.jp/",
        "note": "16:57発バス前に余裕があればタクシーで立ち寄り可能。"
      },
      {
        "id": "guide_yamamizuki",
        "area": "黒川温泉",
        "day": "黒川温泉",
        "location": "山みず木 公式サイト（予約済）",
        "url": "https://yamamizuki.com/",
        "note": "タイプC渓流半露天付。黒川バス停送迎予約と湯あかり散策案内。"
      },
      {
        "id": "guide_kurokawa",
        "area": "黒川温泉",
        "day": "黒川温泉",
        "location": "黒川温泉 湯あかり（竹灯籠）",
        "url": "https://www.kurokawaonsen.or.jp/",
        "note": "田の原川沿いを照らす冬の竹灯籠ライトアップ（夕暮れ〜21:30）。"
      },
      {
        "id": "guide_aso",
        "area": "熊本",
        "day": "熊本",
        "location": "阿蘇山火口規制情報（公式）",
        "url": "https://www.aso-volcano.jp/",
        "note": "阿蘇火口線バス乗車前にリアルタイムの火山ガス規制を確認。"
      },
      {
        "id": "guide_kamishikimi",
        "area": "熊本",
        "day": "熊本",
        "location": "上色見熊野座神社（南阿蘇）",
        "url": "https://kumamoto.guide/en/spots/detail/209",
        "note": "約100基の苔むした石灯籠と穿戸岩。Day 12の自然・神社スワップ先。"
      },
      {
        "id": "guide_takamori",
        "area": "熊本",
        "day": "熊本",
        "location": "高森町公式（南阿蘇・たかもり号）",
        "url": "https://www.town.kumamoto-takamori.lg.jp/",
        "note": "高森駅手荷物預け・タクシー・空港直通たかもり号案内。"
      },
      {
        "id": "guide_shizuoka",
        "area": "静岡",
        "day": "静岡",
        "location": "静岡観光公式（富士山・富士川）",
        "url": "https://exploreshizuoka.jp/en/",
        "note": "EXPASA富士川スタバや三保松原からの富士山絶景。"
      },
      {
        "id": "guide_sakura_jingu",
        "area": "東京",
        "day": "東京",
        "location": "桜神宮（世田谷）",
        "url": "https://www.sakura.jingu.net/",
        "note": "早咲きの河津桜とピンクの縁結びリボン・季節御朱印。"
      },
      {
        "id": "guide_tokyo",
        "area": "東京",
        "day": "東京",
        "location": "GO TOKYO 東京観光公式",
        "url": "https://www.gotokyo.org/jp/",
        "note": "都内の庭園・神社・早春の梅＆河津桜スポット。"
      }
    ],
    "prep": [
      {
        "id": "prep_miyajidake",
        "title": "【今すぐ予約】宮地嶽神社「光の道」特別席（2/22・¥6,000）",
        "sub": "オンライン授与所で在庫あり。当日受付09:30–16:00（16:15控室集合・16:30祭典）。キャンセル不可。",
        "url": "https://miyajidake.shop-pro.jp/?pid=194260351"
      },
      {
        "id": "prep_hotels",
        "title": "【今すぐ予約】アパホテル7拠点（計14泊・宮崎＆博多優先）",
        "sub": "宮崎2/26–28はプロ野球キャンプ最終週末、博多2/21–23は天皇誕生日連休。前日までキャンセル無料（2/9 01:00–05:00 JST決済メンテ注意）。",
        "url": "https://www.apahotel.com/hotel/kyushu-okinawa/miyazaki/miyazakieki-tachibanadori/"
      },
      {
        "id": "prep_flights",
        "title": "【今すぐ予約】国内線：羽田→福岡(2/21)＆熊本→羽田(3/3)",
        "sub": "スカイマーク18:55発（22時門限前60分余裕）＆ANA20:25発（羽田→西新宿五丁目平日終電23:29発）をJALエクスプローラーパスとも比較。",
        "url": "https://www.skymark.co.jp/en/"
      },
      {
        "id": "prep_kagura",
        "title": "【今すぐ確認／代替1/28】2/28 かぐらライナー（宮崎→高千穂・¥3,500）",
        "sub": "2026/11/19 15:00よりハイウェイバスドットコム発売開始（08:30→10:55・36席）。1ヶ月前制限時は1/28 08:00–09:00 JSTに予約。",
        "url": "https://www.miyakoh.co.jp/news/2026/11/1212-3.html"
      },
      {
        "id": "prep_36p3_cal",
        "title": "2026/12/16 11:00 JST：「36ぷらす3」2/26運行カレンダー確認",
        "sub": "2/25–3/29運行分カレンダー＆3・6号車個室ランチプラン発売開始。",
        "url": "https://www.jrkyushu-36plus3.jp/api/uploads/26120201.pdf"
      },
      {
        "id": "prep_oudan",
        "title": "2027/1/1・1/2 09:00 JST：九州横断バス予約（2ヶ月前・発車オーライネット）",
        "sub": "3/1分は1/1、3/2分は1/2発売。3/1は08:35→11:15（3号）、3/2は10:45→11:33（2号）。パスワード使い回し厳禁。",
        "url": "https://www.sankobus.jp/bus/kosoku-reserve/"
      },
      {
        "id": "prep_btc",
        "title": "2027/1/9：SQ12ファーストクラス「ブック・ザ・クック」開始（6週間前）",
        "sub": "出発6週間前〜24時間前までシンガポール航空予約管理画面から指定。",
        "url": "https://www.gotokyo.org/jp/"
      },
      {
        "id": "prep_shinkansen",
        "title": "2027/1/16(事前申込)・1/23(一般) 10:00 JST：九州新幹線（2/23祝日）",
        "sub": "博多→鹿児島中央。JR九州インターネット列車予約の事前申込は1週間前開始。",
        "url": "https://www.jrkyushu.co.jp/english/railpass/railpass.html"
      },
      {
        "id": "prep_36p3_seat",
        "title": "2027/1/19(事前申込)・1/26(一般) 10:00 JST：「36ぷらす3」5号車グリーン席（約¥7,630）",
        "sub": "全30席。JR九州Web会員を事前登録し決済用物理カードを携行。金曜限定「かれい川」駅弁も予約可。",
        "url": "https://www.jrkyushu-36plus3.jp/"
      },
      {
        "id": "prep_takachiho_bus",
        "title": "2027/1/28 08:00–09:00 JST：16:57 たかちほ号予約（1ヶ月前）",
        "sub": "ハイウェイバスドットコムで予約。高千穂BC→熊本桜町BTの午後唯一の便（16:57→19:50）。",
        "url": "https://www.sankobus.jp/bus/takachiho/"
      },
      {
        "id": "prep_takachiho_boat",
        "title": "2027/2/14 09:00 JST：高千穂峡貸しボート予約（¥5,100）",
        "sub": "2/28(日)は完全予約制日（当日券なし）。eipro.jpで3Dセキュア必須・15分制限。6日前20%→2日前100%の取消料規定。",
        "url": "https://eipro.jp/takachiho1/terms/view/toppage"
      },
      {
        "id": "prep_yamamizuki",
        "title": "山みず木（予約済¥67,650・タイプC）黒川バス停送迎を事前予約",
        "sub": "3/1迎え（10:30–17:00・08:35便は11:15着）＆3/2送り（09:00–16:00・10:45便接続）を宿へ連絡。",
        "url": "https://www.489pro-x.com/ja/s/yamamizuki/"
      },
      {
        "id": "prep_takkyubin",
        "title": "2/27夜：ヤマト宅急便（宮崎アパ→西新宿アパ・¥2,500）",
        "sub": "宮崎→東京は翌々日着。2/28発送扱いでも3/2到着で3/3チェックインに余裕。",
        "url": "https://www.apahotel.com/resort/nishishinjuku-gochome-ekimae-tower/"
      }
    ]
  }
};

  window.buildUserKyushuFeb2027Preset = function() {
    return JSON.parse(JSON.stringify(KYUSHU_FEB2027_PRESET));
  };
})();
