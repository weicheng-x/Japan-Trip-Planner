// The downloadable Kyushu preset is generated from this bilingual sample.
window.buildUserKyushuFeb2027Preset = function() {
  return {
  "id": "userpreset_kyushu_unique_feb2027_v2",
  "labelEn": "[Winter] Kyushu Nature, Shrines & 36+3 (16 days)",
  "labelJa": "[冬] 九州の自然・神社＆36ぷらす3 (16日間)",
  "appVersion": window.APP_VERSION,
  "cleanBlank": null,
  "emptySlots": null,
  "startDate": "2027-02-20",
  "endDate": "2027-03-07",
  "customTitleEn": "Kyushu Nature, Shrines & 36+3",
  "customTitleJa": "九州の自然・神社＆36ぷらす3",
  "customSubtitleEn": "Solo by rail and bus · Miyajidake · Dazaifu · Sakurajima · Kirishima · 36+3 Car 5 only · Takachiho · Yamamizuki · Aso · Kamishikimi · Tokyo & early blooms",
  "customSubtitleJa": "一人旅・車なし｜宮地嶽・太宰府・桜島・霧島・36ぷらす3は5号車限定・高千穂・山みず木・阿蘇・上色見・東京と早春の花",
  "currencyCode": "SGD",
  "fxRate": 124.64,
  "paxCount": 1,
  "budgetMode": "group",
  "shareHotelRoom": true,
  "budgetTargetJpy": 550000,
  "taxFreeEnabled": false,
  "selectedPassId": "none",
  "passStartDay": 1,
  "customPassPrice": null,
  "syncedLocalTransit": false,
  "syncedPass": null,
  "syncedRailPassCost": 0,
  "syncedRailPassNameEn": null,
  "syncedRailPassNameJa": null,
  "customMapLocations": [],
  "mapScopeMode": "schedule",
  "prepDone": {
    "prep_sq12": true,
    "prep_nh273": true,
    "prep_hakata": true,
    "prep_kagoshima": true,
    "prep_miyazaki": true,
    "prep_yamamizuki": true,
    "prep_miyajidake": true,
    "prep_hotels": true,
    "prep_hotel_kuma2": true,
    "prep_hotel_tokyo": true
  },
  "dataEn": {
    "days": [
      {
        "day": 1,
        "dow": "Sat",
        "date": "2027-02-20",
        "region": "Tokyo",
        "routeJp": "Day 1: SQ12 to Narita → Nippori → Omiya",
        "routeEn": "Keisei to Nippori, then JR north to Omiya (ON Liner bus suspended)",
        "stay": 4000,
        "travelBase": 1470,
        "travelActualAdd": 0,
        "fun": 5000,
        "hotel": "Ritz Carlton Omiya",
        "hotelUrl": "",
        "passCovered": false,
        "needsAttention": false,
        "jrOnly": 0,
        "totalAllLegs": 1470,
        "legs": [
          "Keisei Access Express via Nippori + JR to Omiya, allowance (¥1,470)"
        ],
        "tip": "Allow buffer for immigration. The direct ON Liner bus to Omiya is suspended — take Keisei Access Express (18:29 / 19:15 / 19:55) or Skyliner to Nippori, then JR Keihin-Tohoku / Utsunomiya / Takasaki Line to Omiya.",
        "timeSlots": [
          {
            "id": "d1_s1",
            "timeFrom": "17:05",
            "timeTo": "18:15",
            "locFrom": "Singapore Changi Airport",
            "locTo": "Narita Airport T1",
            "category": "travel",
            "desc": "SQ12 First, seat 1A, booked. Land at 17:05, clear immigration and collect the suitcase.",
            "placeName": "Narita Airport T1",
            "linkType": "access",
            "linkId": "acc_keisei"
          },
          {
            "id": "d1_s2",
            "timeFrom": "18:29",
            "timeTo": "19:35",
            "locFrom": "Narita Airport T1",
            "locTo": "Nippori Station",
            "category": "travel",
            "desc": "Leg 1: Keisei Access Express (18:29; backups 19:15 / 19:55) or Skyliner (36 min): Narita T1 → Terminal 2/3 → Nippori Station.",
            "placeName": "Nippori Station",
            "mapUrl": "https://www.google.com/maps/search/?api=1&query=35.72777,139.77099",
            "linkType": "access",
            "linkId": "acc_keisei"
          },
          {
            "id": "d1_s2b",
            "timeFrom": "19:40",
            "timeTo": "20:10",
            "locFrom": "Nippori Station",
            "locTo": "Omiya Station",
            "category": "travel",
            "desc": "Leg 2: Nippori JR transfer gate → JR Keihin-Tohoku Line (or Utsunomiya/Takasaki via Ueno): Nippori → Akabane → Urawa → Omiya Station (~25–30 min).",
            "placeName": "Omiya Station",
            "mapUrl": "https://www.google.com/maps/search/?api=1&query=35.90639,139.62389",
            "linkType": "access",
            "linkId": "acc_omiya_jr"
          },
          {
            "id": "d1_s3",
            "timeFrom": "20:15",
            "timeTo": "20:45",
            "locFrom": "Omiya Station",
            "locTo": "Ritz Carlton Omiya",
            "category": "stay",
            "desc": "Arrive at Ritz Carlton Omiya (friends' place). Confirm tomorrow's suitcase hold or Shibuya/Shinagawa locker plan.",
            "placeName": "Ritz Carlton Omiya",
            "mapUrl": "https://www.google.com/maps/search/?api=1&query=35.90639,139.62389",
            "linkType": "hotel",
            "linkId": "0"
          },
          {
            "id": "d1_s4",
            "timeFrom": "20:50",
            "timeTo": "21:45",
            "locFrom": "Omiya",
            "locTo": "Omiya",
            "category": "meal",
            "desc": "Dinner near Omiya Station and pick up breakfast for tomorrow.",
            "placeName": "Omiya",
            "mapUrl": "https://www.google.com/maps/search/?api=1&query=35.90639,139.62389",
            "linkType": "food"
          }
        ],
        "transitLegs": [
          {
            "fare": 1470,
            "kind": "nonJr",
            "operator": "keisei access express via nippori + jr to omiya, allowance (¥1,470)"
          }
        ]
      },
      {
        "day": 2,
        "dow": "Sun",
        "date": "2027-02-21",
        "region": "Fukuoka",
        "routeJp": "Day 2: Sakura Jingu & Meiji Jingu → Haneda → Hakata",
        "routeEn": "Collect luggage before the booked NH273, 19:35–21:40",
        "stay": 12500,
        "travelBase": 14230,
        "travelActualAdd": 0,
        "fun": 5000,
        "hotel": "APA Hotel & Resort Hakata Ekihigashi",
        "hotelUrl": "https://www.apahotel.com/resort/hakataeki-higashi/",
        "passCovered": false,
        "needsAttention": false,
        "jrOnly": 400,
        "totalAllLegs": 1730,
        "legs": [
          "Tokyo local trains including JR Yamanote and Tokyu, estimate (¥1,100)",
          "Keikyu Shinagawa → Haneda Airport T1/T2 (¥370)",
          "ANA NH273 booked · HND T2 19:35 → FUK 21:40, allowance (¥12,500)",
          "Fukuoka Airport → Hakata by subway (¥260)"
        ],
        "tip": "Leave Meiji Jingu by 15:45. Either collect luggage from Omiya or store it at a Shibuya/Shinagawa coin locker in the morning to save ~40 min before Haneda. Advise APA Hakata of ~22:30 check-in.",
        "bookingRef": "Booked · Paid",
        "timeSlots": [
          {
            "id": "d2_s9",
            "timeFrom": "08:15",
            "timeTo": "09:30",
            "locFrom": "Omiya Station",
            "locTo": "Sakura-shimmachi Station",
            "category": "travel",
            "desc": "Route A→B→C: JR Shonan-Shinjuku or Saikyo Line direct Omiya → Ikebukuro → Shinjuku → Shibuya (~38 min) → Tokyu Den-en-toshi Line (Local/Semi-Exp, 10 min): Shibuya → Sangenjaya → Komazawa-Daigaku → Sakura-shimmachi (2-min walk West Exit to Sakura Jingu).",
            "placeName": "Sakura Jingu",
            "linkType": "access",
            "linkId": "acc_omiya_jr"
          },
          {
            "id": "d2_s1",
            "timeFrom": "09:30",
            "timeTo": "11:30",
            "locFrom": "Sakura-shimmachi",
            "locTo": "Sakura Jingu",
            "category": "sightseeing",
            "desc": "Look for early cherries and the seasonal goshuin. Leave the queue by 11:30.",
            "placeName": "Sakura Jingu",
            "linkType": "guide",
            "linkId": "guide_sakura_jingu"
          },
          {
            "id": "d2_s2",
            "timeFrom": "11:30",
            "timeTo": "13:15",
            "locFrom": "Sakura Jingu",
            "locTo": "Harajuku",
            "category": "meal",
            "desc": "Tokyu Den-en-toshi Line Sakura-shimmachi → Shibuya (10 min) → JR Yamanote 1 stop Shibuya → Harajuku (2 min). Lunch near Harajuku.",
            "placeName": "Harajuku",
            "linkType": "food"
          },
          {
            "id": "d2_s3",
            "timeFrom": "13:15",
            "timeTo": "15:45",
            "locFrom": "Harajuku",
            "locTo": "Meiji Jingu",
            "category": "sightseeing",
            "desc": "Visit the inner garden first, then the shrine. Finish by 15:45 for the flight.",
            "placeName": "Meiji Jingu",
            "linkType": "guide",
            "linkId": "guide_meiji"
          },
          {
            "id": "d2_s10",
            "timeFrom": "15:45",
            "timeTo": "16:45",
            "locFrom": "Harajuku Station",
            "locTo": "Ritz Carlton Omiya",
            "category": "travel",
            "desc": "JR Yamanote Harajuku → Shibuya (2 min) → JR Shonan-Shinjuku/Saikyo Shibuya → Shinjuku → Ikebukuro → Omiya (~38 min) to collect bag at Ritz Carlton Omiya (skip detour if stored in Shibuya/Shinagawa locker).",
            "placeName": "Ritz Carlton Omiya",
            "mapUrl": "https://www.google.com/maps/search/?api=1&query=35.90639,139.62389",
            "linkType": "access",
            "linkId": "acc_omiya_jr"
          },
          {
            "id": "d2_s7",
            "timeFrom": "16:45",
            "timeTo": "19:35",
            "locFrom": "Omiya Station",
            "locTo": "Haneda Airport T2",
            "category": "travel",
            "desc": "Rail: JR Ueno-Tokyo Line Omiya → Ueno → Tokyo → Shinagawa (~42 min) → Keikyu Airport Rapid Ltd Exp Shinagawa → Haneda T1/T2 (14 min). Direct bus alt: Omiya West Exit Bay 10 → Saitama-Shintoshin → Haneda T2 (~70–90 min, ¥2,000). Allow buffer for bag drop, security & T2 dinner.",
            "placeName": "Haneda Airport T2",
            "linkType": "access",
            "linkId": "acc_ana_fuk"
          },
          {
            "id": "d2_s4",
            "timeFrom": "19:35",
            "timeTo": "21:40",
            "locFrom": "Haneda Airport T2",
            "locTo": "Fukuoka Airport",
            "category": "travel",
            "desc": "Booked ANA NH273 from Haneda T2 to Fukuoka.",
            "placeName": "Fukuoka Airport",
            "linkType": "access",
            "linkId": "acc_ana_fuk"
          },
          {
            "id": "d2_s8",
            "timeFrom": "21:40",
            "timeTo": "22:20",
            "locFrom": "Fukuoka Airport",
            "locTo": "Hakata Station",
            "category": "travel",
            "desc": "Collect suitcase → Fukuoka Subway Kuko Line (2 stops, 5 min, ¥260): Fukuoka Airport Domestic → Higashi-Hie → Hakata Station.",
            "placeName": "Hakata Station",
            "linkType": "access",
            "linkId": "acc_fuk_subway"
          },
          {
            "id": "d2_s5",
            "timeFrom": "22:20",
            "timeTo": "22:40",
            "locFrom": "Hakata Station",
            "locTo": "APA Hotel & Resort Hakata Ekihigashi",
            "category": "stay",
            "desc": "4-min walk from Hakata Chikushi Exit. Check in for two booked & paid nights (¥25,000).",
            "placeName": "APA Hotel & Resort Hakata Ekihigashi",
            "linkType": "hotel",
            "linkId": "1"
          },
          {
            "id": "d2_s6",
            "timeFrom": "22:40",
            "timeTo": "23:20",
            "locFrom": "APA Hotel & Resort Hakata Ekihigashi",
            "locTo": "Hakata",
            "category": "meal",
            "desc": "Optional late ramen if soup remains. Tomorrow evening is the backup.",
            "placeName": "Hakata Issou",
            "linkType": "food",
            "linkId": "food_hakata_issou"
          }
        ],
        "transitLegs": [
          {
            "fare": 1100,
            "kind": "mixed",
            "operator": "tokyo local trains including jr yamanote and tokyu, estimate (¥1,100)",
            "jrFare": 400
          },
          {
            "fare": 370,
            "kind": "nonJr",
            "operator": "keikyu shinagawa → haneda airport t1/t2 (¥370)"
          },
          {
            "fare": 12500,
            "kind": "air",
            "operator": "ana nh273 booked · hnd t2 19:35 → fuk 21:40, allowance (¥12,500)"
          },
          {
            "fare": 260,
            "kind": "nonJr",
            "operator": "fukuoka airport → hakata by subway (¥260)"
          }
        ]
      },
      {
        "day": 3,
        "dow": "Mon",
        "date": "2027-02-22",
        "region": "Fukuoka",
        "routeJp": "Day 3: Fukuma → Miyajidake Shrine",
        "routeEn": "Path of Light prayer at 16:30, sunset around 18:09",
        "stay": 12500,
        "travelBase": 1540,
        "travelActualAdd": 0,
        "fun": 5000,
        "hotel": "APA Hotel & Resort Hakata Ekihigashi",
        "hotelUrl": "https://www.apahotel.com/resort/hakataeki-higashi/",
        "passCovered": false,
        "needsAttention": false,
        "jrOnly": 1120,
        "totalAllLegs": 1540,
        "legs": [
          "JR Kagoshima Line Hakata ↔ Fukuma (¥1,120)",
          "Nishitetsu bus allowance for both ways, walk if crowded (¥420)"
        ],
        "tip": "¥6,000 Path of Light prayer seat is booked & paid. Register at info desk 09:30–16:00, waiting room by 16:15, prayer 16:30, sunset ~18:09. Walk 25 min back to Fukuma if Nishitetsu Bus 1-1 queues are heavy.",
        "bookingRef": "Booked · Paid",
        "timeSlots": [
          {
            "id": "d3_s7",
            "timeFrom": "07:40",
            "timeTo": "08:20",
            "locFrom": "APA Hotel & Resort Hakata Ekihigashi",
            "locTo": "Hakata Station",
            "category": "travel",
            "desc": "Collect prepaid JR West tickets outside the gates. Bring the physical card and both reservation codes.",
            "placeName": "Hakata Station",
            "linkType": "access",
            "linkId": "acc_jr_pickup"
          },
          {
            "id": "d3_s1",
            "timeFrom": "08:35",
            "timeTo": "08:58",
            "locFrom": "Hakata Station",
            "locTo": "Fukuma Station",
            "category": "travel",
            "desc": "JR Kagoshima Line Semi-Rapid/Rapid (23 min, ¥560): Hakata 08:35 → Yoshizuka → Kashii → Koga → Fukuma 08:58.",
            "placeName": "Fukuma Station",
            "mapUrl": "https://www.google.com/maps/search/?api=1&query=33.76366,130.48722",
            "linkType": "access",
            "linkId": "acc_fukuma"
          },
          {
            "id": "d3_s8",
            "timeFrom": "08:58",
            "timeTo": "09:30",
            "locFrom": "Fukuma Station",
            "locTo": "Miyajidake Shrine",
            "category": "travel",
            "desc": "From Fukuma Stn Miyaji Exit, take Nishitetsu Bus Route 1-1 (Tsuyazaki-bashi / Koyo-dai bound, ~6 min, ¥210, IC OK) to Miyajidake-jinja-mae — or walk ~25 min level.",
            "placeName": "Miyajidake Shrine",
            "linkType": "access",
            "linkId": "acc_nishitetsu_bus"
          },
          {
            "id": "d3_s2",
            "timeFrom": "09:30",
            "timeTo": "12:15",
            "locFrom": "Miyajidake Shrine",
            "locTo": "Miyajidake Shrine",
            "category": "sightseeing",
            "desc": "Register at the information desk for the reserved prayer, then visit the inner shrines and collect goshuin.",
            "placeName": "Miyajidake Shrine",
            "linkType": "guide",
            "linkId": "guide_miyajidake"
          },
          {
            "id": "d3_s3",
            "timeFrom": "12:30",
            "timeTo": "14:00",
            "locFrom": "Miyajidake Shrine",
            "locTo": "Fukutsu",
            "category": "meal",
            "desc": "Lunch on the approach. Keep the afternoon free of queues.",
            "placeName": "Fukutsu",
            "linkType": "food"
          },
          {
            "id": "d3_s9",
            "timeFrom": "14:00",
            "timeTo": "15:30",
            "locFrom": "Fukutsu",
            "locTo": "Fukutsu Coast",
            "category": "sightseeing",
            "desc": "Walk toward the coast, then head back uphill in time for check-in.",
            "placeName": "Fukutsu Coast",
            "linkType": "guide",
            "linkId": "guide_miyajidake"
          },
          {
            "id": "d3_s4",
            "timeFrom": "15:30",
            "timeTo": "18:30",
            "locFrom": "Fukutsu Coast",
            "locTo": "Miyajidake Shrine",
            "category": "sightseeing",
            "desc": "Check-in closes 16:00. Waiting room by 16:15, prayer at 16:30, sunset around 18:09.",
            "placeName": "Miyajidake Shrine",
            "linkType": "guide",
            "linkId": "guide_miyajidake"
          },
          {
            "id": "d3_s5",
            "timeFrom": "18:30",
            "timeTo": "20:00",
            "locFrom": "Miyajidake Shrine",
            "locTo": "Hakata Station",
            "category": "travel",
            "desc": "Route A→B→C: Miyajidake-jinja-mae → Nishitetsu Bus 1-1 (~6 min; walk 25 min if crowded) → JR Fukuma Stn → JR Kagoshima Line (23 min Rapid, ¥560): Fukuma → Koga → Kashii → Yoshizuka → Hakata.",
            "placeName": "Hakata Station",
            "linkType": "access",
            "linkId": "acc_fukuma_return"
          },
          {
            "id": "d3_s6",
            "timeFrom": "20:00",
            "timeTo": "21:30",
            "locFrom": "Hakata Station",
            "locTo": "Hakata",
            "category": "meal",
            "desc": "Flexible Hakata dinner. Try Issou if missed yesterday.",
            "placeName": "Hakata Issou",
            "linkType": "food",
            "linkId": "food_hakata_issou"
          }
        ],
        "transitLegs": [
          {
            "fare": 1120,
            "kind": "jr",
            "operator": "jr kagoshima line hakata ↔ fukuma (¥1,120)"
          },
          {
            "fare": 420,
            "kind": "nonJr",
            "operator": "nishitetsu bus allowance for both ways, walk if crowded (¥420)"
          }
        ]
      },
      {
        "day": 4,
        "dow": "Tue",
        "date": "2027-02-23",
        "region": "Kagoshima",
        "routeJp": "Day 4: Dazaifu & Kamado → Kagoshima-Chuo",
        "routeEn": "Emperor’s Birthday holiday · Sakura 755 at 15:01",
        "stay": 8333,
        "travelBase": 13530,
        "travelActualAdd": 0,
        "fun": 5000,
        "hotel": "APA Hotel Kagoshima Chuo Ekimae",
        "hotelUrl": "https://www.apahotel.com/hotel/kyushu-okinawa/kagoshima/kagoshimachuo-ekimae/",
        "passCovered": false,
        "needsAttention": false,
        "jrOnly": 11950,
        "totalAllLegs": 13530,
        "legs": [
          "Subway Hakata ↔ Tenjin (¥420)",
          "Nishitetsu Fukuoka (Tenjin) ↔ Dazaifu via Futsukaichi (¥960)",
          "Mahoroba bus Dazaifu ↔ Uchiyama (¥200)",
          "Sakura 755 Hakata → Kagoshima-Chuo, regular reserved seat (¥11,950)"
        ],
        "tip": "Leave the bag at APA. If the 12:10 return slips, take 12:40 and buy a station lunch. Allow time to collect luggage before the reserved train.",
        "bookingRef": "Booked · Paid",
        "timeSlots": [
          {
            "id": "d4_s1a",
            "timeFrom": "07:15",
            "timeTo": "07:45",
            "locFrom": "APA Hotel & Resort Hakata Ekihigashi",
            "locTo": "Nishitetsu Fukuoka (Tenjin) Station",
            "category": "travel",
            "desc": "Leg 1: Check out & leave suitcase at APA → Subway Kuko Line (5 min, ¥210): Hakata → Gion → Nakasu-Kawabata → Tenjin → 7-min underground walk to Nishitetsu Fukuoka (Tenjin) Station.",
            "placeName": "Nishitetsu Fukuoka (Tenjin) Station",
            "mapUrl": "https://www.google.com/maps/search/?api=1&query=33.58906,130.39913",
            "linkType": "access",
            "linkId": "acc_fuk_subway"
          },
          {
            "id": "d4_s1",
            "timeFrom": "07:50",
            "timeTo": "08:40",
            "locFrom": "Nishitetsu Fukuoka (Tenjin) Station",
            "locTo": "Dazaifu Station",
            "category": "travel",
            "desc": "Leg 2: Nishitetsu Tenjin-Omuta Line (Ltd Exp/Exp, ~15 min): Tenjin → Yakuin → Ohashi → Nishitetsu Futsukaichi → change platforms to Nishitetsu Dazaifu Line (5 min, ¥480 total): Futsukaichi → Gojo → Dazaifu Stn. (Alt: Direct Tabito bus from Hakata BT Bay 11, ~40 min, ¥700.)",
            "placeName": "Dazaifu Station",
            "linkType": "access",
            "linkId": "acc_dazaifu"
          },
          {
            "id": "d4_s2",
            "timeFrom": "08:40",
            "timeTo": "10:10",
            "locFrom": "Dazaifu Station",
            "locTo": "Dazaifu Tenmangu",
            "category": "sightseeing",
            "desc": "Visit the main hall and plum groves before the holiday crowds.",
            "placeName": "Dazaifu Tenmangu",
            "linkType": "guide",
            "linkId": "guide_dazaifu"
          },
          {
            "id": "d4_s8",
            "timeFrom": "10:10",
            "timeTo": "10:40",
            "locFrom": "Dazaifu Tenmangu",
            "locTo": "Dazaifu",
            "category": "meal",
            "desc": "Pick up umegae-mochi on the approach and return to the station.",
            "placeName": "Kasanoya",
            "linkType": "food",
            "linkId": "food_dazaifu_umegae"
          },
          {
            "id": "d4_s10",
            "timeFrom": "10:52",
            "timeTo": "11:00",
            "locFrom": "Dazaifu Station",
            "locTo": "Uchiyama",
            "category": "travel",
            "desc": "Dazaifu Community Bus 'Mahoroba-go' (Uchiyama Line, holiday timetable, ¥100): Dazaifu Stn 10:52 → Uchiyama (Kamado Shrine) 11:00 (8 min).",
            "placeName": "Kamado Shrine",
            "linkType": "access",
            "linkId": "acc_kamado"
          },
          {
            "id": "d4_s3",
            "timeFrom": "11:00",
            "timeTo": "12:00",
            "locFrom": "Uchiyama",
            "locTo": "Kamado Shrine",
            "category": "sightseeing",
            "desc": "Visit the shrine and goshuin desk. Return to the stop by noon.",
            "placeName": "Kamado Shrine",
            "linkType": "guide",
            "linkId": "guide_kamado"
          },
          {
            "id": "d4_s9",
            "timeFrom": "12:10",
            "timeTo": "12:19",
            "locFrom": "Uchiyama",
            "locTo": "Dazaifu Station",
            "category": "travel",
            "desc": "Mahoroba-go (Uchiyama Line, ¥100): Uchiyama 12:10 → Dazaifu Stn 12:19 (backup 12:40 → 12:49).",
            "placeName": "Dazaifu Station",
            "linkType": "access",
            "linkId": "acc_kamado_return"
          },
          {
            "id": "d4_s11",
            "timeFrom": "12:25",
            "timeTo": "13:15",
            "locFrom": "Dazaifu Station",
            "locTo": "Nishitetsu Fukuoka (Tenjin) Station",
            "category": "travel",
            "desc": "Return Leg 1: Nishitetsu Dazaifu Line Dazaifu → Gojo → Nishitetsu Futsukaichi (5 min) → Tenjin-Omuta Line Futsukaichi → Ohashi → Yakuin → Nishitetsu Fukuoka (Tenjin) (~16 min, ¥480).",
            "placeName": "Nishitetsu Fukuoka (Tenjin) Station",
            "linkType": "access",
            "linkId": "acc_nishitetsu_bus",
            "mapUrl": "https://www.google.com/maps/search/?api=1&query=33.58906,130.39913"
          },
          {
            "id": "d4_s11b",
            "timeFrom": "13:15",
            "timeTo": "13:45",
            "locFrom": "Tenjin Station",
            "locTo": "Hakata Station",
            "category": "travel",
            "desc": "Return Leg 2: Walk to Tenjin Subway → Kuko Line (5 min, ¥210): Tenjin → Nakasu-Kawabata → Gion → Hakata → collect suitcase at APA Hakata Ekihigashi.",
            "placeName": "Hakata Station",
            "linkType": "access",
            "linkId": "acc_fuk_subway"
          },
          {
            "id": "d4_s4",
            "timeFrom": "13:45",
            "timeTo": "14:30",
            "locFrom": "Hakata Station",
            "locTo": "Hakata Station",
            "category": "meal",
            "desc": "Early platform arrival takes priority. Buy an ekiben if running late.",
            "placeName": "Hakata Station",
            "linkType": "food"
          },
          {
            "id": "d4_s5",
            "timeFrom": "15:01",
            "timeTo": "16:34",
            "locFrom": "Hakata Station",
            "locTo": "Kagoshima-Chuo Station",
            "category": "travel",
            "desc": "Kyushu Shinkansen Sakura 755 (reserved ¥11,950): Hakata 15:01 → Shin-Tosu → Kurume → Kumamoto → Sendai → Kagoshima-Chuo 16:34 (1h 33m). Backup: Sakura 407 at 15:36.",
            "placeName": "Kagoshima-Chuo Station",
            "linkType": "access",
            "linkId": "acc_sakura"
          },
          {
            "id": "d4_s6",
            "timeFrom": "16:45",
            "timeTo": "17:30",
            "locFrom": "Kagoshima-Chuo Station",
            "locTo": "APA Hotel Kagoshima Chuo Ekimae",
            "category": "stay",
            "desc": "Check in opposite East Exit for three booked & paid nights (¥25,000).",
            "placeName": "APA Hotel Kagoshima Chuo Ekimae",
            "linkType": "hotel",
            "linkId": "2"
          },
          {
            "id": "d4_s7",
            "timeFrom": "18:00",
            "timeTo": "19:45",
            "locFrom": "APA Hotel Kagoshima Chuo Ekimae",
            "locTo": "Kagoshima-Chuo",
            "category": "meal",
            "desc": "Kurobuta tonkatsu near the station.",
            "placeName": "Kurokatsu-tei",
            "linkType": "food",
            "linkId": "food_kagoshima_kurobuta"
          }
        ],
        "transitLegs": [
          {
            "fare": 420,
            "kind": "nonJr",
            "operator": "subway hakata ↔ tenjin (¥420)"
          },
          {
            "fare": 960,
            "kind": "nonJr",
            "operator": "nishitetsu fukuoka (tenjin) ↔ dazaifu via futsukaichi (¥960)"
          },
          {
            "fare": 200,
            "kind": "nonJr",
            "operator": "mahoroba bus dazaifu ↔ uchiyama (¥200)"
          },
          {
            "fare": 11950,
            "kind": "jr",
            "operator": "sakura 755 hakata → kagoshima-chuo, regular reserved seat (¥11,950)"
          }
        ]
      },
      {
        "day": 5,
        "dow": "Wed",
        "date": "2027-02-24",
        "region": "Kagoshima",
        "routeJp": "Day 5: Sakurajima → Sengan-en",
        "routeEn": "Ferry, Island View and the rapeseed display",
        "stay": 8333,
        "travelBase": 1840,
        "travelActualAdd": 0,
        "fun": 5000,
        "hotel": "APA Hotel Kagoshima Chuo Ekimae",
        "hotelUrl": "https://www.apahotel.com/hotel/kyushu-okinawa/kagoshima/kagoshimachuo-ekimae/",
        "passCovered": false,
        "needsAttention": false,
        "jrOnly": 440,
        "totalAllLegs": 1840,
        "legs": [
          "CUTE one-day pass for city tram, ferry and Island View (¥1,400)",
          "JR Kagoshima → Sengan-en (¥200)",
          "JR Sengan-en → Kagoshima-Chuo (¥240)"
        ],
        "tip": "Check ash and service notices. Shorten the lava walk for the 11:00 loop. The CUTE pass covers the ferry and Island View. Pay separately for JR.",
        "bookingRef": "Booked · Paid",
        "timeSlots": [
          {
            "id": "d5_s1",
            "timeFrom": "08:25",
            "timeTo": "09:10",
            "locFrom": "Kagoshima-Chuo Station",
            "locTo": "Kagoshima Port",
            "category": "travel",
            "desc": "Route A→B→C: Activate CUTE 1-Day Pass (¥1,400) → Kagoshima City Tram Line 2 (Kagoshima-ekimae bound, ~14 min): Kagoshima-Chuo-ekimae → Takamibashi → Tenmonkandori → Shiyakusho-mae → Suizokukan-guchi → 7-min walk to Sakurajima Ferry Terminal.",
            "placeName": "Kagoshima Port",
            "mapUrl": "https://www.google.com/maps/search/?api=1&query=31.59652,130.56277",
            "linkType": "access",
            "linkId": "acc_kagoshima_tram"
          },
          {
            "id": "d5_s7",
            "timeFrom": "09:20",
            "timeTo": "09:40",
            "locFrom": "Kagoshima Port",
            "locTo": "Sakurajima Port",
            "category": "travel",
            "desc": "Ferry to Sakurajima. If taking the 09:40 sailing, shorten the walk.",
            "placeName": "Sakurajima Port",
            "linkType": "access",
            "linkId": "acc_ferry"
          },
          {
            "id": "d5_s2",
            "timeFrom": "09:40",
            "timeTo": "10:40",
            "locFrom": "Sakurajima Port",
            "locTo": "Sakurajima Lava Trail",
            "category": "sightseeing",
            "desc": "Walk a short section of the lava trail, then return to the port.",
            "placeName": "Sakurajima Lava Trail",
            "linkType": "guide",
            "linkId": "guide_sakurajima"
          },
          {
            "id": "d5_s8",
            "timeFrom": "11:00",
            "timeTo": "11:55",
            "locFrom": "Sakurajima Port",
            "locTo": "Yunohira Observatory",
            "category": "sightseeing",
            "desc": "Sakurajima Island View Loop Bus (CUTE covered, 55 min): Sakurajima Port 11:00 → Visitor Center → Karasujima (5 min) → Akamizu (8 min) → Yunohira Observatory (15 min) → Sakurajima Port 11:55. Backup 11:30–12:25.",
            "placeName": "Yunohira Observatory",
            "linkType": "access",
            "linkId": "acc_kagoshima_kotsu"
          },
          {
            "id": "d5_s9",
            "timeFrom": "12:00",
            "timeTo": "12:40",
            "locFrom": "Sakurajima Port",
            "locTo": "Kagoshima Port",
            "category": "travel",
            "desc": "Take the next convenient ferry back to the city.",
            "placeName": "Kagoshima Port",
            "mapUrl": "https://www.google.com/maps/search/?api=1&query=31.59652,130.56277",
            "linkType": "access",
            "linkId": "acc_ferry"
          },
          {
            "id": "d5_s3",
            "timeFrom": "12:40",
            "timeTo": "13:30",
            "locFrom": "Kagoshima Port",
            "locTo": "Kagoshima Station",
            "category": "meal",
            "desc": "Quick lunch near the waterfront. Walk to JR Kagoshima Station.",
            "placeName": "Kagoshima Station",
            "mapUrl": "https://www.google.com/maps/search/?api=1&query=31.60213,130.56412",
            "linkType": "food"
          },
          {
            "id": "d5_s10",
            "timeFrom": "13:44",
            "timeTo": "13:47",
            "locFrom": "Kagoshima Station",
            "locTo": "Sengan-en Station",
            "category": "travel",
            "desc": "JR Nippo Main Line (Kokubu/Miyazaki bound, 1 stop, 3 min, ¥200 — NOT covered by CUTE): JR Kagoshima 13:44 → Sengan-en 13:47 (backup 14:05–14:08).",
            "placeName": "Sengan-en Station",
            "linkType": "access",
            "linkId": "acc_kagoshima_to_sengan"
          },
          {
            "id": "d5_s4",
            "timeFrom": "13:55",
            "timeTo": "16:40",
            "locFrom": "Sengan-en Station",
            "locTo": "Sengan-en",
            "category": "sightseeing",
            "desc": "Garden views across the bay and the rapeseed display. Walk back before closing.",
            "placeName": "Sengan-en",
            "linkType": "guide",
            "linkId": "guide_senganen"
          },
          {
            "id": "d5_s5",
            "timeFrom": "16:55",
            "timeTo": "17:10",
            "locFrom": "Sengan-en Station",
            "locTo": "Kagoshima-Chuo Station",
            "category": "travel",
            "desc": "JR Nippo Main Line (Kagoshima-Chuo bound, 2 stops, 10 min, ¥240): Sengan-en 16:55 → Kagoshima → Kagoshima-Chuo 17:10 (backups 17:17, 17:30).",
            "placeName": "Kagoshima-Chuo Station",
            "linkType": "access",
            "linkId": "acc_sengan"
          },
          {
            "id": "d5_s6",
            "timeFrom": "18:00",
            "timeTo": "19:30",
            "locFrom": "Kagoshima-Chuo",
            "locTo": "Kagoshima-Chuo",
            "category": "meal",
            "desc": "Dinner near the station and buy a packed lunch for Kirishima.",
            "placeName": "Kagoshima-Chuo",
            "linkType": "food"
          }
        ],
        "transitLegs": [
          {
            "fare": 1400,
            "kind": "nonJr",
            "operator": "cute one-day pass for city tram, ferry and island view (¥1,400)"
          },
          {
            "fare": 200,
            "kind": "jr",
            "operator": "jr kagoshima → sengan-en (¥200)"
          },
          {
            "fare": 240,
            "kind": "jr",
            "operator": "jr sengan-en → kagoshima-chuo (¥240)"
          }
        ]
      },
      {
        "day": 6,
        "dow": "Thu",
        "date": "2027-02-25",
        "region": "Kagoshima",
        "routeJp": "Day 6: Kirishima Jingu → Maruo Falls → Kokubu",
        "routeEn": "A full shrine morning and a short walk to the falls",
        "stay": 8334,
        "travelBase": 4480,
        "travelActualAdd": 0,
        "fun": 5000,
        "hotel": "APA Hotel Kagoshima Chuo Ekimae",
        "hotelUrl": "https://www.apahotel.com/hotel/kyushu-okinawa/kagoshima/kagoshimachuo-ekimae/",
        "passCovered": false,
        "needsAttention": false,
        "jrOnly": 2980,
        "totalAllLegs": 4480,
        "legs": [
          "JR Kirishima 6 to Kirishima-Jingu, reserved seat estimate (¥2,220)",
          "Kirishima digital one-day bus pass (¥1,500)",
          "JR local from Kokubu to Kagoshima-Chuo (¥760)"
        ],
        "tip": "Buy the bus pass before leaving. Check the volcanic alert and roads. The higher Takachiho-gawara loop is a separate fair-weather option. Skip summit hikes.",
        "bookingRef": "Booked · Paid",
        "timeSlots": [
          {
            "id": "d6_s1",
            "timeFrom": "08:49",
            "timeTo": "09:38",
            "locFrom": "Kagoshima-Chuo Station",
            "locTo": "Kirishima-Jingu Station",
            "category": "travel",
            "desc": "JR Ltd Exp Kirishima 6 (Nippo Line, 49 min, ¥2,220 reserved): Kagoshima-Chuo 08:49 → Kagoshima → Hayato → Kokubu → Kirishima-Jingu Stn 09:38. Have tabiwa digital 1-day bus pass ready.",
            "placeName": "Kirishima-Jingu Station",
            "linkType": "access",
            "linkId": "acc_kr_train"
          },
          {
            "id": "d6_s7",
            "timeFrom": "09:51",
            "timeTo": "10:04",
            "locFrom": "Kirishima-Jingu Station",
            "locTo": "Kirishima Jingu",
            "category": "travel",
            "desc": "Kagoshima Kotsu Bus Route 41 (Kirishima Iwasaki Hotel / Maruo bound, 13 min): Kirishima-Jingu Stn 09:51 → Kirishima Jingu 10:04. Spot the onward stop by Akamatsuso.",
            "placeName": "Kirishima Jingu",
            "linkType": "access",
            "linkId": "acc_kirishima"
          },
          {
            "id": "d6_s2",
            "timeFrom": "10:05",
            "timeTo": "12:00",
            "locFrom": "Kirishima Jingu",
            "locTo": "Kirishima Jingu",
            "category": "sightseeing",
            "desc": "Visit the sanctuary and Yama Jinja, walk the cedar paths and collect goshuin.",
            "placeName": "Kirishima Jingu",
            "linkType": "guide",
            "linkId": "guide_kirishima"
          },
          {
            "id": "d6_s4",
            "timeFrom": "12:00",
            "timeTo": "12:50",
            "locFrom": "Kirishima Jingu",
            "locTo": "Kirishima Jingu",
            "category": "meal",
            "desc": "Packed lunch near the approach. Get to the Maruo-bound stop early.",
            "placeName": "Kirishima Jingu",
            "linkType": "food"
          },
          {
            "id": "d6_s8",
            "timeFrom": "13:09",
            "timeTo": "13:24",
            "locFrom": "Kirishima Jingu (Akamatsuso)",
            "locTo": "Maruo",
            "category": "travel",
            "desc": "Kagoshima Kotsu Bus Route 41 (Maruo / Iwasaki Hotel bound, 15 min): Kirishima Jingu (Akamatsuso stop) 13:09 → Shinwa-no-Sato Iriguchi → Maruo 13:24.",
            "placeName": "Maruo",
            "linkType": "access",
            "linkId": "acc_kirishima"
          },
          {
            "id": "d6_s3",
            "timeFrom": "13:24",
            "timeTo": "14:00",
            "locFrom": "Maruo",
            "locTo": "Maruo Falls",
            "category": "sightseeing",
            "desc": "Walk seven minutes to the falls. Turn back by 13:50 for Maruo stop ③.",
            "placeName": "Maruo Falls",
            "linkType": "guide",
            "linkId": "guide_kirishima_area"
          },
          {
            "id": "d6_s5",
            "timeFrom": "14:08",
            "timeTo": "15:02",
            "locFrom": "Maruo ③",
            "locTo": "Kokubu Station",
            "category": "travel",
            "desc": "Kagoshima Kotsu Bus Route 41 (Kokubu Stn bound, 54 min): Maruo Stop ③ 14:08 → Kirishima Jingu → Kirishima-Jingu Stn (stay on board!) → Shigehisa → Kokubu Stn 15:02.",
            "placeName": "Kokubu Station",
            "mapUrl": "https://www.google.com/maps/search/?api=1&query=31.74368,130.76344",
            "linkType": "access",
            "linkId": "acc_kirishima"
          },
          {
            "id": "d6_s11",
            "timeFrom": "15:12",
            "timeTo": "15:53",
            "locFrom": "Kokubu Station",
            "locTo": "Kagoshima-Chuo Station",
            "category": "travel",
            "desc": "JR Nippo Line Local (41 min, ¥760): Kokubu 15:12 → Hayato → Kajiki → Aira → Kagoshima → Kagoshima-Chuo 15:53. Backup: Ltd Exp Kirishima 11 at 15:49–16:24 (express supplement).",
            "placeName": "Kagoshima-Chuo Station",
            "linkType": "access",
            "linkId": "acc_kokubu"
          },
          {
            "id": "d6_s6",
            "timeFrom": "18:00",
            "timeTo": "19:30",
            "locFrom": "Kagoshima-Chuo",
            "locTo": "Kagoshima-Chuo",
            "category": "meal",
            "desc": "Dinner, pack and check tomorrow’s train ticket and lunch plan.",
            "placeName": "Kagoshima-Chuo",
            "linkType": "food"
          }
        ],
        "transitLegs": [
          {
            "fare": 2220,
            "kind": "jr",
            "operator": "jr kirishima 6 to kirishima-jingu, reserved seat estimate (¥2,220)"
          },
          {
            "fare": 1500,
            "kind": "nonJr",
            "operator": "kirishima digital one-day bus pass (¥1,500)"
          },
          {
            "fare": 760,
            "kind": "jr",
            "operator": "jr local from kokubu to kagoshima-chuo (¥760)"
          }
        ]
      },
      {
        "day": 7,
        "dow": "Fri",
        "date": "2027-02-26",
        "region": "Miyazaki",
        "routeJp": "Day 7: 36+3 Black Route → Miyazaki",
        "routeEn": "Car 5 only · 11:22 Kagoshima-Chuo → 15:40 Miyazaki",
        "stay": 14900,
        "travelBase": 11590,
        "travelActualAdd": 0,
        "fun": 5000,
        "hotel": "APA Hotel Miyazaki Eki Tachibanadori",
        "hotelUrl": "https://www.apahotel.com/hotel/kyushu-okinawa/miyazaki/miyazakieki-tachibanadori/",
        "passCovered": false,
        "needsAttention": false,
        "jrOnly": 7960,
        "totalAllLegs": 11590,
        "legs": [
          "JR 36+3 Black Route, Car 5 only · basic fare (¥2,860)",
          "JR 36+3 Green supplement · Car 5 only, includes express charge (¥5,100)",
          "Prepaid suitcase to Tokyo, Yamato size 160 allowance (¥3,630)"
        ],
        "tip": "Book one regular Green seat in Car 5 only. Carry the suitcase aboard. Send it prepaid to Tokyo this evening and keep essentials through 3 March.",
        "bookingRef": "Booked · Paid",
        "timeSlots": [
          {
            "id": "d7_s1",
            "timeFrom": "09:30",
            "timeTo": "10:50",
            "locFrom": "APA Hotel Kagoshima Chuo Ekimae",
            "locTo": "Kagoshima-Chuo Station",
            "category": "stay",
            "desc": "Check out. Take the case and tickets. Buy lunch unless a Friday bento is confirmed.",
            "placeName": "Kagoshima-Chuo Station",
            "linkType": "hotel",
            "linkId": "2"
          },
          {
            "id": "d7_s2",
            "timeFrom": "11:22",
            "timeTo": "15:40",
            "locFrom": "Kagoshima-Chuo Station",
            "locTo": "Miyazaki Station",
            "category": "travel",
            "desc": "Route A→B→C→D: 36+3 Black Route (Car 5 ONLY, Track 4): Kagoshima-Chuo 11:22 → Kinko Bay & Sakurajima views → Kirishima-Jingu Stn (12:49–13:14, 25-min omotenashi stop: footbath & stalls) → Osumi-Okawara Stn (~45-min hosted platform marche) → Miyazaki Stn 15:40.",
            "placeName": "Miyazaki Station",
            "linkType": "access",
            "linkId": "acc_jr36p3"
          },
          {
            "id": "d7_s3",
            "timeFrom": "15:55",
            "timeTo": "16:45",
            "locFrom": "Miyazaki Station",
            "locTo": "APA Hotel Miyazaki Eki Tachibanadori",
            "category": "stay",
            "desc": "Check in for two booked & paid nights (¥29,800). Ask desk for Yamato cutoff for prepaid 3 March delivery to APA Hotel Komagome.",
            "placeName": "APA Hotel Miyazaki Eki Tachibanadori",
            "linkType": "hotel",
            "linkId": "3"
          },
          {
            "id": "d7_s4",
            "timeFrom": "16:50",
            "timeTo": "17:40",
            "locFrom": "APA Hotel Miyazaki Eki Tachibanadori",
            "locTo": "Miyazaki Station",
            "category": "shopping",
            "desc": "Pick up mango sweets before sending the suitcase. Leave time to walk to dinner.",
            "placeName": "Amu Plaza Miyazaki",
            "linkType": "shopping"
          },
          {
            "id": "d7_s5",
            "timeFrom": "18:00",
            "timeTo": "19:20",
            "locFrom": "Miyazaki Station",
            "locTo": "Miyazaki",
            "category": "meal",
            "desc": "Chicken nanban at Ogura Honten. Last order 19:50.",
            "placeName": "Ogura Honten",
            "linkType": "food",
            "linkId": "food_miyazaki_nanban"
          },
          {
            "id": "d7_s6",
            "timeFrom": "19:30",
            "timeTo": "20:30",
            "locFrom": "Miyazaki",
            "locTo": "APA Hotel Miyazaki Eki Tachibanadori",
            "category": "stay",
            "desc": "Pack essentials through Wednesday night. Hand over suitcase prepaid to APA Hotel Komagome for 3 March delivery and photograph the tracking slip.",
            "placeName": "APA Hotel Miyazaki Eki Tachibanadori",
            "linkType": "hotel",
            "linkId": "3"
          }
        ],
        "transitLegs": [
          {
            "fare": 2860,
            "kind": "jr",
            "operator": "jr 36+3 black route, car 5 only · basic fare (¥2,860)"
          },
          {
            "fare": 5100,
            "kind": "jr",
            "operator": "jr 36+3 green supplement · car 5 only, includes express charge (¥5,100)"
          },
          {
            "fare": 3630,
            "kind": "nonJr",
            "operator": "prepaid suitcase to tokyo, yamato size 160 allowance (¥3,630)"
          }
        ]
      },
      {
        "day": 8,
        "dow": "Sat",
        "date": "2027-02-27",
        "region": "Miyazaki",
        "routeJp": "Day 8: Aoshima → Udo Jingu → Aoshima",
        "routeEn": "Saturday coast buses and two very different tides",
        "stay": 14900,
        "travelBase": 2000,
        "travelActualAdd": 0,
        "fun": 5000,
        "hotel": "APA Hotel Miyazaki Eki Tachibanadori",
        "hotelUrl": "https://www.apahotel.com/hotel/kyushu-okinawa/miyazaki/miyazakieki-tachibanadori/",
        "passCovered": false,
        "needsAttention": false,
        "jrOnly": 0,
        "totalAllLegs": 2000,
        "legs": [
          "Digital Visit Miyazaki Bus Pass for 27 Feb (¥2,000)"
        ],
        "tip": "Miyazaki tide reference on 27 Feb is high at 09:15 and low at 16:18. Stay off wet ridges. Allow for baseball camp crowds and late buses.",
        "bookingRef": "Booked · Paid",
        "timeSlots": [
          {
            "id": "d8_s5",
            "timeFrom": "06:45",
            "timeTo": "07:10",
            "locFrom": "APA Hotel Miyazaki Eki Tachibanadori",
            "locTo": "APA Hotel Miyazaki Eki Tachibanadori",
            "category": "stay",
            "desc": "If the case is still here, hand it over now. Take lunch, passport and bus pass.",
            "placeName": "APA Hotel Miyazaki Eki Tachibanadori",
            "linkType": "hotel",
            "linkId": "3"
          },
          {
            "id": "d8_s1",
            "timeFrom": "07:40",
            "timeTo": "08:28",
            "locFrom": "Miyazaki Station West 1",
            "locTo": "Aoshima",
            "category": "travel",
            "desc": "Activate Visit Miyazaki Bus Pass (¥2,000). Board Miyazaki Kotsu Route 965 (Nichinan/Obi bound) at West Exit Bay 1 (48 min): Miyazaki Stn 07:40 → Tachibanadori → Miyako City → Airport → Kodomo-no-Kuni → Aoshima 08:28.",
            "placeName": "Aoshima",
            "linkType": "access",
            "linkId": "acc_nichinan"
          },
          {
            "id": "d8_s2",
            "timeFrom": "08:30",
            "timeTo": "11:00",
            "locFrom": "Aoshima",
            "locTo": "Aoshima Shrine",
            "category": "sightseeing",
            "desc": "Cross the bridge and visit the shrine. Miyazaki high tide at 09:15, 158 cm.",
            "placeName": "Aoshima Shrine",
            "linkType": "guide",
            "linkId": "guide_aoshima"
          },
          {
            "id": "d8_s3",
            "timeFrom": "11:00",
            "timeTo": "11:45",
            "locFrom": "Aoshima Shrine",
            "locTo": "Aoshima",
            "category": "meal",
            "desc": "Early lunch. Return to the bus stop for Udo.",
            "placeName": "Aoshima",
            "linkType": "food"
          },
          {
            "id": "d8_s7",
            "timeFrom": "12:03",
            "timeTo": "12:37",
            "locFrom": "Aoshima",
            "locTo": "Udo Jingu",
            "category": "travel",
            "desc": "Board southbound Miyazaki Kotsu Route 965 (Nichinan/Obi bound, 34 min): Aoshima 12:03 → Horikiri Pass / Phoenix → Sun Messe Nichinan → Udo Jingu 12:37 (10–15 min walk via tunnel & stairs to cave shrine).",
            "placeName": "Udo Jingu",
            "linkType": "access",
            "linkId": "acc_nichinan"
          },
          {
            "id": "d8_s4",
            "timeFrom": "12:37",
            "timeTo": "15:15",
            "locFrom": "Udo Jingu",
            "locTo": "Udo Jingu",
            "category": "sightseeing",
            "desc": "Allow for the path and stairs to the cave shrine. Be back at the stop by 15:15.",
            "placeName": "Udo Jingu",
            "linkType": "guide",
            "linkId": "guide_udo"
          },
          {
            "id": "d8_s8",
            "timeFrom": "15:27",
            "timeTo": "16:01",
            "locFrom": "Udo Jingu",
            "locTo": "Aoshima",
            "category": "travel",
            "desc": "Board northbound Miyazaki Kotsu Route 965 (Miyazaki Stn bound, 34 min): Udo Jingu 15:27 → Sun Messe → Horikiri Pass → Aoshima 16:01 (if delayed to 16:32, stay aboard to Miyazaki if light fades).",
            "placeName": "Aoshima",
            "linkType": "access",
            "linkId": "acc_nichinan"
          },
          {
            "id": "d8_s9",
            "timeFrom": "16:01",
            "timeTo": "16:55",
            "locFrom": "Aoshima",
            "locTo": "Devil’s Washboard",
            "category": "sightseeing",
            "desc": "View the exposed rocks from a safe path. Miyazaki low tide at 16:18, 36 cm.",
            "placeName": "Devil’s Washboard",
            "linkType": "guide",
            "linkId": "guide_aoshima_tides"
          },
          {
            "id": "d8_s10",
            "timeFrom": "17:06",
            "timeTo": "18:00",
            "locFrom": "Aoshima",
            "locTo": "Miyazaki Station",
            "category": "travel",
            "desc": "Board northbound Miyazaki Kotsu bus (Miyazaki Stn bound, 54 min): Aoshima 17:06 → Kodomo-no-Kuni → Miyazaki Airport → Miyako City → Tachibanadori → Miyazaki Stn 18:00 (backup 17:40–18:20).",
            "placeName": "Miyazaki Station",
            "linkType": "access",
            "linkId": "acc_nichinan"
          },
          {
            "id": "d8_s6",
            "timeFrom": "18:30",
            "timeTo": "20:15",
            "locFrom": "Miyazaki Station",
            "locTo": "Miyazaki",
            "category": "meal",
            "desc": "Dinner and supplies for a packed lunch. Check both Sunday coaches and the gorge status.",
            "placeName": "Miyazaki",
            "linkType": "food"
          }
        ],
        "transitLegs": [
          {
            "fare": 2000,
            "kind": "nonJr",
            "operator": "digital visit miyazaki bus pass for 27 feb (¥2,000)"
          }
        ]
      },
      {
        "day": 9,
        "dow": "Sun",
        "date": "2027-02-28",
        "region": "Takachiho",
        "routeJp": "Day 9: Takachiho Gorge & Iwato → Kumamoto",
        "routeEn": "Noon boat, then the 16:57 coach takes priority",
        "stay": 4500,
        "travelBase": 11100,
        "travelActualAdd": 0,
        "fun": 5000,
        "hotel": "APA Hotel Kumamoto Sakuramachi Bus Terminal Minami",
        "hotelUrl": "https://www.apahotel.com/hotel/kyushu-okinawa/kumamoto/kumamoto-nichigin/",
        "passCovered": false,
        "needsAttention": false,
        "jrOnly": 0,
        "totalAllLegs": 11100,
        "legs": [
          "Kagura Liner 538 · Miyazaki → Takachiho (¥3,500)",
          "Bag storage by Takachiho Bus Center (¥500)",
          "Gorge taxis, contingency for short rides (¥4,000)",
          "Fureai bus Takachiho ↔ Iwato (¥400)",
          "Takachiho-go 529 · Takachiho → Sakuramachi (¥2,700)"
        ],
        "tip": "Pack lunch and carry small notes. Miss the 13:54 bus and skip Iwato. Return from Iwato at 16:10, recover the bag by 16:35 and protect the 16:57 to Kumamoto.",
        "timeSlots": [
          {
            "id": "d9_s14",
            "timeFrom": "07:30",
            "timeTo": "08:15",
            "locFrom": "APA Hotel Miyazaki Eki Tachibanadori",
            "locTo": "Miyazaki Station",
            "category": "stay",
            "desc": "Check out, bring lunch and find bay C at the west exit.",
            "placeName": "Miyazaki Station",
            "linkType": "hotel",
            "linkId": "3"
          },
          {
            "id": "d9_s1",
            "timeFrom": "08:30",
            "timeTo": "10:55",
            "locFrom": "Miyazaki Station",
            "locTo": "Takachiho Bus Center",
            "category": "travel",
            "desc": "Miyazaki Kotsu 'Kagura Liner' (Line 538, reserved Sunday non-stop express, 2h 25m, ¥3,500): Miyazaki Stn West Bay C 08:30 → [non-stop via expressway, skips Nobeoka] → Takachiho Bus Center 10:55.",
            "placeName": "Takachiho Bus Center",
            "mapUrl": "https://www.google.com/maps/search/?api=1&query=32.70968,131.30914",
            "linkType": "access",
            "linkId": "acc_miyakoh"
          },
          {
            "id": "d9_s7",
            "timeFrom": "10:55",
            "timeTo": "11:30",
            "locFrom": "Takachiho Bus Center",
            "locTo": "Takachiho Gorge",
            "category": "travel",
            "desc": "Store the pack by the bus center for ¥500. Take a taxi to car park 1 at the gorge.",
            "placeName": "Takachiho Gorge boat reception",
            "mapUrl": "https://www.google.com/maps/search/?api=1&query=32.70200,131.30056",
            "linkType": "access",
            "linkId": "acc_gorge"
          },
          {
            "id": "d9_s8",
            "timeFrom": "11:30",
            "timeTo": "12:00",
            "locFrom": "Takachiho Gorge",
            "locTo": "Takachiho Gorge",
            "category": "sightseeing",
            "desc": "Check in for the noon boat with the reservation number. If closed, use open trails instead.",
            "placeName": "Takachiho Gorge",
            "mapUrl": "https://www.google.com/maps/search/?api=1&query=32.70200,131.30056",
            "linkType": "guide",
            "linkId": "guide_takachiho"
          },
          {
            "id": "d9_s2",
            "timeFrom": "12:00",
            "timeTo": "12:30",
            "locFrom": "Takachiho Gorge",
            "locTo": "Takachiho Gorge",
            "category": "sightseeing",
            "desc": "Target one 30-minute boat. Allow for a boarding delay and cut Iwato if needed.",
            "placeName": "Takachiho Gorge",
            "mapUrl": "https://www.google.com/maps/search/?api=1&query=32.70200,131.30056",
            "linkType": "guide",
            "linkId": "guide_takachiho"
          },
          {
            "id": "d9_s3",
            "timeFrom": "12:30",
            "timeTo": "12:40",
            "locFrom": "Takachiho Gorge",
            "locTo": "Takachiho Gorge",
            "category": "meal",
            "desc": "Packed lunch. Finish at the bus center if time is short.",
            "placeName": "Takachiho Gorge",
            "mapUrl": "https://www.google.com/maps/search/?api=1&query=32.70200,131.30056",
            "linkType": "food"
          },
          {
            "id": "d9_s4",
            "timeFrom": "12:40",
            "timeTo": "13:40",
            "locFrom": "Takachiho Gorge",
            "locTo": "Takachiho Bus Center",
            "category": "travel",
            "desc": "Start walking uphill by 12:40 or prearrange a taxi for about 13:00. Skip Iwato if late.",
            "placeName": "Takachiho Bus Center",
            "mapUrl": "https://www.google.com/maps/search/?api=1&query=32.70968,131.30914",
            "linkType": "access",
            "linkId": "acc_gorge"
          },
          {
            "id": "d9_s9",
            "timeFrom": "13:54",
            "timeTo": "14:09",
            "locFrom": "Takachiho Bus Center",
            "locTo": "Iwato",
            "category": "travel",
            "desc": "Takachiho Fureai Bus (Iwato Line, Sunday timetable, 15 min, ¥200 cash): Takachiho Bus Center 13:54 → Takachiho Shrine → Iwato (Amano Iwato Shrine) 14:09.",
            "placeName": "Amano Iwato Shrine",
            "linkType": "access",
            "linkId": "acc_iwato"
          },
          {
            "id": "d9_s10",
            "timeFrom": "14:10",
            "timeTo": "14:30",
            "locFrom": "Iwato",
            "locTo": "Amano Iwato Shrine",
            "category": "sightseeing",
            "desc": "Confirm the viewing at the West Sanctuary rest area and visit the shrine.",
            "placeName": "Amano Iwato Shrine",
            "linkType": "guide",
            "linkId": "guide_amano_iwato"
          },
          {
            "id": "d9_s11",
            "timeFrom": "14:30",
            "timeTo": "14:50",
            "locFrom": "Amano Iwato Shrine",
            "locTo": "Amano Iwato Shrine",
            "category": "sightseeing",
            "desc": "Join the priest-led viewing of the sacred cave if running.",
            "placeName": "Amano Iwato Shrine",
            "linkType": "guide",
            "linkId": "guide_amano_iwato"
          },
          {
            "id": "d9_s12",
            "timeFrom": "14:50",
            "timeTo": "15:55",
            "locFrom": "Amano Iwato Shrine",
            "locTo": "Amano Yasukawara",
            "category": "sightseeing",
            "desc": "Walk ten minutes each way to the separate riverside cave. Be at Iwato stop by 15:55.",
            "placeName": "Amano Yasukawara",
            "linkType": "guide",
            "linkId": "guide_yasu"
          },
          {
            "id": "d9_s13",
            "timeFrom": "16:10",
            "timeTo": "16:25",
            "locFrom": "Iwato",
            "locTo": "Takachiho Bus Center",
            "category": "travel",
            "desc": "Takachiho Fureai Bus (Iwato Line, 15 min, ¥200 cash): Iwato 16:10 → Takachiho Bus Center 16:25. Do not wait for a later bus.",
            "placeName": "Takachiho Bus Center",
            "mapUrl": "https://www.google.com/maps/search/?api=1&query=32.70968,131.30914",
            "linkType": "access",
            "linkId": "acc_iwato"
          },
          {
            "id": "d9_s15",
            "timeFrom": "16:25",
            "timeTo": "16:35",
            "locFrom": "Takachiho Bus Center",
            "locTo": "Takachiho Bus Center",
            "category": "travel",
            "desc": "Retrieve the pack before the office closes at 17:00 and get ready to board.",
            "placeName": "Takachiho Bus Center",
            "mapUrl": "https://www.google.com/maps/search/?api=1&query=32.70968,131.30914",
            "linkType": "access",
            "linkId": "acc_gorge"
          },
          {
            "id": "d9_s5",
            "timeFrom": "16:57",
            "timeTo": "19:50",
            "locFrom": "Takachiho Bus Center",
            "locTo": "Kumamoto Sakuramachi",
            "category": "travel",
            "desc": "Route A→B→C→D: Takachiho-go (Line 529, last direct coach, reserved ¥2,700): Takachiho BC 16:57 → Gokase → Soyo → Takamori Stn (15-min rest) → Asobonosato → Kumamoto Airport → Mashiki IC → Prefectural Office → Torichosuji → Kumamoto Sakuramachi 19:50.",
            "placeName": "Kumamoto Sakuramachi",
            "linkType": "access",
            "linkId": "acc_takachiho_bus"
          },
          {
            "id": "d9_s6",
            "timeFrom": "20:00",
            "timeTo": "21:15",
            "locFrom": "Kumamoto Sakuramachi",
            "locTo": "APA Hotel Kumamoto Sakuramachi Bus Terminal Minami",
            "category": "stay",
            "desc": "Kumamoto Night 1 (booked & paid ¥4,500). 4-min walk from Sakuramachi, check in and eat nearby.",
            "placeName": "APA Hotel Kumamoto Sakuramachi Bus Terminal Minami",
            "linkType": "hotel",
            "linkId": "4"
          }
        ],
        "transitLegs": [
          {
            "fare": 3500,
            "kind": "nonJr",
            "operator": "kagura liner 538 · miyazaki → takachiho (¥3,500)"
          },
          {
            "fare": 500,
            "kind": "nonJr",
            "operator": "bag storage by takachiho bus center (¥500)"
          },
          {
            "fare": 4000,
            "kind": "nonJr",
            "operator": "gorge taxis, contingency for short rides (¥4,000)"
          },
          {
            "fare": 400,
            "kind": "nonJr",
            "operator": "fureai bus takachiho ↔ iwato (¥400)"
          },
          {
            "fare": 2700,
            "kind": "nonJr",
            "operator": "takachiho-go 529 · takachiho → sakuramachi (¥2,700)"
          }
        ],
        "bookingRef": "Booked · Paid"
      },
      {
        "day": 10,
        "dow": "Mon",
        "date": "2027-03-01",
        "region": "Kurokawa Onsen",
        "routeJp": "Day 10: Kumamoto → Kurokawa Onsen",
        "routeEn": "Village walk and the booked Type C stay at Yamamizuki",
        "stay": 67650,
        "travelBase": 3400,
        "travelActualAdd": 0,
        "fun": 5000,
        "hotel": "Yamamizuki (山みず木) — Type C [BOOKED]",
        "hotelUrl": "https://www.489pro-x.com/ja/s/yamamizuki/",
        "passCovered": false,
        "needsAttention": false,
        "jrOnly": 0,
        "totalAllLegs": 3400,
        "legs": [
          "Kyushu Odan 3 · Sakuramachi → Kurokawa (¥3,400)"
        ],
        "tip": "Request a 14:45 pickup and next-day drop-off by 10:25. Confirm dinner time. Enjoy Yuakari only if rides both ways are agreed in advance.",
        "bookingRef": "Booked (Type C · Half-Board)",
        "timeSlots": [
          {
            "id": "d10_s1",
            "timeFrom": "08:35",
            "timeTo": "11:15",
            "locFrom": "Kumamoto Sakuramachi",
            "locTo": "Kurokawa Onsen",
            "category": "travel",
            "desc": "Route A→B→C→D: Kyushu Odan Bus 3 (reserved ¥3,400; reach Bay 6 by 08:15): Sakuramachi Bay 6 08:35 → Torichosuji → Prefectural Office → Kumamoto Airport → Aso Stn (10:14 arr / 10-min rest / 10:24 dep) → Minami-Oguni → Kurokawa Onsen 11:15.",
            "placeName": "Kurokawa Onsen",
            "linkType": "access",
            "linkId": "acc_oudan_bus"
          },
          {
            "id": "d10_s2",
            "timeFrom": "11:25",
            "timeTo": "13:00",
            "locFrom": "Kurokawa Onsen",
            "locTo": "Kurokawa Onsen",
            "category": "meal",
            "desc": "Village lunch. Confirm the pickup location and time with the inn.",
            "placeName": "Kurokawa Onsen",
            "linkType": "food"
          },
          {
            "id": "d10_s3",
            "timeFrom": "13:00",
            "timeTo": "14:30",
            "locFrom": "Kurokawa Onsen",
            "locTo": "Kurokawa Onsen",
            "category": "sightseeing",
            "desc": "Walk the riverside in daylight, then return to the bus stop.",
            "placeName": "Kurokawa Onsen",
            "linkType": "guide",
            "linkId": "guide_kurokawa"
          },
          {
            "id": "d10_s7",
            "timeFrom": "14:45",
            "timeTo": "15:00",
            "locFrom": "Kurokawa Onsen",
            "locTo": "Yamamizuki (山みず木) — Type C [BOOKED]",
            "category": "travel",
            "desc": "Requested shuttle time. Use only once the inn has confirmed it.",
            "placeName": "Yamamizuki (山みず木) — Type C [BOOKED]",
            "mapUrl": "https://www.google.com/maps/search/?api=1&query=33.07821,131.15687",
            "linkType": "guide",
            "linkId": "guide_yamamizuki"
          },
          {
            "id": "d10_s4",
            "timeFrom": "15:00",
            "timeTo": "18:00",
            "locFrom": "Kurokawa Onsen",
            "locTo": "Yamamizuki (山みず木) — Type C [BOOKED]",
            "category": "stay",
            "desc": "Check in for the booked Type C room. Enjoy the stream-view bath and confirm tomorrow’s drop-off.",
            "placeName": "Yamamizuki (山みず木) — Type C [BOOKED]",
            "mapUrl": "https://www.google.com/maps/search/?api=1&query=33.07821,131.15687",
            "linkType": "hotel",
            "linkId": "5"
          },
          {
            "id": "d10_s5",
            "timeFrom": "18:15",
            "timeTo": "20:00",
            "locFrom": "Yamamizuki (山みず木) — Type C [BOOKED]",
            "locTo": "Yamamizuki (山みず木) — Type C [BOOKED]",
            "category": "meal",
            "desc": "Kaiseki with the booked basashi add-on. Follow the inn’s confirmed dinner time.",
            "placeName": "Yamamizuki (山みず木) — Type C [BOOKED]",
            "mapUrl": "https://www.google.com/maps/search/?api=1&query=33.07821,131.15687",
            "linkType": "food",
            "linkId": "food_yamamizuki_kaiseki"
          },
          {
            "id": "d10_s6",
            "timeFrom": "20:00",
            "timeTo": "21:30",
            "locFrom": "Yamamizuki (山みず木) — Type C [BOOKED]",
            "locTo": "Kurokawa Onsen",
            "category": "sightseeing",
            "desc": "Relax at the inn. Visit Yuakari only if dinner allows and both rides are arranged.",
            "placeName": "Kurokawa Onsen",
            "linkType": "guide",
            "linkId": "guide_kurokawa"
          }
        ],
        "transitLegs": [
          {
            "fare": 3400,
            "kind": "nonJr",
            "operator": "kyushu odan 3 · sakuramachi → kurokawa (¥3,400)"
          }
        ]
      },
      {
        "day": 11,
        "dow": "Tue",
        "date": "2027-03-02",
        "region": "Kumamoto",
        "routeJp": "Day 11: Kurokawa → Aso → Kusasenri → Kumamoto",
        "routeEn": "Reserve the direct 16:07 coach from Aso Volcano Museum",
        "stay": 5000,
        "travelBase": 4600,
        "travelActualAdd": 0,
        "fun": 5000,
        "hotel": "APA Hotel Kumamoto Sakuramachi Bus Terminal Minami",
        "hotelUrl": "https://www.apahotel.com/hotel/kyushu-okinawa/kumamoto/kumamoto-nichigin/",
        "passCovered": false,
        "needsAttention": false,
        "jrOnly": 0,
        "totalAllLegs": 4600,
        "legs": [
          "Kyushu Odan 2 · Kurokawa → Aso Station (¥1,600)",
          "Aso mountain bus · Aso Station → Kusasenri (¥1,000)",
          "Direct coach · Aso Volcano Museum → Sakuramachi (¥2,000)"
        ],
        "tip": "Keep the pack with you. The direct coach bypasses Aso Station. Check the mountain roads, burn notices, bus operation and volcanic alert before leaving. No crater visit planned.",
        "timeSlots": [
          {
            "id": "d11_s1",
            "timeFrom": "08:00",
            "timeTo": "10:10",
            "locFrom": "Yamamizuki (山みず木) — Type C [BOOKED]",
            "locTo": "Yamamizuki (山みず木) — Type C [BOOKED]",
            "category": "stay",
            "desc": "Breakfast and check-out. Confirm the roads and bus operation before starting for Aso.",
            "placeName": "Yamamizuki (山みず木) — Type C [BOOKED]",
            "mapUrl": "https://www.google.com/maps/search/?api=1&query=33.07821,131.15687",
            "linkType": "hotel",
            "linkId": "5"
          },
          {
            "id": "d11_s9",
            "timeFrom": "10:10",
            "timeTo": "10:25",
            "locFrom": "Yamamizuki (山みず木) — Type C [BOOKED]",
            "locTo": "Kurokawa Onsen",
            "category": "travel",
            "desc": "Arrange transport to the bus stop by 10:25. Keep all bags with you today.",
            "placeName": "Kurokawa Onsen",
            "linkType": "guide",
            "linkId": "guide_yamamizuki"
          },
          {
            "id": "d11_s2",
            "timeFrom": "10:45",
            "timeTo": "11:33",
            "locFrom": "Kurokawa Onsen",
            "locTo": "Aso Station",
            "category": "travel",
            "desc": "Kyushu Odan Bus 2 (reserved ¥1,600, 48 min): Kurokawa Onsen 10:45 → Minami-Oguni → Aso Stn 11:33. Join the Bay 1 mountain bus line immediately.",
            "placeName": "Aso Station",
            "linkType": "access",
            "linkId": "acc_oudan_bus"
          },
          {
            "id": "d11_s7",
            "timeFrom": "11:50",
            "timeTo": "12:16",
            "locFrom": "Aso Station",
            "locTo": "Kusasenri Aso Volcano Museum",
            "category": "travel",
            "desc": "Sanko Aso Tozan Line (unreserved, Bay 1, 26 min, ¥1,000): Aso Stn 11:50 → Bochu → Kusasenri Aso Volcano Museum 12:16 (backup 12:45–13:11).",
            "placeName": "Kusasenri Aso Volcano Museum",
            "linkType": "access",
            "linkId": "acc_aso_bus"
          },
          {
            "id": "d11_s3",
            "timeFrom": "12:16",
            "timeTo": "13:10",
            "locFrom": "Kusasenri",
            "locTo": "New Kusasenri",
            "category": "meal",
            "desc": "Akaushi bowl by the grassland. Shorten lunch if on the later bus.",
            "placeName": "New Kusasenri",
            "linkType": "food",
            "linkId": "food_aso_akaushi"
          },
          {
            "id": "d11_s4",
            "timeFrom": "13:10",
            "timeTo": "15:30",
            "locFrom": "Kusasenri",
            "locTo": "Kusasenri",
            "category": "sightseeing",
            "desc": "Walk the open grassland paths and visit the volcano museum. Stay outside restricted areas.",
            "placeName": "Kusasenri",
            "linkType": "guide",
            "linkId": "guide_aso"
          },
          {
            "id": "d11_s8",
            "timeFrom": "15:30",
            "timeTo": "15:45",
            "locFrom": "Kusasenri",
            "locTo": "Kusasenri Aso Volcano Museum",
            "category": "travel",
            "desc": "Find the Kumamoto-bound stop by 15:45. Check the destination before boarding.",
            "placeName": "Kusasenri Aso Volcano Museum",
            "linkType": "access",
            "linkId": "acc_aso_direct"
          },
          {
            "id": "d11_s5",
            "timeFrom": "16:07",
            "timeTo": "17:47",
            "locFrom": "Kusasenri Aso Volcano Museum",
            "locTo": "Kumamoto Sakuramachi",
            "category": "travel",
            "desc": "Route A→B→C→D: Sanko Aso Sanjo Line Direct Coach (reserved ¥2,000, skips Aso Stn): Kusasenri Aso Volcano Museum 16:07 → Aso Farmland 16:26 → Dondokoyu 16:32 → Ozu Stn South 16:56 → Kumamoto Airport 17:10 → Prefectural Office → Torichosuji → Kumamoto Sakuramachi 17:47.",
            "placeName": "Kumamoto Sakuramachi",
            "linkType": "access",
            "linkId": "acc_aso_direct"
          },
          {
            "id": "d11_s6",
            "timeFrom": "18:00",
            "timeTo": "20:00",
            "locFrom": "Kumamoto Sakuramachi",
            "locTo": "APA Hotel Kumamoto Sakuramachi Bus Terminal Minami",
            "category": "stay",
            "desc": "Kumamoto Night 2 (separate booking, booked & paid ¥5,000). Dinner and packed lunch for tomorrow.",
            "placeName": "APA Hotel Kumamoto Sakuramachi Bus Terminal Minami",
            "linkType": "hotel",
            "linkId": "6"
          }
        ],
        "transitLegs": [
          {
            "fare": 1600,
            "kind": "nonJr",
            "operator": "kyushu odan 2 · kurokawa → aso station (¥1,600)"
          },
          {
            "fare": 1000,
            "kind": "nonJr",
            "operator": "aso mountain bus · aso station → kusasenri (¥1,000)"
          },
          {
            "fare": 2000,
            "kind": "nonJr",
            "operator": "direct coach · aso volcano museum → sakuramachi (¥2,000)"
          }
        ],
        "bookingRef": "Booked · Paid"
      },
      {
        "day": 12,
        "dow": "Wed",
        "date": "2027-03-03",
        "region": "Tokyo",
        "routeJp": "Day 12: Takamori & Kamishikimi → Kumamoto Airport → Tokyo",
        "routeEn": "Weekday shrine loop and the last direct 15:00 airport bus",
        "stay": 10150,
        "travelBase": 19280,
        "travelActualAdd": 0,
        "fun": 5000,
        "hotel": "APA Hotel Komagome",
        "hotelUrl": "https://www.apahotel.com/hotel/syutoken/tokyo/komagome-ekimae/",
        "passCovered": false,
        "needsAttention": false,
        "jrOnly": 870,
        "totalAllLegs": 4280,
        "legs": [
          "Kumamoto tram A to Kumamoto Station (¥200)",
          "JR Hohi Line · Kumamoto → Tateno (¥870)",
          "Minamiaso Railway · Tateno → Takamori (¥550)",
          "Takamori tourist office bag storage (¥300)",
          "Takamori town loop to the shrine and back (¥400)",
          "Takamori-go bus to Kumamoto Airport (¥1,160)",
          "Flight allowance · Solaseed 20 / NH2420 KMJ 19:00 → HND 20:35, unbooked (¥15,000)",
          "Tokyo Monorail / JR Haneda T2 → Hamamatsucho → Komagome, allowance (¥800)"
        ],
        "tip": "Catch the 07:30 Tram A with packed lunch. Be at Kamishikimi stop by 13:40 for 13:56 bus. Queue at Takamori by 14:35 for 15:00 airport bus. From Haneda take Monorail → Hamamatsucho → JR Yamanote directly to Komagome.",
        "timeSlots": [
          {
            "id": "d12_s8",
            "timeFrom": "07:00",
            "timeTo": "07:25",
            "locFrom": "APA Hotel Kumamoto Sakuramachi Bus Terminal Minami",
            "locTo": "APA Hotel Kumamoto Sakuramachi Bus Terminal Minami",
            "category": "stay",
            "desc": "Check out with a packed lunch and walk to Keitokuko-mae.",
            "placeName": "APA Hotel Kumamoto Sakuramachi Bus Terminal Minami",
            "linkType": "hotel",
            "linkId": "6"
          },
          {
            "id": "d12_s9",
            "timeFrom": "07:30",
            "timeTo": "08:00",
            "locFrom": "Keitokuko-mae",
            "locTo": "Kumamoto Station",
            "category": "travel",
            "desc": "Kumamoto Tram Line A (Tasakibashi bound, 15 min, ¥200, Suica OK): Keitokuko-mae 07:30 or 07:39 → Karashimacho → Gofukumachi → Gionbashi → Kumamoto-ekimae. Buy ¥1,420 paper through ticket to Takamori.",
            "placeName": "Kumamoto Station",
            "linkType": "access",
            "linkId": "acc_kuma_tram"
          },
          {
            "id": "d12_s1",
            "timeFrom": "08:15",
            "timeTo": "08:52",
            "locFrom": "Kumamoto Station",
            "locTo": "Higo-Ozu Station",
            "category": "travel",
            "desc": "JR Hohi Line Local (37 min): Kumamoto 08:15 → Shin-Suizenji → Musashizuka → Hikarinomori → Higo-Ozu 08:52 (if on Suica, tap out here and buy Minamiaso ticket).",
            "placeName": "Higo-Ozu Station",
            "mapUrl": "https://www.google.com/maps/search/?api=1&query=32.87730,130.86600",
            "linkType": "access",
            "linkId": "acc_hohi"
          },
          {
            "id": "d12_s10",
            "timeFrom": "09:26",
            "timeTo": "10:15",
            "locFrom": "Higo-Ozu Station",
            "locTo": "Takamori Station",
            "category": "travel",
            "desc": "Minamiaso Railway through train (49 min): Higo-Ozu 09:26 → Seta → Tateno (stay on board!) → Hakusui-Kogen → Takamori 10:15.",
            "placeName": "Takamori Station",
            "linkType": "access",
            "linkId": "acc_minamiaso"
          },
          {
            "id": "d12_s11",
            "timeFrom": "10:15",
            "timeTo": "10:30",
            "locFrom": "Takamori Station",
            "locTo": "Takamori Station",
            "category": "travel",
            "desc": "Leave the pack at tourist information for ¥300 only if time allows. Prioritise the bus.",
            "placeName": "Takamori Station",
            "linkType": "guide",
            "linkId": "guide_takamori"
          },
          {
            "id": "d12_s12",
            "timeFrom": "10:30",
            "timeTo": "10:46",
            "locFrom": "Takamori Station",
            "locTo": "Kamishikimi Kumanoza Shrine entrance",
            "category": "travel",
            "desc": "Takamori Town Bus (Kamishikimi Line, 16 min, ¥200 cash): Takamori Ekimae 10:30 → Takamori Chuo → Rakudayama Koen Iriguchi → Tsukimawari Park → Kyukamura Minamiaso → Kamishikimi Kumanoza Shrine Entrance 10:46.",
            "placeName": "Kamishikimi Kumanoza Shrine entrance",
            "linkType": "access",
            "linkId": "acc_town"
          },
          {
            "id": "d12_s2",
            "timeFrom": "10:46",
            "timeTo": "12:15",
            "locFrom": "Kamishikimi Kumanoza Shrine entrance",
            "locTo": "Kamishikimi Kumanoza Shrine",
            "category": "sightseeing",
            "desc": "Lantern-lined steps and the shrine. Continue to Ugeto-iwa if footing is good.",
            "placeName": "Kamishikimi Kumanoza Shrine",
            "linkType": "guide",
            "linkId": "guide_kamishikimi"
          },
          {
            "id": "d12_s3",
            "timeFrom": "12:15",
            "timeTo": "13:40",
            "locFrom": "Kamishikimi Kumanoza Shrine",
            "locTo": "Kamishikimi Kumanoza Shrine entrance",
            "category": "meal",
            "desc": "Eat the packed lunch at a suitable rest spot. Return to the entrance stop by 13:40.",
            "placeName": "Kamishikimi Kumanoza Shrine entrance",
            "linkType": "food"
          },
          {
            "id": "d12_s7",
            "timeFrom": "13:56",
            "timeTo": "14:24",
            "locFrom": "Kamishikimi Kumanoza Shrine entrance",
            "locTo": "Takamori Station",
            "category": "travel",
            "desc": "Takamori Town Bus (Kamishikimi Loop, 28 min, ¥200 cash): Kamishikimi Kumanoza Shrine Entrance 13:56 → Omuta → Shimoaraigawa → Takamori Stn 14:24.",
            "placeName": "Takamori Station",
            "linkType": "access",
            "linkId": "acc_town"
          },
          {
            "id": "d12_s13",
            "timeFrom": "14:24",
            "timeTo": "14:35",
            "locFrom": "Takamori Station",
            "locTo": "Takamori Station",
            "category": "sightseeing",
            "desc": "Collect the pack and ¥500 prewritten goshuin at the tourist office. Queue by 14:35.",
            "placeName": "Takamori Station",
            "linkType": "guide",
            "linkId": "guide_takamori"
          },
          {
            "id": "d12_s4",
            "timeFrom": "15:00",
            "timeTo": "16:03",
            "locFrom": "Takamori Station",
            "locTo": "Kumamoto Airport",
            "category": "travel",
            "desc": "Sanko Rapid Takamori-go (last direct bus, unreserved, 63 min, ¥1,160): Takamori Stn 15:00 → Asobonosato → Nishihara → Kumamoto Airport 16:03. Taxi backup: 0967-62-0383.",
            "placeName": "Kumamoto Airport",
            "linkType": "access",
            "linkId": "acc_takamori_bus"
          },
          {
            "id": "d12_s14",
            "timeFrom": "16:03",
            "timeTo": "18:50",
            "locFrom": "Kumamoto Airport",
            "locTo": "Kumamoto Airport",
            "category": "meal",
            "desc": "Early meal, check-in and security. Follow the boarding time on the ticket.",
            "placeName": "Kumamoto Airport",
            "linkType": "access",
            "linkId": "acc_ana_kmj"
          },
          {
            "id": "d12_s5",
            "timeFrom": "19:00",
            "timeTo": "20:35",
            "locFrom": "Kumamoto Airport",
            "locTo": "Haneda Airport",
            "category": "travel",
            "desc": "Proposed Solaseed 20 / NH2420 to Haneda. Alternative ANA 650 at 20:25.",
            "placeName": "Haneda Airport",
            "linkType": "access",
            "linkId": "acc_ana_kmj"
          },
          {
            "id": "d12_s15",
            "timeFrom": "21:00",
            "timeTo": "22:15",
            "locFrom": "Haneda Airport T2",
            "locTo": "Komagome Station",
            "category": "travel",
            "desc": "Route A→B→C: Tokyo Monorail Haneda Express Haneda T2 → Hamamatsucho (18 min, ¥520) → JR Yamanote Line (counter-clockwise via Tokyo/Ueno, 21 min, ¥210): Hamamatsucho → Tokyo → Ueno → Nippori → Tabata → Komagome Stn. (Alt: Keikyu to Shinagawa 14 min → JR Yamanote 28 min.)",
            "placeName": "Komagome Station",
            "linkType": "access",
            "linkId": "acc_daimon",
            "mapUrl": "https://www.google.com/maps/search/?api=1&query=35.73649,139.74687"
          },
          {
            "id": "d12_s6",
            "timeFrom": "22:15",
            "timeTo": "22:45",
            "locFrom": "Komagome Station",
            "locTo": "APA Hotel Komagome",
            "category": "stay",
            "desc": "2-min walk from Komagome North Exit. Late check-in for two booked & paid nights (3–5 Mar, ¥20,300) and collect prepaid suitcase sent from Miyazaki.",
            "placeName": "APA Hotel Komagome",
            "mapUrl": "https://www.google.com/maps/search/?api=1&query=35.73844,139.74587",
            "linkType": "hotel",
            "linkId": "7"
          }
        ],
        "transitLegs": [
          {
            "fare": 200,
            "kind": "nonJr",
            "operator": "kumamoto tram a to kumamoto station (¥200)"
          },
          {
            "fare": 870,
            "kind": "jr",
            "operator": "jr hohi line · kumamoto → tateno (¥870)"
          },
          {
            "fare": 550,
            "kind": "nonJr",
            "operator": "minamiaso railway · tateno → takamori (¥550)"
          },
          {
            "fare": 300,
            "kind": "nonJr",
            "operator": "takamori tourist office bag storage (¥300)"
          },
          {
            "fare": 400,
            "kind": "nonJr",
            "operator": "takamori town loop to the shrine and back (¥400)"
          },
          {
            "fare": 1160,
            "kind": "nonJr",
            "operator": "takamori-go bus to kumamoto airport (¥1,160)"
          },
          {
            "fare": 15000,
            "kind": "air",
            "operator": "flight allowance · solaseed 20 / nh2420 kmj 19:00 → hnd 20:35, unbooked (¥15,000)"
          },
          {
            "fare": 800,
            "kind": "nonJr",
            "operator": "tokyo monorail / jr haneda t2 → hamamatsucho → komagome, allowance (¥800)"
          }
        ],
        "bookingRef": "Booked · Paid"
      },
      {
        "day": 13,
        "dow": "Thu",
        "date": "2027-03-04",
        "region": "Tokyo",
        "routeJp": "Day 13: Shinjuku Gyoen → Nezu Shrine → Yanaka",
        "routeEn": "Plum, early cherries and the old neighbourhood",
        "stay": 10150,
        "travelBase": 1200,
        "travelActualAdd": 0,
        "fun": 5000,
        "hotel": "APA Hotel Komagome",
        "hotelUrl": "https://www.apahotel.com/hotel/syutoken/tokyo/komagome-ekimae/",
        "passCovered": false,
        "needsAttention": false,
        "jrOnly": 600,
        "totalAllLegs": 1200,
        "legs": [
          "Tokyo subway and JR local fares, estimate (¥1,200)"
        ],
        "tip": "Swap 4 and 5 March if Thursday offers the clearer Fuji view. For plum, consider Yushima Tenjin in place of part of the Yanaka walk.",
        "timeSlots": [
          {
            "id": "d13_s1",
            "timeFrom": "09:30",
            "timeTo": "12:00",
            "locFrom": "Komagome Station",
            "locTo": "Shinjuku Gyoen",
            "category": "sightseeing",
            "desc": "Route A→B→C: JR Yamanote Line (clockwise, 15 min) Komagome → Sugamo → Ikebukuro → Shinjuku → 10-min walk from South Exit (or Marunouchi 1 stop to Shinjuku-gyoemmae) for plum & early cherry blossoms.",
            "placeName": "Shinjuku Gyoen",
            "linkType": "guide",
            "linkId": "guide_gyoen"
          },
          {
            "id": "d13_s2",
            "timeFrom": "12:15",
            "timeTo": "13:15",
            "locFrom": "Shinjuku Gyoen",
            "locTo": "Shinjuku",
            "category": "meal",
            "desc": "Lunch in Shinjuku, then cross town to Nezu.",
            "placeName": "Shinjuku",
            "linkType": "food",
            "linkId": "food_tokyo_ramen"
          },
          {
            "id": "d13_s3",
            "timeFrom": "14:15",
            "timeTo": "15:45",
            "locFrom": "Shinjuku",
            "locTo": "Nezu Shrine",
            "category": "sightseeing",
            "desc": "Route A→B→C: Tokyo Metro Marunouchi Line Shinjuku → Otemachi (16 min) → Chiyoda Line Otemachi → Shin-Ochanomizu → Yushima → Nezu Stn (6 min) → 5-min walk to Nezu Shrine & torii.",
            "placeName": "Nezu Shrine",
            "linkType": "guide",
            "linkId": "guide_nezu"
          },
          {
            "id": "d13_s4",
            "timeFrom": "15:45",
            "timeTo": "17:30",
            "locFrom": "Nezu Shrine",
            "locTo": "Yanaka",
            "category": "sightseeing",
            "desc": "Walk Nezu Shrine → Yanaka Ginza → Nippori/Sendagi (or Yushima Tenjin if plum peaks). Easy return to APA Komagome via JR Yamanote Nippori → Tabata → Komagome (2 stops, 4 min) or Namboku Line Todaimae → Komagome.",
            "placeName": "Yanaka Ginza",
            "linkType": "guide",
            "linkId": "guide_tokyo"
          },
          {
            "id": "d13_s5",
            "timeFrom": "18:30",
            "timeTo": "20:15",
            "locFrom": "Yanaka",
            "locTo": "Komagome",
            "category": "meal",
            "desc": "Dinner near Komagome / Sugamo / Ikebukuro (close to APA Komagome). Confirm tomorrow's Matsuda weather and luggage locker plan.",
            "placeName": "Komagome",
            "linkType": "food",
            "mapUrl": "https://www.google.com/maps/search/?api=1&query=35.73649,139.74687"
          }
        ],
        "transitLegs": [
          {
            "fare": 1200,
            "kind": "mixed",
            "operator": "tokyo subway and jr local fares, estimate (¥1,200)",
            "jrFare": 600
          }
        ],
        "bookingRef": "Booked · Paid"
      },
      {
        "day": 14,
        "dow": "Fri",
        "date": "2027-03-05",
        "region": "Kanagawa",
        "routeJp": "Day 14: Matsuda from Shinjuku, weather permitting",
        "routeEn": "Choose one outing after checking bloom and visibility",
        "stay": 4000,
        "travelBase": 1960,
        "travelActualAdd": 0,
        "fun": 5000,
        "hotel": "Ritz Carlton Omiya",
        "hotelUrl": "",
        "passCovered": false,
        "needsAttention": false,
        "jrOnly": 0,
        "totalAllLegs": 1960,
        "legs": [
          "JR Yamanote Komagome → Shinjuku & Shinjuku → Omiya allowance (¥360)",
          "Odakyu Shinjuku ↔ Shin-Matsuda, regular trains (¥1,600)"
        ],
        "tip": "Check festival dates, access and flowers before leaving. If Matsuda has faded, choose ONE of Kawazu, Mito, Miho or Fujikawa from the guides. Reprice any change.",
        "timeSlots": [
          {
            "id": "d14_s1",
            "timeFrom": "07:30",
            "timeTo": "09:30",
            "locFrom": "Komagome Station",
            "locTo": "Shin-Matsuda Station",
            "category": "travel",
            "desc": "Route A→B→C: Check out of APA Komagome → JR Yamanote Komagome → Ikebukuro → Shinjuku (15 min; store suitcase in Shinjuku coin locker) → Odakyu Rapid Exp/Exp (~80–85 min, ¥800): Shinjuku → Noborito → Shin-Yurigaoka → Machida → Ebina → Hon-Atsugi → Hadano → Shin-Matsuda.",
            "placeName": "Shin-Matsuda Station",
            "mapUrl": "https://www.google.com/maps/search/?api=1&query=35.34458,139.13937",
            "linkType": "access",
            "linkId": "acc_matsuda"
          },
          {
            "id": "d14_s2",
            "timeFrom": "09:30",
            "timeTo": "10:00",
            "locFrom": "Shin-Matsuda Station",
            "locTo": "Nishihirabatake Park",
            "category": "sightseeing",
            "desc": "Walk uphill for about 25 minutes. Check park access and any festival admission.",
            "placeName": "Nishihirabatake Park",
            "mapUrl": "https://www.google.com/maps/search/?api=1&query=35.35154,139.13707",
            "linkType": "guide",
            "linkId": "guide_matsuda"
          },
          {
            "id": "d14_s3",
            "timeFrom": "10:00",
            "timeTo": "12:15",
            "locFrom": "Nishihirabatake Park",
            "locTo": "Nishihirabatake Park",
            "category": "sightseeing",
            "desc": "Explore the slopes for early cherry blossoms and views of Fuji if clear.",
            "placeName": "Nishihirabatake Park",
            "mapUrl": "https://www.google.com/maps/search/?api=1&query=35.35154,139.13707",
            "linkType": "guide",
            "linkId": "guide_matsuda"
          },
          {
            "id": "d14_s4",
            "timeFrom": "12:15",
            "timeTo": "14:00",
            "locFrom": "Nishihirabatake Park",
            "locTo": "Shin-Matsuda Station",
            "category": "meal",
            "desc": "Walk back downhill for lunch in Matsuda. Keep the return flexible.",
            "placeName": "Shin-Matsuda Station",
            "mapUrl": "https://www.google.com/maps/search/?api=1&query=35.34458,139.13937",
            "linkType": "food"
          },
          {
            "id": "d14_s5",
            "timeFrom": "14:00",
            "timeTo": "16:00",
            "locFrom": "Shin-Matsuda Station",
            "locTo": "Shinjuku Station",
            "category": "travel",
            "desc": "Odakyu Odawara Line (~85 min, ¥800): Shin-Matsuda → Hadano → Hon-Atsugi → Machida → Shinjuku Stn. Retrieve suitcase from locker.",
            "placeName": "Shinjuku Station",
            "linkType": "access",
            "linkId": "acc_matsuda"
          },
          {
            "id": "d14_s6",
            "timeFrom": "16:30",
            "timeTo": "18:30",
            "locFrom": "Shinjuku Station",
            "locTo": "Omoide Yokocho",
            "category": "meal",
            "desc": "Casual early dinner in Shinjuku (Omoide Yokocho).",
            "placeName": "Omoide Yokocho",
            "linkType": "food"
          },
          {
            "id": "d14_s7",
            "timeFrom": "18:45",
            "timeTo": "19:45",
            "locFrom": "Shinjuku Station",
            "locTo": "Ritz Carlton Omiya",
            "category": "stay",
            "desc": "Route A→B→C: Direct JR Shonan-Shinjuku or Saikyo Line Rapid (~32 min): Shinjuku → Ikebukuro → Akabane → Urawa → Omiya Stn → arrive at Ritz Carlton Omiya (2 nights, 5–7 Mar).",
            "placeName": "Ritz Carlton Omiya",
            "mapUrl": "https://www.google.com/maps/search/?api=1&query=35.90639,139.62389",
            "linkType": "hotel",
            "linkId": "8"
          }
        ],
        "transitLegs": [
          {
            "fare": 360,
            "kind": "nonJr",
            "operator": "jr yamanote komagome → shinjuku & shinjuku → omiya allowance (¥360)"
          },
          {
            "fare": 1600,
            "kind": "nonJr",
            "operator": "odakyu shinjuku ↔ shin-matsuda, regular trains (¥1,600)"
          }
        ]
      },
      {
        "day": 15,
        "dow": "Sat",
        "date": "2027-03-06",
        "region": "Tokyo",
        "routeJp": "Day 15: Hamarikyu → Ginza → farewell dinner",
        "routeEn": "Keep the afternoon light and pack tonight",
        "stay": 4000,
        "travelBase": 1200,
        "travelActualAdd": 0,
        "fun": 5000,
        "hotel": "Ritz Carlton Omiya",
        "hotelUrl": "",
        "passCovered": false,
        "needsAttention": false,
        "jrOnly": 600,
        "totalAllLegs": 1200,
        "legs": [
          "Tokyo subway and JR local fares, estimate (¥1,200)"
        ],
        "tip": "Skip Rikugien if shopping runs long. Confirm tomorrow’s flight and rail plan. Pack with purchases accessible for any tax refund inspection.",
        "timeSlots": [
          {
            "id": "d15_s1",
            "timeFrom": "09:30",
            "timeTo": "12:15",
            "locFrom": "Omiya Station",
            "locTo": "Hamarikyu Gardens",
            "category": "sightseeing",
            "desc": "Route A→B→C: Direct JR Ueno-Tokyo Line (Utsunomiya/Takasaki, ~37 min): Omiya → Urawa → Akabane → Ueno → Tokyo → Shimbashi Stn → 10-min walk via Shiodome to Hamarikyu Gardens (Otemon Gate).",
            "placeName": "Hamarikyu Gardens",
            "linkType": "guide",
            "linkId": "guide_hama"
          },
          {
            "id": "d15_s2",
            "timeFrom": "12:30",
            "timeTo": "13:45",
            "locFrom": "Hamarikyu Gardens",
            "locTo": "Ginza",
            "category": "meal",
            "desc": "Walk toward Ginza for lunch.",
            "placeName": "Ginza",
            "linkType": "food"
          },
          {
            "id": "d15_s3",
            "timeFrom": "14:00",
            "timeTo": "15:45",
            "locFrom": "Ginza",
            "locTo": "Rikugien",
            "category": "sightseeing",
            "desc": "Optional: JR Yamanote (Yurakucho/Shimbashi → Komagome, ~20 min) → 7-min walk to Rikugien (last entry 16:30). Skip if shopping or packing needs time.",
            "placeName": "Rikugien",
            "linkType": "guide",
            "linkId": "guide_rikugien"
          },
          {
            "id": "d15_s4",
            "timeFrom": "16:15",
            "timeTo": "17:45",
            "locFrom": "Rikugien",
            "locTo": "Shinjuku",
            "category": "shopping",
            "desc": "Last purchases in Shinjuku. Keep tax-free goods accessible.",
            "placeName": "Shinjuku",
            "linkType": "shopping"
          },
          {
            "id": "d15_s5",
            "timeFrom": "18:15",
            "timeTo": "20:30",
            "locFrom": "Shinjuku",
            "locTo": "Shinjuku",
            "category": "meal",
            "desc": "Farewell dinner for one. Reserve a counter seat in advance if needed.",
            "placeName": "Shinjuku",
            "linkType": "food"
          },
          {
            "id": "d15_s6",
            "timeFrom": "21:00",
            "timeTo": "22:00",
            "locFrom": "Shinjuku",
            "locTo": "Ritz Carlton Omiya",
            "category": "stay",
            "desc": "Direct JR Shonan-Shinjuku / Saikyo Line (~32 min): Shinjuku → Ikebukuro → Akabane → Omiya → Ritz Carlton Omiya. Pack, verify terminal & keep tax-free items accessible.",
            "placeName": "Ritz Carlton Omiya",
            "mapUrl": "https://www.google.com/maps/search/?api=1&query=35.90639,139.62389",
            "linkType": "hotel",
            "linkId": "8"
          }
        ],
        "transitLegs": [
          {
            "fare": 1200,
            "kind": "mixed",
            "operator": "tokyo subway and jr local fares, estimate (¥1,200)",
            "jrFare": 600
          }
        ]
      },
      {
        "day": 16,
        "dow": "Sun",
        "date": "2027-03-07",
        "region": "Tokyo",
        "routeJp": "Day 16: Tokyo Marathon morning → airport",
        "routeEn": "Provisional Narita plan only · verify flight, airport and terminal",
        "stay": 0,
        "travelBase": 3510,
        "travelActualAdd": 0,
        "fun": 5000,
        "hotel": "Departure Day (No Stay)",
        "hotelUrl": "",
        "passCovered": false,
        "needsAttention": false,
        "jrOnly": 3330,
        "totalAllLegs": 3510,
        "legs": [
          "JR Shonan-Shinjuku / Saikyo Omiya → Shinjuku, provisional allowance (¥180)",
          "Narita Express 13, provisional pending flight (¥3,330)"
        ],
        "tip": "The 14:00 Narita departure is provisional — rebuild once ticket is confirmed. Departing from Omiya, travel by rail (or Nippori + Keisei Skyliner to completely bypass Shinjuku marathon road closures) and arrive 3h+ before flight.",
        "timeSlots": [
          {
            "id": "d16_s1",
            "timeFrom": "07:00",
            "timeTo": "07:45",
            "locFrom": "Ritz Carlton Omiya",
            "locTo": "Ritz Carlton Omiya",
            "category": "stay",
            "desc": "Check out early. The remaining times assume a 14:00 Narita flight and must be confirmed.",
            "placeName": "Ritz Carlton Omiya",
            "mapUrl": "https://www.google.com/maps/search/?api=1&query=35.90639,139.62389",
            "linkType": "hotel",
            "linkId": "8"
          },
          {
            "id": "d16_s5",
            "timeFrom": "07:45",
            "timeTo": "08:50",
            "locFrom": "Omiya Station",
            "locTo": "Shinjuku Station",
            "category": "travel",
            "desc": "Leg 1: Direct JR Shonan-Shinjuku or Saikyo Line (~32 min): Omiya → Ikebukuro → Shinjuku Stn (stays on rail away from marathon road closures). Faster Shinjuku-free alt: JR Omiya → Nippori (25 min) → Keisei Skyliner (36 min) directly to Narita T1.",
            "placeName": "Shinjuku Station",
            "linkType": "access",
            "linkId": "acc_omiya_jr"
          },
          {
            "id": "d16_s2",
            "timeFrom": "09:05",
            "timeTo": "10:28",
            "locFrom": "Shinjuku Station",
            "locTo": "Narita Airport",
            "category": "travel",
            "desc": "Leg 2: Provisional JR Narita Express 13 (¥3,330): Shinjuku 09:05 → Shibuya → Shinagawa → Tokyo → Narita T2/3 10:24 → T1 10:28. (For Haneda instead: direct Limousine Bus from Omiya West Exit Bay 10 ¥2,000, or JR → Shinagawa → Keikyu.)",
            "placeName": "Narita Airport",
            "linkType": "access",
            "linkId": "acc_nex"
          },
          {
            "id": "d16_s3",
            "timeFrom": "10:30",
            "timeTo": "13:45",
            "locFrom": "Narita Airport",
            "locTo": "Narita Airport",
            "category": "sightseeing",
            "desc": "Complete any tax-free inspection before checked bag drop, then security, lunch and the gate.",
            "placeName": "Narita Airport",
            "linkType": "guide",
            "linkId": "guide_taxfree"
          },
          {
            "id": "d16_s4",
            "timeFrom": "14:00",
            "timeTo": "14:15",
            "locFrom": "Narita Airport",
            "locTo": "Narita Airport",
            "category": "travel",
            "desc": "Placeholder for departure to Singapore. Replace the airport, time and fare from the confirmed ticket.",
            "placeName": "Narita Airport",
            "linkType": "access",
            "linkId": "acc_return"
          }
        ],
        "transitLegs": [
          {
            "fare": 180,
            "kind": "nonJr",
            "operator": "jr shonan-shinjuku / saikyo omiya → shinjuku, provisional allowance (¥180)"
          },
          {
            "fare": 3330,
            "kind": "jr",
            "operator": "narita express 13, provisional pending flight (¥3,330)"
          }
        ]
      }
    ],
    "hotelMeta": {
      "ritz carlton omiya": {
        "url": "",
        "access": "Friends' place in Omiya (JR Shonan-Shinjuku / Saikyo / Ueno-Tokyo / Keihin-Tohoku Hub).",
        "highlights": "20 Feb (1n · ¥4,000) and 5–7 Mar (2n · ¥4,000/night). Confirm 21 Feb luggage plan and 7 Mar airport departure route."
      },
      "apa hotel & resort hakata ekihigashi": {
        "url": "https://www.apahotel.com/resort/hakataeki-higashi/",
        "access": "4-min walk from Hakata Station, Chikushi Exit.",
        "highlights": "Booked & paid 21–23 Feb (2n · ¥25,000 total, ¥12,500/night). Advise arrival ~22:30 after NH273. Leave suitcase here on D4 morning."
      },
      "apa hotel kagoshima chuo ekimae": {
        "url": "https://www.apahotel.com/hotel/kyushu-okinawa/kagoshima/kagoshimachuo-ekimae/",
        "access": "1-min walk opposite Kagoshima-Chuo Station East Exit.",
        "highlights": "Booked & paid 23–26 Feb (3n · ¥25,000 total, ~¥8,333/night). Leave suitcase here for Sakurajima & Kirishima day trips; bring aboard 36+3 on Friday."
      },
      "apa hotel miyazaki eki tachibanadori": {
        "url": "https://www.apahotel.com/hotel/kyushu-okinawa/miyazaki/miyazakieki-tachibanadori/",
        "access": "6-min walk along Tachibanadori from Miyazaki Station West Exit.",
        "highlights": "Booked & paid 26–28 Feb (2n · ¥29,800 total, ¥14,900/night). Send suitcase prepaid via Yamato to APA Hotel Komagome for 3 Mar delivery."
      },
      "apa hotel kumamoto sakuramachi bus terminal minami": {
        "url": "https://www.apahotel.com/hotel/kyushu-okinawa/kumamoto/kumamoto-nichigin/",
        "access": "4-min walk from Sakuramachi Bus Terminal; Keitokuko-mae tram stop is 3 min away.",
        "highlights": "Booked & paid as two separate nights: 28 Feb (¥4,500) and 2 Mar (¥5,000). Check out before Kurokawa; on 3 Mar catch the 07:30 Tram A."
      },
      "yamamizuki (山みず木) — type c [booked]": {
        "url": "https://www.489pro-x.com/ja/s/yamamizuki/",
        "access": "Pre-arranged ryokan shuttle from Kurokawa Onsen bus stop (+81 967 44 0336).",
        "highlights": "Booked (pay on site) 1 Mar · Type C with stream-view semi-open-air bath, half-board + basashi, ¥67,650. Request 14:45 pickup & 10:25 next-day drop-off."
      },
      "apa hotel komagome": {
        "url": "https://www.apahotel.com/hotel/syutoken/tokyo/komagome-ekimae/",
        "access": "2-min walk from Komagome Station North Exit (JR Yamanote Line & Tokyo Metro Namboku Line).",
        "highlights": "Booked & paid 3–5 Mar (2n · ¥20,300 total, ¥10,150/night). Confirm late check-in (~22:15) and prepaid Yamato suitcase receipt for 3 Mar."
      }
    },
    "stayBookingRefs": {
      "2027-02-21|apa hotel & resort hakata ekihigashi": "Booked · Paid",
      "2027-02-23|apa hotel kagoshima chuo ekimae": "Booked · Paid",
      "2027-02-26|apa hotel miyazaki eki tachibanadori": "Booked · Paid",
      "2027-02-28|apa hotel kumamoto sakuramachi bus terminal minami": "Booked · Paid",
      "2027-03-01|yamamizuki (山みず木) — type c [booked]": "Booked (Type C · Half-Board)",
      "2027-03-02|apa hotel kumamoto sakuramachi bus terminal minami": "Booked · Paid",
      "2027-03-03|apa hotel komagome": "Booked · Paid"
    },
    "food": [
      {
        "id": "food_hakata_issou",
        "region": "Fukuoka",
        "dish": "Creamy Tonkotsu 'Pork Cappuccino' Ramen",
        "place": "Hakata Issou (Hakata Ekihigashi Main)",
        "url": "https://www.hakata-issou.com/access/",
        "tabelogScore": "★3.72",
        "tabelogUrl": "https://tabelog.com/fukuoka/A4001/A400101/40032701/",
        "transitLevel": "easy",
        "transitText": "🟢 Hakata Station east side",
        "sourceTag": "Kyushu · Dec 2026",
        "note": "11:00–midnight or until soup runs out. Optional after NH273, with D3 dinner as backup.",
        "tried": false
      },
      {
        "id": "food_dazaifu_umegae",
        "region": "Fukuoka",
        "dish": "Fresh Grilled Umegae-mochi & Matcha",
        "place": "Kasanoya (Dazaifu Tenmangu Sandō)",
        "url": "https://dazaifu.org/introduce/shop346/",
        "tabelogScore": "★3.66",
        "tabelogUrl": "https://tabelog.com/fukuoka/A4003/A400301/40006129/",
        "transitLevel": "easy",
        "transitText": "🟢 On the approach to Dazaifu Tenmangu",
        "sourceTag": "Kyushu · Dec 2026",
        "note": "09:00–18:00. Buy fresh umegae-mochi to go before the 10:52 bus.",
        "tried": false
      },
      {
        "id": "food_kagoshima_kurobuta",
        "region": "Kagoshima",
        "dish": "Kurobuta Black Pork Rosu Tonkatsu",
        "place": "Kurokatsu-tei (Kagoshima-Chuo Main)",
        "url": "https://www.kurokatutei.net/honten/honten.html",
        "tabelogScore": "★3.49",
        "tabelogUrl": "https://tabelog.com/kagoshima/A4601/A460101/46000074/",
        "transitLevel": "easy",
        "transitText": "🟢 About 9 minutes from Kagoshima-Chuo",
        "sourceTag": "Kyushu · Dec 2026",
        "note": "Chuocho 16-9. Dinner 17:00–22:30, last order 22:00. D4 or after Kirishima on D6.",
        "tried": false
      },
      {
        "id": "food_miyazaki_nanban",
        "region": "Miyazaki",
        "dish": "Original Miyazaki Chicken Nanban",
        "place": "Ogura Honten (Miyazaki Tachibanadori)",
        "url": "https://www.ogurachain.com/tenpo.html",
        "tabelogScore": "★3.51",
        "tabelogUrl": "https://tabelog.com/miyazaki/A4501/A450101/45000012/",
        "transitLevel": "easy",
        "transitText": "🟢 Tachibanadori Higashi 3-4-24",
        "sourceTag": "Kyushu · Dec 2026",
        "note": "Friday dinner opens at 17:00. Last order 19:50. Aim for 18:00 for chicken nanban.",
        "tried": false
      },
      {
        "id": "food_takachiho_beef",
        "region": "Takachiho",
        "dish": "Takachiho beef lunch · backup",
        "place": "Takachiho Gyu Restaurant Nagomi",
        "url": "https://miyazaki.mz-ja.or.jp/pages/251/",
        "tabelogScore": "★3.71",
        "tabelogUrl": "https://tabelog.com/miyazaki/A4505/A450502/45004655/",
        "transitLevel": "bus",
        "transitText": "🟡 In town, near the bus centre",
        "sourceTag": "Kyushu · Dec 2026",
        "note": "Only if the boat is cancelled. Lunch 11:00–14:30. Keep the 13:54 bus if going to Iwato.",
        "tried": false
      },
      {
        "id": "food_yamamizuki_kaiseki",
        "region": "Kurokawa Onsen",
        "dish": "Seasonal Kaiseki & Kumamoto Basashi",
        "place": "Yamamizuki Dining (Standard Plan + Basashi)",
        "url": "https://yamamizuki.com/dish/",
        "tabelogScore": "★3.57",
        "tabelogUrl": "https://tabelog.com/kumamoto/A4302/A430203/43000260/",
        "transitLevel": "easy",
        "transitText": "🟢 At Yamamizuki",
        "sourceTag": "Kyushu · Dec 2026",
        "note": "Included with the stay. Confirm dinner time at check-in. The rating covers the inn.",
        "tried": false
      },
      {
        "id": "food_aso_akaushi",
        "region": "Kumamoto",
        "dish": "Aso Red Beef (Akaushi) Donburi",
        "place": "Kusasenri Shokudo · New Kusasenri",
        "url": "https://www.newkusasenri.com/",
        "tabelogScore": "★3.40",
        "tabelogUrl": "https://tabelog.com/kumamoto/A4302/A430201/43017385/",
        "transitLevel": "easy",
        "transitText": "🟢 At the Kusasenri museum bus stop",
        "sourceTag": "Kyushu · Dec 2026",
        "note": "Akaushi bowl at the food court by the grassland. Aim for lunch on arrival at 12:16.",
        "tried": false
      },
      {
        "id": "food_takamori_dengaku",
        "region": "Kumamoto",
        "dish": "Grilled dengaku · optional",
        "place": "Takamori Dengaku no Sato",
        "url": "https://www.dengakunosato.com/eigyouannai.html",
        "tabelogScore": "★3.49",
        "tabelogUrl": "https://tabelog.com/kumamoto/A4302/A430202/43000684/",
        "transitLevel": "bus",
        "transitText": "One noon taxi from the shrine, then the town bus",
        "sourceTag": "Kyushu · Dec 2026",
        "note": "Only with solo seating and a noon taxi confirmed. Reach らくだ山公園入口 by 14:00. Take 14:14 to Takamori Station at 14:24. Add the taxi fare.",
        "tried": false
      },
      {
        "id": "food_tokyo_ramen",
        "region": "Tokyo",
        "dish": "Tokyo meals",
        "place": "Tokyo · Choose nearby",
        "url": "",
        "tabelogScore": "",
        "tabelogUrl": "",
        "transitLevel": "easy",
        "transitText": "Choose near the day’s route",
        "sourceTag": "Flexible",
        "note": "Choose on the day.",
        "tried": false
      }
    ],
    "access": [
      {
        "id": "acc_keisei",
        "area": "Tokyo",
        "day": "D1",
        "place": "Narita T1 → Nippori → Omiya (Keisei + JR)",
        "url": "https://keisei.ekitan.com/search/timetable/station/682-7/d1?dw=1",
        "note": "Saturday from Narita T1: Keisei Access Express (18:29 / 19:15 / 19:55) or Skyliner to Nippori (36–60 min), then JR transfer gate → Keihin-Tohoku / Utsunomiya / Takasaki Line to Omiya (~25–30 min). Note: direct ON Liner bus to Omiya is currently suspended."
      },
      {
        "id": "acc_tokyo",
        "area": "Tokyo",
        "day": "D2, D13–16",
        "place": "Tokyo Metro & JR (Omiya / Komagome / Shinjuku)",
        "url": "https://www.tokyometro.jp/en/subwaymap/index.html",
        "note": "Omiya ↔ Shinjuku/Shibuya: direct JR Shonan-Shinjuku or Saikyo Line (~32–38 min). Komagome ↔ Shinjuku: JR Yamanote Line (15 min). Omiya ↔ Shimbashi (Hamarikyu): direct JR Ueno-Tokyo Line (~37 min)."
      },
      {
        "id": "acc_ana_fuk",
        "area": "Tokyo",
        "day": "D2",
        "place": "ANA NH273 · Haneda T2 → Fukuoka (+ Omiya access)",
        "url": "https://www.ana.co.jp/guide/plan/airinfo/dom-timetable/pdf/timetable_all_20270201_20270327.pdf#page=3",
        "note": "Booked & paid Sun 21 Feb 19:35–21:40. Omiya → Haneda T2: JR Ueno-Tokyo Line to Shinagawa (~42 min) → Keikyu Airport Rapid Ltd Exp (~14 min), or direct Airport Limousine Bus from Omiya West Exit Bay 10 (~70–90 min, ¥2,000)."
      },
      {
        "id": "acc_fuk_subway",
        "area": "Fukuoka",
        "day": "D2, D4",
        "place": "Fukuoka City Subway Kuko Line (Airport ↔ Hakata ↔ Tenjin)",
        "url": "https://subway.city.fukuoka.lg.jp/eng/",
        "note": "Domestic terminal → Higashi-Hie → Hakata (2 stops, 5 min, ¥260). On D4: Hakata → Gion → Nakasu-Kawabata → Tenjin (3 stops, 5 min, ¥210), then 7-min underground walk to Nishitetsu Fukuoka (Tenjin)."
      },
      {
        "id": "acc_jr_pickup",
        "area": "Fukuoka",
        "day": "D3",
        "place": "Hakata · JR West ticket collection",
        "url": "https://www.westjr.co.jp/global/en/howto/train-reservation/receive/",
        "note": "For prepaid English bookings bring the physical payment card, five-digit reservation number starting with 4 and four-digit ID. Use a compatible machine outside the gates or ask at the counter."
      },
      {
        "id": "acc_fukuma",
        "area": "Fukuoka",
        "day": "D3",
        "place": "JR Kagoshima Line · Hakata → Fukuma (outbound)",
        "url": "https://www.jrkyushu-timetable.jp/cgi-bin/sp/sp-tt_dep.cgi/2828301/",
        "note": "Weekday 08:35 Semi-Rapid/Rapid → Yoshizuka → Kashii → Koga → Fukuma 08:58 (23 min, ¥560). If JR ticket pickup runs over, take the next train stopping at Fukuma."
      },
      {
        "id": "acc_nishitetsu",
        "area": "Fukuoka",
        "day": "D3",
        "place": "Fukuma Stn (Miyaji Exit) ↔ Miyajidake (Nishitetsu Bus 1-1)",
        "url": "https://dmofukutsu.com/content/miyajidake-access/",
        "note": "From Fukuma Stn Miyaji Exit, take Nishitetsu Bus Route 1-1 (Tsuyazaki-bashi / Koyo-dai bound) to Miyajidake-jinja-mae (~6 min, ¥210, IC OK). Walk ~25 min (2 km, flat) if post-sunset bus queues are long."
      },
      {
        "id": "acc_dazaifu",
        "area": "Fukuoka",
        "day": "D4",
        "place": "Hakata → Tenjin → Futsukaichi → Dazaifu (step-by-step rail)",
        "url": "https://www.dazaifutenmangu.or.jp/en/plan/getting-to-dazaifu-tenmangu/",
        "note": "1) Subway Kuko Line: Hakata → Tenjin (5 min, ¥210) → 2) 7-min walk to Nishitetsu Fukuoka (Tenjin) → 3) Nishitetsu Tenjin-Omuta Line (Exp/Ltd Exp): Tenjin → Yakuin → Ohashi → Nishitetsu Futsukaichi (~15 min) → 4) Nishitetsu Dazaifu Line: Futsukaichi → Gojo → Dazaifu (5 min, ¥480 Nishitetsu). Alt: Direct Tabito bus from Hakata Bus Terminal Bay 11 (~40 min, ¥700)."
      },
      {
        "id": "acc_kamado",
        "area": "Fukuoka",
        "day": "D4",
        "place": "Mahoroba-go Bus (Uchiyama Line) · Dazaifu → Kamado (PDF)",
        "url": "https://www.city.dazaifu.lg.jp/uploaded/attachment/28098.pdf",
        "note": "23 Feb Holiday timetable: Dazaifu Station 10:52 → Uchiyama (Kamado Shrine) 11:00 (8 min, ¥100 flat cash/IC). Do not miss the 10:52 departure."
      },
      {
        "id": "acc_kamado_return",
        "area": "Fukuoka",
        "day": "D4",
        "place": "Mahoroba-go Bus (Uchiyama Line) · Return PDF (Uchiyama → Dazaifu)",
        "url": "https://www.city.dazaifu.lg.jp/uploaded/attachment/28100.pdf",
        "note": "Uchiyama 12:10 → Dazaifu Station 12:19 (backup 12:40 → 12:49). If delayed, grab an ekiben at Hakata and prioritize suitcase pickup at APA."
      },
      {
        "id": "acc_sakura",
        "area": "Fukuoka",
        "day": "D4",
        "place": "Kyushu Shinkansen Sakura 755 · Hakata → Kagoshima-Chuo",
        "url": "https://www.jrkyushu-timetable.jp/cgi-bin/sp/sp-tt_dep.cgi/2828300/",
        "note": "Hakata 15:01 → Shin-Tosu → Kurume → Kumamoto → Sendai → Kagoshima-Chuo 16:34 (1h 33m, ¥11,950 reserved). Backup: Sakura 407 at 15:36. Reserve oversized-bag seat if >160 cm. 2+2 window seats are A/D."
      },
      {
        "id": "acc_cute",
        "area": "Kagoshima",
        "day": "D5",
        "place": "CUTE one-day pass",
        "url": "https://www.kagoshima-yokanavi.jp/article/mobileCUTE-usage",
        "note": "¥1,400 for city transport, the ferry and Island View. JR is separate. For city trams and buses outside the pass use cash or a supported contactless card."
      },
      {
        "id": "acc_ferry",
        "area": "Kagoshima",
        "day": "D5",
        "place": "Sakurajima ferry",
        "url": "https://www.city.kagoshima.lg.jp/sakurajima-ferry/koro-jikoku/documents/202510heijitujikokuhyou2.pdf",
        "note": "From Kagoshima Port take 09:20 or 09:40. Allow 20 minutes each crossing. On return walk to JR Kagoshima Station. Ask staff about Suica as electronic money if paying separately."
      },
      {
        "id": "acc_kagoshima_kotsu",
        "area": "Kagoshima",
        "day": "D5",
        "place": "Sakurajima Island View Loop Bus (Official PDF)",
        "url": "https://www.kotsu-city-kagoshima.jp/wp/wp-content/uploads/2026/10/19b0ccb7636fddf90a1cda2a24229445.pdf#page=2",
        "note": "Covered by CUTE pass. Sakurajima Port 11:00 → Visitor Center → Karasujima (5-min stop) → Akamizu (8-min stop) → Yunohira Observatory (15-min stop) → Sakurajima Port 11:55. Backup loop: 11:30–12:25."
      },
      {
        "id": "acc_sengan",
        "area": "Kagoshima",
        "day": "D5",
        "place": "JR Nippo Line · Sengan-en → Kagoshima-Chuo (return timetable)",
        "url": "https://www.jrkyushu-timetable.jp/cgi-bin/sp/sp-tt_dep.cgi/1132001/",
        "note": "Sengan-en 16:55 → Kagoshima → Kagoshima-Chuo 17:10 (2 stops, ¥240; NOT covered by CUTE — pay via IC/ticket). Backups: 17:17, 17:30."
      },
      {
        "id": "acc_kr_train",
        "area": "Kagoshima",
        "day": "D6",
        "place": "JR Nippo Line · Kagoshima-Chuo → Kirishima-Jingu (Kirishima 6)",
        "url": "https://www.jrkyushu-timetable.jp/cgi-bin/sp/sp-tt_dep.cgi/2900702/",
        "note": "Kagoshima-Chuo 08:49 (Ltd Exp Kirishima 6) → Kagoshima → Hayato → Kokubu → Kirishima-Jingu Stn 09:38 (49 min, ¥2,220 reserved). Buy the digital tabiwa bus pass beforehand (station counter opens at 10:00, after the 09:51 bus)."
      },
      {
        "id": "acc_kirishima",
        "area": "Kagoshima",
        "day": "D6",
        "place": "Kagoshima Kotsu Bus Route 41 · Kirishima ↔ Maruo ↔ Kokubu (PDF)",
        "url": "https://www.city-kirishima.jp/kikaku/kurashi/kotsukikan/bus/documents/20261001citybus.pdf#page=2",
        "note": "1) Kirishima-Jingu Stn 09:51 (Iwasaki Hotel bound) → Kirishima Jingu 10:04. 2) Kirishima Jingu (Akamatsuso stop) 13:09 → Shinwa-no-Sato → Maruo 13:24. 3) Maruo Stop ③ 14:08 (Kokubu Stn bound) → Kirishima Jingu → Kirishima-Jingu Stn (stay aboard!) → Shigehisa → Kokubu Stn 15:02."
      },
      {
        "id": "acc_kokubu",
        "area": "Kagoshima",
        "day": "D6",
        "place": "JR Nippo Line · Kokubu → Kagoshima-Chuo (return timetable)",
        "url": "https://www.jrkyushu-timetable.jp/cgi-bin/sp/sp-tt_dep.cgi/2895901/",
        "note": "Kokubu 15:12 Local → Hayato → Kajiki → Aira → Kagoshima → Kagoshima-Chuo 15:53 (41 min, ¥760). Backup if bus delays: Ltd Exp Kirishima 11 at 15:49–16:24 (express supplement extra)."
      },
      {
        "id": "acc_kirishima_pass",
        "area": "Kagoshima",
        "day": "D6",
        "place": "Digital Kirishima bus day pass",
        "url": "https://app.tabi-wester.westjr.co.jp/eticketDetails?id=N8001200",
        "note": "¥1,500 on tabiwa from 25 Jan at 09:00 SGT / 10:00 JST. Test the app before travelling and show its live ticket on 25 Feb. Keep cash as a backup."
      },
      {
        "id": "acc_kirishima_loop",
        "area": "Kagoshima",
        "day": "D6",
        "place": "Alternative only · mountain loop",
        "url": "https://www.city-kirishima.jp/kirikan/kanko/bus/documents/renzanenglish.pdf",
        "note": "Only with open roads and confirmed service. Start at 07:40 with a taxi arranged from the station. Take 11:09 to Maruo and 12:30 from ①. Confirm the 15:30 return before leaving."
      },
      {
        "id": "acc_jr36p3",
        "area": "Kagoshima",
        "day": "D7",
        "place": "36+3 Black Route · Car 5 only (with omotenashi stops)",
        "url": "https://www.jrkyushu-36plus3.jp/guidance/green/friday/",
        "note": "Fri 26 Feb: Kagoshima-Chuo (Track 4) 11:22 → Kinko Bay views → Kirishima-Jingu Stn (12:49–13:14, 25-min hosted stop: footbath & stalls) → Osumi-Okawara Stn (~45-min hosted marche/cafe stop) → Miyazaki 15:40. Car 5 Green seat ONLY (¥2,860 + ¥5,100 = ¥7,960)."
      },
      {
        "id": "acc_36_search",
        "area": "Kagoshima",
        "day": "D7",
        "place": "JR West English search for 36PLUS3",
        "url": "https://e5489.jr-odekake.net/e5489/ibpc/CBTrainEntryExternalPC?LANG=en&inputSequenceFromId=jrwibdirect",
        "note": "Kagoshima-chuo to Miyazaki, 26 Feb at 11:20. No transfers, clear Use Shinkansen, keep limited expresses. Select 36PLUS3 at 11:22, Green Car, regular ticket with base fare. Verify Car 5 before paying."
      },
      {
        "id": "acc_jr_pass",
        "area": "Kagoshima",
        "day": "D7",
        "place": "Why individual tickets win",
        "url": "https://www.jrkyushu.co.jp/english/pdf/36plus3_additional.pdf",
        "note": "For 24–26 Feb, JR fares total ¥11,380. Even with a ¥11,000 Southern Kyushu pass the ¥5,100 Car 5 supplement is extra. Buy the full ¥7,960 ticket once."
      },
      {
        "id": "acc_kr_backup",
        "area": "Kagoshima",
        "day": "D7",
        "place": "If Car 5 sells out · regular express to Miyazaki",
        "url": "https://www.jrkyushu.co.jp/english/pdf/timetable_20260314_20270228.pdf#page=11",
        "note": "Retry cancellations in Car 5 only. For transport use Kirishima 10 at 11:50–13:58 or Kirishima 12 at 13:55–16:04. Check the timetable and price separately."
      },
      {
        "id": "acc_luggage",
        "area": "Miyazaki",
        "day": "D7–8",
        "place": "Yamato Prepaid Luggage · Miyazaki → APA Hotel Komagome",
        "url": "https://www.kuronekoyamato.co.jp/ytc/search/estimate/ichiran.html",
        "note": "Kyushu → Kanto: size 140 ¥3,250 or size 160 ¥3,630. Address to APA Hotel Komagome for 3 Mar delivery; write guest name, reading, check-in date & booking ref. Photograph the tracking slip."
      },
      {
        "id": "acc_miyastops",
        "area": "Miyazaki",
        "day": "D8–9",
        "place": "Miyazaki Station west exit bays",
        "url": "https://www.miyakoh.co.jp/rosen/noriba/miyazaki.html",
        "note": "Saturday use bay 1 for Aoshima. Sunday use bay C for the Kagura Liner. Allow time for spring camp queues."
      },
      {
        "id": "acc_nichinan",
        "area": "Miyazaki",
        "day": "D8",
        "place": "Miyazaki Kotsu Route 965 · Miyazaki ↔ Aoshima ↔ Udo (Sat PDF)",
        "url": "https://www.miyakoh.co.jp/rosen/0_jikoku/2-09_20261001.pdf#page=2",
        "note": "Board Route 965 (Nichinan/Obi bound) at Miyazaki Stn West Bay 1: 1) Miyazaki 07:40 → Tachibanadori → Miyako City → Airport → Kodomo-no-Kuni → Aoshima 08:28. 2) Aoshima (southbound) 12:03 → Horikiri Pass → Sun Messe → Udo Jingu 12:37. 3) Udo (northbound) 15:27 → Aoshima 16:01 (backup 16:32). 4) Aoshima 17:06 → Miyazaki 18:00 (backup 17:40–18:20)."
      },
      {
        "id": "acc_miyakoh",
        "area": "Miyazaki",
        "day": "D9",
        "place": "Kagura Liner (Line 538) · Miyazaki → Takachiho (non-stop)",
        "url": "https://www.miyakoh.co.jp/express/takachiho.html",
        "note": "Weekend-only reserved non-stop express (no intermediate stops, skips Nobeoka). Miyazaki Stn West Bay C 08:30 → Takachiho Bus Center 10:55 (2h 25m, ¥3,500). If sold out, switch to the 06:53 Nichirin 4 via Nobeoka."
      },
      {
        "id": "acc_nobeoka",
        "area": "Miyazaki",
        "day": "D9",
        "place": "Backup via Nobeoka",
        "url": "https://www.miyakoh.co.jp/rosen/0_jikoku/6-01_20261001.pdf#page=2",
        "note": "Nichirin 4, Miyazaki 06:53 → Nobeoka 08:03. Local bus from bay 2 at 08:45 → Takachiho 10:14. Recheck Sunday times."
      },
      {
        "id": "acc_gorge",
        "area": "Takachiho",
        "day": "D9",
        "place": "Bag storage at Takachiho Bus Center",
        "url": "https://takachiho-kanko.info/sightseeing/23/",
        "note": "Tourist office ¥500, closes 17:00. Ask for a taxi down to 第1御塩井駐車場. Reserve ¥4,000 for short rides. Aim to retrieve the bag at 16:25–16:35."
      },
      {
        "id": "acc_taka_taxi",
        "area": "Takachiho",
        "day": "D9",
        "place": "Takachiho taxi arrangements",
        "url": "https://www.miyakoh-taxi.com/reservation/",
        "note": "Request a pickup around 11:00 at the bus center and, if needed, 13:00 at car park 1. Confirm availability in advance. Carry small notes."
      },
      {
        "id": "acc_iwato",
        "area": "Takachiho",
        "day": "D9",
        "place": "Takachiho Fureai Bus (Iwato Line) · Takachiho BC ↔ Iwato (PDF)",
        "url": "https://www.miyakoh.co.jp/rosen/0_jikoku/7-01_20261001.pdf",
        "note": "Sunday schedule: Takachiho Bus Center 13:54 → Takachiho Shrine → Iwato (Amano Iwato Shrine) 14:09; return Iwato 16:10 → Bus Center 16:25 (¥200 cash each way). Skip Iwato if boat delays miss 13:54; protect the 16:57 coach."
      },
      {
        "id": "acc_takachiho_bus",
        "area": "Takachiho",
        "day": "D9",
        "place": "Takachiho-go (Line 529) · Takachiho → Takamori → Airport → Sakuramachi",
        "url": "https://www.sankobus.jp/bus/takachiho/jikoku/",
        "note": "Last direct coach, reserved (¥2,700): Takachiho BC 16:57 → Gokase → Soyo → Takamori Stn (15-min rest) → Asobonosato → Kumamoto Airport → Mashiki IC → Prefectural Office → Torichosuji → Sakuramachi 19:50. Direct PDF also saved."
      },
      {
        "id": "acc_oudan_bus",
        "area": "Kurokawa Onsen",
        "day": "D10–11",
        "place": "Kyushu Odan Bus 3 & 2 · Sakuramachi ↔ Aso Stn ↔ Kurokawa",
        "url": "https://www.sankobus.jp/bus/oudan/jikoku/",
        "note": "1 Mar Odan 3 (¥3,400): Sakuramachi Bay 6 08:35 → Torichosuji → Prefectural Office → Kumamoto Airport → Aso Stn (10:14 arr / 10-min rest / 10:24 dep) → Minami-Oguni → Kurokawa 11:15. 2 Mar Odan 2 (¥1,600): Kurokawa 10:45 → Aso Stn 11:33. Direct PDFs also saved."
      },
      {
        "id": "acc_aso_bus",
        "area": "Kumamoto",
        "day": "D11",
        "place": "Sanko Aso Tozan Line · Aso Stn (Bay 1) → Kusasenri (PDF)",
        "url": "https://www.sankobus.jp/busportal/wp-content/uploads/tt-asotozansen-20260511.pdf",
        "note": "Unreserved, first-come. Queue immediately at Aso Stn Bay 1 for 11:50 → Bochu → Kusasenri Aso Volcano Museum 12:16 (26 min, ¥1,000; backup 12:45–13:11). Carry your pack — return coach bypasses Aso Stn."
      },
      {
        "id": "acc_aso_direct",
        "area": "Kumamoto",
        "day": "D11",
        "place": "Sanko Aso Sanjo Line Direct Coach · Kusasenri → Sakuramachi (Booking)",
        "url": "https://japanbusonline.com/en/CourseSearch/14300020001",
        "note": "Reserve from 2 Feb (¥2,000, skips Aso Stn): Aso-sanjo 16:00 → Kusasenri Aso Volcano Museum 16:07 → Aso Farmland 16:26 → Dondokoyu 16:32 → Ozu Stn South 16:56 → Kumamoto Airport 17:10 → Prefectural Office → Torichosuji → Sakuramachi 17:47. Be at stop by 15:45."
      },
      {
        "id": "acc_aso_backup",
        "area": "Kumamoto",
        "day": "D11",
        "place": "Aso Station backup if the direct coach is full",
        "url": "https://www.sankobus.jp/bus/yamabiko/jikoku/",
        "note": "If full, descend 15:45–16:13 and try Yamabiko 16:35–18:00 to Sakuramachi. If the direct bus is missed, descend 16:35–17:03, then check JR at 17:25 or 17:50."
      },
      {
        "id": "acc_aso_status",
        "area": "Kumamoto",
        "day": "D11",
        "place": "Sanko bus operations",
        "url": "https://www.sankobus.jp/unkojokyo/",
        "note": "Check both the mountain line and the direct coach on the day. If roads close, check an Odan extension to Kumamoto or JR from Aso."
      },
      {
        "id": "acc_kuma_tram",
        "area": "Kumamoto",
        "day": "D12",
        "place": "Kumamoto City Tram Line A · Keitokuko-mae → Kumamoto Stn",
        "url": "https://www.kotsu-kumamoto.jp/timetable/pub/detail.aspx?c_id=42&d_id=37&p_s=1&t_cd=20",
        "note": "Tram A (Tasakibashi bound) at 07:30 or 07:39: Keitokuko-mae → Karashimacho → Gofukumachi → Gionbashi → Kumamoto-ekimae (~15 min, ¥200, Suica OK). Buy the ¥1,420 paper through ticket to Takamori at JR."
      },
      {
        "id": "acc_hohi",
        "area": "Kumamoto",
        "day": "D12",
        "place": "JR Hohi Main Line · Kumamoto → Higo-Ozu",
        "url": "https://www.jrkyushu-timetable.jp/cgi-bin/sp/sp-tt_dep.cgi/2862604/",
        "note": "Kumamoto 08:15 Local → Shin-Suizenji → Musashizuka → Hikarinomori → Higo-Ozu 08:52 (37 min). If using Suica for JR, tap out at Higo-Ozu and buy a paper ticket for Minamiaso Railway."
      },
      {
        "id": "acc_minamiaso",
        "area": "Kumamoto",
        "day": "D12",
        "place": "Minamiaso Railway Through Train · Higo-Ozu → Tateno → Takamori (PDF)",
        "url": "https://www.mt-torokko.com/wp-content/uploads/2026/12/timetable_20261201.pdf",
        "note": "Higo-Ozu 09:26 → Seta → Tateno (stay on board!) → Minamiaso-Mizu-no-Umareru-Sato → Takamori 10:15 (49 min; ¥1,420 paper through fare from Kumamoto)."
      },
      {
        "id": "acc_town",
        "area": "Kumamoto",
        "day": "D12",
        "place": "Takamori Town Bus (Kamishikimi Line) · Takamori ↔ Shrine (PDF)",
        "url": "https://www.sankobus.jp/busportal/wp-content/uploads/tt-comm_takamori-kamishikimi-20250701.pdf",
        "note": "Outbound: Takamori Ekimae 10:30 → Takamori Chuo → Rakudayama Koen Iriguchi → Tsukimawari Park → Kyukamura Minamiaso → Kamishikimi Kumanoza Shrine Entrance 10:46 (16 min, ¥200 cash). Return: same stop 13:56 → Omuta → Shimoaraigawa → Takamori Stn 14:24 (28 min, ¥200 cash)."
      },
      {
        "id": "acc_takamori_bus",
        "area": "Kumamoto",
        "day": "D12",
        "place": "Sanko Rapid Takamori-go · Takamori Stn → Kumamoto Airport (PDF)",
        "url": "https://www.sankobus.jp/busportal/wp-content/uploads/tt-takamori-fromtakamori-20250401.pdf",
        "note": "Last direct airport bus, unreserved (¥1,160 cash/contactless): Takamori Stn 15:00 → Asobonosato → Nishihara → Kumamoto Airport 16:03 (63 min). Queue by 14:35. Urgent taxi backup: 0967-62-0383."
      },
      {
        "id": "acc_ana_kmj",
        "area": "Kumamoto",
        "day": "D12",
        "place": "Proposed KMJ → HND · Solaseed 20 / NH2420",
        "url": "https://www.solaseedair.jp/timetable/kuma-hane/",
        "note": "3 Mar, 19:00–20:35, unbooked. ¥15,000 is a placeholder. Check baggage and fare terms. ANA 650 at 20:25–22:00 is the later choice."
      },
      {
        "id": "acc_kmj_backup",
        "area": "Kumamoto",
        "day": "D12",
        "place": "Airport backup for the later flight only",
        "url": "https://kukouliner.com/download/service_schedule.pdf",
        "note": "For ANA 650 only, recheck Takamori 16:40 → Tateno 17:11, 17:17 → Higo-Ozu 17:29, then the south exit airport liner 18:00–18:15. For 19:00 call a taxi."
      },
      {
        "id": "acc_daimon",
        "area": "Tokyo",
        "day": "D12, D16",
        "place": "Haneda T2 → Hamamatsucho → Komagome (Monorail + JR Yamanote)",
        "url": "https://www.tokyo-monorail.co.jp/english/guidance/haneda2/",
        "note": "1) Tokyo Monorail Haneda Express: Haneda T2 → Hamamatsucho (18 min, ¥520) → 2) JR Yamanote Line (counter-clockwise via Tokyo/Ueno): Hamamatsucho → Tokyo → Ueno → Nippori → Tabata → Komagome (21 min, ¥210; ¥730 total) → 2-min walk from North Exit to APA Hotel Komagome. Alt: Keikyu to Shinagawa (14 min) → JR Yamanote to Komagome (28 min)."
      },
      {
        "id": "acc_matsuda",
        "area": "Kanagawa",
        "day": "D14",
        "place": "Komagome → Shinjuku → Shin-Matsuda → Omiya (JR + Odakyu)",
        "url": "https://www.odakyu.jp/station/shin_matsuda/",
        "note": "1) JR Yamanote Line: Komagome → Ikebukuro → Shinjuku (15 min) → 2) Odakyu Rapid Exp/Exp: Shinjuku → Noborito → Shin-Yurigaoka → Machida → Ebina → Hon-Atsugi → Hadano → Shin-Matsuda (~80–85 min, ¥800) → 25-min walk uphill. Evening: JR Shonan-Shinjuku / Saikyo Line direct Shinjuku → Omiya (~32 min)."
      },
      {
        "id": "acc_jr_central",
        "area": "Shizuoka",
        "day": "D14",
        "place": "Alternative · Fujikawa Rakuza",
        "url": "https://www.city.fuji.shizuoka.jp/1035170000/shisetsu/p000005.html",
        "note": "Via Mishima to JR Fujikawa. Allow ten minutes by bus or 30 minutes on foot to Rakuza. Shin-Fuji is a different station. Choose either the café or the coast."
      },
      {
        "id": "acc_nex",
        "area": "Tokyo",
        "day": "D16",
        "place": "Omiya → Shinjuku → Narita (Provisional N’EX 13 / Skyliner alt)",
        "url": "https://www.jreast.co.jp/en/multi/nex/tickets/",
        "note": "Provisional for 14:00 NRT flight: 1) JR Shonan-Shinjuku/Saikyo Omiya → Shinjuku (~32 min) → 2) N’EX 13: Shinjuku 09:05 → Shibuya → Shinagawa → Tokyo → Narita T2/3 10:24 → T1 10:28 (¥3,330). Faster marathon-free alt: JR Omiya → Nippori (~25 min) → Keisei Skyliner (36 min)."
      },
      {
        "id": "acc_return",
        "area": "Tokyo",
        "day": "D16",
        "place": "Confirm 7 Mar Return Flight & Tokyo Marathon Avoidance",
        "url": "https://www.marathon.tokyo/en/about/outline/",
        "note": "Verify airport, terminal, time & fare on ticket. Tokyo Marathon starts at Shinjuku Met Gov at 09:05/09:10. From Omiya use rail (Nippori + Skyliner or Shinjuku + N’EX), or direct Airport Limousine Bus from Omiya West Exit Bay 10 (¥2,000) if flying from Haneda."
      },
      {
        "id": "acc_omiya_jr",
        "area": "Tokyo",
        "day": "D1–2, D14–16",
        "place": "JR East Omiya Station Timetable (Shonan-Shinjuku / Ueno-Tokyo)",
        "url": "https://timetables.jreast.co.jp/timetable/list0350.html",
        "note": "Omiya ↔ Shinjuku/Shibuya (Shonan-Shinjuku / Saikyo Line, direct ~32–38 min); Omiya ↔ Nippori/Ueno/Tokyo/Shimbashi/Shinagawa (Ueno-Tokyo / Keihin-Tohoku Line, ~25–42 min)."
      },
      {
        "id": "acc_haneda_keikyu",
        "area": "Tokyo",
        "day": "D2, D12, D16",
        "place": "Haneda Airport Access Guide (Keikyu, Monorail & Omiya Bus)",
        "url": "https://www.haneda-tokyo-access.com/en/",
        "note": "Haneda T2 ↔ Shinagawa (Keikyu Rapid Ltd Exp, 14 min) or Hamamatsucho (Monorail Express, 18 min). Direct Airport Limousine Bus also runs Omiya West Exit Bay 10 ↔ Haneda T2 (~70–90 min, ¥2,000)."
      },
      {
        "id": "acc_fukuma_return",
        "area": "Fukuoka",
        "day": "D3",
        "place": "JR Kagoshima Line · Fukuma → Hakata (return timetable)",
        "url": "https://www.jrkyushu-timetable.jp/cgi-bin/sp/sp-tt_dep.cgi/2830501/",
        "note": "Post-sunset return: Fukuma → Koga → Kashii → Yoshizuka → Hakata (23 min Rapid / ~30 min Local, ¥560). 5–6 trains per hour in the 19:00–20:00 window."
      },
      {
        "id": "acc_nishitetsu_bus",
        "area": "Fukuoka",
        "day": "D3, D4",
        "place": "Nishitetsu Official Bus 1-1 & Dazaifu Train Timetable Search",
        "url": "https://jik.nishitetsu.jp/",
        "note": "D3: Bus Route 1-1 Fukuma Stn (Miyaji Exit) ↔ Miyajidake-jinja-mae (6 min, ¥210). D4: Nishitetsu Fukuoka (Tenjin) ↔ Nishitetsu Futsukaichi ↔ Dazaifu (~25 min total, ¥480). Check live weekday/holiday departures."
      },
      {
        "id": "acc_kagoshima_tram",
        "area": "Kagoshima",
        "day": "D5",
        "place": "Kagoshima City Tram Line 2 · Kagoshima-Chuo → Suizokukan-guchi",
        "url": "https://www.kotsu-city-kagoshima.jp/wp/timesearch/",
        "note": "Tram Line 2 (Kagoshima-ekimae bound, CUTE covered): Kagoshima-Chuo-ekimae → Takamibashi → Kajiyacho → Takamibaba → Tenmonkandori → Izurodori → Asahidori → Shiyakusho-mae → Suizokukan-guchi (~14 min), then 7-min walk to Sakurajima Ferry Terminal."
      },
      {
        "id": "acc_kagoshima_to_sengan",
        "area": "Kagoshima",
        "day": "D5",
        "place": "JR Nippo Line · Kagoshima → Sengan-en (outbound timetable)",
        "url": "https://www.jrkyushu-timetable.jp/cgi-bin/sp/sp-tt_dep.cgi/2893301/",
        "note": "10-min walk from Kagoshima Port to JR Kagoshima Stn. Take 13:44 → Sengan-en 13:47 (1 stop, 3 min, ¥200; outside CUTE). Backup: 14:05 → 14:08."
      },
      {
        "id": "acc_takachiho_pdf",
        "area": "Takachiho",
        "day": "D9",
        "place": "Takachiho-go Printable PDF Timetable (Takachiho → Kumamoto)",
        "url": "https://www.sankobus.jp/busportal/wp-content/uploads/tt-takachiho-fromnobeoka-20240901.pdf",
        "note": "Takachiho BC 16:57 → Gokase → Soyo → Takamori Stn (15-min rest) → Kumamoto Airport → Prefectural Office → Torichosuji → Sakuramachi 19:50. Save offline before travel."
      },
      {
        "id": "acc_oudan_pdf_out",
        "area": "Kurokawa Onsen",
        "day": "D10",
        "place": "Kyushu Odan Bus 3 Printable PDF (Kumamoto → Aso → Kurokawa)",
        "url": "https://www.sankobus.jp/busportal/wp-content/uploads/tt-oudan-fromkumamoto-20251001.pdf",
        "note": "Sakuramachi Bay 6 08:35 → Kumamoto Airport → Aso Stn (10:14 arr / 10-min rest / 10:24 dep) → Kurokawa Onsen 11:15."
      },
      {
        "id": "acc_oudan_pdf_back",
        "area": "Kurokawa Onsen",
        "day": "D11",
        "place": "Kyushu Odan Bus 2 Printable PDF (Kurokawa → Aso Stn)",
        "url": "https://www.sankobus.jp/busportal/wp-content/uploads/tt-oudan-frombeppu-20251001.pdf",
        "note": "Kurokawa Onsen 10:45 → Minami-Oguni → Aso Stn 11:33. Join the Bay 1 queue immediately for the 11:50 Aso Tozan Line mountain bus."
      },
      {
        "id": "acc_aso_direct_pdf",
        "area": "Kumamoto",
        "day": "D11",
        "place": "Sanko Aso Sanjo Line Direct Coach Printable PDF (16:07 Kusasenri)",
        "url": "https://www.sankobus.jp/busportal/wp-content/uploads/tt-asosanjo-fromaso-20230401.pdf",
        "note": "Aso-sanjo 16:00 → Heliport 16:03 → Kusasenri Aso Volcano Museum 16:07 → Aso Farmland 16:26 → Dondokoyu 16:32 → Ozu Stn South 16:56 → Kumamoto Airport 17:10 → Sakuramachi 17:47."
      }
    ],
    "guides": [
      {
        "id": "guide_sakura_jingu",
        "area": "Tokyo",
        "day": "D2",
        "location": "Sakura Jingu · seasonal goshuin",
        "url": "https://sakura.jingu.net/",
        "note": "Check the February notice for designs and opening hours. Early cherries depend on the season. Leave the queue by 11:30."
      },
      {
        "id": "guide_meiji",
        "area": "Tokyo",
        "day": "D2",
        "location": "Meiji Jingu inner garden",
        "url": "https://www.meijijingu.or.jp/midokoro/gyoen/",
        "note": "The garden closes at 16:00 in February and the shrine grounds at 16:50. Visit the garden first. Leave by 15:45 to recover your luggage."
      },
      {
        "id": "guide_miyajidake",
        "area": "Fukuoka",
        "day": "D3",
        "location": "Miyajidake · Path of Light prayer",
        "url": "https://miyajidake.shop-pro.jp/?pid=194260351",
        "note": "Choose 22 Feb, ¥6,000. Treat the offering as non-refundable. Register at the information desk 09:30–16:00, return by 16:15 for the 16:30 prayer. Sunset around 18:09, weather permitting."
      },
      {
        "id": "guide_dazaifu",
        "area": "Fukuoka",
        "day": "D4",
        "location": "Dazaifu Tenmangu · plum season",
        "url": "https://www.dazaifutenmangu.or.jp/en/discover-dazaifu-tenmangu/nature-and-seasons/",
        "note": "Start at the main hall, then walk among the plums. Flowering varies by tree. Leave the approach by 10:40 for the holiday bus."
      },
      {
        "id": "guide_kamado",
        "area": "Fukuoka",
        "day": "D4",
        "location": "Homangu Kamado Shrine",
        "url": "https://kamadojinja.or.jp/access/",
        "note": "From Uchiyama walk up to the shrine. Allow time for goshuin and return to the stop before noon."
      },
      {
        "id": "guide_sakurajima",
        "area": "Kagoshima",
        "day": "D5",
        "location": "Sakurajima · volcanic activity",
        "url": "https://www.data.jma.go.jp/vois/data/report/activity_info/506.html",
        "note": "Check the JMA notice and local transport on the morning of 24 Feb. Follow closures. If services are disrupted, stay on the city side and keep Sengan-en."
      },
      {
        "id": "guide_senganen",
        "area": "Kagoshima",
        "day": "D5",
        "location": "Sengan-en · rapeseed and bay views",
        "url": "https://www.senganen.jp/events/nanohana-2026/",
        "note": "The display is scheduled through 28 Feb. Garden last entry at 16:30, closing at 17:00. JR is outside CUTE."
      },
      {
        "id": "guide_kirishima",
        "area": "Kagoshima",
        "day": "D6",
        "location": "Kirishima Jingu and Yama Jinja",
        "url": "https://kirishimajingu.or.jp/precincts/",
        "note": "Use the precinct map to find the cedar paths and Yama Jinja behind the main sanctuary. Leave time for the goshuin desk and lunch."
      },
      {
        "id": "guide_kirishima_area",
        "area": "Kagoshima",
        "day": "D6",
        "location": "Maruo Falls",
        "url": "https://kirishimakankou.com/travelcard/丸尾滝/",
        "note": "About seven minutes on foot each way. Turn back by 13:50 and find bus stop ③. Skip the walk if the path is icy."
      },
      {
        "id": "guide_kr_status",
        "area": "Kagoshima",
        "day": "D6",
        "location": "Shinmoedake · check before travel",
        "url": "https://www.data.jma.go.jp/vois/data/report/activity_info/551.html",
        "note": "Check volcanic alerts and road conditions before leaving. The main plan stays near the shrine and Maruo. No summit hike."
      },
      {
        "id": "guide_takachihogawara",
        "area": "Kagoshima",
        "day": "D6",
        "location": "Optional Takachiho-gawara visitor centre",
        "url": "https://takachiho-visitorcenter.org/about/",
        "note": "Only for the early taxi and mountain loop alternative. Confirm open roads and the 15:30 bus back. At Maruo use 17:03 → station 17:31, then 17:42 express or 17:55 local."
      },
      {
        "id": "guide_36",
        "area": "Kagoshima",
        "day": "D7",
        "location": "On board 36+3 · Friday",
        "url": "https://www.jrkyushu.co.jp/english/train/36plus3.html",
        "note": "Watch the bay early in the journey. Visit the hosted stops at Kirishima-Jingu Station and Osumi-Okawara and be back before departure. There is no time for a shrine visit."
      },
      {
        "id": "guide_aoshima",
        "area": "Miyazaki",
        "day": "D8",
        "location": "Aoshima Shrine in winter",
        "url": "https://aoshima-jinja.jp/news/sample-news2/",
        "note": "Cross the bridge in the morning for the shrine. Have lunch early and aim to reach the bus stop by 11:45 for the 12:03 to Udo."
      },
      {
        "id": "guide_aoshima_tides",
        "area": "Miyazaki",
        "day": "D8",
        "location": "JMA Miyazaki tides · 27 February",
        "url": "https://www.data.jma.go.jp/kaiyou/db/tide/suisan/suisan.php?LV=DL&S_HILO=on&de=07&ds=21&me=03&ms=02&stn=MG&ye=2027&ys=2027",
        "note": "High 09:15 at 158 cm, low 16:18 at 36 cm. These are reference predictions for Miyazaki. Surf and tide at the rocks can differ. View from a safe path."
      },
      {
        "id": "guide_udo",
        "area": "Miyazaki",
        "day": "D8",
        "location": "Udo Jingu cave shrine",
        "url": "https://www.udojingu.or.jp/access/",
        "note": "Allow for the path and stairs from the bus stop. Return by 15:15 for the 15:27 to Aoshima."
      },
      {
        "id": "guide_takachiho",
        "area": "Takachiho",
        "day": "D9",
        "location": "Takachiho Gorge · February boat calendar",
        "url": "https://takachiho-kanko.info/boat/detail.php?month=02&year=2027",
        "note": "Aim for noon on 28 Feb, ¥5,100 per boat. Arrive by 11:30. Same-day stock is uncertain. If the operator closes, use the open paths and let the operator handle refunds."
      },
      {
        "id": "guide_amano_iwato",
        "area": "Takachiho",
        "day": "D9",
        "location": "Amano Iwato · West Sanctuary",
        "url": "https://www.takachiho-kanko.info/datas/files/2023/07/22/c139fa5f3ff8ce10aaf87dfff164905c83f16c6b.pdf",
        "note": "Confirm the 14:30 priest-led viewing at the West Sanctuary rest area. Allow 20 minutes. Be at the Iwato stop by 15:55."
      },
      {
        "id": "guide_yasu",
        "area": "Takachiho",
        "day": "D9",
        "location": "Amano Yasukawara",
        "url": "https://www.takachiho-kanko.info/sightseeing/27/",
        "note": "This riverside cave is a separate ten-minute walk each way. Skip if the path is slippery or the viewing runs long."
      },
      {
        "id": "guide_yamamizuki",
        "area": "Kurokawa Onsen",
        "day": "D10–11",
        "location": "Yamamizuki · shuttle request",
        "url": "https://yamamizuki.com/access/",
        "note": "Call +81 967 44 0336. Give the booking name, arrival at 11:15, requested pickup at 14:45 and drop-off by 10:25 next day. Confirm dinner and evening transport. The inn does not arrange taxis."
      },
      {
        "id": "guide_kurokawa",
        "area": "Kurokawa Onsen",
        "day": "D10",
        "location": "Kurokawa Yuakari lights",
        "url": "https://www.kurokawaonsen.or.jp/event/yuakari/",
        "note": "19 Dec–31 Mar, 17:00–21:30. Check the riverside in daylight. Visit after dinner only if pickup and return are both confirmed."
      },
      {
        "id": "guide_aso",
        "area": "Kumamoto",
        "day": "D11",
        "location": "Kusasenri and Aso Volcano Museum",
        "url": "https://asomuse.jp/guide/",
        "note": "Plan lunch, open grassland paths and museum exhibits. Shorten the walk if the ascent is delayed. Return to the stop by 15:45."
      },
      {
        "id": "guide_aso_alert",
        "area": "Kumamoto",
        "day": "D11",
        "location": "Aso volcanic alert · recheck",
        "url": "https://www.data.jma.go.jp/vois/data/report/activity_info/503.html",
        "note": "On 20 Dec 2026 JMA reported Level 2 with a 1 km restriction. Recheck on 2 Mar. Follow local restrictions and keep the crater out of the plan."
      },
      {
        "id": "guide_aso_roads",
        "area": "Kumamoto",
        "day": "D11",
        "location": "Mountain roads and grassland burns",
        "url": "https://www.pref.kumamoto.jp/site/kenhoku/8335.html",
        "note": "Check road notices and the 2027 burn schedule. If access is closed, stay on the rail or bus route back to Kumamoto."
      },
      {
        "id": "guide_kamishikimi",
        "area": "Kumamoto",
        "day": "D12",
        "location": "Kamishikimi Kumanoza Shrine",
        "url": "https://www.town.kumamoto-takamori.lg.jp/site/kanko/1951.html",
        "note": "The stone lanterns line the approach. Continue to Ugeto-iwa only on safe steps. Return to the shrine entrance by 13:40 for the 13:56 loop."
      },
      {
        "id": "guide_takamori",
        "area": "Kumamoto",
        "day": "D12",
        "location": "Takamori Station tourist information",
        "url": "https://asotakamori-kanko.com/about/",
        "note": "Bag storage ¥300 if time permits, lockers ¥500 or ¥700. Collect the pack and the shrine’s ¥500 prewritten goshuin at 14:24, then queue for the airport bus."
      },
      {
        "id": "guide_gyoen",
        "area": "Tokyo",
        "day": "D13",
        "location": "Shinjuku Gyoen · flowers in season",
        "url": "https://fng.or.jp/shinjuku/place/season/",
        "note": "Start with the latest flowering report. Plum and early cherry varieties may be visible. Keep Thursday and Friday interchangeable."
      },
      {
        "id": "guide_nezu",
        "area": "Tokyo",
        "day": "D13",
        "location": "Nezu Shrine and Yanaka",
        "url": "https://www.gotokyo.org/en/spot/70/index.html",
        "note": "Visit the torii and architecture before a walk through Yanaka. Azaleas bloom later in spring."
      },
      {
        "id": "guide_tokyo",
        "area": "Tokyo",
        "day": "D13",
        "location": "Optional Yushima Tenjin",
        "url": "https://www.yushimatenjin.or.jp/",
        "note": "If plum reports look better here, replace part of the Yanaka walk. Avoid adding another long transfer."
      },
      {
        "id": "guide_matsuda",
        "area": "Kanagawa",
        "day": "D14",
        "location": "Matsuda · Nishihirabatake Park",
        "url": "https://town.matsuda.kanagawa.jp/site/kankou-sub/sakura-fes.html",
        "note": "Check the 2027 end date, admission and bloom report. The 2026 festival ended on 1 Mar. Go on the clearer weekday only if the flowers and access hold."
      },
      {
        "id": "guide_kawazu",
        "area": "Shizuoka",
        "day": "D14",
        "location": "Alternative · Kawazu cherry festival",
        "url": "https://kawazuzakura.jp/bloom/",
        "note": "6 Feb–7 Mar. Check colour first. Reserve both ways on the Odoriko from Tokyo or Shinagawa and walk along the river. Allow a full day."
      },
      {
        "id": "guide_mito",
        "area": "Ibaraki",
        "day": "D14",
        "location": "Alternative · Mito plum festival",
        "url": "https://mitokoumon.com/ume/index.html",
        "note": "11 Feb–22 Mar. Take a Joban limited express to Mito. Allow about 20 minutes by bus from the north exit to Kairakuen. Make it the only excursion."
      },
      {
        "id": "guide_shizuoka",
        "area": "Shizuoka",
        "day": "D14",
        "location": "Alternative · Miho no Matsubara",
        "url": "https://miho-no-matsubara.jp/access/",
        "note": "Choose a clear day and travel via Shizuoka to Shimizu. Allow 25 minutes by bus plus 15 minutes on foot. Give Miho its own afternoon if adding Fujikawa."
      },
      {
        "id": "guide_hama",
        "area": "Tokyo",
        "day": "D15",
        "location": "Hamarikyu Gardens",
        "url": "https://www.tokyo-park.or.jp/park/hama-rikyu/index.html",
        "note": "Travel via Shiodome for seasonal flowers and tea, then walk toward Ginza. Check garden notices."
      },
      {
        "id": "guide_rikugien",
        "area": "Tokyo",
        "day": "D15",
        "location": "Optional Rikugien",
        "url": "https://www.tokyo-park.or.jp/park/rikugien/index.html",
        "note": "Last entry at 16:30. If tired, stay near Ginza or Shinjuku and prioritise dinner and packing."
      },
      {
        "id": "guide_marathon",
        "area": "Tokyo",
        "day": "D16",
        "location": "Tokyo Marathon · Shinjuku start",
        "url": "https://www.marathon.tokyo/en/about/course/",
        "note": "Starts at Shinjuku Met Gov at 09:05/09:10 on Sun 7 Mar. Departing from Omiya, use rail (JR + N’EX or Nippori + Skyliner) to stay clear of surface road closures."
      },
      {
        "id": "guide_taxfree",
        "area": "Tokyo",
        "day": "D16",
        "location": "Duty-free purchase checks at departure",
        "url": "https://www.customs.go.jp/kaigairyoko/taxrefund.htm",
        "note": "For eligible purchases under the refund system, keep goods accessible. Use the customs kiosk or Visit Japan Web on designated airport Wi-Fi. Complete any inspection before bag drop."
      }
    ],
    "prep": [
      {
        "id": "prep_return",
        "title": "Now · Confirm the 7 March flight home",
        "sub": "Check the existing ticket before buying. Record airport, terminal, time and fare. Work back at least three hours and allow for the Shinjuku marathon start.",
        "url": "https://www.marathon.tokyo/en/about/outline/"
      },
      {
        "id": "prep_miyajidake",
        "title": "Booked & paid · 22 Feb Miyajidake prayer seat, ¥6,000",
        "sub": "Choose 22 Feb. Treat as non-refundable. Save the confirmation and register in person by 16:00. The sunset depends on the weather.",
        "url": "https://miyajidake.shop-pro.jp/?pid=194260351"
      },
      {
        "id": "prep_hotel_first",
        "title": "20 Feb · Confirm one night at Ritz Carlton Omiya (¥4,000)",
        "sub": "Confirm arrival timing and luggage storage on 21 Feb until 16:30."
      },
      {
        "id": "prep_hotels",
        "title": "Booked & paid · 28 Feb Kumamoto Sakuramachi, Night 1 (¥4,500)",
        "sub": "28 Feb–1 Mar, 1 night ¥4,500 paid. Advise ~20:00 arrival after the 16:57 Takachiho-go coach.",
        "url": "https://www.apahotel.com/hotel/kyushu-okinawa/kumamoto/kumamoto-nichigin/"
      },
      {
        "id": "prep_hotel_kuma2",
        "title": "Booked & paid · 2 Mar Kumamoto Sakuramachi, Night 2 (¥5,000)",
        "sub": "2–3 Mar, 1 night ¥5,000 paid. Early checkout for the 07:30 Tram A to JR Kumamoto.",
        "url": "https://www.apahotel.com/hotel/kyushu-okinawa/kumamoto/kumamoto-nichigin/"
      },
      {
        "id": "prep_flights",
        "title": "3 Mar · Price Solaseed 20 / NH2420 at 19:00",
        "sub": "KMJ 19:00 → HND 20:35. Check baggage and fare rules. Later option ANA 650 at 20:25. Replace ¥15,000 with the booked fare.",
        "url": "https://www.solaseedair.jp/timetable/kuma-hane/"
      },
      {
        "id": "prep_hotel_tokyo",
        "title": "Booked & paid · 3–5 Mar APA Hotel Komagome (2n ¥20,300)",
        "sub": "Booked & paid 3–5 Mar (2n ¥20,300, ¥10,150/night). Confirm ~22:15 check-in & prepaid suitcase receipt on 3 Mar. 5–7 Mar at Ritz Carlton Omiya (2n ¥8,000, friends' place).",
        "url": "https://www.apahotel.com/hotel/syutoken/tokyo/komagome-ekimae/"
      },
      {
        "id": "prep_insurance",
        "title": "Now · Review cancellation and disruption cover",
        "sub": "Check exclusions for pre-existing volcanic alerts and disruption with the insurer. Keep insurance and international fares separate until known."
      },
      {
        "id": "prep_shuttle",
        "title": "By 30 Dec · Request both Yamamizuki transfers",
        "sub": "1 Mar arrival 11:15, pickup requested for 14:45 after the walk. Ask about dinner and a Yuakari round trip. Request a 10:25 bus-stop arrival on 2 Mar.",
        "url": "https://yamamizuki.com/access/"
      },
      {
        "id": "prep_portals",
        "title": "By 30 Dec · Test booking forms and payment access",
        "sub": "Practise JR West English, Japan Bus Online and Highwaybus with real contact details. Prepare a physical payment card, 3-D Secure and access to email and calls.",
        "url": "https://www.westjr.co.jp/travel-information/en/tickets-passes/route-search/"
      },
      {
        "id": "prep_oudan",
        "title": "1 Jan · 08:00 SGT / 09:00 JST check · Odan 3",
        "sub": "Sales start two months out. Exact hour unverified. Book 1 Mar Sakuramachi 08:35 → Kurokawa 11:15 for ¥3,400. Save the ticket and payment deadline.",
        "url": "https://japanbusonline.com/en/CourseSearch/14301010001"
      },
      {
        "id": "prep_oudan2",
        "title": "2 Jan · 08:00 SGT / 09:00 JST check · Odan 2",
        "sub": "Check sales for 2 Mar Kurokawa 10:45 → Aso Station 11:33, ¥1,600. Exact hour unverified. Reconfirm shuttle times with the inn.",
        "url": "https://japanbusonline.com/en/CourseSearch/14301010001"
      },
      {
        "id": "prep_farewell",
        "title": "6 Jan–6 Feb · Check the solo dinner window",
        "sub": "Check a Shinjuku counter for Sat 6 Mar at 18:15. Keep the meal within the Day 15 dining budget."
      },
      {
        "id": "prep_btc",
        "title": "9 Jan · SQ12 Book the Cook",
        "sub": "Six weeks before travel. Select the First Class meal at least 24 hours before departure.",
        "url": "https://www.singaporeair.com/en_UK/sg/flying-withus/dining/book-the-cook/"
      },
      {
        "id": "prep_shinkansen",
        "title": "23 Jan · 09:00 SGT / 10:00 JST · Sakura 755",
        "sub": "23 Feb, Hakata 15:01 → Kagoshima-Chuo 16:34. Regular reserved seat ¥11,950. Check baggage size. Book once only. 15:36 is the backup.",
        "url": "https://e5489.jr-odekake.net/e5489/ibpc/CBTrainEntryExternalPC?LANG=en&inputSequenceFromId=jrwibdirect"
      },
      {
        "id": "prep_returnmeal",
        "title": "24 Jan · Check return meal eligibility",
        "sub": "If the confirmed flight is on SQ and eligible, choose a meal from six weeks out. Check the seat and terminal.",
        "url": "https://www.singaporeair.com/en_UK/sg/flying-withus/dining/book-the-cook/"
      },
      {
        "id": "prep_36p3_seat",
        "title": "26 Jan · 09:00 SGT / 10:00 JST · 36+3 Car 5 only",
        "sub": "26 Feb. Search Kagoshima-chuo → Miyazaki at 11:20, no transfers, Shinkansen off. Pick 36PLUS3 at 11:22, one regular Green seat with base fare, ¥7,960. Car 5 only, D then A then any seat in Car 5.",
        "url": "https://e5489.jr-odekake.net/e5489/ibpc/CBTrainEntryExternalPC?LANG=en&inputSequenceFromId=jrwibdirect"
      },
      {
        "id": "prep_36p3_bento",
        "title": "After securing Car 5 · Optional Friday bento by 19 Feb",
        "sub": "Order a Kareigawa bento separately at least three business days ahead. Pickup around 12:30. Otherwise bring lunch.",
        "url": "https://jrkyushu.lp.eat-eat.jp/36plus3thankyou/"
      },
      {
        "id": "prep_takachiho_bus",
        "title": "28 Jan · 07:00–08:00 SGT check · line 529",
        "sub": "One month ahead, check 28 Feb first for Takachiho 16:57 → Kumamoto Sakuramachi 19:50, ¥2,700. Recheck later if the date is grey. Save the payment deadline.",
        "url": "https://www.highwaybus.com/gp/reservation/rsvPlanList?lineId=529"
      },
      {
        "id": "prep_kagura",
        "title": "28 Jan · 07:00–08:00 SGT check · line 538",
        "sub": "Reserve the Sunday Kagura Liner on 28 Feb, Miyazaki Station 08:30 → Takachiho 10:55, ¥3,500. If full, use the 06:53 Nichirin 4 via Nobeoka.",
        "url": "https://www.highwaybus.com/gp/reservation/rsvPlanList?lineId=538"
      },
      {
        "id": "prep_aso_direct",
        "title": "2 Feb · Check sales for the 16:07 direct Aso coach",
        "sub": "Book 2 Mar Aso Volcano Museum → Sakuramachi 17:47, ¥2,000. Sales open one month ahead. Keep the pack with you at Kusasenri.",
        "url": "https://japanbusonline.com/en/CourseSearch/14300020001"
      },
      {
        "id": "prep_nex",
        "title": "7 Feb · Reserve N’EX only for a confirmed Narita departure",
        "sub": "Check the Sunday timetable and airport buffer. For 14:00 at NRT, target N’EX 13 at 09:05. For Haneda use Daimon instead.",
        "url": "https://www.jreast.co.jp/en/multi/nex/tickets/"
      },
      {
        "id": "prep_arrival",
        "title": "13–15 Feb · Arrival, data and payment checks",
        "sub": "Use Visit Japan Web if desired. Check eSIM validity, calling access, IC balance, supported bank cards, cash and offline ticket copies.",
        "url": "https://services.digital.go.jp/en/visit-japan-web/"
      },
      {
        "id": "prep_takachiho_boat",
        "title": "14 Feb · 08:00 SGT / 09:00 JST · Noon boat",
        "sub": "28 Feb at 12:00, one boat ¥5,100. Complete 3-D Secure in 15 minutes. Save the number. Online cutoff 26 Feb 08:00 SGT. Fees rise 20% daily from 22 Feb at 09:00 JST, reaching 100% on 26 Feb.",
        "url": "https://eipro.jp/takachiho1/terms/view/toppage"
      },
      {
        "id": "prep_pickup",
        "title": "22 Feb · Pick up prepaid JR tickets at Hakata",
        "sub": "Use a compatible machine outside the gates or the counter. Bring the payment card, five-digit reservation number starting with 4 and four-digit ID for each JR West booking.",
        "url": "https://www.westjr.co.jp/global/en/howto/train-reservation/receive/"
      },
      {
        "id": "prep_kirishima",
        "title": "25 Jan · 09:00 SGT / 10:00 JST · Kirishima pass available",
        "sub": "Test the tabiwa app. Buy by 24 Feb, activate and display the ¥1,500 ticket on 25 Feb. Check roads and volcano notices.",
        "url": "https://www.city-kirishima.jp/kirikan/kanko/leisure/busitinitijyousyaken.html"
      },
      {
        "id": "prep_miyapass",
        "title": "By 26 Feb · Visit Miyazaki Bus Pass",
        "sub": "Eligible visitors can buy the ¥2,000 digital pass via my route, Klook or KKday. Activate on 27 Feb before 07:40. Carry your passport and proof of return travel.",
        "url": "https://www.miyakoh.co.jp/rosen/ticket/buspass.html"
      },
      {
        "id": "prep_takkyubin",
        "title": "26 Feb · Send the case prepaid for 3 Mar",
        "sub": "Confirm forwarding with APA Miyazaki & APA Komagome. Address prepaid to APA Hotel Komagome for 3 Mar arrival with guest name, reading & booking ref. Keep slip & essentials through Wed night; fallback handoff 06:45 Sat.",
        "url": "https://www.apahotel.com/hotel/syutoken/tokyo/komagome-ekimae/"
      },
      {
        "id": "prep_gorge",
        "title": "Before 28 Feb · Gorge taxi and day bag",
        "sub": "Request a taxi from the bus center to car park 1 and a return around 13:00 if needed. Allow ¥4,000 for rides, ¥500 for storage and bring lunch.",
        "url": "https://www.miyakoh-taxi.com/reservation/"
      },
      {
        "id": "prep_aso_check",
        "title": "2 Mar · Recheck Aso roads and buses",
        "sub": "Check the operator, JMA and local restrictions. Carry the pack to Kusasenri. If closed, check a seat through to Kumamoto or JR from Aso.",
        "url": "https://www.sankobus.jp/unkojokyo/"
      },
      {
        "id": "prep_takamori",
        "title": "3 Mar · Pack lunch and coins for the shrine loop",
        "sub": "¥300 storage and ¥400 bus fares. 10:30 out, 13:56 back. For dengaku only, prearrange one taxi at noon and take the 14:14 bus from らくだ山公園入口.",
        "url": "https://www.sankobus.jp/busportal/wp-content/uploads/tt-comm_takamori-kamishikimi-20250701.pdf"
      },
      {
        "id": "prep_flowers",
        "title": "3–4 Mar · Choose the clearer day for Matsuda",
        "sub": "Confirm park access and bloom first. Swap Thursday and Friday or pick one alternative from the guides. Keep Saturday in Tokyo.",
        "url": "https://town.matsuda.kanagawa.jp/site/kankou-sub/sakura-fes.html"
      },
      {
        "id": "prep_pack",
        "title": "6 Mar · Pack for the early rail exit",
        "sub": "Recheck the airport and train. Keep goods accessible for customs before checking bags. Avoid the marathon start area.",
        "url": "https://www.customs.go.jp/kaigairyoko/taxrefund.htm"
      },
      {
        "id": "prep_sq12",
        "title": "Booked · SQ12 First Class, seat 1A",
        "sub": "20 Feb Singapore → Narita T1, arrival 17:05 JST. The meal request is tracked separately.",
        "url": "https://www.singaporeair.com/en_UK/sg/home/"
      },
      {
        "id": "prep_nh273",
        "title": "Booked · ANA NH273",
        "sub": "21 Feb, Haneda T2 19:35 → Fukuoka 21:40. The ¥12,500 allowance is unchanged.",
        "url": "https://www.ana.co.jp/guide/plan/airinfo/dom-timetable/pdf/timetable_all_20270201_20270327.pdf#page=3"
      },
      {
        "id": "prep_hakata",
        "title": "Booked & paid · APA Hotel & Resort Hakata Ekihigashi (2n ¥25,000)",
        "sub": "21–23 Feb, two nights ¥25,000 (¥12,500/night). Advise ~22:30 arrival after NH273.",
        "url": "https://www.apahotel.com/resort/hakataeki-higashi/"
      },
      {
        "id": "prep_kagoshima",
        "title": "Booked & paid · APA Hotel Kagoshima Chuo Ekimae (3n ¥25,000)",
        "sub": "23–26 Feb, three nights ¥25,000 (~¥8,333/night). Leave suitcase here during both day trips.",
        "url": "https://www.apahotel.com/hotel/kyushu-okinawa/kagoshima/kagoshimachuo-ekimae/"
      },
      {
        "id": "prep_miyazaki",
        "title": "Booked & paid · APA Hotel Miyazaki Eki Tachibanadori (2n ¥29,800)",
        "sub": "26–28 Feb, two nights ¥29,800 (¥14,900/night). Suitcase forwarding to APA Komagome tracked separately.",
        "url": "https://www.apahotel.com/hotel/kyushu-okinawa/miyazaki/miyazakieki-tachibanadori/"
      },
      {
        "id": "prep_yamamizuki",
        "title": "Booked · Yamamizuki Type C with basashi",
        "sub": "1–2 Mar, one night with dinner and breakfast, ¥67,650. Shuttle requests are separate.",
        "url": "https://yamamizuki.com/access/"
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
        "routeJp": "Day 1：SQ12で成田着 → 日暮里 → 大宮",
        "routeEn": "京成線＋JR乗継で大宮の友人宅へ（ONライナー運休中）",
        "stay": 4000,
        "travelBase": 1470,
        "travelActualAdd": 0,
        "fun": 5000,
        "hotel": "リッツカールトン大宮",
        "hotelUrl": "",
        "passCovered": false,
        "needsAttention": false,
        "jrOnly": 0,
        "totalAllLegs": 1470,
        "legs": [
          "成田空港 → 日暮里 → 大宮（京成アクセス特急＋JR目安）（¥1,470）"
        ],
        "tip": "入国審査に余裕を持つ。大宮直通バスONライナーは運休中のため、京成アクセス特急（18:29／19:15／19:55）またはスカイライナーで日暮里へ→JR京浜東北線・宇都宮線・高崎線で大宮へ。",
        "timeSlots": [
          {
            "id": "d1_s1",
            "timeFrom": "17:05",
            "timeTo": "18:15",
            "locFrom": "シンガポール・チャンギ空港",
            "locTo": "成田空港第1ターミナル",
            "category": "travel",
            "desc": "予約済みのSQ12便ファーストクラス1A。17:05着、入国審査・税関・荷物受け取り。",
            "placeName": "成田空港第1ターミナル",
            "linkType": "access",
            "linkId": "acc_keisei"
          },
          {
            "id": "d1_s2",
            "timeFrom": "18:29",
            "timeTo": "19:35",
            "locFrom": "成田空港第1ターミナル",
            "locTo": "日暮里駅",
            "category": "travel",
            "desc": "【区間1】京成アクセス特急（18:29発・予備19:15／19:55）または京成スカイライナー（36分）で成田第1T→空港第2ビル→日暮里駅へ。",
            "placeName": "日暮里駅",
            "mapUrl": "https://www.google.com/maps/search/?api=1&query=35.72777,139.77099",
            "linkType": "access",
            "linkId": "acc_keisei"
          },
          {
            "id": "d1_s2b",
            "timeFrom": "19:40",
            "timeTo": "20:10",
            "locFrom": "日暮里駅",
            "locTo": "大宮駅",
            "category": "travel",
            "desc": "【区間2】日暮里JR乗換改札→京浜東北線（大宮行）または上野経由で宇都宮線・高崎線：日暮里→赤羽→浦和→大宮駅（約25〜30分）。",
            "placeName": "大宮駅",
            "mapUrl": "https://www.google.com/maps/search/?api=1&query=35.90639,139.62389",
            "linkType": "access",
            "linkId": "acc_omiya_jr"
          },
          {
            "id": "d1_s3",
            "timeFrom": "20:15",
            "timeTo": "20:45",
            "locFrom": "大宮駅",
            "locTo": "リッツカールトン大宮",
            "category": "stay",
            "desc": "リッツカールトン大宮（友人宅）へ到着。翌日の荷物預かり・渋谷／品川コインロッカー利用の段取りを確認。",
            "placeName": "リッツカールトン大宮",
            "mapUrl": "https://www.google.com/maps/search/?api=1&query=35.90639,139.62389",
            "linkType": "hotel",
            "linkId": "0"
          },
          {
            "id": "d1_s4",
            "timeFrom": "20:50",
            "timeTo": "21:45",
            "locFrom": "大宮",
            "locTo": "大宮",
            "category": "meal",
            "desc": "大宮駅周辺で夕食。翌朝の軽食も購入。",
            "placeName": "大宮",
            "mapUrl": "https://www.google.com/maps/search/?api=1&query=35.90639,139.62389",
            "linkType": "food"
          }
        ],
        "transitLegs": [
          {
            "fare": 1470,
            "kind": "nonJr",
            "operator": "keisei access express via nippori + jr to omiya, allowance (¥1,470)"
          }
        ]
      },
      {
        "day": 2,
        "dow": "日",
        "date": "2027-02-21",
        "region": "福岡",
        "routeJp": "Day 2：桜神宮・明治神宮 → 羽田 → 博多",
        "routeEn": "荷物を受け取り、予約済みのNH273便で福岡へ（19:35〜21:40）",
        "stay": 12500,
        "travelBase": 14230,
        "travelActualAdd": 0,
        "fun": 5000,
        "hotel": "アパホテル＆リゾート〈博多駅東〉",
        "hotelUrl": "https://www.apahotel.com/resort/hakataeki-higashi/",
        "passCovered": false,
        "needsAttention": false,
        "jrOnly": 400,
        "totalAllLegs": 1730,
        "legs": [
          "東京都内移動の目安（JR山手線・東急など）（¥1,100）",
          "京急 品川 → 羽田空港第1・第2ターミナル（¥370）",
          "ANA NH273 予約済み 羽田第2T 19:35 → 福岡21:40（仮計上）（¥12,500）",
          "地下鉄 福岡空港 → 博多（¥260）"
        ],
        "tip": "明治神宮は15:45までに出発。大宮に戻って荷物を回収するか、朝から渋谷・品川のコインロッカーに預けると羽田移動が約40分短縮。博多のアパには22:30頃着と事前連絡。",
        "bookingRef": "Booked · Paid",
        "timeSlots": [
          {
            "id": "d2_s9",
            "timeFrom": "08:15",
            "timeTo": "09:30",
            "locFrom": "大宮駅",
            "locTo": "桜新町駅",
            "category": "travel",
            "desc": "【A→B→C】大宮→JR湘南新宿ライン／埼京線（直通約38分）：大宮→池袋→新宿→渋谷→東急田園都市線（各駅／準急10分）：渋谷→池尻大橋→三軒茶屋→駒沢大学→桜新町駅（西口徒歩2分で桜神宮）。",
            "placeName": "桜神宮",
            "linkType": "access",
            "linkId": "acc_omiya_jr"
          },
          {
            "id": "d2_s1",
            "timeFrom": "09:30",
            "timeTo": "11:30",
            "locFrom": "桜新町",
            "locTo": "桜神宮",
            "category": "sightseeing",
            "desc": "早咲きの桜と季節の御朱印。11:30を目安に列を切り上げる",
            "placeName": "桜神宮",
            "linkType": "guide",
            "linkId": "guide_sakura_jingu"
          },
          {
            "id": "d2_s2",
            "timeFrom": "11:30",
            "timeTo": "13:15",
            "locFrom": "桜神宮",
            "locTo": "原宿",
            "category": "meal",
            "desc": "【復路】東急田園都市線：桜新町→渋谷（10分）→JR山手線1駅：渋谷→原宿（2分）。原宿周辺で昼食。",
            "placeName": "原宿",
            "linkType": "food"
          },
          {
            "id": "d2_s3",
            "timeFrom": "13:15",
            "timeTo": "15:45",
            "locFrom": "原宿",
            "locTo": "明治神宮",
            "category": "sightseeing",
            "desc": "閉園の早い御苑を先に回り、参拝。15:45までに出発",
            "placeName": "明治神宮",
            "linkType": "guide",
            "linkId": "guide_meiji"
          },
          {
            "id": "d2_s10",
            "timeFrom": "15:45",
            "timeTo": "16:45",
            "locFrom": "原宿駅",
            "locTo": "リッツカールトン大宮",
            "category": "travel",
            "desc": "JR山手線（原宿→渋谷2分）→JR湘南新宿ライン／埼京線（渋谷→新宿→池袋→大宮・約38分）でリッツカールトン大宮の荷物を回収（※渋谷・品川ロッカー利用なら直行可）。",
            "placeName": "リッツカールトン大宮",
            "mapUrl": "https://www.google.com/maps/search/?api=1&query=35.90639,139.62389",
            "linkType": "access",
            "linkId": "acc_omiya_jr"
          },
          {
            "id": "d2_s7",
            "timeFrom": "16:45",
            "timeTo": "19:35",
            "locFrom": "大宮駅",
            "locTo": "羽田空港第2ターミナル",
            "category": "travel",
            "desc": "【鉄道】JR上野東京ライン：大宮→上野→東京→品川（約42分）→京急空港線快特：品川→羽田空港第1・第2ターミナル（14分）。【直通バス案】大宮駅西口10番→さいたま新都心→羽田第2T（約70〜90分・¥2,000）。第2Tで荷物預け・保安検査・早めの夕食。",
            "placeName": "羽田空港第2ターミナル",
            "linkType": "access",
            "linkId": "acc_ana_fuk"
          },
          {
            "id": "d2_s4",
            "timeFrom": "19:35",
            "timeTo": "21:40",
            "locFrom": "羽田空港第2ターミナル",
            "locTo": "福岡空港",
            "category": "travel",
            "desc": "予約済み ANA NH273便 羽田第2ターミナルから福岡へ",
            "placeName": "福岡空港",
            "linkType": "access",
            "linkId": "acc_ana_fuk"
          },
          {
            "id": "d2_s8",
            "timeFrom": "21:40",
            "timeTo": "22:20",
            "locFrom": "福岡空港",
            "locTo": "博多駅",
            "category": "travel",
            "desc": "荷物受取後、国内線ターミナル地下の福岡市地下鉄空港線（2駅・5分・¥260）：福岡空港→東比恵→博多駅。",
            "placeName": "博多駅",
            "linkType": "access",
            "linkId": "acc_fuk_subway"
          },
          {
            "id": "d2_s5",
            "timeFrom": "22:20",
            "timeTo": "22:40",
            "locFrom": "博多駅",
            "locTo": "アパホテル＆リゾート〈博多駅東〉",
            "category": "stay",
            "desc": "博多駅筑紫口から徒歩4分。予約・決済済みの2泊（¥25,000）チェックイン。",
            "placeName": "アパホテル＆リゾート〈博多駅東〉",
            "linkType": "hotel",
            "linkId": "1"
          },
          {
            "id": "d2_s6",
            "timeFrom": "22:40",
            "timeTo": "23:20",
            "locFrom": "アパホテル＆リゾート〈博多駅東〉",
            "locTo": "博多",
            "category": "meal",
            "desc": "スープが残っていれば博多一双へ。売り切れなら翌晩に",
            "placeName": "博多一双 博多駅東本店",
            "linkType": "food",
            "linkId": "food_hakata_issou"
          }
        ],
        "transitLegs": [
          {
            "fare": 1100,
            "kind": "mixed",
            "operator": "tokyo local trains including jr yamanote and tokyu, estimate (¥1,100)",
            "jrFare": 400
          },
          {
            "fare": 370,
            "kind": "nonJr",
            "operator": "keikyu shinagawa → haneda airport t1/t2 (¥370)"
          },
          {
            "fare": 12500,
            "kind": "air",
            "operator": "ana nh273 booked · hnd t2 19:35 → fuk 21:40, allowance (¥12,500)"
          },
          {
            "fare": 260,
            "kind": "nonJr",
            "operator": "fukuoka airport → hakata by subway (¥260)"
          }
        ]
      },
      {
        "day": 3,
        "dow": "月",
        "date": "2027-02-22",
        "region": "福岡",
        "routeJp": "Day 3：福間 → 宮地嶽神社と光の道",
        "routeEn": "光の道特別祈願16:30、日没の目安は18:09",
        "stay": 12500,
        "travelBase": 1540,
        "travelActualAdd": 0,
        "fun": 5000,
        "hotel": "アパホテル＆リゾート〈博多駅東〉",
        "hotelUrl": "https://www.apahotel.com/resort/hakataeki-higashi/",
        "passCovered": false,
        "needsAttention": false,
        "jrOnly": 1120,
        "totalAllLegs": 1540,
        "legs": [
          "JR鹿児島本線 博多 ↔ 福間 往復（¥1,120）",
          "西鉄バス往復分の予算。混雑時は徒歩（¥420）"
        ],
        "tip": "¥6,000特別祈願席は予約・決済済み。当日9:30〜16:00に総合案内所で受付、16:15控室集合、16:30祈願、日没18:09頃。帰路の西鉄バス1-1が混雑時は福間駅まで徒歩25分。",
        "bookingRef": "Booked · Paid",
        "timeSlots": [
          {
            "id": "d3_s7",
            "timeFrom": "07:40",
            "timeTo": "08:20",
            "locFrom": "アパホテル＆リゾート〈博多駅東〉",
            "locTo": "博多駅",
            "category": "travel",
            "desc": "改札外でJR西日本の予約済みきっぷを受け取る。決済カード、予約番号と暗証番号を持参",
            "placeName": "博多駅",
            "linkType": "access",
            "linkId": "acc_jr_pickup"
          },
          {
            "id": "d3_s1",
            "timeFrom": "08:35",
            "timeTo": "08:58",
            "locFrom": "博多駅",
            "locTo": "福間駅",
            "category": "travel",
            "desc": "JR鹿児島本線（区間快速／快速・23分・¥560）：博多08:35発→吉塚→香椎→古賀→福間駅08:58着。",
            "placeName": "福間駅",
            "mapUrl": "https://www.google.com/maps/search/?api=1&query=33.76366,130.48722",
            "linkType": "access",
            "linkId": "acc_fukuma"
          },
          {
            "id": "d3_s8",
            "timeFrom": "08:58",
            "timeTo": "09:30",
            "locFrom": "福間駅",
            "locTo": "宮地嶽神社",
            "category": "travel",
            "desc": "福間駅「みやじ口」から西鉄バス【1-1系統】（津屋崎橋・光陽台方面・約6分・¥210・IC可）で「宮地嶽神社前」下車、または平坦な道を徒歩約25分。",
            "placeName": "宮地嶽神社",
            "linkType": "access",
            "linkId": "acc_nishitetsu_bus"
          },
          {
            "id": "d3_s2",
            "timeFrom": "09:30",
            "timeTo": "12:15",
            "locFrom": "宮地嶽神社",
            "locTo": "宮地嶽神社",
            "category": "sightseeing",
            "desc": "祈願を予約したら案内所で受付。奥之宮巡りと御朱印",
            "placeName": "宮地嶽神社",
            "linkType": "guide",
            "linkId": "guide_miyajidake"
          },
          {
            "id": "d3_s3",
            "timeFrom": "12:30",
            "timeTo": "14:00",
            "locFrom": "宮地嶽神社",
            "locTo": "福津",
            "category": "meal",
            "desc": "参道で昼食。午後の待ち時間に余裕を持つ",
            "placeName": "福津",
            "linkType": "food"
          },
          {
            "id": "d3_s9",
            "timeFrom": "14:00",
            "timeTo": "15:30",
            "locFrom": "福津",
            "locTo": "福津海岸",
            "category": "sightseeing",
            "desc": "海岸まで散策。受付終了前に神社へ戻る",
            "placeName": "福津海岸",
            "linkType": "guide",
            "linkId": "guide_miyajidake"
          },
          {
            "id": "d3_s4",
            "timeFrom": "15:30",
            "timeTo": "18:30",
            "locFrom": "福津海岸",
            "locTo": "宮地嶽神社",
            "category": "sightseeing",
            "desc": "受付16:00締切。16:15までに控室へ。16:30特別祈願、日没18:09頃",
            "placeName": "宮地嶽神社",
            "linkType": "guide",
            "linkId": "guide_miyajidake"
          },
          {
            "id": "d3_s5",
            "timeFrom": "18:30",
            "timeTo": "20:00",
            "locFrom": "宮地嶽神社",
            "locTo": "博多駅",
            "category": "travel",
            "desc": "【A→B→C】宮地嶽神社前→西鉄バス【1-1系統】（約6分・混雑時は徒歩25分）→JR福間駅→JR鹿児島本線（快速23分・¥560）：福間→古賀→香椎→吉塚→博多駅。",
            "placeName": "博多駅",
            "linkType": "access",
            "linkId": "acc_fukuma_return"
          },
          {
            "id": "d3_s6",
            "timeFrom": "20:00",
            "timeTo": "21:30",
            "locFrom": "博多駅",
            "locTo": "博多",
            "category": "meal",
            "desc": "博多で夕食。昨晩行けなければ博多一双へ",
            "placeName": "博多一双 博多駅東本店",
            "linkType": "food",
            "linkId": "food_hakata_issou"
          }
        ],
        "transitLegs": [
          {
            "fare": 1120,
            "kind": "jr",
            "operator": "jr kagoshima line hakata ↔ fukuma (¥1,120)"
          },
          {
            "fare": 420,
            "kind": "nonJr",
            "operator": "nishitetsu bus allowance for both ways, walk if crowded (¥420)"
          }
        ]
      },
      {
        "day": 4,
        "dow": "火",
        "date": "2027-02-23",
        "region": "鹿児島",
        "routeJp": "Day 4：太宰府天満宮・竈門神社 → 鹿児島中央",
        "routeEn": "天皇誕生日の祝日ダイヤ。15:01のさくら755号へ",
        "stay": 8333,
        "travelBase": 13530,
        "travelActualAdd": 0,
        "fun": 5000,
        "hotel": "アパホテル〈鹿児島中央駅前〉",
        "hotelUrl": "https://www.apahotel.com/hotel/kyushu-okinawa/kagoshima/kagoshimachuo-ekimae/",
        "passCovered": false,
        "needsAttention": false,
        "jrOnly": 11950,
        "totalAllLegs": 13530,
        "legs": [
          "地下鉄 博多 ↔ 天神 往復（¥420）",
          "西鉄福岡（天神）↔ 太宰府 西鉄二日市経由（¥960）",
          "まほろば号 太宰府駅 ↔ 内山（¥200）",
          "さくら755号 博多 → 鹿児島中央 通常期普通車指定席（¥11,950）"
        ],
        "tip": "荷物はホテルへ。内山12:10に遅れたら12:40発で戻り、昼は駅弁に。荷物を回収して新幹線へ。",
        "bookingRef": "Booked · Paid",
        "timeSlots": [
          {
            "id": "d4_s1a",
            "timeFrom": "07:15",
            "timeTo": "07:45",
            "locFrom": "アパホテル＆リゾート〈博多駅東〉",
            "locTo": "西鉄福岡（天神）駅",
            "category": "travel",
            "desc": "【区間1】チェックアウトしスーツケースをフロント預け→地下鉄空港線（5分・¥210）：博多→祇園→中洲川端→天神→地下街を徒歩7分で西鉄福岡（天神）駅へ。",
            "placeName": "西鉄福岡（天神）駅",
            "mapUrl": "https://www.google.com/maps/search/?api=1&query=33.58906,130.39913",
            "linkType": "access",
            "linkId": "acc_fuk_subway"
          },
          {
            "id": "d4_s1",
            "timeFrom": "07:50",
            "timeTo": "08:40",
            "locFrom": "西鉄福岡（天神）駅",
            "locTo": "太宰府駅",
            "category": "travel",
            "desc": "【区間2】西鉄天神大牟田線（特急／急行・約15分）：西鉄福岡（天神）→薬院→大橋→西鉄二日市→ホーム乗換で西鉄太宰府線（5分・計¥480）：西鉄二日市→西鉄五条→太宰府駅。（※代替：博多BT11番発直通バス「旅人」約40分・¥700）",
            "placeName": "太宰府駅",
            "linkType": "access",
            "linkId": "acc_dazaifu"
          },
          {
            "id": "d4_s2",
            "timeFrom": "08:40",
            "timeTo": "10:10",
            "locFrom": "太宰府駅",
            "locTo": "太宰府天満宮",
            "category": "sightseeing",
            "desc": "祝日の混雑前に御本殿へ参拝し、梅を鑑賞",
            "placeName": "太宰府天満宮",
            "linkType": "guide",
            "linkId": "guide_dazaifu"
          },
          {
            "id": "d4_s8",
            "timeFrom": "10:10",
            "timeTo": "10:40",
            "locFrom": "太宰府天満宮",
            "locTo": "太宰府",
            "category": "meal",
            "desc": "参道で梅ヶ枝餅を買い、駅前へ",
            "placeName": "かさの家",
            "linkType": "food",
            "linkId": "food_dazaifu_umegae"
          },
          {
            "id": "d4_s10",
            "timeFrom": "10:52",
            "timeTo": "11:00",
            "locFrom": "太宰府駅",
            "locTo": "内山",
            "category": "travel",
            "desc": "太宰府コミュニティバス「まほろば号」【内山線】（祝日ダイヤ・¥100）：西鉄太宰府駅前10:52発→内山（宝満宮竈門神社）11:00着（8分）。",
            "placeName": "竈門神社",
            "linkType": "access",
            "linkId": "acc_kamado"
          },
          {
            "id": "d4_s3",
            "timeFrom": "11:00",
            "timeTo": "12:00",
            "locFrom": "内山",
            "locTo": "竈門神社",
            "category": "sightseeing",
            "desc": "宝満宮竈門神社で参拝と御朱印。正午までにバス停へ",
            "placeName": "竈門神社",
            "linkType": "guide",
            "linkId": "guide_kamado"
          },
          {
            "id": "d4_s9",
            "timeFrom": "12:10",
            "timeTo": "12:19",
            "locFrom": "内山",
            "locTo": "太宰府駅",
            "category": "travel",
            "desc": "まほろば号【内山線】（¥100）：内山12:10発→太宰府駅12:19着（予備12:40→12:49）。",
            "placeName": "太宰府駅",
            "linkType": "access",
            "linkId": "acc_kamado_return"
          },
          {
            "id": "d4_s11",
            "timeFrom": "12:25",
            "timeTo": "13:15",
            "locFrom": "太宰府駅",
            "locTo": "西鉄福岡（天神）駅",
            "category": "travel",
            "desc": "【復路・区間1】西鉄太宰府線：太宰府→西鉄五条→西鉄二日市（5分）→西鉄天神大牟田線：西鉄二日市→大橋→薬院→西鉄福岡（天神）（約16分・¥480）。",
            "placeName": "西鉄福岡（天神）駅",
            "linkType": "access",
            "linkId": "acc_nishitetsu_bus",
            "mapUrl": "https://www.google.com/maps/search/?api=1&query=33.58906,130.39913"
          },
          {
            "id": "d4_s11b",
            "timeFrom": "13:15",
            "timeTo": "13:45",
            "locFrom": "天神駅",
            "locTo": "博多駅",
            "category": "travel",
            "desc": "【復路・区間2】地下街経由で天神駅→地下鉄空港線（5分・¥210）：天神→中洲川端→祇園→博多→アパ博多駅東でスーツケースを回収。",
            "placeName": "博多駅",
            "linkType": "access",
            "linkId": "acc_fuk_subway"
          },
          {
            "id": "d4_s4",
            "timeFrom": "13:45",
            "timeTo": "14:30",
            "locFrom": "博多駅",
            "locTo": "博多駅",
            "category": "meal",
            "desc": "早めにホームへ。時間が押せば駅弁を買う",
            "placeName": "博多駅",
            "linkType": "food"
          },
          {
            "id": "d4_s5",
            "timeFrom": "15:01",
            "timeTo": "16:34",
            "locFrom": "博多駅",
            "locTo": "鹿児島中央駅",
            "category": "travel",
            "desc": "九州新幹線さくら755号（指定席¥11,950）：博多15:01発→新鳥栖→久留米→熊本→川内→鹿児島中央16:34着（1時間33分）。予備はさくら407号15:36発。",
            "placeName": "鹿児島中央駅",
            "linkType": "access",
            "linkId": "acc_sakura"
          },
          {
            "id": "d4_s6",
            "timeFrom": "16:45",
            "timeTo": "17:30",
            "locFrom": "鹿児島中央駅",
            "locTo": "アパホテル〈鹿児島中央駅前〉",
            "category": "stay",
            "desc": "駅東口向かいの予約・決済済みホテル（3泊¥25,000）へチェックイン。",
            "placeName": "アパホテル〈鹿児島中央駅前〉",
            "linkType": "hotel",
            "linkId": "2"
          },
          {
            "id": "d4_s7",
            "timeFrom": "18:00",
            "timeTo": "19:45",
            "locFrom": "アパホテル〈鹿児島中央駅前〉",
            "locTo": "鹿児島中央",
            "category": "meal",
            "desc": "中央駅近くで黒豚とんかつ",
            "placeName": "黒かつ亭 中央駅本店",
            "linkType": "food",
            "linkId": "food_kagoshima_kurobuta"
          }
        ],
        "transitLegs": [
          {
            "fare": 420,
            "kind": "nonJr",
            "operator": "subway hakata ↔ tenjin (¥420)"
          },
          {
            "fare": 960,
            "kind": "nonJr",
            "operator": "nishitetsu fukuoka (tenjin) ↔ dazaifu via futsukaichi (¥960)"
          },
          {
            "fare": 200,
            "kind": "nonJr",
            "operator": "mahoroba bus dazaifu ↔ uchiyama (¥200)"
          },
          {
            "fare": 11950,
            "kind": "jr",
            "operator": "sakura 755 hakata → kagoshima-chuo, regular reserved seat (¥11,950)"
          }
        ]
      },
      {
        "day": 5,
        "dow": "水",
        "date": "2027-02-24",
        "region": "鹿児島",
        "routeJp": "Day 5：桜島・湯之平展望所 → 仙巌園",
        "routeEn": "フェリーとサクラジマアイランドビュー、仙巌園の菜の花",
        "stay": 8333,
        "travelBase": 1840,
        "travelActualAdd": 0,
        "fun": 5000,
        "hotel": "アパホテル〈鹿児島中央駅前〉",
        "hotelUrl": "https://www.apahotel.com/hotel/kyushu-okinawa/kagoshima/kagoshimachuo-ekimae/",
        "passCovered": false,
        "needsAttention": false,
        "jrOnly": 440,
        "totalAllLegs": 1840,
        "legs": [
          "キュート1日券 市電・フェリー・アイランドビュー（¥1,400）",
          "JR 鹿児島 → 仙巌園（¥200）",
          "JR 仙巌園 → 鹿児島中央（¥240）"
        ],
        "tip": "降灰・運行情報を確認。11:00の周遊バス優先で溶岩遊歩道を短縮。フェリーと周遊バスはキュートで利用、JRは別払い。",
        "bookingRef": "Booked · Paid",
        "timeSlots": [
          {
            "id": "d5_s1",
            "timeFrom": "08:25",
            "timeTo": "09:10",
            "locFrom": "鹿児島中央駅",
            "locTo": "鹿児島港",
            "category": "travel",
            "desc": "【A→B→C】CUTE1日券（¥1,400）利用開始→鹿児島市電【2系統】（鹿児島駅前行・約14分）：鹿児島中央駅前→高見橋→天文館通→市役所前→水族館口下車→桜島フェリー乗船場（鹿児島港）へ徒歩7分。",
            "placeName": "鹿児島港",
            "mapUrl": "https://www.google.com/maps/search/?api=1&query=31.59652,130.56277",
            "linkType": "access",
            "linkId": "acc_kagoshima_tram"
          },
          {
            "id": "d5_s7",
            "timeFrom": "09:20",
            "timeTo": "09:40",
            "locFrom": "鹿児島港",
            "locTo": "桜島港",
            "category": "travel",
            "desc": "桜島フェリー。9:40便なら散策を短縮",
            "placeName": "桜島港",
            "linkType": "access",
            "linkId": "acc_ferry"
          },
          {
            "id": "d5_s2",
            "timeFrom": "09:40",
            "timeTo": "10:40",
            "locFrom": "桜島港",
            "locTo": "桜島溶岩なぎさ遊歩道",
            "category": "sightseeing",
            "desc": "溶岩なぎさ遊歩道を少し歩き、港へ戻る",
            "placeName": "桜島溶岩なぎさ遊歩道",
            "linkType": "guide",
            "linkId": "guide_sakurajima"
          },
          {
            "id": "d5_s8",
            "timeFrom": "11:00",
            "timeTo": "11:55",
            "locFrom": "桜島港",
            "locTo": "湯之平展望所",
            "category": "sightseeing",
            "desc": "サクラジマアイランドビュー周遊バス（CUTE対象・55分）：桜島港11:00→ビジターセンター→烏島展望所（5分停車）→赤水展望広場（8分停車）→湯之平展望所（15分停車）→桜島港11:55着。予備11:30–12:25。",
            "placeName": "湯之平展望所",
            "linkType": "access",
            "linkId": "acc_kagoshima_kotsu"
          },
          {
            "id": "d5_s9",
            "timeFrom": "12:00",
            "timeTo": "12:40",
            "locFrom": "桜島港",
            "locTo": "鹿児島港",
            "category": "travel",
            "desc": "港に戻り、乗れるフェリーで鹿児島へ",
            "placeName": "鹿児島港",
            "mapUrl": "https://www.google.com/maps/search/?api=1&query=31.59652,130.56277",
            "linkType": "access",
            "linkId": "acc_ferry"
          },
          {
            "id": "d5_s3",
            "timeFrom": "12:40",
            "timeTo": "13:30",
            "locFrom": "鹿児島港",
            "locTo": "鹿児島駅",
            "category": "meal",
            "desc": "港付近で軽く昼食。JR鹿児島駅へ徒歩",
            "placeName": "鹿児島駅",
            "mapUrl": "https://www.google.com/maps/search/?api=1&query=31.60213,130.56412",
            "linkType": "food"
          },
          {
            "id": "d5_s10",
            "timeFrom": "13:44",
            "timeTo": "13:47",
            "locFrom": "鹿児島駅",
            "locTo": "仙巌園駅",
            "category": "travel",
            "desc": "JR日豊本線（国分・宮崎方面・1駅3分・¥200、CUTE対象外）：JR鹿児島13:44発→仙巌園駅13:47着（予備14:05–14:08）。",
            "placeName": "仙巌園駅",
            "linkType": "access",
            "linkId": "acc_kagoshima_to_sengan"
          },
          {
            "id": "d5_s4",
            "timeFrom": "13:55",
            "timeTo": "16:40",
            "locFrom": "仙巌園駅",
            "locTo": "仙巌園",
            "category": "sightseeing",
            "desc": "桜島を望む庭園と菜の花。閉園前に駅へ戻る",
            "placeName": "仙巌園",
            "linkType": "guide",
            "linkId": "guide_senganen"
          },
          {
            "id": "d5_s5",
            "timeFrom": "16:55",
            "timeTo": "17:10",
            "locFrom": "仙巌園駅",
            "locTo": "鹿児島中央駅",
            "category": "travel",
            "desc": "JR日豊本線（鹿児島中央行・2駅10分・¥240）：仙巌園16:55発→鹿児島→鹿児島中央17:10着（予備17:17、17:30）。",
            "placeName": "鹿児島中央駅",
            "linkType": "access",
            "linkId": "acc_sengan"
          },
          {
            "id": "d5_s6",
            "timeFrom": "18:00",
            "timeTo": "19:30",
            "locFrom": "鹿児島中央",
            "locTo": "鹿児島中央",
            "category": "meal",
            "desc": "駅周辺で夕食。翌日の霧島用に軽食を買う",
            "placeName": "鹿児島中央",
            "linkType": "food"
          }
        ],
        "transitLegs": [
          {
            "fare": 1400,
            "kind": "nonJr",
            "operator": "cute one-day pass for city tram, ferry and island view (¥1,400)"
          },
          {
            "fare": 200,
            "kind": "jr",
            "operator": "jr kagoshima → sengan-en (¥200)"
          },
          {
            "fare": 240,
            "kind": "jr",
            "operator": "jr sengan-en → kagoshima-chuo (¥240)"
          }
        ]
      },
      {
        "day": 6,
        "dow": "木",
        "date": "2027-02-25",
        "region": "鹿児島",
        "routeJp": "Day 6：霧島神宮 → 丸尾滝 → 国分",
        "routeEn": "午前は参拝と杉並木、午後は滝へ",
        "stay": 8334,
        "travelBase": 4480,
        "travelActualAdd": 0,
        "fun": 5000,
        "hotel": "アパホテル〈鹿児島中央駅前〉",
        "hotelUrl": "https://www.apahotel.com/hotel/kyushu-okinawa/kagoshima/kagoshimachuo-ekimae/",
        "passCovered": false,
        "needsAttention": false,
        "jrOnly": 2980,
        "totalAllLegs": 4480,
        "legs": [
          "特急きりしま6号 霧島神宮駅まで指定席の目安（¥2,220）",
          "霧島のったりおりたりマイプラン1日乗車券（¥1,500）",
          "JR普通 国分 → 鹿児島中央（¥760）"
        ],
        "tip": "バス券は出発前に購入。火山情報と道路状況を確認。高千穂河原周遊は天候・道路条件が良い場合の別案。登山はしない。",
        "bookingRef": "Booked · Paid",
        "timeSlots": [
          {
            "id": "d6_s1",
            "timeFrom": "08:49",
            "timeTo": "09:38",
            "locFrom": "鹿児島中央駅",
            "locTo": "霧島神宮駅",
            "category": "travel",
            "desc": "JR特急きりしま6号（日豊本線・49分・指定席¥2,220）：鹿児島中央08:49発→鹿児島→隼人→国分→霧島神宮駅09:38着。tabiwaデジタル1日券（¥1,500）を事前起動。",
            "placeName": "霧島神宮駅",
            "linkType": "access",
            "linkId": "acc_kr_train"
          },
          {
            "id": "d6_s7",
            "timeFrom": "09:51",
            "timeTo": "10:04",
            "locFrom": "霧島神宮駅",
            "locTo": "霧島神宮",
            "category": "travel",
            "desc": "鹿児島交通バス【41系統】（霧島いわさきホテル・丸尾行・13分）：霧島神宮駅09:51発→霧島神宮10:04着。降車時に丸尾方面の「赤松荘前」バス停位置を確認。",
            "placeName": "霧島神宮",
            "linkType": "access",
            "linkId": "acc_kirishima"
          },
          {
            "id": "d6_s2",
            "timeFrom": "10:05",
            "timeTo": "12:00",
            "locFrom": "霧島神宮",
            "locTo": "霧島神宮",
            "category": "sightseeing",
            "desc": "御本殿と山神社に参拝。杉並木を散策し御朱印を受ける",
            "placeName": "霧島神宮",
            "linkType": "guide",
            "linkId": "guide_kirishima"
          },
          {
            "id": "d6_s4",
            "timeFrom": "12:00",
            "timeTo": "12:50",
            "locFrom": "霧島神宮",
            "locTo": "霧島神宮",
            "category": "meal",
            "desc": "門前で持参した昼食。丸尾方面の乗り場へ早めに移動",
            "placeName": "霧島神宮",
            "linkType": "food"
          },
          {
            "id": "d6_s8",
            "timeFrom": "13:09",
            "timeTo": "13:24",
            "locFrom": "霧島神宮（赤松荘前）",
            "locTo": "丸尾",
            "category": "travel",
            "desc": "鹿児島交通バス【41系統】（丸尾・霧島いわさきホテル行・15分）：霧島神宮（赤松荘前）13:09発→神話の里入口→丸尾13:24着。",
            "placeName": "丸尾",
            "linkType": "access",
            "linkId": "acc_kirishima"
          },
          {
            "id": "d6_s3",
            "timeFrom": "13:24",
            "timeTo": "14:00",
            "locFrom": "丸尾",
            "locTo": "丸尾滝",
            "category": "sightseeing",
            "desc": "滝まで徒歩約7分。13:50までに引き返し、丸尾③乗り場へ",
            "placeName": "丸尾滝",
            "linkType": "guide",
            "linkId": "guide_kirishima_area"
          },
          {
            "id": "d6_s5",
            "timeFrom": "14:08",
            "timeTo": "15:02",
            "locFrom": "丸尾③",
            "locTo": "国分駅",
            "category": "travel",
            "desc": "鹿児島交通バス【41系統】（国分駅行・54分）：丸尾③番のりば14:08発→霧島神宮→霧島神宮駅（下車せず乗車継続！）→重久→国分駅15:02着。",
            "placeName": "国分駅",
            "mapUrl": "https://www.google.com/maps/search/?api=1&query=31.74368,130.76344",
            "linkType": "access",
            "linkId": "acc_kirishima"
          },
          {
            "id": "d6_s11",
            "timeFrom": "15:12",
            "timeTo": "15:53",
            "locFrom": "国分駅",
            "locTo": "鹿児島中央駅",
            "category": "travel",
            "desc": "JR日豊本線普通（41分・¥760）：国分15:12発→隼人→加治木→姶良→鹿児島→鹿児島中央15:53着。遅延時は15:49発きりしま11号（16:24着・要特急券）。",
            "placeName": "鹿児島中央駅",
            "linkType": "access",
            "linkId": "acc_kokubu"
          },
          {
            "id": "d6_s6",
            "timeFrom": "18:00",
            "timeTo": "19:30",
            "locFrom": "鹿児島中央",
            "locTo": "鹿児島中央",
            "category": "meal",
            "desc": "夕食後、荷造りと明日のきっぷ・昼食の確認",
            "placeName": "鹿児島中央",
            "linkType": "food"
          }
        ],
        "transitLegs": [
          {
            "fare": 2220,
            "kind": "jr",
            "operator": "jr kirishima 6 to kirishima-jingu, reserved seat estimate (¥2,220)"
          },
          {
            "fare": 1500,
            "kind": "nonJr",
            "operator": "kirishima digital one-day bus pass (¥1,500)"
          },
          {
            "fare": 760,
            "kind": "jr",
            "operator": "jr local from kokubu to kagoshima-chuo (¥760)"
          }
        ]
      },
      {
        "day": 7,
        "dow": "金",
        "date": "2027-02-26",
        "region": "宮崎",
        "routeJp": "Day 7：36ぷらす3 黒の路 → 宮崎",
        "routeEn": "5号車限定、鹿児島中央11:22 → 宮崎15:40",
        "stay": 14900,
        "travelBase": 11590,
        "travelActualAdd": 0,
        "fun": 5000,
        "hotel": "アパホテル〈宮崎駅橘通〉",
        "hotelUrl": "https://www.apahotel.com/hotel/kyushu-okinawa/miyazaki/miyazakieki-tachibanadori/",
        "passCovered": false,
        "needsAttention": false,
        "jrOnly": 7960,
        "totalAllLegs": 11590,
        "legs": [
          "JR 36ぷらす3 黒の路 5号車限定 乗車券（¥2,860）",
          "JR 36ぷらす3 特急・グリーン料金 5号車限定（¥5,100）",
          "東京へ元払い宅急便 ヤマト160サイズ想定（¥3,630）"
        ],
        "tip": "5号車のグリーン席1名分だけを通常のきっぷで予約。荷物を車内に持ち込み、夜に東京へ元払いで発送。3月3日夜までの必需品は手元に。",
        "bookingRef": "Booked · Paid",
        "timeSlots": [
          {
            "id": "d7_s1",
            "timeFrom": "09:30",
            "timeTo": "10:50",
            "locFrom": "アパホテル〈鹿児島中央駅前〉",
            "locTo": "鹿児島中央駅",
            "category": "stay",
            "desc": "チェックアウト。荷物ときっぷを持ち、金曜限定弁当が未予約なら昼食を購入",
            "placeName": "鹿児島中央駅",
            "linkType": "hotel",
            "linkId": "2"
          },
          {
            "id": "d7_s2",
            "timeFrom": "11:22",
            "timeTo": "15:40",
            "locFrom": "鹿児島中央駅",
            "locTo": "宮崎駅",
            "category": "travel",
            "desc": "【A→B→C→D】36ぷらす3 黒の路（5号車限定・4番のりば）：鹿児島中央11:22発→錦江湾・桜島車窓→霧島神宮駅（12:49着／13:14発・25分おもてなし停車：足湯・駅舎）→大隅大川原駅（約45分おもてなし停車：ホームマルシェ）→宮崎駅15:40着。",
            "placeName": "宮崎駅",
            "linkType": "access",
            "linkId": "acc_jr36p3"
          },
          {
            "id": "d7_s3",
            "timeFrom": "15:55",
            "timeTo": "16:45",
            "locFrom": "宮崎駅",
            "locTo": "アパホテル〈宮崎駅橘通〉",
            "category": "stay",
            "desc": "予約・決済済み2泊（¥29,800）チェックイン。フロントで「アパホテル〈駒込駅前〉」宛3月3日着のヤマト元払い集荷締切を確認。",
            "placeName": "アパホテル〈宮崎駅橘通〉",
            "linkType": "hotel",
            "linkId": "3"
          },
          {
            "id": "d7_s4",
            "timeFrom": "16:50",
            "timeTo": "17:40",
            "locFrom": "アパホテル〈宮崎駅橘通〉",
            "locTo": "宮崎駅",
            "category": "shopping",
            "desc": "スーツケース発送前にマンゴー菓子を購入。夕食の店まで歩く時間を確保",
            "placeName": "アミュプラザみやざき",
            "linkType": "shopping"
          },
          {
            "id": "d7_s5",
            "timeFrom": "18:00",
            "timeTo": "19:20",
            "locFrom": "宮崎駅",
            "locTo": "宮崎",
            "category": "meal",
            "desc": "おぐら本店でチキン南蛮。ラストオーダー19:50",
            "placeName": "おぐら本店",
            "linkType": "food",
            "linkId": "food_miyazaki_nanban"
          },
          {
            "id": "d7_s6",
            "timeFrom": "19:30",
            "timeTo": "20:30",
            "locFrom": "宮崎",
            "locTo": "アパホテル〈宮崎駅橘通〉",
            "category": "stay",
            "desc": "水曜夜までの荷物を仕分け、スーツケースをヤマト元払いで「アパホテル〈駒込駅前〉」3月3日着発送（伝票控え撮影）。",
            "placeName": "アパホテル〈宮崎駅橘通〉",
            "linkType": "hotel",
            "linkId": "3"
          }
        ],
        "transitLegs": [
          {
            "fare": 2860,
            "kind": "jr",
            "operator": "jr 36+3 black route, car 5 only · basic fare (¥2,860)"
          },
          {
            "fare": 5100,
            "kind": "jr",
            "operator": "jr 36+3 green supplement · car 5 only, includes express charge (¥5,100)"
          },
          {
            "fare": 3630,
            "kind": "nonJr",
            "operator": "prepaid suitcase to tokyo, yamato size 160 allowance (¥3,630)"
          }
        ]
      },
      {
        "day": 8,
        "dow": "土",
        "date": "2027-02-27",
        "region": "宮崎",
        "routeJp": "Day 8：青島 → 鵜戸神宮 → 青島",
        "routeEn": "土曜ダイヤで満潮と干潮の青島を巡る",
        "stay": 14900,
        "travelBase": 2000,
        "travelActualAdd": 0,
        "fun": 5000,
        "hotel": "アパホテル〈宮崎駅橘通〉",
        "hotelUrl": "https://www.apahotel.com/hotel/kyushu-okinawa/miyazaki/miyazakieki-tachibanadori/",
        "passCovered": false,
        "needsAttention": false,
        "jrOnly": 0,
        "totalAllLegs": 2000,
        "legs": [
          "2月27日用 訪日客向け宮崎バスパス デジタル版（¥2,000）"
        ],
        "tip": "2月27日の宮崎は満潮9:15、干潮16:18。濡れた岩場を避ける。キャンプ期の混雑とバスの遅れを見込む。",
        "bookingRef": "Booked · Paid",
        "timeSlots": [
          {
            "id": "d8_s5",
            "timeFrom": "06:45",
            "timeTo": "07:10",
            "locFrom": "アパホテル〈宮崎駅橘通〉",
            "locTo": "アパホテル〈宮崎駅橘通〉",
            "category": "stay",
            "desc": "荷物が未発送なら今預ける。昼食・旅券・バス券を持って出発",
            "placeName": "アパホテル〈宮崎駅橘通〉",
            "linkType": "hotel",
            "linkId": "3"
          },
          {
            "id": "d8_s1",
            "timeFrom": "07:40",
            "timeTo": "08:28",
            "locFrom": "宮崎駅西口1番",
            "locTo": "青島",
            "category": "travel",
            "desc": "Visit Miyazakiデジタルパス（¥2,000）を起動。宮崎駅西口1番のりば発・宮崎交通【965系統 飫肥・日南行】（48分）：宮崎駅07:40→橘通→宮交シティ→宮崎空港→こどものくに→青島08:28着。",
            "placeName": "青島",
            "linkType": "access",
            "linkId": "acc_nichinan"
          },
          {
            "id": "d8_s2",
            "timeFrom": "08:30",
            "timeTo": "11:00",
            "locFrom": "青島",
            "locTo": "青島神社",
            "category": "sightseeing",
            "desc": "橋を渡って青島神社へ。宮崎の満潮は9:15、158cm",
            "placeName": "青島神社",
            "linkType": "guide",
            "linkId": "guide_aoshima"
          },
          {
            "id": "d8_s3",
            "timeFrom": "11:00",
            "timeTo": "11:45",
            "locFrom": "青島神社",
            "locTo": "青島",
            "category": "meal",
            "desc": "早めの昼食。鵜戸方面のバス停へ戻る",
            "placeName": "青島",
            "linkType": "food"
          },
          {
            "id": "d8_s7",
            "timeFrom": "12:03",
            "timeTo": "12:37",
            "locFrom": "青島",
            "locTo": "鵜戸神宮",
            "category": "travel",
            "desc": "青島（南行・日南方面側）より宮崎交通【965系統 飫肥・日南行】（34分）：青島12:03発→堀切峠・道の駅フェニックス→サンメッセ日南→鵜戸神宮12:37着（トンネル・階段を徒歩10〜15分で本殿へ）。",
            "placeName": "鵜戸神宮",
            "linkType": "access",
            "linkId": "acc_nichinan"
          },
          {
            "id": "d8_s4",
            "timeFrom": "12:37",
            "timeTo": "15:15",
            "locFrom": "鵜戸神宮",
            "locTo": "鵜戸神宮",
            "category": "sightseeing",
            "desc": "参道と階段の往復を含めて洞窟内の本殿に参拝。15:15までにバス停へ",
            "placeName": "鵜戸神宮",
            "linkType": "guide",
            "linkId": "guide_udo"
          },
          {
            "id": "d8_s8",
            "timeFrom": "15:27",
            "timeTo": "16:01",
            "locFrom": "鵜戸神宮",
            "locTo": "青島",
            "category": "travel",
            "desc": "鵜戸神宮（北行・宮崎駅方面側）より宮崎交通【965系統 宮崎駅行】（34分）：鵜戸神宮15:27発→サンメッセ日南→堀切峠→青島16:01着（予備16:32発は日没次第で宮崎駅へ直通）。",
            "placeName": "青島",
            "linkType": "access",
            "linkId": "acc_nichinan"
          },
          {
            "id": "d8_s9",
            "timeFrom": "16:01",
            "timeTo": "16:55",
            "locFrom": "青島",
            "locTo": "鬼の洗濯板",
            "category": "sightseeing",
            "desc": "安全な通路から鬼の洗濯板を眺める。宮崎の干潮は16:18、36cm",
            "placeName": "鬼の洗濯板",
            "linkType": "guide",
            "linkId": "guide_aoshima_tides"
          },
          {
            "id": "d8_s10",
            "timeFrom": "17:06",
            "timeTo": "18:00",
            "locFrom": "青島",
            "locTo": "宮崎駅",
            "category": "travel",
            "desc": "青島（北行側）より宮崎交通【宮崎駅行】（54分）：青島17:06発→こどものくに→宮崎空港→宮交シティ→橘通→宮崎駅18:00着（予備17:40–18:20）。",
            "placeName": "宮崎駅",
            "linkType": "access",
            "linkId": "acc_nichinan"
          },
          {
            "id": "d8_s6",
            "timeFrom": "18:30",
            "timeTo": "20:15",
            "locFrom": "宮崎駅",
            "locTo": "宮崎",
            "category": "meal",
            "desc": "夕食と翌日の携行食の準備。日曜の高速バス2便と貸しボートの運航状況を確認",
            "placeName": "宮崎",
            "linkType": "food"
          }
        ],
        "transitLegs": [
          {
            "fare": 2000,
            "kind": "nonJr",
            "operator": "digital visit miyazaki bus pass for 27 feb (¥2,000)"
          }
        ]
      },
      {
        "day": 9,
        "dow": "日",
        "date": "2027-02-28",
        "region": "高千穂",
        "routeJp": "Day 9：高千穂峡・岩戸 → 熊本桜町",
        "routeEn": "正午の貸しボートと16:57発たかちほ号を優先",
        "stay": 4500,
        "travelBase": 11100,
        "travelActualAdd": 0,
        "fun": 5000,
        "hotel": "アパホテル〈熊本桜町バスターミナル南〉",
        "hotelUrl": "https://www.apahotel.com/hotel/kyushu-okinawa/kumamoto/kumamoto-nichigin/",
        "passCovered": false,
        "needsAttention": false,
        "jrOnly": 0,
        "totalAllLegs": 11100,
        "legs": [
          "かぐらライナー 宮崎 → 高千穂（¥3,500）",
          "高千穂バスセンター横 手荷物預かり（¥500）",
          "高千穂峡の短距離タクシー予備費（¥4,000）",
          "ふれあいバス 高千穂 ↔ 岩戸（¥400）",
          "たかちほ号 高千穂 → 熊本桜町（¥2,700）"
        ],
        "tip": "昼食持参、小銭・千円札を用意。13:54に遅れたら岩戸は見送る。岩戸16:10発で戻り、16:35までに荷物を回収。熊本行き16:57を最優先。",
        "timeSlots": [
          {
            "id": "d9_s14",
            "timeFrom": "07:30",
            "timeTo": "08:15",
            "locFrom": "アパホテル〈宮崎駅橘通〉",
            "locTo": "宮崎駅",
            "category": "stay",
            "desc": "チェックアウトし、昼食を持って宮崎駅西口C乗り場へ",
            "placeName": "宮崎駅",
            "linkType": "hotel",
            "linkId": "3"
          },
          {
            "id": "d9_s1",
            "timeFrom": "08:30",
            "timeTo": "10:55",
            "locFrom": "宮崎駅",
            "locTo": "高千穂バスセンター",
            "category": "travel",
            "desc": "宮崎交通「かぐらライナー」（路線538・日曜予約制ノンストップ直行・2時間25分・¥3,500）：宮崎駅西口Cのりば08:30発→（延岡など途中停車なし）→高千穂バスセンター10:55着。",
            "placeName": "高千穂バスセンター",
            "mapUrl": "https://www.google.com/maps/search/?api=1&query=32.70968,131.30914",
            "linkType": "access",
            "linkId": "acc_miyakoh"
          },
          {
            "id": "d9_s7",
            "timeFrom": "10:55",
            "timeTo": "11:30",
            "locFrom": "高千穂バスセンター",
            "locTo": "高千穂峡",
            "category": "travel",
            "desc": "バスセンター横で手荷物を預ける（500円）。タクシーで第1御塩井駐車場へ",
            "placeName": "高千穂峡貸しボート受付",
            "mapUrl": "https://www.google.com/maps/search/?api=1&query=32.70200,131.30056",
            "linkType": "access",
            "linkId": "acc_gorge"
          },
          {
            "id": "d9_s8",
            "timeFrom": "11:30",
            "timeTo": "12:00",
            "locFrom": "高千穂峡",
            "locTo": "高千穂峡",
            "category": "sightseeing",
            "desc": "予約番号を提示し正午のボート受付。運休なら開放中の遊歩道へ",
            "placeName": "高千穂峡",
            "mapUrl": "https://www.google.com/maps/search/?api=1&query=32.70200,131.30056",
            "linkType": "guide",
            "linkId": "guide_takachiho"
          },
          {
            "id": "d9_s2",
            "timeFrom": "12:00",
            "timeTo": "12:30",
            "locFrom": "高千穂峡",
            "locTo": "高千穂峡",
            "category": "sightseeing",
            "desc": "貸しボート1艇30分を予約予定。乗船が遅れたら岩戸を省略",
            "placeName": "高千穂峡",
            "mapUrl": "https://www.google.com/maps/search/?api=1&query=32.70200,131.30056",
            "linkType": "guide",
            "linkId": "guide_takachiho"
          },
          {
            "id": "d9_s3",
            "timeFrom": "12:30",
            "timeTo": "12:40",
            "locFrom": "高千穂峡",
            "locTo": "高千穂峡",
            "category": "meal",
            "desc": "持参の昼食。時間がなければバスセンターで続きを食べる",
            "placeName": "高千穂峡",
            "mapUrl": "https://www.google.com/maps/search/?api=1&query=32.70200,131.30056",
            "linkType": "food"
          },
          {
            "id": "d9_s4",
            "timeFrom": "12:40",
            "timeTo": "13:40",
            "locFrom": "高千穂峡",
            "locTo": "高千穂バスセンター",
            "category": "travel",
            "desc": "12:40までに上り坂を出発、または13:00頃のタクシーを事前手配。遅れたら岩戸を省略",
            "placeName": "高千穂バスセンター",
            "mapUrl": "https://www.google.com/maps/search/?api=1&query=32.70968,131.30914",
            "linkType": "access",
            "linkId": "acc_gorge"
          },
          {
            "id": "d9_s9",
            "timeFrom": "13:54",
            "timeTo": "14:09",
            "locFrom": "高千穂バスセンター",
            "locTo": "岩戸",
            "category": "travel",
            "desc": "高千穂ふれあいバス【岩戸線】（日曜ダイヤ・15分・¥200現金）：高千穂バスセンター13:54発→高千穂神社→岩戸（天岩戸神社）14:09着。",
            "placeName": "天岩戸神社",
            "linkType": "access",
            "linkId": "acc_iwato"
          },
          {
            "id": "d9_s10",
            "timeFrom": "14:10",
            "timeTo": "14:30",
            "locFrom": "岩戸",
            "locTo": "天岩戸神社",
            "category": "sightseeing",
            "desc": "西本宮休憩所で案内時刻を確認し参拝",
            "placeName": "天岩戸神社",
            "linkType": "guide",
            "linkId": "guide_amano_iwato"
          },
          {
            "id": "d9_s11",
            "timeFrom": "14:30",
            "timeTo": "14:50",
            "locFrom": "天岩戸神社",
            "locTo": "天岩戸神社",
            "category": "sightseeing",
            "desc": "実施時は神職の案内で天岩戸を遥拝",
            "placeName": "天岩戸神社",
            "linkType": "guide",
            "linkId": "guide_amano_iwato"
          },
          {
            "id": "d9_s12",
            "timeFrom": "14:50",
            "timeTo": "15:55",
            "locFrom": "天岩戸神社",
            "locTo": "天安河原",
            "category": "sightseeing",
            "desc": "別の場所にある天安河原まで片道徒歩約10分。15:55までに岩戸バス停へ",
            "placeName": "天安河原",
            "linkType": "guide",
            "linkId": "guide_yasu"
          },
          {
            "id": "d9_s13",
            "timeFrom": "16:10",
            "timeTo": "16:25",
            "locFrom": "岩戸",
            "locTo": "高千穂バスセンター",
            "category": "travel",
            "desc": "高千穂ふれあいバス【岩戸線】（15分・¥200現金）：岩戸16:10発→高千穂バスセンター16:25着。後の便は待たず必ず16:10に乗車。",
            "placeName": "高千穂バスセンター",
            "mapUrl": "https://www.google.com/maps/search/?api=1&query=32.70968,131.30914",
            "linkType": "access",
            "linkId": "acc_iwato"
          },
          {
            "id": "d9_s15",
            "timeFrom": "16:25",
            "timeTo": "16:35",
            "locFrom": "高千穂バスセンター",
            "locTo": "高千穂バスセンター",
            "category": "travel",
            "desc": "17:00の案内所閉店前に荷物を回収し、乗り場へ",
            "placeName": "高千穂バスセンター",
            "mapUrl": "https://www.google.com/maps/search/?api=1&query=32.70968,131.30914",
            "linkType": "access",
            "linkId": "acc_gorge"
          },
          {
            "id": "d9_s5",
            "timeFrom": "16:57",
            "timeTo": "19:50",
            "locFrom": "高千穂バスセンター",
            "locTo": "熊本桜町",
            "category": "travel",
            "desc": "【A→B→C→D】産交・宮交「特急たかちほ号」（路線529・最終直行便・要予約¥2,700）：高千穂BC 16:57発→五ヶ瀬→蘇陽→高森駅交流施設（約15分休憩）→あそ望の郷→阿蘇くまもと空港→益城IC口→県庁前→通町筋→熊本桜町19:50着。",
            "placeName": "熊本桜町",
            "linkType": "access",
            "linkId": "acc_takachiho_bus"
          },
          {
            "id": "d9_s6",
            "timeFrom": "20:00",
            "timeTo": "21:15",
            "locFrom": "熊本桜町",
            "locTo": "アパホテル〈熊本桜町バスターミナル南〉",
            "category": "stay",
            "desc": "熊本1泊目（予約・決済済み¥4,500）。桜町BTから徒歩4分でチェックイン、周辺で夕食。",
            "placeName": "アパホテル〈熊本桜町バスターミナル南〉",
            "linkType": "hotel",
            "linkId": "4"
          }
        ],
        "transitLegs": [
          {
            "fare": 3500,
            "kind": "nonJr",
            "operator": "kagura liner 538 · miyazaki → takachiho (¥3,500)"
          },
          {
            "fare": 500,
            "kind": "nonJr",
            "operator": "bag storage by takachiho bus center (¥500)"
          },
          {
            "fare": 4000,
            "kind": "nonJr",
            "operator": "gorge taxis, contingency for short rides (¥4,000)"
          },
          {
            "fare": 400,
            "kind": "nonJr",
            "operator": "fureai bus takachiho ↔ iwato (¥400)"
          },
          {
            "fare": 2700,
            "kind": "nonJr",
            "operator": "takachiho-go 529 · takachiho → sakuramachi (¥2,700)"
          }
        ],
        "bookingRef": "Booked · Paid"
      },
      {
        "day": 10,
        "dow": "月",
        "date": "2027-03-01",
        "region": "黒川温泉",
        "routeJp": "Day 10：熊本桜町 → 黒川温泉・山みず木",
        "routeEn": "温泉街散策と予約済みの山みず木タイプC",
        "stay": 67650,
        "travelBase": 3400,
        "travelActualAdd": 0,
        "fun": 5000,
        "hotel": "黒川温泉 山みず木（タイプC・予約済）",
        "hotelUrl": "https://www.489pro-x.com/ja/s/yamamizuki/",
        "passCovered": false,
        "needsAttention": false,
        "jrOnly": 0,
        "totalAllLegs": 3400,
        "legs": [
          "九州横断バス3号 熊本桜町 → 黒川温泉（¥3,400）"
        ],
        "tip": "14:45頃の迎えと翌朝10:25までのバス停着を依頼。夕食時刻も確認。湯あかりは往復の足が事前に確保できた場合のみ。",
        "bookingRef": "Booked (Type C · Half-Board)",
        "timeSlots": [
          {
            "id": "d10_s1",
            "timeFrom": "08:35",
            "timeTo": "11:15",
            "locFrom": "熊本桜町",
            "locTo": "黒川温泉",
            "category": "travel",
            "desc": "【A→B→C→D】九州横断バス3号（要予約¥3,400・8:15までに6番のりばへ）：熊本桜町6番08:35発→通町筋→県庁前→阿蘇くまもと空港→阿蘇駅前（10:14着／10分休憩／10:24発）→南小国→黒川温泉バス停11:15着。",
            "placeName": "黒川温泉",
            "linkType": "access",
            "linkId": "acc_oudan_bus"
          },
          {
            "id": "d10_s2",
            "timeFrom": "11:25",
            "timeTo": "13:00",
            "locFrom": "黒川温泉",
            "locTo": "黒川温泉",
            "category": "meal",
            "desc": "温泉街で昼食。宿との待ち合わせ場所・時刻を確認",
            "placeName": "黒川温泉",
            "linkType": "food"
          },
          {
            "id": "d10_s3",
            "timeFrom": "13:00",
            "timeTo": "14:30",
            "locFrom": "黒川温泉",
            "locTo": "黒川温泉",
            "category": "sightseeing",
            "desc": "明るいうちに川沿いを散策し、バス停へ戻る",
            "placeName": "黒川温泉",
            "linkType": "guide",
            "linkId": "guide_kurokawa"
          },
          {
            "id": "d10_s7",
            "timeFrom": "14:45",
            "timeTo": "15:00",
            "locFrom": "黒川温泉",
            "locTo": "黒川温泉 山みず木（タイプC・予約済）",
            "category": "travel",
            "desc": "送迎の希望時刻。宿の了承後に確定",
            "placeName": "黒川温泉 山みず木（タイプC・予約済）",
            "mapUrl": "https://www.google.com/maps/search/?api=1&query=33.07821,131.15687",
            "linkType": "guide",
            "linkId": "guide_yamamizuki"
          },
          {
            "id": "d10_s4",
            "timeFrom": "15:00",
            "timeTo": "18:00",
            "locFrom": "黒川温泉",
            "locTo": "黒川温泉 山みず木（タイプC・予約済）",
            "category": "stay",
            "desc": "予約済みのタイプCにチェックイン。渓流側の半露天風呂を楽しみ、翌朝の送迎を確認",
            "placeName": "黒川温泉 山みず木（タイプC・予約済）",
            "mapUrl": "https://www.google.com/maps/search/?api=1&query=33.07821,131.15687",
            "linkType": "hotel",
            "linkId": "5"
          },
          {
            "id": "d10_s5",
            "timeFrom": "18:15",
            "timeTo": "20:00",
            "locFrom": "黒川温泉 山みず木（タイプC・予約済）",
            "locTo": "黒川温泉 山みず木（タイプC・予約済）",
            "category": "meal",
            "desc": "予約済みの馬刺し付き会席。夕食は宿の指定時刻に合わせる",
            "placeName": "黒川温泉 山みず木（タイプC・予約済）",
            "mapUrl": "https://www.google.com/maps/search/?api=1&query=33.07821,131.15687",
            "linkType": "food",
            "linkId": "food_yamamizuki_kaiseki"
          },
          {
            "id": "d10_s6",
            "timeFrom": "20:00",
            "timeTo": "21:30",
            "locFrom": "黒川温泉 山みず木（タイプC・予約済）",
            "locTo": "黒川温泉",
            "category": "sightseeing",
            "desc": "宿でのんびり。夕食後に時間があり往復の送迎が確定した場合のみ湯あかりへ",
            "placeName": "黒川温泉",
            "linkType": "guide",
            "linkId": "guide_kurokawa"
          }
        ],
        "transitLegs": [
          {
            "fare": 3400,
            "kind": "nonJr",
            "operator": "kyushu odan 3 · sakuramachi → kurokawa (¥3,400)"
          }
        ]
      },
      {
        "day": 11,
        "dow": "火",
        "date": "2027-03-02",
        "region": "熊本",
        "routeJp": "Day 11：黒川温泉 → 阿蘇駅 → 草千里 → 熊本桜町",
        "routeEn": "草千里阿蘇火山博物館16:07発の直通便を予約",
        "stay": 5000,
        "travelBase": 4600,
        "travelActualAdd": 0,
        "fun": 5000,
        "hotel": "アパホテル〈熊本桜町バスターミナル南〉",
        "hotelUrl": "https://www.apahotel.com/hotel/kyushu-okinawa/kumamoto/kumamoto-nichigin/",
        "passCovered": false,
        "needsAttention": false,
        "jrOnly": 0,
        "totalAllLegs": 4600,
        "legs": [
          "九州横断バス2号 黒川温泉 → 阿蘇駅（¥1,600）",
          "阿蘇山上線 阿蘇駅 → 草千里阿蘇火山博物館（¥1,000）",
          "直通バス 草千里阿蘇火山博物館 → 熊本桜町（¥2,000）"
        ],
        "tip": "直通便は阿蘇駅に戻らないため荷物は携行。朝に道路・野焼き・バス運行・火山情報を確認。火口見学は予定に入れない。",
        "timeSlots": [
          {
            "id": "d11_s1",
            "timeFrom": "08:00",
            "timeTo": "10:10",
            "locFrom": "黒川温泉 山みず木（タイプC・予約済）",
            "locTo": "黒川温泉 山みず木（タイプC・予約済）",
            "category": "stay",
            "desc": "朝食とチェックアウト。阿蘇方面の道路・バス運行を確認",
            "placeName": "黒川温泉 山みず木（タイプC・予約済）",
            "mapUrl": "https://www.google.com/maps/search/?api=1&query=33.07821,131.15687",
            "linkType": "hotel",
            "linkId": "5"
          },
          {
            "id": "d11_s9",
            "timeFrom": "10:10",
            "timeTo": "10:25",
            "locFrom": "黒川温泉 山みず木（タイプC・予約済）",
            "locTo": "黒川温泉",
            "category": "travel",
            "desc": "10:25までにバス停へ着くよう送迎を依頼。今日は手荷物を携行",
            "placeName": "黒川温泉",
            "linkType": "guide",
            "linkId": "guide_yamamizuki"
          },
          {
            "id": "d11_s2",
            "timeFrom": "10:45",
            "timeTo": "11:33",
            "locFrom": "黒川温泉",
            "locTo": "阿蘇駅",
            "category": "travel",
            "desc": "九州横断バス2号（要予約¥1,600・48分）：黒川温泉10:45発→南小国→阿蘇駅前11:33着。下車後すぐ1番のりばの阿蘇登山線へ整列。",
            "placeName": "阿蘇駅",
            "linkType": "access",
            "linkId": "acc_oudan_bus"
          },
          {
            "id": "d11_s7",
            "timeFrom": "11:50",
            "timeTo": "12:16",
            "locFrom": "阿蘇駅",
            "locTo": "草千里阿蘇火山博物館",
            "category": "travel",
            "desc": "産交バス【阿蘇登山線】（予約不要・1番のりば・26分・¥1,000）：阿蘇駅前11:50発→坊中→草千里阿蘇火山博物館前12:16着（予備12:45–13:11）。",
            "placeName": "草千里阿蘇火山博物館",
            "linkType": "access",
            "linkId": "acc_aso_bus"
          },
          {
            "id": "d11_s3",
            "timeFrom": "12:16",
            "timeTo": "13:10",
            "locFrom": "草千里",
            "locTo": "ニュー草千里",
            "category": "meal",
            "desc": "草千里であか牛丼。後続便なら昼食を短めに",
            "placeName": "ニュー草千里",
            "linkType": "food",
            "linkId": "food_aso_akaushi"
          },
          {
            "id": "d11_s4",
            "timeFrom": "13:10",
            "timeTo": "15:30",
            "locFrom": "草千里",
            "locTo": "草千里",
            "category": "sightseeing",
            "desc": "開放中の草千里を歩き、阿蘇火山博物館へ。規制区域には入らない",
            "placeName": "草千里",
            "linkType": "guide",
            "linkId": "guide_aso"
          },
          {
            "id": "d11_s8",
            "timeFrom": "15:30",
            "timeTo": "15:45",
            "locFrom": "草千里",
            "locTo": "草千里阿蘇火山博物館",
            "category": "travel",
            "desc": "15:45までに熊本方面の乗り場へ。行き先を確認",
            "placeName": "草千里阿蘇火山博物館",
            "linkType": "access",
            "linkId": "acc_aso_direct"
          },
          {
            "id": "d11_s5",
            "timeFrom": "16:07",
            "timeTo": "17:47",
            "locFrom": "草千里阿蘇火山博物館",
            "locTo": "熊本桜町",
            "category": "travel",
            "desc": "【A→B→C→D】産交バス【阿蘇山上線】直通特急（要予約¥2,000・阿蘇駅非経由）：草千里阿蘇火山博物館前16:07発→阿蘇ファームランド16:26→どんどこ湯16:32→大津駅南口16:56→阿蘇くまもと空港17:10→県庁前→通町筋→熊本桜町17:47着。",
            "placeName": "熊本桜町",
            "linkType": "access",
            "linkId": "acc_aso_direct"
          },
          {
            "id": "d11_s6",
            "timeFrom": "18:00",
            "timeTo": "20:00",
            "locFrom": "熊本桜町",
            "locTo": "アパホテル〈熊本桜町バスターミナル南〉",
            "category": "stay",
            "desc": "熊本2泊目（別予約・決済済み¥5,000）。夕食と翌朝の携行昼食を調達。",
            "placeName": "アパホテル〈熊本桜町バスターミナル南〉",
            "linkType": "hotel",
            "linkId": "6"
          }
        ],
        "transitLegs": [
          {
            "fare": 1600,
            "kind": "nonJr",
            "operator": "kyushu odan 2 · kurokawa → aso station (¥1,600)"
          },
          {
            "fare": 1000,
            "kind": "nonJr",
            "operator": "aso mountain bus · aso station → kusasenri (¥1,000)"
          },
          {
            "fare": 2000,
            "kind": "nonJr",
            "operator": "direct coach · aso volcano museum → sakuramachi (¥2,000)"
          }
        ],
        "bookingRef": "Booked · Paid"
      },
      {
        "day": 12,
        "dow": "水",
        "date": "2027-03-03",
        "region": "東京",
        "routeJp": "Day 12：高森・上色見熊野座神社 → 熊本空港 → 東京",
        "routeEn": "平日の町民バスと空港行き最終15:00発",
        "stay": 10150,
        "travelBase": 19280,
        "travelActualAdd": 0,
        "fun": 5000,
        "hotel": "アパホテル〈駒込駅前〉",
        "hotelUrl": "https://www.apahotel.com/hotel/syutoken/tokyo/komagome-ekimae/",
        "passCovered": false,
        "needsAttention": false,
        "jrOnly": 870,
        "totalAllLegs": 4280,
        "legs": [
          "熊本市電A系統 慶徳校前 → 熊本駅前（¥200）",
          "JR豊肥本線 熊本 → 立野（¥870）",
          "南阿蘇鉄道 立野 → 高森（¥550）",
          "高森駅観光案内所 手荷物預かり（¥300）",
          "高森町民バス 上色見熊野座神社入口 往復（¥400）",
          "たかもり号 高森駅 → 阿蘇くまもと空港（¥1,160）",
          "航空券仮予算 ソラシド20便／NH2420 熊本19:00 → 羽田20:35 未予約（¥15,000）",
          "東京モノレール／JR 羽田第2T → 浜松町 → 駒込（目安）（¥800）"
        ],
        "tip": "7:30市電A系統で出発・昼食持参。上色見13:56発に向け13:40までにバス停へ。高森駅で14:35整列→15:00最終空港バス。羽田からはモノレール浜松町経由＋JR山手線で駒込へ。",
        "timeSlots": [
          {
            "id": "d12_s8",
            "timeFrom": "07:00",
            "timeTo": "07:25",
            "locFrom": "アパホテル〈熊本桜町バスターミナル南〉",
            "locTo": "アパホテル〈熊本桜町バスターミナル南〉",
            "category": "stay",
            "desc": "昼食を持ってチェックアウト。慶徳校前へ歩く",
            "placeName": "アパホテル〈熊本桜町バスターミナル南〉",
            "linkType": "hotel",
            "linkId": "6"
          },
          {
            "id": "d12_s9",
            "timeFrom": "07:30",
            "timeTo": "08:00",
            "locFrom": "慶徳校前",
            "locTo": "熊本駅",
            "category": "travel",
            "desc": "熊本市電【A系統】（田崎橋行・15分・¥200・Suica可）：慶徳校前07:30または07:39発→辛島町→呉服町→祇園橋→熊本駅前。JR窓口で高森までの紙連絡乗車券¥1,420を購入。",
            "placeName": "熊本駅",
            "linkType": "access",
            "linkId": "acc_kuma_tram"
          },
          {
            "id": "d12_s1",
            "timeFrom": "08:15",
            "timeTo": "08:52",
            "locFrom": "熊本駅",
            "locTo": "肥後大津駅",
            "category": "travel",
            "desc": "JR豊肥本線普通（37分）：熊本08:15発→新水前寺→武蔵塚→光の森→肥後大津08:52着（Suica利用時は肥後大津で出場し南阿蘇鉄道切符を購入）。",
            "placeName": "肥後大津駅",
            "mapUrl": "https://www.google.com/maps/search/?api=1&query=32.87730,130.86600",
            "linkType": "access",
            "linkId": "acc_hohi"
          },
          {
            "id": "d12_s10",
            "timeFrom": "09:26",
            "timeTo": "10:15",
            "locFrom": "肥後大津駅",
            "locTo": "高森駅",
            "category": "travel",
            "desc": "南阿蘇鉄道直通列車（49分）：肥後大津09:26発→瀬田→立野（乗換不要・乗車継続！）→白水高原→高森駅10:15着。",
            "placeName": "高森駅",
            "linkType": "access",
            "linkId": "acc_minamiaso"
          },
          {
            "id": "d12_s11",
            "timeFrom": "10:15",
            "timeTo": "10:30",
            "locFrom": "高森駅",
            "locTo": "高森駅",
            "category": "travel",
            "desc": "案内所に荷物を預ける（300円）。時間がなければ持ったままバスを優先",
            "placeName": "高森駅",
            "linkType": "guide",
            "linkId": "guide_takamori"
          },
          {
            "id": "d12_s12",
            "timeFrom": "10:30",
            "timeTo": "10:46",
            "locFrom": "高森駅",
            "locTo": "上色見熊野座神社入口",
            "category": "travel",
            "desc": "高森町民バス【上色見熊野座神社線】（16分・¥200現金）：高森駅前10:30発→高森中央→らくだ山公園入口→月廻り公園→休暇村南阿蘇→上色見熊野座神社入口10:46着。",
            "placeName": "上色見熊野座神社入口",
            "linkType": "access",
            "linkId": "acc_town"
          },
          {
            "id": "d12_s2",
            "timeFrom": "10:46",
            "timeTo": "12:15",
            "locFrom": "上色見熊野座神社入口",
            "locTo": "上色見熊野座神社",
            "category": "sightseeing",
            "desc": "灯籠の並ぶ参道を上り参拝。足元が良ければ穿戸岩まで",
            "placeName": "上色見熊野座神社",
            "linkType": "guide",
            "linkId": "guide_kamishikimi"
          },
          {
            "id": "d12_s3",
            "timeFrom": "12:15",
            "timeTo": "13:40",
            "locFrom": "上色見熊野座神社",
            "locTo": "上色見熊野座神社入口",
            "category": "meal",
            "desc": "休憩できる場所で持参の昼食。13:40までに神社入口バス停へ戻る",
            "placeName": "上色見熊野座神社入口",
            "linkType": "food"
          },
          {
            "id": "d12_s7",
            "timeFrom": "13:56",
            "timeTo": "14:24",
            "locFrom": "上色見熊野座神社入口",
            "locTo": "高森駅",
            "category": "travel",
            "desc": "高森町民バス【上色見循環】（28分・¥200現金）：上色見熊野座神社入口13:56発→大村→下洗川→高森駅14:24着。",
            "placeName": "高森駅",
            "linkType": "access",
            "linkId": "acc_town"
          },
          {
            "id": "d12_s13",
            "timeFrom": "14:24",
            "timeTo": "14:35",
            "locFrom": "高森駅",
            "locTo": "高森駅",
            "category": "sightseeing",
            "desc": "案内所で荷物と書き置き御朱印（500円）を受け取り、14:35までに並ぶ",
            "placeName": "高森駅",
            "linkType": "guide",
            "linkId": "guide_takamori"
          },
          {
            "id": "d12_s4",
            "timeFrom": "15:00",
            "timeTo": "16:03",
            "locFrom": "高森駅",
            "locTo": "阿蘇くまもと空港",
            "category": "travel",
            "desc": "産交バス【快速たかもり号】（最終直通便・予約不要・63分・¥1,160）：高森駅15:00発→道の駅あそ望の郷→西原→阿蘇くまもと空港16:03着。満席・運休時は即タクシー（0967-62-0383）。",
            "placeName": "阿蘇くまもと空港",
            "linkType": "access",
            "linkId": "acc_takamori_bus"
          },
          {
            "id": "d12_s14",
            "timeFrom": "16:03",
            "timeTo": "18:50",
            "locFrom": "阿蘇くまもと空港",
            "locTo": "阿蘇くまもと空港",
            "category": "meal",
            "desc": "早めの夕食、搭乗手続きと保安検査。航空券の集合時刻に従う",
            "placeName": "阿蘇くまもと空港",
            "linkType": "access",
            "linkId": "acc_ana_kmj"
          },
          {
            "id": "d12_s5",
            "timeFrom": "19:00",
            "timeTo": "20:35",
            "locFrom": "阿蘇くまもと空港",
            "locTo": "羽田空港",
            "category": "travel",
            "desc": "候補便はソラシド20便／NH2420。代案は20:25発ANA650便",
            "placeName": "羽田空港",
            "linkType": "access",
            "linkId": "acc_ana_kmj"
          },
          {
            "id": "d12_s15",
            "timeFrom": "21:00",
            "timeTo": "22:15",
            "locFrom": "羽田空港第2ターミナル",
            "locTo": "駒込駅",
            "category": "travel",
            "desc": "【A→B→C】東京モノレール空港快速：羽田第2T→浜松町（18分・¥520）→JR山手線外回り（東京・上野方面・21分・¥210）：浜松町→東京→上野→日暮里→田端→駒込駅。（※代替：京急空港線→品川14分→JR山手線→駒込28分）",
            "placeName": "駒込駅",
            "linkType": "access",
            "linkId": "acc_daimon",
            "mapUrl": "https://www.google.com/maps/search/?api=1&query=35.73649,139.74687"
          },
          {
            "id": "d12_s6",
            "timeFrom": "22:15",
            "timeTo": "22:45",
            "locFrom": "駒込駅",
            "locTo": "アパホテル〈駒込駅前〉",
            "category": "stay",
            "desc": "駒込駅北口から徒歩2分。予約・決済済み2泊（3月3〜5日・¥20,300）チェックイン。宮崎から発送したスーツケースを受け取る。",
            "placeName": "アパホテル〈駒込駅前〉",
            "mapUrl": "https://www.google.com/maps/search/?api=1&query=35.73844,139.74587",
            "linkType": "hotel",
            "linkId": "7"
          }
        ],
        "transitLegs": [
          {
            "fare": 200,
            "kind": "nonJr",
            "operator": "kumamoto tram a to kumamoto station (¥200)"
          },
          {
            "fare": 870,
            "kind": "jr",
            "operator": "jr hohi line · kumamoto → tateno (¥870)"
          },
          {
            "fare": 550,
            "kind": "nonJr",
            "operator": "minamiaso railway · tateno → takamori (¥550)"
          },
          {
            "fare": 300,
            "kind": "nonJr",
            "operator": "takamori tourist office bag storage (¥300)"
          },
          {
            "fare": 400,
            "kind": "nonJr",
            "operator": "takamori town loop to the shrine and back (¥400)"
          },
          {
            "fare": 1160,
            "kind": "nonJr",
            "operator": "takamori-go bus to kumamoto airport (¥1,160)"
          },
          {
            "fare": 15000,
            "kind": "air",
            "operator": "flight allowance · solaseed 20 / nh2420 kmj 19:00 → hnd 20:35, unbooked (¥15,000)"
          },
          {
            "fare": 800,
            "kind": "nonJr",
            "operator": "tokyo monorail / jr haneda t2 → hamamatsucho → komagome, allowance (¥800)"
          }
        ],
        "bookingRef": "Booked · Paid"
      },
      {
        "day": 13,
        "dow": "木",
        "date": "2027-03-04",
        "region": "東京",
        "routeJp": "Day 13：新宿御苑 → 根津神社 → 谷中",
        "routeEn": "梅や早咲きの桜と下町歩き",
        "stay": 10150,
        "travelBase": 1200,
        "travelActualAdd": 0,
        "fun": 5000,
        "hotel": "アパホテル〈駒込駅前〉",
        "hotelUrl": "https://www.apahotel.com/hotel/syutoken/tokyo/komagome-ekimae/",
        "passCovered": false,
        "needsAttention": false,
        "jrOnly": 600,
        "totalAllLegs": 1200,
        "legs": [
          "都内地下鉄・JRの目安（¥1,200）"
        ],
        "tip": "富士山が木曜の方がよく見えそうなら3月4日と5日を交換。梅の開花次第で谷中散策を短縮し湯島天神へ。",
        "timeSlots": [
          {
            "id": "d13_s1",
            "timeFrom": "09:30",
            "timeTo": "12:00",
            "locFrom": "駒込駅",
            "locTo": "新宿御苑",
            "category": "sightseeing",
            "desc": "【A→B→C】JR山手線内回り（15分）：駒込→巣鴨→池袋→新宿→南口徒歩10分（または丸ノ内線1駅・新宿御苑前）で新宿御苑へ。梅と早咲きの桜を鑑賞。",
            "placeName": "新宿御苑",
            "linkType": "guide",
            "linkId": "guide_gyoen"
          },
          {
            "id": "d13_s2",
            "timeFrom": "12:15",
            "timeTo": "13:15",
            "locFrom": "新宿御苑",
            "locTo": "新宿",
            "category": "meal",
            "desc": "新宿で昼食後、根津方面へ移動",
            "placeName": "新宿",
            "linkType": "food",
            "linkId": "food_tokyo_ramen"
          },
          {
            "id": "d13_s3",
            "timeFrom": "14:15",
            "timeTo": "15:45",
            "locFrom": "新宿",
            "locTo": "根津神社",
            "category": "sightseeing",
            "desc": "【A→B→C】東京メトロ丸ノ内線：新宿→大手町（16分）→千代田線：大手町→新御茶ノ水→湯島→根津駅（6分）→徒歩5分で根津神社（千本鳥居と社殿）。",
            "placeName": "根津神社",
            "linkType": "guide",
            "linkId": "guide_nezu"
          },
          {
            "id": "d13_s4",
            "timeFrom": "15:45",
            "timeTo": "17:30",
            "locFrom": "根津神社",
            "locTo": "谷中",
            "category": "sightseeing",
            "desc": "根津神社→谷中銀座→日暮里・千駄木を散策（梅が見頃なら湯島天神へ）。帰路はJR山手線：日暮里→田端→駒込（2駅4分）または南北線：東大前→本駒込→駒込で宿へ直帰。",
            "placeName": "谷中銀座",
            "linkType": "guide",
            "linkId": "guide_tokyo"
          },
          {
            "id": "d13_s5",
            "timeFrom": "18:30",
            "timeTo": "20:15",
            "locFrom": "谷中",
            "locTo": "駒込",
            "category": "meal",
            "desc": "駒込・巣鴨または池袋周辺で夕食。翌朝の松田方面の開花・天気とチェックアウト後の荷物預けを確認。",
            "placeName": "駒込",
            "linkType": "food",
            "mapUrl": "https://www.google.com/maps/search/?api=1&query=35.73649,139.74687"
          }
        ],
        "transitLegs": [
          {
            "fare": 1200,
            "kind": "mixed",
            "operator": "tokyo subway and jr local fares, estimate (¥1,200)",
            "jrFare": 600
          }
        ],
        "bookingRef": "Booked · Paid"
      },
      {
        "day": 14,
        "dow": "金",
        "date": "2027-03-05",
        "region": "神奈川",
        "routeJp": "Day 14：新宿から松田へ（開花・天候次第）",
        "routeEn": "開花と眺望を確認し、日帰り先は一か所に",
        "stay": 4000,
        "travelBase": 1960,
        "travelActualAdd": 0,
        "fun": 5000,
        "hotel": "リッツカールトン大宮",
        "hotelUrl": "",
        "passCovered": false,
        "needsAttention": false,
        "jrOnly": 0,
        "totalAllLegs": 1960,
        "legs": [
          "JR山手線・湘南新宿ライン 駒込 → 新宿 ＆ 新宿 → 大宮（目安）（¥360）",
          "小田急 新宿 ↔ 新松田 一般列車（¥1,600）"
        ],
        "tip": "祭りの日程・入園可否・開花を前日に確認。見頃を過ぎたらガイドの河津・水戸・三保・富士川から一か所を選び、交通費を再計算。",
        "timeSlots": [
          {
            "id": "d14_s1",
            "timeFrom": "07:30",
            "timeTo": "09:30",
            "locFrom": "駒込駅",
            "locTo": "新松田駅",
            "category": "travel",
            "desc": "【A→B→C】アパ駒込をチェックアウト→JR山手線：駒込→池袋→新宿（15分・スーツケースは新宿駅コインロッカー預け推奨）→小田急小田原線（快速急行・急行約80〜85分・¥800）：新宿→登戸→新百合ヶ丘→町田→海老名→本厚木→秦野→新松田駅。",
            "placeName": "新松田駅",
            "mapUrl": "https://www.google.com/maps/search/?api=1&query=35.34458,139.13937",
            "linkType": "access",
            "linkId": "acc_matsuda"
          },
          {
            "id": "d14_s2",
            "timeFrom": "09:30",
            "timeTo": "10:00",
            "locFrom": "新松田駅",
            "locTo": "西平畑公園",
            "category": "sightseeing",
            "desc": "徒歩約25分の上り坂。公園の入場条件と祭り期間の料金を確認",
            "placeName": "西平畑公園",
            "mapUrl": "https://www.google.com/maps/search/?api=1&query=35.35154,139.13707",
            "linkType": "guide",
            "linkId": "guide_matsuda"
          },
          {
            "id": "d14_s3",
            "timeFrom": "10:00",
            "timeTo": "12:15",
            "locFrom": "西平畑公園",
            "locTo": "西平畑公園",
            "category": "sightseeing",
            "desc": "早咲きの桜を楽しみ、晴れていれば斜面から富士山を眺める",
            "placeName": "西平畑公園",
            "mapUrl": "https://www.google.com/maps/search/?api=1&query=35.35154,139.13707",
            "linkType": "guide",
            "linkId": "guide_matsuda"
          },
          {
            "id": "d14_s4",
            "timeFrom": "12:15",
            "timeTo": "14:00",
            "locFrom": "西平畑公園",
            "locTo": "新松田駅",
            "category": "meal",
            "desc": "坂を下り、松田で昼食。帰りの時間は柔軟に",
            "placeName": "新松田駅",
            "mapUrl": "https://www.google.com/maps/search/?api=1&query=35.34458,139.13937",
            "linkType": "food"
          },
          {
            "id": "d14_s5",
            "timeFrom": "14:00",
            "timeTo": "16:00",
            "locFrom": "新松田駅",
            "locTo": "新宿駅",
            "category": "travel",
            "desc": "小田急小田原線（急行・快速急行約85分・¥800）：新松田→秦野→本厚木→町田→新宿駅。ロッカーから荷物を回収。",
            "placeName": "新宿駅",
            "linkType": "access",
            "linkId": "acc_matsuda"
          },
          {
            "id": "d14_s6",
            "timeFrom": "16:30",
            "timeTo": "18:30",
            "locFrom": "新宿駅",
            "locTo": "思い出横丁",
            "category": "meal",
            "desc": "新宿（思い出横丁周辺）で早めの夕食。",
            "placeName": "思い出横丁",
            "linkType": "food"
          },
          {
            "id": "d14_s7",
            "timeFrom": "18:45",
            "timeTo": "19:45",
            "locFrom": "新宿駅",
            "locTo": "リッツカールトン大宮",
            "category": "stay",
            "desc": "【A→B→C】JR湘南新宿ラインまたは埼京線快速（直通約32分）：新宿→池袋→赤羽→浦和→大宮駅→リッツカールトン大宮（友人宅・2泊3月5〜7日）へ到着。",
            "placeName": "リッツカールトン大宮",
            "mapUrl": "https://www.google.com/maps/search/?api=1&query=35.90639,139.62389",
            "linkType": "hotel",
            "linkId": "8"
          }
        ],
        "transitLegs": [
          {
            "fare": 360,
            "kind": "nonJr",
            "operator": "jr yamanote komagome → shinjuku & shinjuku → omiya allowance (¥360)"
          },
          {
            "fare": 1600,
            "kind": "nonJr",
            "operator": "odakyu shinjuku ↔ shin-matsuda, regular trains (¥1,600)"
          }
        ]
      },
      {
        "day": 15,
        "dow": "土",
        "date": "2027-03-06",
        "region": "東京",
        "routeJp": "Day 15：浜離宮 → 銀座 → 旅の締めの夕食",
        "routeEn": "午後は無理をせず、夜に荷造り",
        "stay": 4000,
        "travelBase": 1200,
        "travelActualAdd": 0,
        "fun": 5000,
        "hotel": "リッツカールトン大宮",
        "hotelUrl": "",
        "passCovered": false,
        "needsAttention": false,
        "jrOnly": 600,
        "totalAllLegs": 1200,
        "legs": [
          "都内地下鉄・JRの目安（¥1,200）"
        ],
        "tip": "買い物が長引けば六義園は省略。翌日の便と鉄道経路を確認。免税品を検査に出せるように荷造り。",
        "timeSlots": [
          {
            "id": "d15_s1",
            "timeFrom": "09:30",
            "timeTo": "12:15",
            "locFrom": "大宮駅",
            "locTo": "浜離宮恩賜庭園",
            "category": "sightseeing",
            "desc": "【A→B→C】JR上野東京ライン（宇都宮・高崎線直通・約37分）：大宮→浦和→赤羽→上野→東京→新橋駅→汐留方面へ徒歩10分で浜離宮恩賜庭園（大手門）。季節の花と抹茶。",
            "placeName": "浜離宮恩賜庭園",
            "linkType": "guide",
            "linkId": "guide_hama"
          },
          {
            "id": "d15_s2",
            "timeFrom": "12:30",
            "timeTo": "13:45",
            "locFrom": "浜離宮恩賜庭園",
            "locTo": "銀座",
            "category": "meal",
            "desc": "銀座方面へ歩いて昼食",
            "placeName": "銀座",
            "linkType": "food"
          },
          {
            "id": "d15_s3",
            "timeFrom": "14:00",
            "timeTo": "15:45",
            "locFrom": "銀座",
            "locTo": "六義園",
            "category": "sightseeing",
            "desc": "任意：JR山手線（有楽町／新橋→駒込約20分）→徒歩7分で六義園（最終入園16:30）。買い物・荷造り優先なら省略可。",
            "placeName": "六義園",
            "linkType": "guide",
            "linkId": "guide_rikugien"
          },
          {
            "id": "d15_s4",
            "timeFrom": "16:15",
            "timeTo": "17:45",
            "locFrom": "六義園",
            "locTo": "新宿",
            "category": "shopping",
            "desc": "新宿で最後の買い物。免税品は取り出しやすくまとめる",
            "placeName": "新宿",
            "linkType": "shopping"
          },
          {
            "id": "d15_s5",
            "timeFrom": "18:15",
            "timeTo": "20:30",
            "locFrom": "新宿",
            "locTo": "新宿",
            "category": "meal",
            "desc": "旅の締めに一人で夕食。必要ならカウンター席を予約",
            "placeName": "新宿",
            "linkType": "food"
          },
          {
            "id": "d15_s6",
            "timeFrom": "21:00",
            "timeTo": "22:00",
            "locFrom": "新宿",
            "locTo": "リッツカールトン大宮",
            "category": "stay",
            "desc": "JR湘南新宿ライン／埼京線（直通約32分）：新宿→池袋→赤羽→大宮駅→リッツカールトン大宮。荷造り・ターミナル確認・免税品を手元へ仕分け。",
            "placeName": "リッツカールトン大宮",
            "mapUrl": "https://www.google.com/maps/search/?api=1&query=35.90639,139.62389",
            "linkType": "hotel",
            "linkId": "8"
          }
        ],
        "transitLegs": [
          {
            "fare": 1200,
            "kind": "mixed",
            "operator": "tokyo subway and jr local fares, estimate (¥1,200)",
            "jrFare": 600
          }
        ]
      },
      {
        "day": 16,
        "dow": "日",
        "date": "2027-03-07",
        "region": "東京",
        "routeJp": "Day 16：東京マラソン当日 → 空港",
        "routeEn": "成田空港利用を仮定。便・空港・ターミナルを要確認",
        "stay": 0,
        "travelBase": 3510,
        "travelActualAdd": 0,
        "fun": 5000,
        "hotel": "帰国日（宿泊なし）",
        "hotelUrl": "",
        "passCovered": false,
        "needsAttention": false,
        "jrOnly": 3330,
        "totalAllLegs": 3510,
        "legs": [
          "JR湘南新宿ライン／埼京線 大宮 → 新宿（仮計上）（¥180）",
          "成田エクスプレス13号 航空便確定まで仮計上（¥3,330）"
        ],
        "tip": "14:00成田発は仮計画。航空券確定後に再設定。東京マラソン（都庁前9:05/9:10発）の道路規制を避けるため大宮から鉄道移動（日暮里乗換スカイライナーなら新宿周辺を完全回避）。",
        "timeSlots": [
          {
            "id": "d16_s1",
            "timeFrom": "07:00",
            "timeTo": "07:45",
            "locFrom": "リッツカールトン大宮",
            "locTo": "リッツカールトン大宮",
            "category": "stay",
            "desc": "早めにチェックアウト。以下は成田14:00発を想定した仮の時刻",
            "placeName": "リッツカールトン大宮",
            "mapUrl": "https://www.google.com/maps/search/?api=1&query=35.90639,139.62389",
            "linkType": "hotel",
            "linkId": "8"
          },
          {
            "id": "d16_s5",
            "timeFrom": "07:45",
            "timeTo": "08:50",
            "locFrom": "大宮駅",
            "locTo": "新宿駅",
            "category": "travel",
            "desc": "【A→B】JR湘南新宿ラインまたは埼京線（直通約32分）：大宮→池袋→新宿駅（鉄道で地上マラソン規制を回避）。※さらに速い別案：大宮→日暮里（JR25分）→京成スカイライナー（36分）で成田第1Tへ。",
            "placeName": "新宿駅",
            "linkType": "access",
            "linkId": "acc_omiya_jr"
          },
          {
            "id": "d16_s2",
            "timeFrom": "09:05",
            "timeTo": "10:28",
            "locFrom": "新宿駅",
            "locTo": "成田空港",
            "category": "travel",
            "desc": "【B→C】JR成田エクスプレス13号（仮案・¥3,330）：新宿09:05発→渋谷→品川→東京→成田第2・3T 10:24着→第1T 10:28着。※羽田発なら大宮西口10番発リムジンバス（¥2,000）または品川経由京急へ変更。",
            "placeName": "成田空港",
            "linkType": "access",
            "linkId": "acc_nex"
          },
          {
            "id": "d16_s3",
            "timeFrom": "10:30",
            "timeTo": "13:45",
            "locFrom": "成田空港",
            "locTo": "成田空港",
            "category": "sightseeing",
            "desc": "該当する場合は荷物を預ける前に免税品の税関手続き。その後保安検査、昼食、搭乗口へ",
            "placeName": "成田空港",
            "linkType": "guide",
            "linkId": "guide_taxfree"
          },
          {
            "id": "d16_s4",
            "timeFrom": "14:00",
            "timeTo": "14:15",
            "locFrom": "成田空港",
            "locTo": "成田空港",
            "category": "travel",
            "desc": "シンガポール行き出発時刻の仮枠。航空券に合わせて空港・時刻・金額を更新",
            "placeName": "成田空港",
            "linkType": "access",
            "linkId": "acc_return"
          }
        ],
        "transitLegs": [
          {
            "fare": 180,
            "kind": "nonJr",
            "operator": "jr shonan-shinjuku / saikyo omiya → shinjuku, provisional allowance (¥180)"
          },
          {
            "fare": 3330,
            "kind": "jr",
            "operator": "narita express 13, provisional pending flight (¥3,330)"
          }
        ]
      }
    ],
    "hotelMeta": {
      "リッツカールトン大宮": {
        "url": "",
        "access": "大宮の友人宅（JR湘南新宿ライン・埼京線・上野東京ライン・京浜東北線の拠点）。",
        "highlights": "2月20日（1泊・4,000円）と3月5〜7日（2泊・4,000円/泊）。2月21日の荷物対応と3月7日の空港出発ルートを確認。"
      },
      "アパホテル＆リゾート〈博多駅東〉": {
        "url": "https://www.apahotel.com/resort/hakataeki-higashi/",
        "access": "博多駅筑紫口から徒歩約4分。",
        "highlights": "2月21〜23日予約・決済済み（2泊25,000円・12,500円/泊）。NH273便後の22:30頃着を連絡。4日目の朝はスーツケースを預ける。"
      },
      "アパホテル〈鹿児島中央駅前〉": {
        "url": "https://www.apahotel.com/hotel/kyushu-okinawa/kagoshima/kagoshimachuo-ekimae/",
        "access": "鹿児島中央駅東口の向かい（徒歩約1分）。",
        "highlights": "2月23〜26日予約・決済済み（3泊25,000円・約8,333円/泊）。桜島・霧島へは荷物を置き、金曜の36ぷらす3に携行。"
      },
      "アパホテル〈宮崎駅橘通〉": {
        "url": "https://www.apahotel.com/hotel/kyushu-okinawa/miyazaki/miyazakieki-tachibanadori/",
        "access": "宮崎駅西口から橘通沿いに徒歩約6分。",
        "highlights": "2月26〜28日予約・決済済み（2泊29,800円・14,900円/泊）。ヤマト元払いでアパホテル〈駒込駅前〉3月3日着に発送。"
      },
      "アパホテル〈熊本桜町バスターミナル南〉": {
        "url": "https://www.apahotel.com/hotel/kyushu-okinawa/kumamoto/kumamoto-nichigin/",
        "access": "桜町バスターミナルから徒歩約4分。慶徳校前電停まで徒歩約3分。",
        "highlights": "2月28日（4,500円）と3月2日（5,000円）を別予約・決済済み。黒川前にチェックアウトし、3月3日は7:30の市電A系統へ。"
      },
      "黒川温泉 山みず木（タイプc・予約済）": {
        "url": "https://www.489pro-x.com/ja/s/yamamizuki/",
        "access": "黒川温泉バス停から事前予約制の送迎（0967-44-0336）。",
        "highlights": "3月1日予約済み（現地払い）。渓流側半露天風呂付きタイプC、1泊2食＋馬刺し67,650円。14:45迎え・翌10:25バス停着を依頼。"
      },
      "アパホテル〈駒込駅前〉": {
        "url": "https://www.apahotel.com/hotel/syutoken/tokyo/komagome-ekimae/",
        "access": "駒込駅北口から徒歩約2分（JR山手線・東京メトロ南北線）。",
        "highlights": "3月3〜5日予約・決済済み（2泊20,300円・10,150円/泊）。22:15頃の到着と3日着の元払いスーツケース受け取りを確認。"
      }
    },
    "stayBookingRefs": {
      "2027-02-21|アパホテル＆リゾート〈博多駅東〉": "Booked · Paid",
      "2027-02-23|アパホテル〈鹿児島中央駅前〉": "Booked · Paid",
      "2027-02-26|アパホテル〈宮崎駅橘通〉": "Booked · Paid",
      "2027-02-28|アパホテル〈熊本桜町バスターミナル南〉": "Booked · Paid",
      "2027-03-01|黒川温泉 山みず木（タイプc・予約済）": "Booked (Type C · Half-Board)",
      "2027-03-02|アパホテル〈熊本桜町バスターミナル南〉": "Booked · Paid",
      "2027-03-03|アパホテル〈駒込駅前〉": "Booked · Paid"
    },
    "food": [
      {
        "id": "food_hakata_issou",
        "region": "福岡",
        "dish": "泡系豚骨ラーメン（豚骨カプチーノ）",
        "place": "博多一双 博多駅東本店",
        "url": "https://www.hakata-issou.com/access/",
        "tabelogScore": "★3.72",
        "tabelogUrl": "https://tabelog.com/fukuoka/A4001/A400101/40032701/",
        "transitLevel": "easy",
        "transitText": "🟢 博多駅筑紫口側",
        "sourceTag": "九州・2026年12月確認",
        "note": "11:00〜24:00、スープがなくなり次第終了。NH273到着後か、翌日の夕食に。",
        "tried": false
      },
      {
        "id": "food_dazaifu_umegae",
        "region": "福岡",
        "dish": "焼きたて梅ヶ枝餅＆抹茶セット",
        "place": "かさの家（太宰府天満宮参道）",
        "url": "https://dazaifu.org/introduce/shop346/",
        "tabelogScore": "★3.66",
        "tabelogUrl": "https://tabelog.com/fukuoka/A4003/A400301/40006129/",
        "transitLevel": "easy",
        "transitText": "🟢 太宰府天満宮参道",
        "sourceTag": "九州・2026年12月確認",
        "note": "09:00〜18:00。10:52発のバスの前に焼きたての梅ヶ枝餅を持ち帰りで。",
        "tried": false
      },
      {
        "id": "food_kagoshima_kurobuta",
        "region": "鹿児島",
        "dish": "鹿児島黒豚ロースかつ定食",
        "place": "黒かつ亭 中央駅本店",
        "url": "https://www.kurokatutei.net/honten/honten.html",
        "tabelogScore": "★3.49",
        "tabelogUrl": "https://tabelog.com/kagoshima/A4601/A460101/46000074/",
        "transitLevel": "easy",
        "transitText": "🟢 鹿児島中央駅から徒歩約9分",
        "sourceTag": "九州・2026年12月確認",
        "note": "中央町16-9。夜17:00〜22:30、最終注文22:00。4日目か6日目の霧島帰りに。",
        "tried": false
      },
      {
        "id": "food_miyazaki_nanban",
        "region": "宮崎",
        "dish": "元祖チキン南蛮",
        "place": "おぐら 本店（宮崎橘通）",
        "url": "https://www.ogurachain.com/tenpo.html",
        "tabelogScore": "★3.51",
        "tabelogUrl": "https://tabelog.com/miyazaki/A4501/A450101/45000012/",
        "transitLevel": "easy",
        "transitText": "🟢 橘通東3-4-24",
        "sourceTag": "九州・2026年12月確認",
        "note": "金曜の夜は17:00開店、19:50最終注文。18:00を目安にチキン南蛮を。",
        "tried": false
      },
      {
        "id": "food_takachiho_beef",
        "region": "高千穂",
        "dish": "高千穂牛ランチ（予備）",
        "place": "高千穂牛レストラン 和（なごみ）",
        "url": "https://miyazaki.mz-ja.or.jp/pages/251/",
        "tabelogScore": "★3.71",
        "tabelogUrl": "https://tabelog.com/miyazaki/A4505/A450502/45004655/",
        "transitLevel": "bus",
        "transitText": "🟡 高千穂バスセンター近くの市街地",
        "sourceTag": "九州・2026年12月確認",
        "note": "ボート運休時のみの候補。昼は11:00〜14:30。岩戸へは13:54発を優先。",
        "tried": false
      },
      {
        "id": "food_yamamizuki_kaiseki",
        "region": "黒川温泉",
        "dish": "季節の会席料理＆熊本馬刺し",
        "place": "山みず木 食事処（標準＋馬刺し）",
        "url": "https://yamamizuki.com/dish/",
        "tabelogScore": "★3.57",
        "tabelogUrl": "https://tabelog.com/kumamoto/A4302/A430203/43000260/",
        "transitLevel": "easy",
        "transitText": "🟢 山みず木館内",
        "sourceTag": "九州・2026年12月確認",
        "note": "宿泊プランの夕食。到着時に開始時刻を確認。評価は旅館全体のもの。",
        "tried": false
      },
      {
        "id": "food_aso_akaushi",
        "region": "熊本",
        "dish": "阿蘇あか牛丼",
        "place": "草千里食堂（ニュー草千里）",
        "url": "https://www.newkusasenri.com/",
        "tabelogScore": "★3.40",
        "tabelogUrl": "https://tabelog.com/kumamoto/A4302/A430201/43017385/",
        "transitLevel": "easy",
        "transitText": "🟢 草千里阿蘇火山博物館前下車",
        "sourceTag": "九州・2026年12月確認",
        "note": "草千里のフードコートであか牛丼。12:16到着後すぐに昼食へ。",
        "tried": false
      },
      {
        "id": "food_takamori_dengaku",
        "region": "熊本",
        "dish": "高森田楽（別案）",
        "place": "高森田楽の里",
        "url": "https://www.dengakunosato.com/eigyouannai.html",
        "tabelogScore": "★3.49",
        "tabelogUrl": "https://tabelog.com/kumamoto/A4302/A430202/43000684/",
        "transitLevel": "bus",
        "transitText": "昼に片道タクシー、帰りは町民バス",
        "sourceTag": "九州・2026年12月確認",
        "note": "一人利用と正午の神社迎えを事前に確保できた場合のみ。14:00までにらくだ山公園入口へ。14:14発で高森駅14:24着。タクシー代別。",
        "tried": false
      },
      {
        "id": "food_tokyo_ramen",
        "region": "東京",
        "dish": "東京での食事",
        "place": "東京・現在地周辺で選択",
        "url": "",
        "tabelogScore": "",
        "tabelogUrl": "",
        "transitLevel": "easy",
        "transitText": "当日のルート沿いで選択",
        "sourceTag": "当日決定",
        "note": "当日、現地で選ぶ。",
        "tried": false
      }
    ],
    "access": [
      {
        "id": "acc_keisei",
        "area": "東京",
        "day": "D1",
        "place": "成田空港第1T → 日暮里 → 大宮（京成＋JR）",
        "url": "https://keisei.ekitan.com/search/timetable/station/682-7/d1?dw=1",
        "note": "土曜・成田第1Tから京成アクセス特急（18:29／19:15／19:55）またはスカイライナーで日暮里へ（36〜60分）。JR乗換改札から京浜東北線・宇都宮線・高崎線（上野発）で大宮へ（約25〜30分）。※大宮直通バス「ONライナー」は運休中のため鉄道を利用。"
      },
      {
        "id": "acc_tokyo",
        "area": "東京",
        "day": "D2, D13–16",
        "place": "大宮・駒込・新宿・渋谷・羽田の首都圏鉄道",
        "url": "https://www.tokyometro.jp/en/subwaymap/index.html",
        "note": "大宮↔渋谷・新宿はJR湘南新宿ライン／埼京線（直通約32〜38分）。駒込↔新宿はJR山手線（15分）、駒込↔根津周辺は南北線・東大前経由。大宮↔新橋（浜離宮）はJR上野東京ライン直通（約37分）。"
      },
      {
        "id": "acc_ana_fuk",
        "area": "東京",
        "day": "D2",
        "place": "ANA NH273便（羽田第2T → 福岡）＆大宮からの移動",
        "url": "https://www.ana.co.jp/guide/plan/airinfo/dom-timetable/pdf/timetable_all_20270201_20270327.pdf#page=3",
        "note": "2月21日（日）19:35–21:40予約・決済済み。大宮→羽田第2TはJR上野東京ラインで品川へ（約42分）→京急空港線快特（約14分）、または大宮駅西口10番のりば発リムジンバス（約70〜90分・¥2,000）。"
      },
      {
        "id": "acc_fuk_subway",
        "area": "福岡",
        "day": "D2, D4",
        "place": "福岡市地下鉄 空港線（福岡空港 ↔ 博多 ↔ 天神）",
        "url": "https://subway.city.fukuoka.lg.jp/eng/",
        "note": "福岡空港（国内線）→東比恵→博多（2駅・5分・¥260）。4日目は博多→祇園→中洲川端→天神（3駅・5分・¥210）、地下街を徒歩7分で西鉄福岡（天神）駅へ。"
      },
      {
        "id": "acc_jr_pickup",
        "area": "福岡",
        "day": "D3",
        "place": "博多駅でJR西日本予約分を受け取る",
        "url": "https://www.westjr.co.jp/global/en/howto/train-reservation/receive/",
        "note": "英語サイトで決済したカード現物、4で始まる5桁の予約番号、自分で設定した4桁の暗証番号を用意。改札外の対応券売機または窓口で発券。"
      },
      {
        "id": "acc_fukuma",
        "area": "福岡",
        "day": "D3",
        "place": "JR鹿児島本線 博多 → 福間（往路時刻表）",
        "url": "https://www.jrkyushu-timetable.jp/cgi-bin/sp/sp-tt_dep.cgi/2828301/",
        "note": "平日08:35発（区間快速／快速）→吉塚→香椎→古賀→福間08:58着（23分・¥560）。発券が延びたら次の福間停車便へ。"
      },
      {
        "id": "acc_nishitetsu",
        "area": "福岡",
        "day": "D3",
        "place": "福間駅みやじ口 ↔ 宮地嶽神社前（西鉄バス1-1系統）",
        "url": "https://dmofukutsu.com/content/miyajidake-access/",
        "note": "JR福間駅「みやじ口」から西鉄バス【1-1系統】（津屋崎橋・光陽台方面）→「宮地嶽神社前」下車（約6分・¥210・IC対応）。日没後の復路が長蛇の列なら平坦な道で徒歩約25分（約2km）。時刻検索は「にしてつ時刻表」リンク参照。"
      },
      {
        "id": "acc_dazaifu",
        "area": "福岡",
        "day": "D4",
        "place": "博多 → 天神 → 西鉄二日市 → 太宰府（鉄道乗継）",
        "url": "https://www.dazaifutenmangu.or.jp/en/plan/getting-to-dazaifu-tenmangu/",
        "note": "①地下鉄空港線：博多→天神（5分・¥210）→②徒歩7分で西鉄福岡（天神）駅→③西鉄天神大牟田線（急行・特急）：西鉄福岡→薬院→大橋→西鉄二日市（約15分）→④西鉄太宰府線：西鉄二日市→西鉄五条→太宰府（5分・西鉄計¥480）。※代替：博多バスターミナル11番発「太宰府ライナーバス旅人」（直通約40分・¥700）。"
      },
      {
        "id": "acc_kamado",
        "area": "福岡",
        "day": "D4",
        "place": "太宰府コミュニティバス「まほろば号」内山線（往路PDF）",
        "url": "https://www.city.dazaifu.lg.jp/uploaded/attachment/28098.pdf",
        "note": "2月23日祝日ダイヤ：西鉄太宰府駅前10:52発→内山（宝満宮竈門神社）11:00着（8分・一律¥100・現金／IC可）。1本遅らせず10:52に乗車。"
      },
      {
        "id": "acc_kamado_return",
        "area": "福岡",
        "day": "D4",
        "place": "まほろば号 内山線 復路（内山 → 太宰府駅・PDF）",
        "url": "https://www.city.dazaifu.lg.jp/uploaded/attachment/28100.pdf",
        "note": "内山12:10発→太宰府駅12:19着（予備12:40→12:49）。遅れたら博多で駅弁を買い、アパ博多での荷物回収を最優先。"
      },
      {
        "id": "acc_sakura",
        "area": "福岡",
        "day": "D4",
        "place": "九州新幹線 さくら755号（博多 → 鹿児島中央）",
        "url": "https://www.jrkyushu-timetable.jp/cgi-bin/sp/sp-tt_dep.cgi/2828300/",
        "note": "博多15:01発→新鳥栖→久留米→熊本→川内→鹿児島中央16:34着（1時間33分・普通車指定席¥11,950）。予備はさくら407号15:36発。3辺160cm超は特大荷物座席を予約。2+2配列のA/D窓側を推奨。"
      },
      {
        "id": "acc_cute",
        "area": "鹿児島",
        "day": "D5",
        "place": "かごしまキュート1日券",
        "url": "https://www.kagoshima-yokanavi.jp/article/mobileCUTE-usage",
        "note": "1,400円で市電・市バス・フェリー・アイランドビューを利用。JRは別。券を使わない市電・市バスは現金か対応タッチ決済を用意。"
      },
      {
        "id": "acc_ferry",
        "area": "鹿児島",
        "day": "D5",
        "place": "桜島フェリー",
        "url": "https://www.city.kagoshima.lg.jp/sakurajima-ferry/koro-jikoku/documents/202510heijitujikokuhyou2.pdf",
        "note": "鹿児島港9:20または9:40発。片道約20分。復路下船後はJR鹿児島駅へ歩く。別払いならSuica電子マネー利用を係員に確認。"
      },
      {
        "id": "acc_kagoshima_kotsu",
        "area": "鹿児島",
        "day": "D5",
        "place": "サクラジマアイランドビュー（周遊バス・PDF）",
        "url": "https://www.kotsu-city-kagoshima.jp/wp/wp-content/uploads/2026/10/19b0ccb7636fddf90a1cda2a24229445.pdf#page=2",
        "note": "CUTE1日券対象。桜島港11:00発→ビジターセンター→烏島展望所（5分停車）→赤水展望広場（8分停車）→湯之平展望所（15分停車）→桜島港11:55着（55分周遊）。予備便11:30–12:25。"
      },
      {
        "id": "acc_sengan",
        "area": "鹿児島",
        "day": "D5",
        "place": "JR日豊本線 仙巌園 → 鹿児島中央（復路時刻表）",
        "url": "https://www.jrkyushu-timetable.jp/cgi-bin/sp/sp-tt_dep.cgi/1132001/",
        "note": "仙巌園16:55発→鹿児島→鹿児島中央17:10着（2駅・¥240・CUTE対象外のためICまたは切符で支払い）。予備便17:17、17:30。"
      },
      {
        "id": "acc_kr_train",
        "area": "鹿児島",
        "day": "D6",
        "place": "JR日豊本線 鹿児島中央 → 霧島神宮（特急きりしま6号）",
        "url": "https://www.jrkyushu-timetable.jp/cgi-bin/sp/sp-tt_dep.cgi/2900702/",
        "note": "鹿児島中央08:49発（特急きりしま6号）→鹿児島→隼人→国分→霧島神宮駅09:38着（49分・指定席¥2,220）。駅窓口は10:00開所のため、tabiwa霧島1日券は事前購入必須。"
      },
      {
        "id": "acc_kirishima",
        "area": "鹿児島",
        "day": "D6",
        "place": "鹿児島交通バス【41系統】霧島神宮駅 ↔ 霧島神宮 ↔ 丸尾 ↔ 国分駅（PDF）",
        "url": "https://www.city-kirishima.jp/kikaku/kurashi/kotsukikan/bus/documents/20261001citybus.pdf#page=2",
        "note": "①霧島神宮駅09:51発（霧島いわさきホテル行）→霧島神宮10:04着。②霧島神宮（赤松荘前）13:09発→神話の里入口→丸尾13:24着。③丸尾③番のりば14:08発（国分駅行）→霧島神宮→霧島神宮駅（乗ったまま通過！）→重久→国分駅15:02着。"
      },
      {
        "id": "acc_kokubu",
        "area": "鹿児島",
        "day": "D6",
        "place": "JR日豊本線 国分 → 鹿児島中央（復路時刻表）",
        "url": "https://www.jrkyushu-timetable.jp/cgi-bin/sp/sp-tt_dep.cgi/2895901/",
        "note": "国分15:12発（普通）→隼人→加治木→姶良→鹿児島→鹿児島中央15:53着（41分・¥760）。バス遅延時は15:49発きりしま11号（16:24着・要特急券）。"
      },
      {
        "id": "acc_kirishima_pass",
        "area": "鹿児島",
        "day": "D6",
        "place": "霧島のったりおりたりマイプラン",
        "url": "https://app.tabi-wester.westjr.co.jp/eticketDetails?id=N8001200",
        "note": "1月25日10:00からtabiwaで1,500円。アプリを事前に確認し、2月25日に利用画面を提示。予備の現金も用意。"
      },
      {
        "id": "acc_kirishima_loop",
        "area": "鹿児島",
        "day": "D6",
        "place": "別案・霧島連山周遊バス",
        "url": "https://www.city-kirishima.jp/kirikan/kanko/bus/documents/renzanenglish.pdf",
        "note": "道路と運行を確認できた場合の別案。7:40発と駅からの予約タクシーを使い、神宮11:09発で丸尾へ。①12:30発と高千穂河原15:30発の復路を事前確認。"
      },
      {
        "id": "acc_jr36p3",
        "area": "鹿児島",
        "day": "D7",
        "place": "36ぷらす3 黒の路（金曜日・5号車限定・おもてなし停車）",
        "url": "https://www.jrkyushu-36plus3.jp/guidance/green/friday/",
        "note": "2月26日（金）鹿児島中央（4番のりば）11:22発→錦江湾・桜島車窓→霧島神宮駅（12:49着／13:14発・25分おもてなし停車：足湯・物販）→大隅大川原駅（約45分おもてなし停車：ホームマルシェ・カフェ）→宮崎15:40着。5号車グリーン席限定（¥2,860+¥5,100=¥7,960）。"
      },
      {
        "id": "acc_36_search",
        "area": "鹿児島",
        "day": "D7",
        "place": "JR西日本英語サイトで36PLUS3を検索",
        "url": "https://e5489.jr-odekake.net/e5489/ibpc/CBTrainEntryExternalPC?LANG=en&inputSequenceFromId=jrwibdirect",
        "note": "2月26日11:20発、鹿児島中央から宮崎。乗換なし、新幹線を外し特急を残す。11:22の36PLUS3、グリーン席、乗車券込みの通常券を選び、決済前に5号車を確認。"
      },
      {
        "id": "acc_jr_pass",
        "area": "鹿児島",
        "day": "D7",
        "place": "きっぷを個別に購入する理由",
        "url": "https://www.jrkyushu.co.jp/english/pdf/36plus3_additional.pdf",
        "note": "2月24〜26日のJR合計は11,380円。南部九州パス11,000円でも5号車の追加料金5,100円が必要。通常のきっぷ7,960円を1回購入。"
      },
      {
        "id": "acc_kr_backup",
        "area": "鹿児島",
        "day": "D7",
        "place": "5号車満席時の移動手段・特急きりしま",
        "url": "https://www.jrkyushu.co.jp/english/pdf/timetable_20260314_20270228.pdf#page=11",
        "note": "5号車だけ空席を再確認。取れない場合の移動はきりしま10号11:50〜13:58か12号13:55〜16:04。別途時刻・運賃を確認。"
      },
      {
        "id": "acc_luggage",
        "area": "宮崎",
        "day": "D7–8",
        "place": "ヤマト宅急便 元払い（宮崎 → 東京・アパホテル駒込駅前）",
        "url": "https://www.kuronekoyamato.co.jp/ytc/search/estimate/ichiran.html",
        "note": "九州→関東（140サイズ¥3,250／160サイズ¥3,630）。宛先は「アパホテル〈駒込駅前〉」、3月3日着指定で宿泊者名・ふりがな・予約番号を明記。伝票控えを撮影保管。"
      },
      {
        "id": "acc_miyastops",
        "area": "宮崎",
        "day": "D8–9",
        "place": "宮崎駅西口乗り場",
        "url": "https://www.miyakoh.co.jp/rosen/noriba/miyazaki.html",
        "note": "土曜は青島方面1番、日曜はかぐらライナーC乗り場。キャンプ時期の混雑を見込む。"
      },
      {
        "id": "acc_nichinan",
        "area": "宮崎",
        "day": "D8",
        "place": "宮崎交通バス【965系統】宮崎駅 ↔ 青島 ↔ 鵜戸神宮（土曜PDF）",
        "url": "https://www.miyakoh.co.jp/rosen/0_jikoku/2-09_20261001.pdf#page=2",
        "note": "西1のりば発【965系統 飫肥・日南行】：①宮崎駅07:40→橘通→宮交シティ→宮崎空港→こどものくに→青島08:28。②青島（南行側）12:03→堀切峠・道の駅フェニックス→サンメッセ日南→鵜戸神宮12:37。③鵜戸神宮（北行側）15:27→青島16:01（予備16:32）。④青島17:06→宮崎駅18:00（予備17:40–18:20）。後乗り前降り、デジタルパス提示。"
      },
      {
        "id": "acc_miyakoh",
        "area": "宮崎",
        "day": "D9",
        "place": "かぐらライナー（路線538・宮崎駅 → 高千穂・直行ノンストップ）",
        "url": "https://www.miyakoh.co.jp/express/takachiho.html",
        "note": "土日限定・予約制ノンストップ直行便（延岡など途中停車なし）。宮崎駅西口Cのりば08:30発→高千穂バスセンター10:55着（2時間25分・¥3,500）。満席時は前夜にJRにちりん4号＋延岡路線バス案へ切替。"
      },
      {
        "id": "acc_nobeoka",
        "area": "宮崎",
        "day": "D9",
        "place": "代案・延岡経由",
        "url": "https://www.miyakoh.co.jp/rosen/0_jikoku/6-01_20261001.pdf#page=2",
        "note": "にちりん4号 宮崎6:53 → 延岡8:03。延岡駅2番から路線バス8:45 → 高千穂10:14。日曜ダイヤを再確認。"
      },
      {
        "id": "acc_gorge",
        "area": "高千穂",
        "day": "D9",
        "place": "高千穂バスセンター横の手荷物預かり",
        "url": "https://takachiho-kanko.info/sightseeing/23/",
        "note": "案内所500円、17:00まで。第1御塩井駐車場へのタクシーを依頼。短距離タクシーに4,000円を見込む。16:25〜16:35に荷物を回収。"
      },
      {
        "id": "acc_taka_taxi",
        "area": "高千穂",
        "day": "D9",
        "place": "高千穂のタクシー手配",
        "url": "https://www.miyakoh-taxi.com/reservation/",
        "note": "バスセンター11:00頃、必要なら第1御塩井駐車場13:00頃の迎えを事前に確認。千円札を用意。"
      },
      {
        "id": "acc_iwato",
        "area": "高千穂",
        "day": "D9",
        "place": "高千穂ふれあいバス【岩戸線】高千穂BC ↔ 天岩戸神社（PDF）",
        "url": "https://www.miyakoh.co.jp/rosen/0_jikoku/7-01_20261001.pdf",
        "note": "日曜ダイヤ：高千穂バスセンター13:54発→高千穂神社→岩戸（天岩戸神社）14:09着。復路：岩戸16:10発→高千穂バスセンター16:25着（片道¥200現金）。13:54に間に合わなければ岩戸は省略し16:57熊本行を死守。"
      },
      {
        "id": "acc_takachiho_bus",
        "area": "高千穂",
        "day": "D9",
        "place": "特急たかちほ号（路線529・高千穂 → 高森 → 空港 → 熊本桜町）",
        "url": "https://www.sankobus.jp/bus/takachiho/jikoku/",
        "note": "最終直行便・要予約（¥2,700）：高千穂BC 16:57発→五ヶ瀬町役場→蘇陽→高森駅交流施設（約15分休憩）→道の駅あそ望の郷→阿蘇くまもと空港→益城IC口→県庁前→通町筋→熊本桜町19:50着。PDF時刻表も別途収録。"
      },
      {
        "id": "acc_oudan_bus",
        "area": "黒川温泉",
        "day": "D10–11",
        "place": "九州横断バス 3号・2号（熊本桜町 ↔ 阿蘇駅 ↔ 黒川温泉）",
        "url": "https://www.sankobus.jp/bus/oudan/jikoku/",
        "note": "3月1日・3号（¥3,400）：熊本桜町6番のりば08:35発→通町筋→県庁前→阿蘇くまもと空港→阿蘇駅前（10:14着／10分休憩／10:24発）→南小国→黒川温泉11:15着。3月2日・2号（¥1,600）：黒川温泉10:45発→南小国→阿蘇駅前11:33着。各印刷用PDFも収録。"
      },
      {
        "id": "acc_aso_bus",
        "area": "熊本",
        "day": "D11",
        "place": "産交バス【阿蘇登山線】阿蘇駅前（1番のりば）→ 草千里（PDF）",
        "url": "https://www.sankobus.jp/busportal/wp-content/uploads/tt-asotozansen-20260511.pdf",
        "note": "予約不要・先着順。阿蘇駅前11:50発→坊中→草千里阿蘇火山博物館前12:16着（26分・¥1,000）。予備便12:45–13:11。帰りは直通便で阿蘇駅に戻らないため荷物は必ず携行。"
      },
      {
        "id": "acc_aso_direct",
        "area": "熊本",
        "day": "D11",
        "place": "産交バス【阿蘇山上線】草千里 → 空港 → 熊本桜町（直通予約）",
        "url": "https://japanbusonline.com/en/CourseSearch/14300020001",
        "note": "2月2日発売・要予約（¥2,000・阿蘇駅経由なし）：阿蘇山上16:00発→草千里阿蘇火山博物館前16:07発→阿蘇ファームランド16:26→どんどこ湯16:32→大津駅南口16:56→阿蘇くまもと空港17:10→県庁前→通町筋→熊本桜町17:47着。15:45までにバス停待機。"
      },
      {
        "id": "acc_aso_backup",
        "area": "熊本",
        "day": "D11",
        "place": "直通便満席時の阿蘇駅経由",
        "url": "https://www.sankobus.jp/bus/yamabiko/jikoku/",
        "note": "満席なら15:45〜16:13に下山し、やまびこ号16:35〜18:00で桜町へ。直通便に乗り遅れたら16:35〜17:03で下山しJR17:25か17:50を確認。"
      },
      {
        "id": "acc_aso_status",
        "area": "熊本",
        "day": "D11",
        "place": "産交バス運行情報",
        "url": "https://www.sankobus.jp/unkojokyo/",
        "note": "当日朝に山上線と直通便の両方を確認。道路規制時は横断バスを熊本まで延長できるか、阿蘇駅からのJRを調べる。"
      },
      {
        "id": "acc_kuma_tram",
        "area": "熊本",
        "day": "D12",
        "place": "熊本市電【A系統】慶徳校前 → 熊本駅前（時刻表）",
        "url": "https://www.kotsu-kumamoto.jp/timetable/pub/detail.aspx?c_id=42&d_id=37&p_s=1&t_cd=20",
        "note": "田崎橋行（A系統）07:30または07:39発：慶徳校前→辛島町→呉服町→祇園橋→熊本駅前（約15分・¥200・Suica可）。JR熊本駅で高森までの紙の連絡乗車券¥1,420を購入。"
      },
      {
        "id": "acc_hohi",
        "area": "熊本",
        "day": "D12",
        "place": "JR豊肥本線 熊本 → 肥後大津（往路時刻表）",
        "url": "https://www.jrkyushu-timetable.jp/cgi-bin/sp/sp-tt_dep.cgi/2862604/",
        "note": "熊本08:15発（普通）→新水前寺→武蔵塚→光の森→肥後大津08:52着（37分）。Suica利用時は肥後大津で一度改札を出て南阿蘇鉄道の紙切符を購入。"
      },
      {
        "id": "acc_minamiaso",
        "area": "熊本",
        "day": "D12",
        "place": "南阿蘇鉄道 直通列車 肥後大津 → 立野 → 高森（PDF）",
        "url": "https://www.mt-torokko.com/wp-content/uploads/2026/12/timetable_20261201.pdf",
        "note": "肥後大津09:26発→瀬田→立野（乗換不要・そのまま乗車！）→南阿蘇水の生まれる里白水高原→高森10:15着（49分・熊本からの連絡切符¥1,420）。"
      },
      {
        "id": "acc_town",
        "area": "熊本",
        "day": "D12",
        "place": "高森町民バス【上色見熊野座神社線】高森駅前 ↔ 上色見（PDF）",
        "url": "https://www.sankobus.jp/busportal/wp-content/uploads/tt-comm_takamori-kamishikimi-20250701.pdf",
        "note": "往路：高森駅前10:30発→高森中央→らくだ山公園入口→月廻り公園→休暇村南阿蘇→上色見熊野座神社入口10:46着（16分・¥200現金）。復路：同バス停13:56発→大村→下洗川→高森駅14:24着（28分・¥200現金）。"
      },
      {
        "id": "acc_takamori_bus",
        "area": "熊本",
        "day": "D12",
        "place": "産交バス【快速たかもり号】高森駅 → 阿蘇くまもと空港（PDF）",
        "url": "https://www.sankobus.jp/busportal/wp-content/uploads/tt-takamori-fromtakamori-20250401.pdf",
        "note": "空港直通最終便・予約不要（¥1,160・現金またはタッチ決済）：高森駅15:00発→道の駅あそ望の郷→西原→阿蘇くまもと空港16:03着（63分）。14:35までに整列。万一運休・満席時は即タクシー（0967-62-0383）。"
      },
      {
        "id": "acc_ana_kmj",
        "area": "熊本",
        "day": "D12",
        "place": "熊本 → 羽田 候補便ソラシド20便／NH2420",
        "url": "https://www.solaseedair.jp/timetable/kuma-hane/",
        "note": "3月3日は19:00〜20:35、未予約。15,000円は仮予算。荷物と運賃条件を確認。遅い便はANA650便20:25〜22:00。"
      },
      {
        "id": "acc_kmj_backup",
        "area": "熊本",
        "day": "D12",
        "place": "遅い便専用の空港アクセス代案",
        "url": "https://kukouliner.com/download/service_schedule.pdf",
        "note": "ANA650便の場合のみ高森16:40 → 立野17:11、17:17 → 肥後大津17:29、南口ライナー18:00〜18:15を再確認。19:00便ならタクシー。"
      },
      {
        "id": "acc_daimon",
        "area": "東京",
        "day": "D12, D16",
        "place": "羽田空港第2T → 浜松町 → 駒込（東京モノレール＋JR山手線）",
        "url": "https://www.tokyo-monorail.co.jp/english/guidance/haneda2/",
        "note": "①東京モノレール空港快速：羽田空港第2ターミナル→浜松町（18分・¥520）→②JR山手線外回り（東京・上野方面）：浜松町→東京→上野→日暮里→田端→駒込（21分・¥210・計¥730）→北口から徒歩2分でアパホテル〈駒込駅前〉。※代替：京急空港線（品川14分）＋JR山手線（駒込28分）。"
      },
      {
        "id": "acc_matsuda",
        "area": "神奈川",
        "day": "D14",
        "place": "駒込 → 新宿 → 新松田 → 大宮（JR山手線＋小田急＋湘南新宿ライン）",
        "url": "https://www.odakyu.jp/station/shin_matsuda/",
        "note": "①JR山手線：駒込→池袋→新宿（15分）→②小田急小田原線（快速急行・急行）：新宿→登戸→新百合ヶ丘→町田→海老名→本厚木→秦野→新松田（約80〜85分・¥800）→徒歩25分で西平畑公園。帰路は新宿からJR湘南新宿ライン／埼京線で大宮へ直通（約32分）。"
      },
      {
        "id": "acc_jr_central",
        "area": "静岡",
        "day": "D14",
        "place": "別案・富士川楽座",
        "url": "https://www.city.fuji.shizuoka.jp/1035170000/shisetsu/p000005.html",
        "note": "三島経由でJR富士川へ。楽座までバス約10分か徒歩約30分。新富士駅とは別。カフェか海岸の一方を選ぶ。"
      },
      {
        "id": "acc_nex",
        "area": "東京",
        "day": "D16",
        "place": "大宮 → 新宿 → 成田空港（仮案・N’EX 13号／代替スカイライナー）",
        "url": "https://www.jreast.co.jp/en/multi/nex/tickets/",
        "note": "成田14:00発の仮案：①JR湘南新宿ライン／埼京線で大宮→新宿（約32分）→②N’EX 13号：新宿09:05→渋谷→品川→東京→成田第2・3T 10:24→第1T 10:28（¥3,330）。※新宿マラソン周辺を完全回避する速達案：大宮→日暮里（JR約25分）→京成スカイライナー（36分）。"
      },
      {
        "id": "acc_return",
        "area": "東京",
        "day": "D16",
        "place": "3月7日（日）東京マラソン規制＆帰国便ルート確認",
        "url": "https://www.marathon.tokyo/en/about/outline/",
        "note": "航空券で空港・ターミナル・時刻・運賃を確定。東京マラソンは都庁前09:05/09:10スタート。大宮からは鉄道移動（日暮里経由スカイライナー／新宿経由N’EX）または羽田発なら大宮西口10番発リムジンバス（¥2,000）で道路規制を回避。"
      },
      {
        "id": "acc_omiya_jr",
        "area": "東京",
        "day": "D1–2, D14–16",
        "place": "JR東日本 大宮駅 時刻表（湘南新宿・埼京・上野東京ライン）",
        "url": "https://timetables.jreast.co.jp/timetable/list0350.html",
        "note": "大宮↔新宿・渋谷（湘南新宿ライン／埼京線・直通約32〜38分）、大宮↔日暮里・上野・東京・新橋・品川（上野東京ライン／京浜東北線・約25〜42分）。"
      },
      {
        "id": "acc_haneda_keikyu",
        "area": "東京",
        "day": "D2, D12, D16",
        "place": "羽田空港アクセス案内（京急・モノレール・大宮発リムジンバス）",
        "url": "https://www.haneda-tokyo-access.com/en/",
        "note": "羽田第2T↔品川（京急空港線快特14分）／浜松町（モノレール快速18分）。大宮駅西口10番のりば↔羽田第2Tのリムジンバス直通便（約70〜90分・¥2,000）も利用可能。"
      },
      {
        "id": "acc_fukuma_return",
        "area": "福岡",
        "day": "D3",
        "place": "JR鹿児島本線 福間 → 博多（復路時刻表）",
        "url": "https://www.jrkyushu-timetable.jp/cgi-bin/sp/sp-tt_dep.cgi/2830501/",
        "note": "光の道日没後の復路：福間駅→古賀→香椎→吉塚→博多（快速・区間快速23分／普通約30分・¥560）。19時台は毎時5〜6本運行。"
      },
      {
        "id": "acc_nishitetsu_bus",
        "area": "福岡",
        "day": "D3, D4",
        "place": "にしてつ時刻表（西鉄バス1-1系統・西鉄天神大牟田線／太宰府線）",
        "url": "https://jik.nishitetsu.jp/",
        "note": "D3：福間駅前（みやじ口）↔宮地嶽神社前（バス1-1系統・6分・¥210）。D4：西鉄福岡（天神）↔西鉄二日市↔太宰府（計約25分・¥480）。最新の平日・祝日ダイヤを直接検索。"
      },
      {
        "id": "acc_kagoshima_tram",
        "area": "鹿児島",
        "day": "D5",
        "place": "鹿児島市電【2系統】鹿児島中央駅前 → 水族館口（時刻検索）",
        "url": "https://www.kotsu-city-kagoshima.jp/wp/timesearch/",
        "note": "市電2系統（鹿児島駅前行・CUTE対象）：鹿児島中央駅前→高見橋→加治屋町→高見馬場→天文館通→いづろ通→朝日通→市役所前→水族館口（約14分）→桜島フェリー乗船場まで徒歩約7分。"
      },
      {
        "id": "acc_kagoshima_to_sengan",
        "area": "鹿児島",
        "day": "D5",
        "place": "JR日豊本線 鹿児島 → 仙巌園（往路時刻表）",
        "url": "https://www.jrkyushu-timetable.jp/cgi-bin/sp/sp-tt_dep.cgi/2893301/",
        "note": "鹿児島港からJR鹿児島駅へ徒歩約10分。13:44発→仙巌園13:47着（1駅3分・¥200・CUTE対象外）。予備便14:05→14:08。"
      },
      {
        "id": "acc_takachiho_pdf",
        "area": "高千穂",
        "day": "D9",
        "place": "特急たかちほ号 印刷用時刻表PDF（延岡・高千穂 → 熊本）",
        "url": "https://www.sankobus.jp/busportal/wp-content/uploads/tt-takachiho-fromnobeoka-20240901.pdf",
        "note": "高千穂BC 16:57発→五ヶ瀬→蘇陽→高森駅交流施設（休憩）→阿蘇くまもと空港→県庁前→通町筋→熊本桜町19:50着。オフライン確認用に保存推奨。"
      },
      {
        "id": "acc_oudan_pdf_out",
        "area": "黒川温泉",
        "day": "D10",
        "place": "九州横断バス 3号 印刷用時刻表PDF（熊本 → 阿蘇 → 黒川）",
        "url": "https://www.sankobus.jp/busportal/wp-content/uploads/tt-oudan-fromkumamoto-20251001.pdf",
        "note": "熊本桜町6番のりば08:35発→阿蘇くまもと空港→阿蘇駅前（10:14着／10分休憩／10:24発）→黒川温泉11:15着。"
      },
      {
        "id": "acc_oudan_pdf_back",
        "area": "黒川温泉",
        "day": "D11",
        "place": "九州横断バス 2号 印刷用時刻表PDF（黒川 → 阿蘇駅）",
        "url": "https://www.sankobus.jp/busportal/wp-content/uploads/tt-oudan-frombeppu-20251001.pdf",
        "note": "黒川温泉10:45発→南小国→阿蘇駅前11:33着。下車後すぐ阿蘇駅前1番のりばの阿蘇登山線（11:50発）へ整列。"
      },
      {
        "id": "acc_aso_direct_pdf",
        "area": "熊本",
        "day": "D11",
        "place": "産交バス【阿蘇山上線】印刷用時刻表PDF（草千里16:07 → 熊本桜町）",
        "url": "https://www.sankobus.jp/busportal/wp-content/uploads/tt-asosanjo-fromaso-20230401.pdf",
        "note": "阿蘇山上16:00→ヘリポート前16:03→草千里阿蘇火山博物館前16:07→阿蘇ファームランド16:26→どんどこ湯16:32→大津駅南口16:56→阿蘇くまもと空港17:10→熊本桜町17:47。"
      }
    ],
    "guides": [
      {
        "id": "guide_sakura_jingu",
        "area": "東京",
        "day": "D2",
        "location": "桜神宮・季節の御朱印",
        "url": "https://sakura.jingu.net/",
        "note": "2月のお知らせで授与時間と意匠を確認。早咲きの桜は気候次第。11:30で待ち時間を区切る。"
      },
      {
        "id": "guide_meiji",
        "area": "東京",
        "day": "D2",
        "location": "明治神宮御苑",
        "url": "https://www.meijijingu.or.jp/midokoro/gyoen/",
        "note": "2月の御苑は16:00、境内は16:50に閉まる。御苑を先に見学し、荷物を取りに15:45までに出発。"
      },
      {
        "id": "guide_miyajidake",
        "area": "福岡",
        "day": "D3",
        "location": "宮地嶽神社・光の道特別祈願",
        "url": "https://miyajidake.shop-pro.jp/?pid=194260351",
        "note": "2月22日を指定。初穂料6,000円は返金不可として予定。案内所で9:30〜16:00に受付。16:15までに控室へ、16:30祈願。日没18:09頃。光の道は天候次第。"
      },
      {
        "id": "guide_dazaifu",
        "area": "福岡",
        "day": "D4",
        "location": "太宰府天満宮・梅の時期",
        "url": "https://www.dazaifutenmangu.or.jp/en/discover-dazaifu-tenmangu/nature-and-seasons/",
        "note": "御本殿に参拝して梅を楽しむ。木によって開花時期が異なる。祝日ダイヤのため10:40には参道を出る。"
      },
      {
        "id": "guide_kamado",
        "area": "福岡",
        "day": "D4",
        "location": "宝満宮竈門神社",
        "url": "https://kamadojinja.or.jp/access/",
        "note": "内山から参道を上る。御朱印の時間を取り、正午までにバス停へ戻る。"
      },
      {
        "id": "guide_sakurajima",
        "area": "鹿児島",
        "day": "D5",
        "location": "桜島・火山活動",
        "url": "https://www.data.jma.go.jp/vois/data/report/activity_info/506.html",
        "note": "2月24日朝に気象庁情報と運行を確認。規制に従い、運休時は市街地側で仙巌園を優先。"
      },
      {
        "id": "guide_senganen",
        "area": "鹿児島",
        "day": "D5",
        "location": "仙巌園の菜の花と錦江湾",
        "url": "https://www.senganen.jp/events/nanohana-2026/",
        "note": "菜の花の展示は2月28日までの予定。最終入園16:30、閉園17:00。JRはキュート対象外。"
      },
      {
        "id": "guide_kirishima",
        "area": "鹿児島",
        "day": "D6",
        "location": "霧島神宮と山神社",
        "url": "https://kirishimajingu.or.jp/precincts/",
        "note": "境内図で杉並木や御本殿奥の山神社を確認。御朱印や昼食の時間も確保。"
      },
      {
        "id": "guide_kirishima_area",
        "area": "鹿児島",
        "day": "D6",
        "location": "丸尾滝",
        "url": "https://kirishimakankou.com/travelcard/丸尾滝/",
        "note": "片道徒歩約7分。13:50までに引き返し、丸尾③乗り場へ。路面凍結時は散策を見送る。"
      },
      {
        "id": "guide_kr_status",
        "area": "鹿児島",
        "day": "D6",
        "location": "新燃岳の火山情報",
        "url": "https://www.data.jma.go.jp/vois/data/report/activity_info/551.html",
        "note": "朝に噴火警戒情報と道路を確認。基本は神宮と丸尾周辺を訪ねる。山頂には登らない。"
      },
      {
        "id": "guide_takachihogawara",
        "area": "鹿児島",
        "day": "D6",
        "location": "別案・高千穂河原ビジターセンター",
        "url": "https://takachiho-visitorcenter.org/about/",
        "note": "早朝のタクシーと周遊バスを使う別案のみ。道路と15:30発の復路を確認。丸尾17:03 → 駅17:31、17:42特急または17:55普通へ。"
      },
      {
        "id": "guide_36",
        "area": "鹿児島",
        "day": "D7",
        "location": "36ぷらす3 金曜日の過ごし方",
        "url": "https://www.jrkyushu.co.jp/english/train/36plus3.html",
        "note": "序盤は錦江湾を眺める。霧島神宮駅・大隅大川原駅ではおもてなしを楽しみ、発車前に戻る。神社へ行く時間はない。"
      },
      {
        "id": "guide_aoshima",
        "area": "宮崎",
        "day": "D8",
        "location": "冬の青島神社",
        "url": "https://aoshima-jinja.jp/news/sample-news2/",
        "note": "午前中に橋を渡り参拝。早めの昼食後、12:03の鵜戸方面に向け11:45にはバス停へ。"
      },
      {
        "id": "guide_aoshima_tides",
        "area": "宮崎",
        "day": "D8",
        "location": "2月27日の宮崎の潮位（気象庁）",
        "url": "https://www.data.jma.go.jp/kaiyou/db/tide/suisan/suisan.php?LV=DL&S_HILO=on&de=07&ds=21&me=03&ms=02&stn=MG&ye=2027&ys=2027",
        "note": "満潮9:15は158cm、干潮16:18は36cm。宮崎地点の予測で、現地の波や潮位は異なる。安全な通路から眺める。"
      },
      {
        "id": "guide_udo",
        "area": "宮崎",
        "day": "D8",
        "location": "鵜戸神宮",
        "url": "https://www.udojingu.or.jp/access/",
        "note": "バス停から参道と階段を往復する時間を含める。青島行き15:27に向け15:15までに戻る。"
      },
      {
        "id": "guide_takachiho",
        "area": "高千穂",
        "day": "D9",
        "location": "高千穂峡・2月の貸しボート",
        "url": "https://takachiho-kanko.info/boat/detail.php?month=02&year=2027",
        "note": "2月28日正午を目標に1艇5,100円。11:30までに現地へ。当日券は在庫次第。運休時は開放中の遊歩道を歩き、返金は運営側の処理を待つ。"
      },
      {
        "id": "guide_amano_iwato",
        "area": "高千穂",
        "day": "D9",
        "location": "天岩戸神社西本宮・遥拝",
        "url": "https://www.takachiho-kanko.info/datas/files/2023/07/22/c139fa5f3ff8ce10aaf87dfff164905c83f16c6b.pdf",
        "note": "西本宮休憩所で14:30の遥拝案内を確認。約20分。15:55までに岩戸バス停へ戻る。"
      },
      {
        "id": "guide_yasu",
        "area": "高千穂",
        "day": "D9",
        "location": "天安河原",
        "url": "https://www.takachiho-kanko.info/sightseeing/27/",
        "note": "西本宮から川沿いの洞窟まで別途徒歩約10分。滑りやすい日や遥拝が長引いた場合は省略。"
      },
      {
        "id": "guide_yamamizuki",
        "area": "黒川温泉",
        "day": "D10–11",
        "location": "山みず木への送迎相談",
        "url": "https://yamamizuki.com/access/",
        "note": "0967-44-0336。宿泊名、11:15到着、14:45頃の迎え、翌朝10:25までのバス停着を伝える。夕食と夜の送迎を確認。宿でのタクシー手配はなし。"
      },
      {
        "id": "guide_kurokawa",
        "area": "黒川温泉",
        "day": "D10",
        "location": "黒川温泉 湯あかり",
        "url": "https://www.kurokawaonsen.or.jp/event/yuakari/",
        "note": "12月19日〜3月31日、17:00〜21:30。明るいうちに川沿いを下見。夕食後は往復の送迎が確定した場合のみ。"
      },
      {
        "id": "guide_aso",
        "area": "熊本",
        "day": "D11",
        "location": "草千里と阿蘇火山博物館",
        "url": "https://asomuse.jp/guide/",
        "note": "昼食、開放中の草原散策、展示見学を予定。到着が遅ければ散策を短縮し、15:45までにバス停へ。"
      },
      {
        "id": "guide_aso_alert",
        "area": "熊本",
        "day": "D11",
        "location": "阿蘇山の火山情報を再確認",
        "url": "https://www.data.jma.go.jp/vois/data/report/activity_info/503.html",
        "note": "2026年12月20日確認時は噴火警戒レベル2、火口周辺1km規制。3月2日に最新情報を確認。現場規制に従い火口見学は行わない。"
      },
      {
        "id": "guide_aso_roads",
        "area": "熊本",
        "day": "D11",
        "location": "山道と野焼きの規制",
        "url": "https://www.pref.kumamoto.jp/site/kenhoku/8335.html",
        "note": "道路規制と2027年の野焼き情報を確認。通行止めなら鉄道かバスで熊本へ。"
      },
      {
        "id": "guide_kamishikimi",
        "area": "熊本",
        "day": "D12",
        "location": "上色見熊野座神社",
        "url": "https://www.town.kumamoto-takamori.lg.jp/site/kanko/1951.html",
        "note": "石灯籠の参道を歩き、足元が安全なら穿戸岩へ。13:56発に向け神社入口へ13:40までに戻る。"
      },
      {
        "id": "guide_takamori",
        "area": "熊本",
        "day": "D12",
        "location": "高森駅観光案内所",
        "url": "https://asotakamori-kanko.com/about/",
        "note": "手荷物は案内所300円、ロッカー500円または700円。14:24に戻り荷物と神社の書き置き御朱印500円を受け取り、空港行きに並ぶ。"
      },
      {
        "id": "guide_gyoen",
        "area": "東京",
        "day": "D13",
        "location": "新宿御苑の花だより",
        "url": "https://fng.or.jp/shinjuku/place/season/",
        "note": "開花情報で梅と早咲きの桜を確認。木・金曜は入れ替え可能にする。"
      },
      {
        "id": "guide_nezu",
        "area": "東京",
        "day": "D13",
        "location": "根津神社と谷中",
        "url": "https://www.gotokyo.org/en/spot/70/index.html",
        "note": "千本鳥居と社殿を見て谷中へ。つつじの見頃はもっと先。"
      },
      {
        "id": "guide_tokyo",
        "area": "東京",
        "day": "D13",
        "location": "別案・湯島天神",
        "url": "https://www.yushimatenjin.or.jp/",
        "note": "梅が見頃なら谷中の散策を短縮して訪れる。移動を増やしすぎない。"
      },
      {
        "id": "guide_matsuda",
        "area": "神奈川",
        "day": "D14",
        "location": "松田町・西平畑公園",
        "url": "https://town.matsuda.kanagawa.jp/site/kankou-sub/sakura-fes.html",
        "note": "2027年の終了日・入園条件・開花を確認。2026年は3月1日に終了。入園できて見頃なら晴れた平日に訪れる。"
      },
      {
        "id": "guide_kawazu",
        "area": "静岡",
        "day": "D14",
        "location": "別案・河津桜まつり",
        "url": "https://kawazuzakura.jp/bloom/",
        "note": "2月6日〜3月7日。開花を確認後、東京か品川から踊り子を往復予約。川沿いの散策に一日を使う。"
      },
      {
        "id": "guide_mito",
        "area": "茨城",
        "day": "D14",
        "location": "別案・水戸の梅まつり",
        "url": "https://mitokoumon.com/ume/index.html",
        "note": "2月11日〜3月22日。常磐線特急で水戸へ。北口から偕楽園までバス約20分。一日を水戸に充てる。"
      },
      {
        "id": "guide_shizuoka",
        "area": "静岡",
        "day": "D14",
        "location": "別案・三保松原",
        "url": "https://miho-no-matsubara.jp/access/",
        "note": "晴天時に静岡経由で清水へ。バス約25分と徒歩約15分。富士川にも寄る場合は三保に午後を充てる。"
      },
      {
        "id": "guide_hama",
        "area": "東京",
        "day": "D15",
        "location": "浜離宮恩賜庭園",
        "url": "https://www.tokyo-park.or.jp/park/hama-rikyu/index.html",
        "note": "汐留から入り、季節の花とお茶を楽しんで銀座方面へ。庭園のお知らせを確認。"
      },
      {
        "id": "guide_rikugien",
        "area": "東京",
        "day": "D15",
        "location": "六義園（任意）",
        "url": "https://www.tokyo-park.or.jp/park/rikugien/index.html",
        "note": "最終入園16:30。疲れていれば銀座・新宿周辺で過ごし、夕食と荷造りを優先。"
      },
      {
        "id": "guide_marathon",
        "area": "東京",
        "day": "D16",
        "location": "東京マラソン・新宿スタート",
        "url": "https://www.marathon.tokyo/en/about/course/",
        "note": "3月7日（日）9:05/9:10に都庁前でスタート。大宮からは日暮里経由スカイライナーまたはJR線乗換で新宿周辺の道路規制を回避。"
      },
      {
        "id": "guide_taxfree",
        "area": "東京",
        "day": "D16",
        "location": "出国時の免税品手続き",
        "url": "https://www.customs.go.jp/kaigairyoko/taxrefund.htm",
        "note": "リファンド方式の対象品は取り出せるようにする。税関端末または空港指定Wi-FiでVisit Japan Webを使い、必要な検査を荷物預け前に終える。"
      }
    ],
    "prep": [
      {
        "id": "prep_return",
        "title": "今すぐ・3月7日の帰国便を確定",
        "sub": "購入前に手元の航空券を確認し、空港・ターミナル・時刻・金額を記録。3時間以上前の空港着を目安に新宿のマラソン規制を考慮。",
        "url": "https://www.marathon.tokyo/en/about/outline/"
      },
      {
        "id": "prep_miyajidake",
        "title": "予約・決済済み・2月22日 宮地嶽神社特別祈願 ¥6,000",
        "sub": "2月22日を指定。返金不可として予定。確認メールを保存し当日16:00までに受付。夕日は気象条件次第。",
        "url": "https://miyajidake.shop-pro.jp/?pid=194260351"
      },
      {
        "id": "prep_hotel_first",
        "title": "2月20日・リッツカールトン大宮を1泊確認（4,000円）",
        "sub": "到着時刻と21日の16:30までの荷物預かりを確認。"
      },
      {
        "id": "prep_hotels",
        "title": "予約・決済済み・2月28日 熊本桜町1泊目（¥4,500）",
        "sub": "2月28日〜3月1日・1泊¥4,500決済済み。高千穂からの19:50着に合わせてチェックインを連絡。",
        "url": "https://www.apahotel.com/hotel/kyushu-okinawa/kumamoto/kumamoto-nichigin/"
      },
      {
        "id": "prep_hotel_kuma2",
        "title": "予約・決済済み・3月2日 熊本桜町2泊目（¥5,000）",
        "sub": "3月2〜3日・1泊¥5,000決済済み。翌朝7:30の熊本駅行き市電A系統に合わせ早朝チェックアウト。",
        "url": "https://www.apahotel.com/hotel/kyushu-okinawa/kumamoto/kumamoto-nichigin/"
      },
      {
        "id": "prep_flights",
        "title": "3月3日・19:00発ソラシド20便／NH2420を比較",
        "sub": "熊本19:00 → 羽田20:35。荷物と運賃条件を確認。遅い便は20:25発ANA650便。仮予算15,000円を実額に更新。",
        "url": "https://www.solaseedair.jp/timetable/kuma-hane/"
      },
      {
        "id": "prep_hotel_tokyo",
        "title": "予約・決済済み・3月3〜5日 アパホテル〈駒込駅前〉（2泊 ¥20,300）",
        "sub": "3月3〜5日2泊¥20,300決済済み（¥10,150/泊）。22:15頃着と3日着の元払いスーツケース受け取りを確認。3月5〜7日はリッツカールトン大宮（2泊¥8,000・現地調整）。",
        "url": "https://www.apahotel.com/hotel/syutoken/tokyo/komagome-ekimae/"
      },
      {
        "id": "prep_insurance",
        "title": "今すぐ・キャンセルと運休の補償を確認",
        "sub": "既存の火山警報や交通障害が対象か保険会社に確認。保険と国際線は金額確定後に別途計上。"
      },
      {
        "id": "prep_shuttle",
        "title": "12月30日まで・山みず木の往復送迎を依頼",
        "sub": "3月1日11:15に到着。散策後14:45頃の迎えを依頼。夕食と湯あかり往復の可否を確認。翌朝は10:25までのバス停着をお願いする。",
        "url": "https://yamamizuki.com/access/"
      },
      {
        "id": "prep_portals",
        "title": "12月30日まで・予約画面と決済方法を確認",
        "sub": "JR西日本英語版、Japan Bus Online、ハイウェイバスの手順を確認。本人の連絡先・決済カード現物・3Dセキュア・メール・通話を準備。",
        "url": "https://www.westjr.co.jp/travel-information/en/tickets-passes/route-search/"
      },
      {
        "id": "prep_oudan",
        "title": "1月1日9:00（日本時間）確認・九州横断バス3号",
        "sub": "2か月前発売。発売時刻は要確認。3月1日桜町8:35 → 黒川11:15、3,400円を予約。決済期限と乗車券を保存。",
        "url": "https://japanbusonline.com/en/CourseSearch/14301010001"
      },
      {
        "id": "prep_oudan2",
        "title": "1月2日9:00（日本時間）確認・九州横断バス2号",
        "sub": "3月2日黒川10:45 → 阿蘇駅11:33、1,600円を予約。発売時刻は要確認。宿と送迎時刻を再確認。",
        "url": "https://japanbusonline.com/en/CourseSearch/14301010001"
      },
      {
        "id": "prep_farewell",
        "title": "1月6日〜2月6日・一人利用の夕食予約を確認",
        "sub": "3月6日（土）18:15の新宿のカウンター席を検討。食事代は15日目の予算内。"
      },
      {
        "id": "prep_btc",
        "title": "1月9日・SQ12便の機内食予約",
        "sub": "出発6週間前から。ファーストクラスの食事を出発24時間前までに選ぶ。",
        "url": "https://www.singaporeair.com/en_UK/sg/flying-withus/dining/book-the-cook/"
      },
      {
        "id": "prep_shinkansen",
        "title": "1月23日10:00（日本時間）・さくら755号",
        "sub": "2月23日博多15:01 → 鹿児島中央16:34。通常指定席11,950円。荷物のサイズを確認。重複購入を避ける。代案は15:36発。",
        "url": "https://e5489.jr-odekake.net/e5489/ibpc/CBTrainEntryExternalPC?LANG=en&inputSequenceFromId=jrwibdirect"
      },
      {
        "id": "prep_returnmeal",
        "title": "1月24日・帰国便の食事予約可否を確認",
        "sub": "帰国便がSQの対象便なら6週間前から食事を選ぶ。座席とターミナルを確認。",
        "url": "https://www.singaporeair.com/en_UK/sg/flying-withus/dining/book-the-cook/"
      },
      {
        "id": "prep_36p3_seat",
        "title": "1月26日10:00（日本時間）・36ぷらす3は5号車限定",
        "sub": "2月26日鹿児島中央→宮崎、11:20、乗換なし、新幹線を除く。11:22の36PLUS3、グリーン席1人分、乗車券込み7,960円。5号車限定でD、次にA、次に同じ車両の空席。",
        "url": "https://e5489.jr-odekake.net/e5489/ibpc/CBTrainEntryExternalPC?LANG=en&inputSequenceFromId=jrwibdirect"
      },
      {
        "id": "prep_36p3_bento",
        "title": "5号車確保後・希望なら2月19日までに弁当を手配",
        "sub": "嘉例川弁当は3営業日前までに別注文。受け取りは12:30頃。頼まなければ昼食持参。",
        "url": "https://jrkyushu.lp.eat-eat.jp/36plus3thankyou/"
      },
      {
        "id": "prep_takachiho_bus",
        "title": "1月28日8:00〜9:00（日本時間）確認・路線529",
        "sub": "1か月前に2月28日高千穂16:57 → 熊本桜町19:50、2,700円を優先。未発売なら時間を置き再確認。支払期限を保存。",
        "url": "https://www.highwaybus.com/gp/reservation/rsvPlanList?lineId=529"
      },
      {
        "id": "prep_kagura",
        "title": "1月28日8:00〜9:00（日本時間）確認・路線538",
        "sub": "2月28日（日）宮崎駅8:30 → 高千穂10:55のかぐらライナー3,500円を予約。満席なら6:53発にちりん4号で延岡経由。",
        "url": "https://www.highwaybus.com/gp/reservation/rsvPlanList?lineId=538"
      },
      {
        "id": "prep_aso_direct",
        "title": "2月2日・草千里16:07発の直通便を確認",
        "sub": "3月2日草千里阿蘇火山博物館 → 熊本桜町17:47、2,000円。1か月前に予約。草千里へは荷物を持参。",
        "url": "https://japanbusonline.com/en/CourseSearch/14300020001"
      },
      {
        "id": "prep_nex",
        "title": "2月7日・成田発確定時のみ成田エクスプレスを予約",
        "sub": "日曜ダイヤと空港での余裕を確認。成田14:00発なら新宿9:05の13号。羽田なら大門経由に変更。",
        "url": "https://www.jreast.co.jp/en/multi/nex/tickets/"
      },
      {
        "id": "prep_arrival",
        "title": "2月13〜15日・入国、通信、決済の確認",
        "sub": "必要ならVisit Japan Webを登録。eSIM有効期間、通話、IC残高、タッチ決済、現金、乗車券のオフライン保存を確認。",
        "url": "https://services.digital.go.jp/en/visit-japan-web/"
      },
      {
        "id": "prep_takachiho_boat",
        "title": "2月14日9:00（日本時間）・正午のボート",
        "sub": "2月28日12:00、1艇5,100円。15分以内に3Dセキュア決済し番号を保存。2月26日9:00締切。22〜26日の各9:00に取消料が20%ずつ上がり26日に100%。",
        "url": "https://eipro.jp/takachiho1/terms/view/toppage"
      },
      {
        "id": "prep_pickup",
        "title": "2月22日・博多で決済済みJR券を発券",
        "sub": "改札外の対応券売機か窓口へ。JR西日本の予約ごとに決済カード現物、4で始まる5桁の予約番号と4桁の暗証番号を用意。",
        "url": "https://www.westjr.co.jp/global/en/howto/train-reservation/receive/"
      },
      {
        "id": "prep_kirishima",
        "title": "1月25日10:00（日本時間）・霧島デジタル券発売",
        "sub": "tabiwaアプリを事前に確認し、2月24日までに1,500円の乗車券を購入。25日に利用画面を提示。道路・火山情報を確認。",
        "url": "https://www.city-kirishima.jp/kirikan/kanko/leisure/busitinitijyousyaken.html"
      },
      {
        "id": "prep_miyapass",
        "title": "2月26日まで・宮崎の訪日客向けバスパス",
        "sub": "対象ならmy route、Klook、KKdayでデジタル版2,000円を購入。27日7:40の乗車前に利用開始。旅券と帰国便の証明を携帯。",
        "url": "https://www.miyakoh.co.jp/rosen/ticket/buspass.html"
      },
      {
        "id": "prep_takkyubin",
        "title": "2月26日・3月3日着指定で元払い発送",
        "sub": "アパ宮崎とアパ駒込駅前で受け渡しを確認。宛先はアパホテル〈駒込駅前〉・3月3日着指定で宿泊者名・ふりがな・予約番号を記入。控えと水曜夜までの必需品を携行。予備は土曜6:45引き渡し。",
        "url": "https://www.apahotel.com/hotel/syutoken/tokyo/komagome-ekimae/"
      },
      {
        "id": "prep_gorge",
        "title": "2月28日まで・高千穂峡のタクシーと荷物",
        "sub": "バスセンターから第1御塩井駐車場へ、必要なら13:00頃の復路も手配。タクシー4,000円、荷物500円を見込み、昼食持参。",
        "url": "https://www.miyakoh-taxi.com/reservation/"
      },
      {
        "id": "prep_aso_check",
        "title": "3月2日・阿蘇の道路とバスを再確認",
        "sub": "運行・気象庁・現地規制を確認。草千里へ手荷物を携行。閉鎖時は熊本までのバスの空席か阿蘇駅からのJRを確認。",
        "url": "https://www.sankobus.jp/unkojokyo/"
      },
      {
        "id": "prep_takamori",
        "title": "3月3日・神社行きの昼食と小銭",
        "sub": "荷物300円とバス往復400円。往路10:30、復路13:56。田楽を選ぶ場合のみ正午の片道タクシーを手配し、らくだ山公園入口14:14発に乗る。",
        "url": "https://www.sankobus.jp/busportal/wp-content/uploads/tt-comm_takamori-kamishikimi-20250701.pdf"
      },
      {
        "id": "prep_flowers",
        "title": "3月3〜4日・松田行きの日を選ぶ",
        "sub": "入園と開花を確認。木・金を交換するか、ガイドから別案を一つ選ぶ。土曜は都内で過ごす。",
        "url": "https://town.matsuda.kanagawa.jp/site/kankou-sub/sakura-fes.html"
      },
      {
        "id": "prep_pack",
        "title": "3月6日・翌朝の出発準備",
        "sub": "空港と列車を再確認。荷物を預ける前の税関検査に備え、対象品は取り出せるようにする。マラソンのスタート周辺を避ける。",
        "url": "https://www.customs.go.jp/kaigairyoko/taxrefund.htm"
      },
      {
        "id": "prep_sq12",
        "title": "予約済み・SQ12便ファーストクラス1A",
        "sub": "2月20日シンガポール発、成田第1ターミナル17:05着。機内食は別途手配。",
        "url": "https://www.singaporeair.com/en_UK/sg/home/"
      },
      {
        "id": "prep_nh273",
        "title": "予約済み・ANA NH273便",
        "sub": "2月21日羽田第2ターミナル19:35 → 福岡21:40。仮計上12,500円はそのまま。",
        "url": "https://www.ana.co.jp/guide/plan/airinfo/dom-timetable/pdf/timetable_all_20270201_20270327.pdf#page=3"
      },
      {
        "id": "prep_hakata",
        "title": "予約・決済済み・アパホテル＆リゾート〈博多駅東〉（2泊 ¥25,000）",
        "sub": "2月21〜23日、2泊¥25,000（¥12,500/泊）。NH273便後の22:30頃着を連絡。",
        "url": "https://www.apahotel.com/resort/hakataeki-higashi/"
      },
      {
        "id": "prep_kagoshima",
        "title": "予約・決済済み・アパホテル〈鹿児島中央駅前〉（3泊 ¥25,000）",
        "sub": "2月23〜26日、3泊¥25,000（約¥8,333/泊）。桜島と霧島へは大きな荷物を置いて出発。",
        "url": "https://www.apahotel.com/hotel/kyushu-okinawa/kagoshima/kagoshimachuo-ekimae/"
      },
      {
        "id": "prep_miyazaki",
        "title": "予約・決済済み・アパホテル〈宮崎駅橘通〉（2泊 ¥29,800）",
        "sub": "2月26〜28日、2泊¥29,800（¥14,900/泊）。アパ駒込駅前への元払い宅急便は別途手配。",
        "url": "https://www.apahotel.com/hotel/kyushu-okinawa/miyazaki/miyazakieki-tachibanadori/"
      },
      {
        "id": "prep_yamamizuki",
        "title": "予約済み・山みず木タイプC、馬刺し付き",
        "sub": "3月1〜2日、1泊2食付き67,650円。送迎は別途相談。",
        "url": "https://yamamizuki.com/access/"
      }
    ]
  },
  "shoppingList": [
    {
      "id": "shop_miyajidake",
      "name": "Miyajidake 'Hikari no Michi' Goshuincho + Gold-Ink 2-Page Spread",
      "store": "Miyajidake Shrine (Fukutsu)",
      "url": "https://miyajidake.shop-pro.jp/?pid=194260351",
      "price": 4000,
      "qty": 1,
      "bought": false
    },
    {
      "id": "shop_dazaifu_kamado",
      "name": "Dazaifu Tenmangu + Kamado Shrine Goshuin Stamps",
      "store": "Dazaifu / Mt. Homan",
      "url": "https://www.dazaifutenmangu.or.jp/en/",
      "price": 1000,
      "qty": 1,
      "bought": false
    },
    {
      "id": "shop_kirishima",
      "name": "National Treasure Kirishima-Jingu 2-Page Goshuin",
      "store": "Kirishima-Jingu Shrine",
      "url": "https://kirishimajingu.or.jp/",
      "price": 1000,
      "qty": 1,
      "bought": false
    },
    {
      "id": "shop_aoshima_udo",
      "name": "Aoshima Shrine + Udo-Jingu Rabbit Kirie Goshuin",
      "store": "Nichinan Coast (Miyazaki)",
      "url": "https://www.udojingu.or.jp/",
      "price": 2000,
      "qty": 1,
      "bought": false
    },
    {
      "id": "shop_sakura_jingu",
      "name": "Sakura Jingū Seasonal Kawazu-Zakura Goshuin",
      "store": "Sakura Jingū (Setagaya, Tokyo)",
      "url": "https://www.sakura.jingu.net/",
      "price": 1000,
      "qty": 1,
      "bought": false
    },
    {
      "id": "shop_miyazaki_mango",
      "name": "Miyazaki Mango Langue de Chat (12 pcs)",
      "store": "Miyazaki Station / Airport",
      "url": "https://www.kanko-miyazaki.jp/en",
      "price": 1600,
      "qty": 1,
      "bought": false
    },
    {
      "id": "shop_fugetsudo",
      "name": "Fugetsudo Satsumadori Sablé Box",
      "store": "Kagoshima-Chuo Station",
      "url": "https://www.fugetsudo.biz/",
      "price": 1800,
      "qty": 1,
      "bought": false
    }
  ],
  "updatedAt": window.buildUserKyushuFeb2027Preset.updatedAt,
  "_activeLangHint": "en",
  "createdAt": "2026-12-11T02:15:00.000Z"
};
};
window.buildUserKyushuFeb2027Preset.updatedAt = "2026-12-25T05:30:00.000Z";
