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
  "syncedPass": null,
  "syncedRailPassCost": 0,
  "syncedRailPassNameEn": null,
  "syncedRailPassNameJa": null,
  "customMapLocations": [],
  "mapScopeMode": "schedule",
  "prepDone": {
    "prep_yamamizuki": true,
    "prep_nh273": true
  },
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
        ],
        "needsAttention": false,
        "transitLegs": [
          {
            "fare": 1410,
            "kind": "nonJr",
            "operator": "keisei access express narita t1 → higashi-nihombashi → toei mita suidobashi (¥1,410)"
          }
        ]
      },
      {
        "day": 2,
        "dow": "Sun",
        "date": "2027-02-21",
        "region": "Fukuoka",
        "routeJp": "Day 2 · Tokyo shrines → Haneda T2 → Fukuoka → Hakata",
        "routeEn": "ANA NH273 · 19:35 Haneda T2 → 21:40 Fukuoka",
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
          "Keikyu Line → Haneda T2 (¥700)",
          "ANA NH273 booked · HND T2 19:35 → FUK 21:40 (¥12,500 estimate)",
          "Fukuoka subway to Hakata (¥260)"
        ],
        "tip": "NH273 booked. Collect bags from the hotel or Shinagawa locker before heading to T2. ¥12,500 is the flight allowance until the paid fare is entered. Save ramen for tomorrow if delayed.",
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
            "id": "d2_s7",
            "timeFrom": "16:45",
            "timeTo": "19:35",
            "locFrom": "Shinagawa",
            "locTo": "Haneda Airport Terminal 2",
            "category": "travel",
            "desc": "Collect luggage, take Keikyu to Haneda T2, check bags and allow time for boarding.",
            "placeName": "Haneda Airport Terminal 2",
            "linkType": "access",
            "linkId": "acc_ana_fuk"
          },
          {
            "id": "d2_s4",
            "timeFrom": "19:35",
            "timeTo": "21:40",
            "locFrom": "Haneda T2",
            "locTo": "Fukuoka Airport",
            "category": "travel",
            "desc": "ANA NH273 · booked flight to Fukuoka",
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
            "desc": "Collect luggage and take the airport subway to Hakata. Arrival time is approximate.",
            "placeName": "Hakata Station",
            "linkType": "access",
            "linkId": "acc_fuk_subway"
          },
          {
            "id": "d2_s5",
            "timeFrom": "22:20",
            "timeTo": "22:40",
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
            "timeFrom": "22:40",
            "timeTo": "23:20",
            "locFrom": "Hakata",
            "locTo": "Hakata Issou",
            "category": "meal",
            "desc": "Optional Hakata Issou ramen if soup remains and the queue is short. Otherwise try after Miyajidake tomorrow.",
            "placeName": "Hakata Issou Hakata Station East",
            "linkType": "food",
            "linkId": "food_hakata_issou"
          }
        ],
        "needsAttention": false,
        "transitLegs": [
          {
            "fare": 1100,
            "kind": "mixed",
            "operator": "tokyo local rail (¥1,100)",
            "jrFare": 400,
            "needsReview": true
          },
          {
            "fare": 700,
            "kind": "nonJr",
            "operator": "keikyu line → haneda t2 (¥700)"
          },
          {
            "fare": 12500,
            "kind": "air",
            "operator": "ana nh273 booked · hnd t2 19:35 → fuk 21:40 (¥12,500 estimate)"
          },
          {
            "fare": 260,
            "kind": "nonJr",
            "operator": "fukuoka subway to hakata (¥260)"
          }
        ]
      },
      {
        "day": 3,
        "dow": "Mon",
        "date": "2027-02-22",
        "region": "Fukuoka",
        "routeJp": "Day 3 · Miyajidake Shrine and the Path of Light",
        "routeEn": "Paid-seat ceremony at 16:30 · Sunset around 18:09",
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
        "tip": "Register at the information desk between 09:30 and 16:00, even with an online reservation. Return by 16:15. Weather affects the sunset view.",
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
            "linkType": "access",
            "linkId": "acc_nishitetsu"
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
            "linkType": "guide",
            "linkId": "guide_miyajidake"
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
            "desc": "Return by 16:15 for the 16:30 ceremony. Watch for the Path of Light around sunset at 18:09.",
            "placeName": "Miyajidake Shrine Path of Light",
            "linkType": "guide",
            "linkId": "guide_miyajidake"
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
            "desc": "Hakata dinner. Try Issou if you missed it last night, or choose motsunabe or yakitori.",
            "placeName": "Hakata Motsunabe",
            "linkType": "food"
          }
        ],
        "needsAttention": false,
        "transitLegs": [
          {
            "fare": 840,
            "kind": "jr",
            "operator": "jr kagoshima line hakata ↔ fukuma (¥840 rt)"
          },
          {
            "fare": 400,
            "kind": "nonJr",
            "operator": "nishitetsu bus fukuma ↔ miyajidake (¥400 rt)"
          }
        ]
      },
      {
        "day": 4,
        "dow": "Tue",
        "date": "2027-02-23",
        "region": "Kagoshima",
        "routeJp": "Day 4 · Dazaifu Tenmangu and Kamado Shrine → Kagoshima",
        "routeEn": "Plum season · Holiday buses to Kamado Shrine",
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
        "tip": "Use the holiday timetable. Aim for the 12:10 return bus from Kamado. The 12:40 bus reaches Dazaifu at 12:49. Allow time to collect bags at Hakata.",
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
            "timeTo": "10:15",
            "locFrom": "Dazaifu Stn",
            "locTo": "Dazaifu Tenmangu",
            "category": "sightseeing",
            "desc": "Visit Tenmangu and look for early plum blossoms around the grounds.",
            "placeName": "Dazaifu Tenmangu Shrine",
            "linkType": "guide",
            "linkId": "guide_dazaifu"
          },
          {
            "id": "d4_s8",
            "timeFrom": "10:15",
            "timeTo": "10:40",
            "locFrom": "Dazaifu Tenmangu",
            "locTo": "Kasanoya",
            "category": "meal",
            "desc": "Fresh umegae-mochi to go on the approach. Walk back to the station.",
            "placeName": "Kasanoya",
            "linkType": "food",
            "linkId": "food_dazaifu_umegae"
          },
          {
            "id": "d4_s3",
            "timeFrom": "10:52",
            "timeTo": "12:10",
            "locFrom": "Dazaifu",
            "locTo": "Kamado Shrine",
            "category": "sightseeing",
            "desc": "Mahoroba bus 10:52–11:00 from Dazaifu Station, then Kamado Shrine and the forest overlook.",
            "placeName": "Homangu Kamado Shrine",
            "linkType": "guide",
            "linkId": "guide_kamado"
          },
          {
            "id": "d4_s9",
            "timeFrom": "12:10",
            "timeTo": "13:15",
            "locFrom": "Kamado Shrine",
            "locTo": "Hakata Station",
            "category": "travel",
            "desc": "Bus to Dazaifu Station 12:10–12:19. Continue to Hakata by train.",
            "placeName": "Hakata Station",
            "linkType": "access",
            "linkId": "acc_kamado"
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
            "desc": "Kurokatsu-tei for black pork tonkatsu, about nine minutes on foot from Kagoshima-Chuo.",
            "placeName": "Kurokatsu-tei Chuo Station Main Shop",
            "linkType": "food",
            "linkId": "food_kagoshima_kurobuta"
          }
        ],
        "needsAttention": false,
        "transitLegs": [
          {
            "fare": 1520,
            "kind": "nonJr",
            "operator": "nishitetsu rail/bus hakata ↔ dazaifu + mahoroba bus to kamado shrine (¥1,520)"
          },
          {
            "fare": 11130,
            "kind": "jr",
            "operator": "kyushu shinkansen sakura hakata → kagoshima-chuo (¥11,130)"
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
        "tip": "Keep the afternoon for Sengan-en. The rapeseed display runs through 28 February 2027.",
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
            "linkType": "access",
            "linkId": "acc_kagoshima_kotsu"
          },
          {
            "id": "d5_s2",
            "timeFrom": "09:40",
            "timeTo": "12:45",
            "locFrom": "Sakurajima Port",
            "locTo": "Yunohira Observatory",
            "category": "sightseeing",
            "desc": "Walk the Nagisa lava trail near the port and ride the Island View loop to Yunohira Observatory. Return to the ferry terminal.",
            "placeName": "Sakurajima Yunohira Observatory",
            "linkType": "access",
            "linkId": "acc_kagoshima_kotsu"
          },
          {
            "id": "d5_s3",
            "timeFrom": "12:45",
            "timeTo": "14:00",
            "locFrom": "Sakurajima",
            "locTo": "Kagoshima City",
            "category": "meal",
            "desc": "Take the ferry back, grab a quick lunch and continue to Sengan-en.",
            "placeName": "Kagoshima Dining",
            "linkType": "food"
          },
          {
            "id": "d5_s4",
            "timeFrom": "14:15",
            "timeTo": "17:00",
            "locFrom": "Kagoshima",
            "locTo": "Sengan-en",
            "category": "sightseeing",
            "desc": "Sengan-en garden, Shimadzu residence, yellow rapeseed flowers and views of Sakurajima across the bay.",
            "placeName": "Sengan-en Garden",
            "linkType": "guide",
            "linkId": "guide_senganen"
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
        ],
        "needsAttention": false,
        "transitLegs": [
          {
            "fare": 500,
            "kind": "nonJr",
            "operator": "sakurajima ferry rt (¥500)"
          },
          {
            "fare": 1600,
            "kind": "nonJr",
            "operator": "sakurajima island view bus + kagoshima city tram/bus (¥1,600)"
          }
        ]
      },
      {
        "day": 6,
        "dow": "Thu",
        "date": "2027-02-25",
        "region": "Kagoshima",
        "routeJp": "Day 6 · Kirishima Jingu → Maruo Falls → Takachiho-gawara",
        "routeEn": "Old and new shrine sites · Mountain bus in clear weather",
        "stay": 11000,
        "travelBase": 5680,
        "travelActualAdd": 0,
        "fun": 7000,
        "hotel": "APA Hotel Kagoshima Chuo Ekimae",
        "hotelUrl": "https://www.apahotel.com/hotel/kyushu-okinawa/kagoshima/kagoshimachuo-ekimae/",
        "jrOnly": 4180,
        "totalAllLegs": 5680,
        "passCovered": false,
        "legs": [
          "JR Kirishima limited express return (¥4,180)",
          "Kirishima bus day pass including the mountain loop (¥1,500)",
          "Early taxi to the shrine is extra. Use the 09:51 bus for the budgeted route."
        ],
        "tip": "Leave the shrine by 11:09. Pack lunch. Check volcanic restrictions and road conditions first. If cloudy, icy or suspended, stay in Maruo and return early. To avoid the extra taxi fare take the 08:49–09:38 train and 09:51–10:04 shrine bus.",
        "timeSlots": [
          {
            "id": "d6_s1",
            "timeFrom": "07:40",
            "timeTo": "08:36",
            "locFrom": "Kagoshima-Chuo",
            "locTo": "Kirishima-Jingu Station",
            "category": "travel",
            "desc": "JR Kirishima 4. Bring a packed lunch and arrange the uphill taxi ahead.",
            "placeName": "Kirishima-Jingu Station",
            "linkType": "access",
            "linkId": "acc_kirishima"
          },
          {
            "id": "d6_s7",
            "timeFrom": "08:40",
            "timeTo": "09:00",
            "locFrom": "Kirishima-Jingu Station",
            "locTo": "Kirishima Jingu",
            "category": "travel",
            "desc": "Taxi to the shrine, fare extra. Alternative station bus at 09:51.",
            "placeName": "Kirishima Jingu",
            "linkType": "access",
            "linkId": "acc_kirishima"
          },
          {
            "id": "d6_s2",
            "timeFrom": "09:00",
            "timeTo": "11:00",
            "locFrom": "Kirishima Jingu",
            "locTo": "Kirishima Jingu",
            "category": "sightseeing",
            "desc": "Vermilion sanctuary, sacred cedar and goshuin. Check special designs on site.",
            "placeName": "Kirishima Jingu",
            "linkType": "guide",
            "linkId": "guide_kirishima"
          },
          {
            "id": "d6_s8",
            "timeFrom": "11:09",
            "timeTo": "11:24",
            "locFrom": "Kirishima Jingu",
            "locTo": "Maruo",
            "category": "travel",
            "desc": "Take the bus to Maruo and locate mountain bus stop ①.",
            "placeName": "Maruo",
            "linkType": "access",
            "linkId": "acc_kirishima"
          },
          {
            "id": "d6_s3",
            "timeFrom": "11:25",
            "timeTo": "12:15",
            "locFrom": "Maruo",
            "locTo": "Maruo Falls",
            "category": "sightseeing",
            "desc": "Walk to the falls and eat your packed lunch. Be back at Maruo ① by 12:15.",
            "placeName": "Maruo Falls",
            "linkType": "guide",
            "linkId": "guide_kirishima_area"
          },
          {
            "id": "d6_s9",
            "timeFrom": "12:30",
            "timeTo": "13:29",
            "locFrom": "Maruo ①",
            "locTo": "Takachiho-gawara",
            "category": "travel",
            "desc": "Mountain bus via Ebino Kogen if weather and road access permit.",
            "placeName": "Takachiho-gawara",
            "linkType": "access",
            "linkId": "acc_kirishima_loop"
          },
          {
            "id": "d6_s4",
            "timeFrom": "13:29",
            "timeTo": "15:20",
            "locFrom": "Takachiho-gawara",
            "locTo": "Takachiho-gawara",
            "category": "sightseeing",
            "desc": "Visit the old shrine site, torii and visitor centre on open paths. Leave the summit hike for another day.",
            "placeName": "Takachiho-gawara",
            "linkType": "guide",
            "linkId": "guide_takachihogawara"
          },
          {
            "id": "d6_s10",
            "timeFrom": "15:30",
            "timeTo": "16:26",
            "locFrom": "Takachiho-gawara",
            "locTo": "Maruo ②",
            "category": "travel",
            "desc": "Last scheduled return to Maruo. Walk to stop ③.",
            "placeName": "Maruo ②",
            "linkType": "access",
            "linkId": "acc_kirishima_loop"
          },
          {
            "id": "d6_s5",
            "timeFrom": "17:03",
            "timeTo": "17:31",
            "locFrom": "Maruo ③",
            "locTo": "Kirishima-Jingu Station",
            "category": "travel",
            "desc": "Take the station bus. The limited express connection is 11 minutes.",
            "placeName": "Kirishima-Jingu Station",
            "linkType": "access",
            "linkId": "acc_kirishima"
          },
          {
            "id": "d6_s11",
            "timeFrom": "17:42",
            "timeTo": "18:45",
            "locFrom": "Kirishima-Jingu Station",
            "locTo": "Kagoshima-Chuo",
            "category": "travel",
            "desc": "Kirishima 13 to Kagoshima-Chuo. If delayed, check the 17:55 local. Allow time to exit the station.",
            "placeName": "Kagoshima-Chuo",
            "linkType": "access",
            "linkId": "acc_kirishima"
          },
          {
            "id": "d6_s6",
            "timeFrom": "19:00",
            "timeTo": "20:15",
            "locFrom": "Kagoshima-Chuo",
            "locTo": "Kagoshima-Chuo area",
            "category": "meal",
            "desc": "Kagoshima ramen or Kurokatsu-tei if you missed it on D4.",
            "placeName": "Kagoshima-Chuo area",
            "linkType": "food"
          }
        ],
        "needsAttention": false,
        "transitLegs": [
          {
            "fare": 4180,
            "kind": "jr",
            "operator": "jr kirishima limited express return (¥4,180)"
          },
          {
            "fare": 1500,
            "kind": "nonJr",
            "operator": "kirishima bus day pass including the mountain loop (¥1,500)"
          },
          {
            "fare": 0,
            "kind": "nonJr",
            "operator": "early taxi to the shrine is extra. use the 09:51 bus for the budgeted route."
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
        "travelBase": 7960,
        "travelActualAdd": 0,
        "fun": 9000,
        "hotel": "APA Hotel Miyazaki Eki Tachibanadori",
        "hotelUrl": "https://www.apahotel.com/hotel/kyushu-okinawa/miyazaki/miyazakieki-tachibanadori/",
        "jrOnly": 7960,
        "totalAllLegs": 7960,
        "passCovered": false,
        "legs": [
          "JR Kyushu '36+3' Friday Black Route Car 5 Green Seat-Only (30 seats): 11:22 Kagoshima-Chuo → 15:40 Miyazaki (¥7,960)"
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
            "linkType": "access",
            "linkId": "acc_jr36p3"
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
            "desc": "Chicken nanban at Ogura Honten. Last dinner order 19:50.",
            "placeName": "Ogura Honten Miyazaki",
            "linkType": "food",
            "linkId": "food_miyazaki_nanban"
          }
        ],
        "needsAttention": false,
        "transitLegs": [
          {
            "fare": 7960,
            "kind": "jr",
            "operator": "jr kyushu '36+3' friday black route car 5 green seat-only (30 seats): 11:22 kagoshima-chuo → 15:40 miyazaki (¥7,960)"
          }
        ]
      },
      {
        "day": 8,
        "dow": "Sat",
        "date": "2027-02-27",
        "region": "Miyazaki",
        "routeJp": "Day 8 · Aoshima → Udo Jingu → Aoshima at low tide",
        "routeEn": "Aoshima at both tides · 09:15 high and 16:18 low",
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
        "tip": "Miyazaki tide predictions for 27 Feb are 158 cm at 09:15 and 36 cm at 16:18. View the rock shelves from shore. Leave Udo on the 15:27 bus. The next bus reaches Aoshima at 17:06.",
        "timeSlots": [
          {
            "id": "d8_s5",
            "timeFrom": "06:45",
            "timeTo": "07:10",
            "locFrom": "APA Hotel Miyazaki Eki Tachibanadori",
            "locTo": "APA Hotel Miyazaki Eki Tachibanadori",
            "category": "stay",
            "desc": "Hand the suitcase to reception for Yamato delivery to the Nishishinjuku hotel. Confirm acceptance and prepare the form the evening before.",
            "placeName": "APA Hotel Miyazaki Eki Tachibanadori",
            "linkType": "hotel",
            "linkId": "3"
          },
          {
            "id": "d8_s1",
            "timeFrom": "07:40",
            "timeTo": "08:28",
            "locFrom": "Miyazaki Station",
            "locTo": "Aoshima",
            "category": "travel",
            "desc": "Take the Saturday coastal bus from Miyazaki Station.",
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
            "desc": "Visit the shrine and island around the 09:15 high tide. Photograph the shoreline for comparison this afternoon.",
            "placeName": "Aoshima Shrine",
            "linkType": "guide",
            "linkId": "guide_aoshima"
          },
          {
            "id": "d8_s3",
            "timeFrom": "11:00",
            "timeTo": "11:45",
            "locFrom": "Aoshima",
            "locTo": "Aoshima",
            "category": "meal",
            "desc": "Quick seafood lunch or takeaway near the bus stop.",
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
            "desc": "Southbound bus to Udo Jingu.",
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
            "desc": "Walk to the cliffside cave shrine, explore the coast and return to the bus stop by 15:15.",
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
            "desc": "Return north to Aoshima and get off for the low tide.",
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
            "desc": "See the exposed ridges around the predicted 16:18 low tide. Leave time to walk back to the bus.",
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
            "desc": "Return to Miyazaki Station.",
            "placeName": "Miyazaki Station",
            "linkType": "access",
            "linkId": "acc_nichinan"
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
        ],
        "needsAttention": false,
        "transitLegs": [
          {
            "fare": 2000,
            "kind": "nonJr",
            "operator": "digital visit miyazaki bus pass via my route / klook / kkday (¥2,000 — saves ¥500 vs paper)"
          },
          {
            "fare": 2500,
            "kind": "nonJr",
            "operator": "yamato takkyubin suitcase forward: miyazaki apa → tokyo nishishinjuku apa (¥2,500, 2-day transit)"
          }
        ]
      },
      {
        "day": 9,
        "dow": "Sun",
        "date": "2027-02-28",
        "region": "Takachiho",
        "routeJp": "Day 9 · Takachiho Gorge → Amano Iwato → Kumamoto",
        "routeEn": "Noon boat target · West Sanctuary and Amano Yasukawara · 16:57 bus",
        "stay": 10500,
        "travelBase": 6700,
        "travelActualAdd": 0,
        "fun": 11500,
        "hotel": "APA Hotel Kumamoto Sakuramachi Bus Terminal Minami",
        "hotelUrl": "https://www.apahotel.com/hotel/kyushu-okinawa/kumamoto/kumamoto-nichigin/",
        "jrOnly": 0,
        "totalAllLegs": 6700,
        "passCovered": false,
        "legs": [
          "Kagura Liner Miyazaki 08:30 → Takachiho BC 10:55 (¥3,500, 36 seats w/ toilet & USB)",
          "Fureai bus to Iwato (¥200 each way, ¥500 local allowance including ¥100 spare). Taxis extra.",
          "Takachiho-go 16:57 → Kumamoto Sakuramachi BT 19:50 (¥2,700, ONLY afternoon bus)"
        ],
        "tip": "Book the noon boat on 14 Feb at 08:00 SGT (09:00 JST), ¥5,100. Advance booking only. Pack lunch. If delayed, skip Takachiho Shrine. If you miss 13:54, use a confirmed taxi or drop Iwato. Protect the 16:57 departure.",
        "timeSlots": [
          {
            "id": "d9_s1",
            "timeFrom": "08:30",
            "timeTo": "10:55",
            "locFrom": "Miyazaki Stn",
            "locTo": "Takachiho Bus Center",
            "category": "travel",
            "desc": "Check out, collect a packed lunch and board the 08:30 Kagura Liner at Miyazaki Station.",
            "placeName": "Takachiho Bus Center",
            "linkType": "access",
            "linkId": "acc_miyakoh"
          },
          {
            "id": "d9_s7",
            "timeFrom": "11:00",
            "timeTo": "11:35",
            "locFrom": "Takachiho Bus Center",
            "locTo": "Takachiho Gorge",
            "category": "travel",
            "desc": "Walk straight to the boat landing. Use a taxi if delayed.",
            "placeName": "Takachiho Gorge",
            "linkType": "guide",
            "linkId": "guide_takachiho"
          },
          {
            "id": "d9_s8",
            "timeFrom": "11:35",
            "timeTo": "12:00",
            "locFrom": "Takachiho Gorge",
            "locTo": "Takachiho Gorge",
            "category": "sightseeing",
            "desc": "Check in for the boat first. See the nearby viewpoints if time allows.",
            "placeName": "Takachiho Gorge",
            "linkType": "guide",
            "linkId": "guide_takachiho"
          },
          {
            "id": "d9_s2",
            "timeFrom": "12:00",
            "timeTo": "12:30",
            "locFrom": "Takachiho Gorge",
            "locTo": "Manai Falls",
            "category": "sightseeing",
            "desc": "Target a noon rowboat beneath Manai Falls. Reservation required.",
            "placeName": "Manai Falls",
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
            "desc": "Packed lunch. Save Nagomi for a boat cancellation.",
            "placeName": "Takachiho Gorge",
            "linkType": "food"
          },
          {
            "id": "d9_s4",
            "timeFrom": "12:40",
            "timeTo": "13:40",
            "locFrom": "Takachiho Gorge",
            "locTo": "Takachiho Bus Center",
            "category": "sightseeing",
            "desc": "Walk uphill to the bus centre. Stop briefly at Takachiho Shrine only if ahead of schedule.",
            "placeName": "Takachiho Shrine",
            "linkType": "guide"
          },
          {
            "id": "d9_s9",
            "timeFrom": "13:54",
            "timeTo": "14:09",
            "locFrom": "Takachiho Bus Center",
            "locTo": "Iwato",
            "category": "travel",
            "desc": "Fureai bus to Iwato, ¥200.",
            "placeName": "Iwato",
            "linkType": "access",
            "linkId": "acc_iwato"
          },
          {
            "id": "d9_s10",
            "timeFrom": "14:10",
            "timeTo": "14:30",
            "locFrom": "Iwato",
            "locTo": "Amano Iwato West Sanctuary",
            "category": "sightseeing",
            "desc": "Visit Amano Iwato Shrine and confirm the next guided viewing at the West Sanctuary.",
            "placeName": "Amano Iwato West Sanctuary",
            "linkType": "guide",
            "linkId": "guide_amano_iwato"
          },
          {
            "id": "d9_s11",
            "timeFrom": "14:30",
            "timeTo": "14:50",
            "locFrom": "Amano Iwato West Sanctuary",
            "locTo": "Amano Iwato West Sanctuary",
            "category": "sightseeing",
            "desc": "Aim for the 14:30 guided viewing of the sacred cave. Check the posted time on arrival.",
            "placeName": "Amano Iwato West Sanctuary",
            "linkType": "guide",
            "linkId": "guide_amano_iwato"
          },
          {
            "id": "d9_s12",
            "timeFrom": "14:50",
            "timeTo": "15:45",
            "locFrom": "Amano Iwato West Sanctuary",
            "locTo": "Amano Yasukawara",
            "category": "sightseeing",
            "desc": "Follow the river about ten minutes each way to the cavern and stone cairns. Walk back to Iwato by 15:55.",
            "placeName": "Amano Yasukawara",
            "linkType": "guide",
            "linkId": "guide_amano_iwato"
          },
          {
            "id": "d9_s13",
            "timeFrom": "16:10",
            "timeTo": "16:25",
            "locFrom": "Iwato",
            "locTo": "Takachiho Bus Center",
            "category": "travel",
            "desc": "Return by Fureai bus, ¥200. Stay at the bus centre for the 16:57 connection.",
            "placeName": "Takachiho Bus Center",
            "linkType": "access",
            "linkId": "acc_iwato"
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
            "linkType": "access",
            "linkId": "acc_takachiho_bus"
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
        ],
        "needsAttention": false,
        "transitLegs": [
          {
            "fare": 3500,
            "kind": "nonJr",
            "operator": "kagura liner miyazaki 08:30 → takachiho bc 10:55 (¥3,500, 36 seats w/ toilet & usb)"
          },
          {
            "fare": 500,
            "kind": "nonJr",
            "operator": "fureai bus to iwato (¥200 each way, ¥500 local allowance including ¥100 spare). taxis extra."
          },
          {
            "fare": 2700,
            "kind": "nonJr",
            "operator": "takachiho-go 16:57 → kumamoto sakuramachi bt 19:50 (¥2,700, only afternoon bus)"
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
        "travelBase": 3400,
        "travelActualAdd": 0,
        "fun": 3000,
        "hotel": "Yamamizuki (山みず木) — Type C [BOOKED]",
        "hotelUrl": "https://www.489pro-x.com/ja/s/yamamizuki/",
        "jrOnly": 0,
        "totalAllLegs": 3400,
        "passCovered": false,
        "legs": [
          "Kyushu Odan Bus #3: 08:35 Kumamoto Sakuramachi BT [Stop 6] → 11:15 Kurokawa Onsen (¥3,400, book 2 mo prior Jan 1 on J-Bus)"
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
            "linkType": "access",
            "linkId": "acc_oudan_bus"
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
            "desc": "Village walk and lantern installations in daylight. Meet the prearranged Yamamizuki shuttle.",
            "placeName": "Kurokawa Onsen",
            "linkType": "guide",
            "linkId": "guide_kurokawa"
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
            "timeTo": "20:00",
            "locFrom": "Yamamizuki",
            "locTo": "Yamamizuki",
            "category": "meal",
            "desc": "Seasonal kaiseki and basashi at Yamamizuki. Confirm dinner time and evening transport at check-in.",
            "placeName": "Yamamizuki Ryokan Kurokawa",
            "linkType": "food",
            "linkId": "food_yamamizuki_kaiseki"
          },
          {
            "id": "d10_s6",
            "timeFrom": "20:00",
            "timeTo": "21:30",
            "locFrom": "Yamamizuki",
            "locTo": "Kurokawa Onsen",
            "category": "sightseeing",
            "desc": "Yuakari lanterns until 21:30. Go only with confirmed transport both ways and enough time after dinner.",
            "placeName": "Kurokawa Onsen",
            "linkType": "guide",
            "linkId": "guide_kurokawa"
          }
        ],
        "needsAttention": false,
        "bookingRef": "Booked (Type C · Half-Board)",
        "transitLegs": [
          {
            "fare": 3400,
            "kind": "nonJr",
            "operator": "kyushu odan bus #3: 08:35 kumamoto sakuramachi bt [stop 6] → 11:15 kurokawa onsen (¥3,400, book 2 mo prior jan 1 on j-bus)"
          }
        ]
      },
      {
        "day": 11,
        "dow": "Tue",
        "date": "2027-03-02",
        "region": "Kumamoto",
        "routeJp": "Day 11 · Kurokawa → Kusasenri and Aso Volcano Museum → Kumamoto",
        "routeEn": "Kusasenri and the caldera · Check live crater access",
        "stay": 10000,
        "travelBase": 5950,
        "travelActualAdd": 0,
        "fun": 7500,
        "hotel": "APA Hotel Kumamoto Sakuramachi Bus Terminal Minami",
        "hotelUrl": "https://www.apahotel.com/hotel/kyushu-okinawa/kumamoto/kumamoto-nichigin/",
        "jrOnly": 1150,
        "totalAllLegs": 5950,
        "passCovered": false,
        "legs": [
          "Kyushu Odan Bus #2: 10:45 Kurokawa → 11:33 Aso Stn (¥1,600, book 2 mo prior Jan 2 on J-Bus)",
          "Sanko Aso Tozan Line RT (¥2,000, non-reserved)",
          "JR Hohi Line / Bus Aso → Kumamoto (¥2,350)"
        ],
        "tip": "JMA reported Level 2 in December 2026. Check the live status on 2 March. Only approach the crater if officially open. If the 11:50 bus is full, the next scheduled departure is 12:45.",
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
            "linkType": "access",
            "linkId": "acc_oudan_bus"
          },
          {
            "id": "d11_s7",
            "timeFrom": "11:50",
            "timeTo": "12:16",
            "locFrom": "Aso Station",
            "locTo": "Kusasenri",
            "category": "travel",
            "desc": "Queue for the mountain bus on arrival. Get off at Kusasenri Aso Volcano Museum.",
            "placeName": "Kusasenri",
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
            "desc": "Akaushi beef bowl at Kusasenri Shokudo inside New Kusasenri.",
            "placeName": "New Kusasenri · Kusasenri Shokudo",
            "linkType": "food",
            "linkId": "food_aso_akaushi"
          },
          {
            "id": "d11_s4",
            "timeFrom": "13:10",
            "timeTo": "15:30",
            "locFrom": "Kusasenri",
            "locTo": "Aso Volcano Museum",
            "category": "sightseeing",
            "desc": "Kusasenri grassland and Volcano Museum. Check access before any crater visit and be back at the bus stop by 15:30.",
            "placeName": "Kusasenri and Aso Volcano Museum",
            "linkType": "guide",
            "linkId": "guide_aso"
          },
          {
            "id": "d11_s8",
            "timeFrom": "15:45",
            "timeTo": "16:13",
            "locFrom": "Kusasenri",
            "locTo": "Aso Station",
            "category": "travel",
            "desc": "Take the mountain bus back to Aso Station.",
            "placeName": "Aso Station",
            "linkType": "access",
            "linkId": "acc_aso_bus"
          },
          {
            "id": "d11_s5",
            "timeFrom": "16:30",
            "timeTo": "18:30",
            "locFrom": "Aso Station",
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
        ],
        "needsAttention": false,
        "transitLegs": [
          {
            "fare": 1600,
            "kind": "nonJr",
            "operator": "kyushu odan bus #2: 10:45 kurokawa → 11:33 aso stn (¥1,600, book 2 mo prior jan 2 on j-bus)"
          },
          {
            "fare": 2000,
            "kind": "nonJr",
            "operator": "sanko aso tozan line rt (¥2,000, non-reserved)"
          },
          {
            "fare": 2350,
            "kind": "mixed",
            "operator": "jr hohi line / bus aso → kumamoto (¥2,350)",
            "jrFare": 1150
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
        "travelBase": 20180,
        "travelActualAdd": 0,
        "fun": 7000,
        "hotel": "APA Hotel & Resort Nishishinjuku Gochome Eki Tower",
        "hotelUrl": "https://www.apahotel.com/resort/nishishinjuku-gochome-ekimae-tower/",
        "jrOnly": 760,
        "totalAllLegs": 5180,
        "passCovered": false,
        "legs": [
          "JR Hohi Line Kumamoto → Tateno (¥760)",
          "Minamiaso Railway Tateno → Takamori (¥550, post-Oct 2026 fare)",
          "Takamori Stn ↔ Kamishikimi Shrine Taxi RT (¥2,000; 14:08 Town Bus loops via Kyukamura)",
          "Sanko Takamori-go Bus 15:00 Takamori Stn → 16:03 KMJ Airport (¥1,160, non-reserved, LAST of 3/day)",
          "ANA Super Value KMJ ~20:25 → HND ~22:00 (¥15,000, 20kg bag)",
          "Keikyu + Toei Oedo HND → Nishishinjuku-gochome (¥710; last weekday train 23:29 JST → 00:38)"
        ],
        "tip": "Be at Takamori Station by 14:30 for the 15:00 bus to Kumamoto Airport (16:03, ¥1,160). The 18:16 Takachiho-go to the airport is standby only, subject to seats.",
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
            "linkType": "access",
            "linkId": "acc_minamiaso"
          },
          {
            "id": "d12_s2",
            "timeFrom": "10:45",
            "timeTo": "12:15",
            "locFrom": "Takamori Stn",
            "locTo": "Kamishikimi Shrine",
            "category": "sightseeing",
            "desc": "Take a taxi to the lantern-lined approach and Ugeto-iwa. Arrange collection in advance. Allow longer if skipping the sit-down lunch.",
            "placeName": "Kamishikimi Kumanoimasu Shrine",
            "linkType": "guide",
            "linkId": "guide_kamishikimi"
          },
          {
            "id": "d12_s3",
            "timeFrom": "12:30",
            "timeTo": "14:00",
            "locFrom": "Takamori",
            "locTo": "Takamori",
            "category": "meal",
            "desc": "Dengaku no Sato only if you can start early with return transport arranged. If delayed, eat near Takamori Station.",
            "placeName": "Takamori Dengaku no Sato",
            "linkType": "food",
            "linkId": "food_takamori_dengaku"
          },
          {
            "id": "d12_s7",
            "timeFrom": "14:00",
            "timeTo": "14:30",
            "locFrom": "Takamori",
            "locTo": "Takamori Station",
            "category": "travel",
            "desc": "Return by 14:30. Collect luggage and line up for the airport bus. Check goshuin availability at the tourism office.",
            "placeName": "Takamori Station",
            "linkType": "guide",
            "linkId": "guide_takamori"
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
            "linkType": "access",
            "linkId": "acc_takamori_bus"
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
            "linkType": "access",
            "linkId": "acc_ana_kmj"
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
        ],
        "needsAttention": false,
        "transitLegs": [
          {
            "fare": 760,
            "kind": "jr",
            "operator": "jr hohi line kumamoto → tateno (¥760)"
          },
          {
            "fare": 550,
            "kind": "nonJr",
            "operator": "minamiaso railway tateno → takamori (¥550, post-oct 2026 fare)"
          },
          {
            "fare": 2000,
            "kind": "nonJr",
            "operator": "takamori stn ↔ kamishikimi shrine taxi rt (¥2,000; 14:08 town bus loops via kyukamura)"
          },
          {
            "fare": 1160,
            "kind": "nonJr",
            "operator": "sanko takamori-go bus 15:00 takamori stn → 16:03 kmj airport (¥1,160, non-reserved, last of 3/day)"
          },
          {
            "fare": 15000,
            "kind": "air",
            "operator": "ana super value kmj ~20:25 → hnd ~22:00 (¥15,000, 20kg bag)"
          },
          {
            "fare": 710,
            "kind": "nonJr",
            "operator": "keikyu + toei oedo hnd → nishishinjuku-gochome (¥710; last weekday train 23:29 jst → 00:38)"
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
        ],
        "needsAttention": false,
        "transitLegs": [
          {
            "fare": 1200,
            "kind": "mixed",
            "operator": "tokyo metro / toei / jr local transit (¥1,200)",
            "jrFare": 600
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
        ],
        "needsAttention": false,
        "transitLegs": [
          {
            "fare": 10350,
            "kind": "mixed",
            "operator": "jr tokaido / kodama tokyo ↔ shin-fuji / fujikawa rt (¥10,350)",
            "jrFare": 5540
          },
          {
            "fare": 1200,
            "kind": "nonJr",
            "operator": "local fujikawa bus/taxi (¥1,200)"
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
        ],
        "needsAttention": false,
        "transitLegs": [
          {
            "fare": 1200,
            "kind": "mixed",
            "operator": "tokyo metro / jr local transit (¥1,200)",
            "jrFare": 600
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
        "tip": "The budget uses individual tickets. JR Kyushu Rail Pass holders pay a Green Car supplement for 36+3. The fun budget includes ¥3,000 in International Tourist Tax. Estimated total ¥508,940 (S$4,082.62 @ 124.66).",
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
        ],
        "needsAttention": false,
        "transitLegs": [
          {
            "fare": 2210,
            "kind": "nonJr",
            "operator": "toei oedo + keisei access express → narita airport (¥2,210)"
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
        "note": "Fallback only if the boat is cancelled. Lunch 11:00–14:30. Keep the 13:54 Iwato bus.",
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
        "dish": "Charcoal-grilled dengaku",
        "place": "Takamori Dengaku no Sato",
        "url": "https://www.dengakunosato.com/eigyouannai.html",
        "tabelogScore": "★3.49",
        "tabelogUrl": "https://tabelog.com/kumamoto/A4302/A430202/43000684/",
        "transitLevel": "bus",
        "transitText": "🟡 Arrange a ride back to Takamori Station",
        "sourceTag": "Kyushu · Dec 2026",
        "note": "Winter schedule covers 3 March. Only visit with an early start and transport back to the station by 14:30. Extra taxi fares may apply.",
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
        "day": "Rail",
        "place": "Keisei Access Express (NRT ↔ Tokyo)",
        "url": "https://www.keisei.co.jp/keisei/tetudou/skyliner/us/index.php",
        "note": "Cheapest direct rail from Narita Terminal 1 to Suidobashi / Nishishinjuku (~¥1,410)."
      },
      {
        "id": "acc_ana_fuk",
        "area": "Fukuoka",
        "day": "D2",
        "place": "ANA NH273 · Haneda T2 → Fukuoka",
        "url": "https://www.ana.co.jp/guide/plan/airinfo/dom-timetable/pdf/timetable_all_20270201_20270327.pdf#page=3",
        "note": "Booked for 21 Feb, 19:35–21:40. See page 3. Take the subway to Hakata after collecting luggage."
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
        "id": "acc_kamado",
        "area": "Fukuoka",
        "day": "D4",
        "place": "Mahoroba bus · Kamado Shrine",
        "url": "https://www.city.dazaifu.lg.jp/site/communitybus/46670.html",
        "note": "Holiday service on 23 Feb. Dazaifu 10:52 → 11:00. Return at 12:10 or 12:40."
      },
      {
        "id": "acc_kagoshima_kotsu",
        "area": "Kagoshima",
        "day": "D5",
        "place": "Sakurajima ferry and Island View loop",
        "url": "https://www.kotsu-city-kagoshima.jp/wp/wp-content/uploads/2026/10/19b0ccb7636fddf90a1cda2a24229445.pdf",
        "note": "Allow 15 minutes on the ferry. Use the loop to Yunohira and return to the port for the ferry back."
      },
      {
        "id": "acc_kirishima",
        "area": "Kagoshima",
        "day": "D6",
        "place": "Kirishima Jingu and Maruo buses",
        "url": "https://www.city-kirishima.jp/kikaku/kurashi/kotsukikan/bus/documents/20261001citybus.pdf#page=2",
        "note": "Taxi uphill after the early train costs extra. Bus option from the station 09:51–10:04. Shrine → Maruo 11:09–11:24. Maruo ③ → station 17:03–17:31."
      },
      {
        "id": "acc_kirishima_loop",
        "area": "Kagoshima",
        "day": "D6",
        "place": "Kirishima mountain bus",
        "url": "https://www.city-kirishima.jp/kirikan/kanko/bus/renzan.html",
        "note": "Maruo ① 12:30 → Takachiho-gawara 13:29. Last return 15:30 → Maruo ② 16:26. Check for snow and suspensions."
      },
      {
        "id": "acc_kirishima_pass",
        "area": "Kagoshima",
        "day": "D6",
        "place": "Kirishima bus day pass · ¥1,500",
        "url": "https://www.city-kirishima.jp/kirikan/kanko/leisure/busitinitijyousyaken.html",
        "note": "Buy the digital pass before arrival. The station shop opens at 10:00."
      },
      {
        "id": "acc_jr36p3",
        "area": "Miyazaki",
        "day": "D&S Train",
        "place": "JR Kyushu '36+3' Friday Black Route",
        "url": "https://www.jrkyushu-36plus3.jp/api/uploads/26120201.pdf",
        "note": "11:22 Kagoshima-Chuo → Osumi-Okawara → 15:40 Miyazaki. Car 5 Green Seat-Only (30 seats, ~¥7,960). Dec 16, 2026 10:00 SGT/11:00 JST calendar drop; Jan 19 09:00 SGT pre-app; Jan 26 09:00 SGT general sale."
      },
      {
        "id": "acc_jr_pass",
        "area": "Kyushu",
        "day": "Reference",
        "place": "JR Kyushu Official Rail Pass Portal",
        "url": "https://www.jrkyushu.co.jp/english/railpass/railpass.html",
        "note": "Individual tickets selected. When comparing passes, include the Green Car supplement for 36+3 from Kagoshima-Chuo to Miyazaki. The planner counts the full ¥7,960 as JR travel."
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
        "id": "acc_nichinan",
        "area": "Miyazaki",
        "day": "D8",
        "place": "Nichinan Coast · Saturday buses",
        "url": "https://www.miyakoh.co.jp/rosen/0_jikoku/2-09_20261001.pdf#page=2",
        "note": "Page 2. Miyazaki 07:40 → Aoshima 08:28. Aoshima 12:03 → Udo 12:37. Udo 15:27 → Aoshima 16:01. Aoshima 17:06 → Miyazaki 18:00."
      },
      {
        "id": "acc_iwato",
        "area": "Takachiho",
        "day": "D9",
        "place": "Fureai bus · Iwato line",
        "url": "https://www.takachiho-kanko.info/datas/files/2026/10/29/8aa29bf624796a031aa7954dfa84c3c3454aa0d1.pdf",
        "note": "Sunday buses, ¥200 each way. Bus Center 13:54 → Iwato 14:09. Iwato 16:10 → Bus Center 16:25. Allow 32 minutes for the 16:57 bus."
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
        "note": "2 MONTHS prior on J-Bus (発車オーライネット, NOT Highwaybus.com!): Fri Jan 1 for Mar 1 (08:35→11:15, ¥3,400) & Sat Jan 2 for Mar 2 (10:45→11:33, ¥1,600). Use unique password (Oct 15, 2026 breach notice)."
      },
      {
        "id": "acc_aso_bus",
        "area": "Kumamoto",
        "day": "D11",
        "place": "Aso Station ↔ Kusasenri",
        "url": "https://www.sankobus.jp/bus/asosen/jikoku/",
        "note": "First come, first served. Aso 11:50 → Kusasenri 12:16. Return 15:45 → 16:13. ¥1,000 each way. Recheck the service before travel."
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
        "day": "D12",
        "place": "Takamori-go to Kumamoto Airport",
        "url": "https://www.sankobus.jp/bus/takamori/jikoku/",
        "note": "Be at Takamori Station by 14:30 for the 15:00 bus to Kumamoto Airport (16:03, ¥1,160). The 18:16 Takachiho-go to the airport is standby only, subject to seats."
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
        "day": "D3",
        "location": "Miyajidake · Path of Light ceremony",
        "url": "https://miyajidake.shop-pro.jp/?pid=194260351",
        "note": "19–28 Feb 2027. Paid seat ¥6,000. Register 09:30–16:00, return by 16:15 for the 16:30 ceremony. Sunset around 18:09 on 22 Feb."
      },
      {
        "id": "guide_dazaifu",
        "area": "Fukuoka",
        "day": "D4",
        "location": "Dazaifu Tenmangu · Plum season",
        "url": "https://www.dazaifutenmangu.or.jp/faq",
        "note": "Around 6,000 plum trees. Bloom timing varies. Arrive early on the 23 February holiday."
      },
      {
        "id": "guide_kamado",
        "area": "Fukuoka",
        "day": "D4",
        "location": "Homangu Kamado Shrine",
        "url": "https://kamadojinja.or.jp/access/",
        "note": "Allow ten minutes from Dazaifu Station. Check the holiday Mahoroba timetable under Access."
      },
      {
        "id": "guide_senganen",
        "area": "Kagoshima",
        "day": "D5",
        "location": "Sengan-en · Bay views and seasonal flowers",
        "url": "https://www.senganen.jp/events/nanohana-2026/",
        "note": "The 18 Jan–28 Feb 2027 rapeseed display overlaps the 24 Feb visit. Keep time for the residence and bay views."
      },
      {
        "id": "guide_kirishima",
        "area": "Kagoshima",
        "day": "D6",
        "location": "Kirishima Jingu · Sanctuary and cedar",
        "url": "https://kirishimajingu.or.jp/precincts/",
        "note": "Check availability of the two-page goshuin at the shrine. Leave in time for the 11:09 Maruo bus."
      },
      {
        "id": "guide_kirishima_area",
        "area": "Kagoshima",
        "day": "D6",
        "location": "Maruo Falls and Kirishima",
        "url": "https://kirishimakankou.com/",
        "note": "Allow about seven minutes each way from Maruo to the waterfall. Return to stop ① for the 12:30 mountain bus."
      },
      {
        "id": "guide_takachihogawara",
        "area": "Kagoshima",
        "day": "D6",
        "location": "Takachiho-gawara and the old shrine site",
        "url": "https://takachiho-visitorcenter.org/about/",
        "note": "Visit the torii and former Kirishima Jingu site. Check the open trails with the visitor centre before walking."
      },
      {
        "id": "guide_aoshima",
        "area": "Miyazaki",
        "day": "D8",
        "location": "Aoshima Shrine · Winter hours",
        "url": "https://aoshima-jinja.jp/news/sample-news2/",
        "note": "Winter goshuin reception 08:30–17:00 according to the standing notice. Check dates before travel."
      },
      {
        "id": "guide_aoshima_tides",
        "area": "Miyazaki",
        "day": "D8",
        "location": "Aoshima · Devil’s Washboard and tide table",
        "url": "https://www.data.jma.go.jp/kaiyou/db/tide/suisan/suisan.php?LV=DL&S_HILO=on&de=07&ds=21&me=03&ms=02&stn=MG&ye=2027&ys=2027",
        "note": "JMA Miyazaki station, 27 Feb 2027. High 09:15 (158 cm), low 16:18 (36 cm). Local waves and water levels vary."
      },
      {
        "id": "guide_udo",
        "area": "Miyazaki",
        "day": "D8",
        "location": "Udo Jingu · Cliffside cave shrine",
        "url": "https://www.udojingu.or.jp/access/",
        "note": "Allow at least ten minutes each way from the bus stop, plus stairs. Ask about the rabbit cut-paper goshuin on arrival."
      },
      {
        "id": "guide_takachiho",
        "area": "Takachiho",
        "day": "D9",
        "location": "Takachiho Gorge · February boat calendar",
        "url": "https://takachiho-kanko.info/boat/detail.php?month=02&year=2027",
        "note": "28 Feb is advance booking only. Aim for 12:00, ¥5,100 per boat. Use the checklist reservation link on 14 Feb at 09:00 JST."
      },
      {
        "id": "guide_amano_iwato",
        "area": "Takachiho",
        "day": "D9",
        "location": "Amano Iwato and Amano Yasukawara",
        "url": "https://www.takachiho-kanko.info/sightseeing/6/",
        "note": "Confirm the 14:30 guided viewing on site. The riverside cavern is a separate ten-minute walk each way. Be at Iwato by 15:55."
      },
      {
        "id": "guide_yamamizuki",
        "area": "Kurokawa Onsen",
        "day": "D10",
        "location": "Yamamizuki · Shuttle arrangements",
        "url": "https://yamamizuki.com/access/",
        "note": "Arrange arrival and departure shuttles in advance. Confirm an evening return separately before planning a lantern walk."
      },
      {
        "id": "guide_kurokawa",
        "area": "Kurokawa Onsen",
        "day": "D10",
        "location": "Kurokawa Onsen Yuakari · Lantern map",
        "url": "https://www.kurokawaonsen.or.jp/event/yuakari/",
        "note": "19 Dec 2026–31 Mar 2027, 17:00–21:30. Visit after dinner only if you have a way back."
      },
      {
        "id": "guide_aso",
        "area": "Kumamoto",
        "day": "D11",
        "location": "Nakadake · Live crater access",
        "url": "https://www.aso-volcano.jp/eng/",
        "note": "Check gas and current restrictions on 2 March before leaving. Keep Kusasenri and the museum as the main stops."
      },
      {
        "id": "guide_kamishikimi",
        "area": "Kumamoto",
        "day": "D12",
        "location": "Kamishikimi Kumanoimasu Shrine",
        "url": "https://www.town.kumamoto-takamori.lg.jp/site/kanko/1951.html",
        "note": "Follow the stone lanterns to the shrine and Ugeto-iwa. Check the tourism office for goshuin."
      },
      {
        "id": "guide_takamori",
        "area": "Kumamoto",
        "day": "D12",
        "location": "Takamori Station tourist office",
        "url": "https://asotakamori-kanko.com/about/",
        "note": "Ask here about luggage storage, taxis and shrine goshuin. Return by 14:30 for the airport bus."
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
        "title": "22 Feb · Miyajidake Path of Light paid seat (¥6,000)",
        "sub": "Confirm the selected date. Register in person 09:30–16:00. Return to the waiting room by 16:15 for the 16:30 ceremony.",
        "url": "https://miyajidake.shop-pro.jp/?pid=194260351"
      },
      {
        "id": "prep_hotels",
        "title": "Check the seven APA stays against existing confirmations",
        "sub": "Keep existing reservations. Check dates and late arrivals, especially Hakata on 21 Feb and Nishishinjuku on 3 Mar.",
        "url": "https://www.apahotel.com/hotel/kyushu-okinawa/miyazaki/miyazakieki-tachibanadori/"
      },
      {
        "id": "prep_nh273",
        "title": "21 Feb · ANA NH273 booked",
        "sub": "Haneda Terminal 2 at 19:35 → Fukuoka at 21:40. Replace the ¥12,500 budget allowance with the paid fare.",
        "url": "https://www.ana.co.jp/guide/plan/airinfo/dom-timetable/pdf/timetable_all_20270201_20270327.pdf#page=3"
      },
      {
        "id": "prep_flights",
        "title": "3 Mar · Confirm Kumamoto → Haneda",
        "sub": "Check the return flight and onward connection to Nishishinjuku. The ¥15,000 fare is an estimate.",
        "url": "https://www.ana.co.jp/en/jp/"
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
        "title": "Tue Jan 19 (Pre-App) / Tue Jan 26 (General) 09:00 SGT: '36+3' Car 5 Green Seat-Only (~¥7,960)",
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
        "id": "prep_kirishima",
        "title": "25 Feb · Kirishima pass and mountain conditions",
        "sub": "Buy the digital day pass in advance. Arrange the taxi or take the 09:51 bus. Check JMA warnings, snow and bus service that morning.",
        "url": "https://www.data.jma.go.jp/vois/data/report/activity_info/551"
      },
      {
        "id": "prep_takachiho_boat",
        "title": "14 Feb · 08:00 SGT / 09:00 JST · Reserve 12:00 on 28 Feb (¥5,100)",
        "sub": "Advance booking only. Finish payment within 15 minutes with 3D Secure. Late slots conflict with the 13:54 Iwato bus. Cancellation fees apply from six days before.",
        "url": "https://eipro.jp/takachiho1/terms/view/toppage"
      },
      {
        "id": "prep_yamamizuki",
        "title": "Yamamizuki · Confirm transfers for the booked stay",
        "sub": "Arrange pickup after the 11:15 arrival on 1 Mar and return in time for the 10:45 bus on 2 Mar. Ask about transport both ways after dinner for Yuakari.",
        "url": "https://yamamizuki.com/access/"
      },
      {
        "id": "prep_takkyubin",
        "title": "26–27 Feb · Forward suitcase before the 07:40 bus",
        "sub": "Confirm both hotels will handle the bag on 26 Feb. Complete the form that night. Hand it over before leaving on 27 Feb or the evening before if necessary. Keep essentials until 3 Mar.",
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
        ],
        "needsAttention": false,
        "transitLegs": [
          {
            "fare": 1410,
            "kind": "nonJr",
            "operator": "keisei access express narita t1 → higashi-nihombashi → toei mita suidobashi (¥1,410)"
          }
        ]
      },
      {
        "day": 2,
        "dow": "日",
        "date": "2027-02-21",
        "region": "福岡",
        "routeJp": "Day 2：桜神宮・明治神宮 → 羽田第2ターミナル → 福岡・博多",
        "routeEn": "ANA NH273 · 19:35 Haneda T2 → 21:40 Fukuoka",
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
          "都内の鉄道（¥1,100）",
          "京急線 → 羽田空港第2ターミナル（¥700）",
          "ANA NH273 予約済み · 羽田第2T 19:35 → 福岡21:40（仮計上 ¥12,500）",
          "福岡空港 → 地下鉄で博多（¥260）"
        ],
        "tip": "NH273予約済み。ホテルか品川のロッカーで荷物を回収し羽田第2ターミナルへ。航空運賃は実額確認まで12,500円で仮計上。遅れたらラーメンは翌日に。",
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
            "id": "d2_s7",
            "timeFrom": "16:45",
            "timeTo": "19:35",
            "locFrom": "品川",
            "locTo": "羽田空港第2ターミナル",
            "category": "travel",
            "desc": "荷物を回収し京急で羽田第2ターミナルへ。手荷物を預け、余裕を持って搭乗口へ。",
            "placeName": "羽田空港第2ターミナル",
            "linkType": "access",
            "linkId": "acc_ana_fuk"
          },
          {
            "id": "d2_s4",
            "timeFrom": "19:35",
            "timeTo": "21:40",
            "locFrom": "羽田第2T",
            "locTo": "福岡空港",
            "category": "travel",
            "desc": "ANA NH273 福岡行き（予約済み）",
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
            "desc": "荷物を受け取り地下鉄空港線で博多へ。到着時刻は目安。",
            "placeName": "博多駅",
            "linkType": "access",
            "linkId": "acc_fuk_subway"
          },
          {
            "id": "d2_s5",
            "timeFrom": "22:20",
            "timeTo": "22:40",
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
            "timeFrom": "22:40",
            "timeTo": "23:20",
            "locFrom": "博多",
            "locTo": "博多一双",
            "category": "meal",
            "desc": "博多一双で豚骨ラーメン。売り切れや行列の場合は翌日の宮地嶽神社参拝後に。",
            "placeName": "博多一双 博多駅東本店",
            "linkType": "food",
            "linkId": "food_hakata_issou"
          }
        ],
        "needsAttention": false,
        "transitLegs": [
          {
            "fare": 1100,
            "kind": "mixed",
            "operator": "tokyo local rail (¥1,100)",
            "jrFare": 400,
            "needsReview": true
          },
          {
            "fare": 700,
            "kind": "nonJr",
            "operator": "keikyu line → haneda t2 (¥700)"
          },
          {
            "fare": 12500,
            "kind": "air",
            "operator": "ana nh273 booked · hnd t2 19:35 → fuk 21:40 (¥12,500 estimate)"
          },
          {
            "fare": 260,
            "kind": "nonJr",
            "operator": "fukuoka subway to hakata (¥260)"
          }
        ]
      },
      {
        "day": 3,
        "dow": "月",
        "date": "2027-02-22",
        "region": "福岡",
        "routeJp": "Day 3：宮地嶽神社と光の道",
        "routeEn": "Paid-seat ceremony at 16:30 · Sunset around 18:09",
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
        "tip": "事前予約済みでも9:30〜16:00に総合案内所で受付。16:15までに控え室へ。夕日は天候次第。",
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
            "linkType": "access",
            "linkId": "acc_nishitetsu"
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
            "linkType": "guide",
            "linkId": "guide_miyajidake"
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
            "desc": "16:15までに控え室へ戻り、16:30の祭典へ。日没18:09頃の光の道を鑑賞。",
            "placeName": "宮地嶽神社 光の道",
            "linkType": "guide",
            "linkId": "guide_miyajidake"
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
            "desc": "博多で夕食。前夜に行けなかった場合は一双へ。ほかにもつ鍋や焼き鳥。",
            "placeName": "博多グルメ",
            "linkType": "food"
          }
        ],
        "needsAttention": false,
        "transitLegs": [
          {
            "fare": 840,
            "kind": "jr",
            "operator": "jr kagoshima line hakata ↔ fukuma (¥840 rt)"
          },
          {
            "fare": 400,
            "kind": "nonJr",
            "operator": "nishitetsu bus fukuma ↔ miyajidake (¥400 rt)"
          }
        ]
      },
      {
        "day": 4,
        "dow": "火",
        "date": "2027-02-23",
        "region": "鹿児島",
        "routeJp": "Day 4：太宰府天満宮と竈門神社 → 鹿児島",
        "routeEn": "Plum season · Holiday buses to Kamado Shrine",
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
        "tip": "祝日ダイヤ。竈門神社から12:10発で戻る。次は12:40発、太宰府駅12:49着。博多での荷物回収に余裕を。",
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
            "timeTo": "10:15",
            "locFrom": "太宰府駅",
            "locTo": "太宰府天満宮",
            "category": "sightseeing",
            "desc": "太宰府天満宮に参拝し、飛梅や境内の梅を鑑賞。",
            "placeName": "太宰府天満宮",
            "linkType": "guide",
            "linkId": "guide_dazaifu"
          },
          {
            "id": "d4_s8",
            "timeFrom": "10:15",
            "timeTo": "10:40",
            "locFrom": "太宰府天満宮",
            "locTo": "かさの家",
            "category": "meal",
            "desc": "参道で焼きたての梅ヶ枝餅を買い、駅へ戻る。",
            "placeName": "かさの家",
            "linkType": "food",
            "linkId": "food_dazaifu_umegae"
          },
          {
            "id": "d4_s3",
            "timeFrom": "10:52",
            "timeTo": "12:10",
            "locFrom": "太宰府",
            "locTo": "宝満宮竈門神社",
            "category": "sightseeing",
            "desc": "太宰府駅10:52発のまほろば号で11:00着。竈門神社参拝と展望所散策。",
            "placeName": "宝満宮竈門神社",
            "linkType": "guide",
            "linkId": "guide_kamado"
          },
          {
            "id": "d4_s9",
            "timeFrom": "12:10",
            "timeTo": "13:15",
            "locFrom": "竈門神社",
            "locTo": "博多駅",
            "category": "travel",
            "desc": "まほろば号12:10発、太宰府駅12:19着。鉄道で博多へ。",
            "placeName": "博多駅",
            "linkType": "access",
            "linkId": "acc_kamado"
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
            "desc": "鹿児島中央駅から徒歩約9分、黒かつ亭で黒豚ロースかつ定食。",
            "placeName": "黒かつ亭 中央駅本店",
            "linkType": "food",
            "linkId": "food_kagoshima_kurobuta"
          }
        ],
        "needsAttention": false,
        "transitLegs": [
          {
            "fare": 1520,
            "kind": "nonJr",
            "operator": "nishitetsu rail/bus hakata ↔ dazaifu + mahoroba bus to kamado shrine (¥1,520)"
          },
          {
            "fare": 11130,
            "kind": "jr",
            "operator": "kyushu shinkansen sakura hakata → kagoshima-chuo (¥11,130)"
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
        "tip": "午後は仙巌園でゆっくり。菜の花の展示は2027年2月28日まで。",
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
            "linkType": "access",
            "linkId": "acc_kagoshima_kotsu"
          },
          {
            "id": "d5_s2",
            "timeFrom": "09:40",
            "timeTo": "12:45",
            "locFrom": "桜島港",
            "locTo": "湯之平展望所",
            "category": "sightseeing",
            "desc": "港近くの溶岩なぎさ遊歩道を歩き、サクラジマアイランドビューで湯之平展望所へ。フェリー乗り場に戻る。",
            "placeName": "桜島 湯之平展望所",
            "linkType": "access",
            "linkId": "acc_kagoshima_kotsu"
          },
          {
            "id": "d5_s3",
            "timeFrom": "12:45",
            "timeTo": "14:00",
            "locFrom": "桜島",
            "locTo": "鹿児島市内",
            "category": "meal",
            "desc": "フェリーで戻り、軽い昼食をとって仙巌園へ。",
            "placeName": "鹿児島ランチ",
            "linkType": "food"
          },
          {
            "id": "d5_s4",
            "timeFrom": "14:15",
            "timeTo": "17:00",
            "locFrom": "鹿児島",
            "locTo": "仙巌園",
            "category": "sightseeing",
            "desc": "仙巌園の庭園・御殿・菜の花と錦江湾越しの桜島を楽しむ。",
            "placeName": "仙巌園",
            "linkType": "guide",
            "linkId": "guide_senganen"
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
        ],
        "needsAttention": false,
        "transitLegs": [
          {
            "fare": 500,
            "kind": "nonJr",
            "operator": "sakurajima ferry rt (¥500)"
          },
          {
            "fare": 1600,
            "kind": "nonJr",
            "operator": "sakurajima island view bus + kagoshima city tram/bus (¥1,600)"
          }
        ]
      },
      {
        "day": 6,
        "dow": "木",
        "date": "2027-02-25",
        "region": "鹿児島",
        "routeJp": "Day 6：霧島神宮 → 丸尾滝 → 高千穂河原",
        "routeEn": "Old and new shrine sites · Mountain bus in clear weather",
        "stay": 11000,
        "travelBase": 5680,
        "travelActualAdd": 0,
        "fun": 7000,
        "hotel": "アパホテル〈鹿児島中央駅前〉",
        "hotelUrl": "https://www.apahotel.com/hotel/kyushu-okinawa/kagoshima/kagoshimachuo-ekimae/",
        "jrOnly": 4180,
        "totalAllLegs": 5680,
        "passCovered": false,
        "legs": [
          "特急きりしま 鹿児島中央〜霧島神宮 往復（¥4,180）",
          "霧島のったりおりたりマイプラン1日乗車券（¥1,500）",
          "早朝の神宮までのタクシーは別料金。予算内なら09:51のバス利用。"
        ],
        "tip": "昼食持参。神宮11:09発に乗る。当朝に火山規制・道路状況を確認。視界不良・凍結・運休なら丸尾から早めに戻る。タクシー代別途。バス利用なら列車08:49〜09:38、駅から神宮へ09:51〜10:04。",
        "timeSlots": [
          {
            "id": "d6_s1",
            "timeFrom": "07:40",
            "timeTo": "08:36",
            "locFrom": "鹿児島中央駅",
            "locTo": "霧島神宮駅",
            "category": "travel",
            "desc": "特急きりしま4号。昼食を持参し、駅からのタクシーは事前に手配。",
            "placeName": "霧島神宮駅",
            "linkType": "access",
            "linkId": "acc_kirishima"
          },
          {
            "id": "d6_s7",
            "timeFrom": "08:40",
            "timeTo": "09:00",
            "locFrom": "霧島神宮駅",
            "locTo": "霧島神宮",
            "category": "travel",
            "desc": "神宮までタクシー（別料金）。バス利用なら駅09:51発。",
            "placeName": "霧島神宮",
            "linkType": "access",
            "linkId": "acc_kirishima"
          },
          {
            "id": "d6_s2",
            "timeFrom": "09:00",
            "timeTo": "11:00",
            "locFrom": "霧島神宮",
            "locTo": "霧島神宮",
            "category": "sightseeing",
            "desc": "朱塗りの社殿と御神木を巡り、御朱印を拝受。限定柄は当日確認。",
            "placeName": "霧島神宮",
            "linkType": "guide",
            "linkId": "guide_kirishima"
          },
          {
            "id": "d6_s8",
            "timeFrom": "11:09",
            "timeTo": "11:24",
            "locFrom": "霧島神宮",
            "locTo": "丸尾",
            "category": "travel",
            "desc": "丸尾で下車し、周遊バス乗り場①を確認。",
            "placeName": "丸尾",
            "linkType": "access",
            "linkId": "acc_kirishima"
          },
          {
            "id": "d6_s3",
            "timeFrom": "11:25",
            "timeTo": "12:15",
            "locFrom": "丸尾",
            "locTo": "丸尾滝",
            "category": "sightseeing",
            "desc": "丸尾滝を散策し、持参した昼食をとる。12:15までに丸尾①へ。",
            "placeName": "丸尾滝",
            "linkType": "guide",
            "linkId": "guide_kirishima_area"
          },
          {
            "id": "d6_s9",
            "timeFrom": "12:30",
            "timeTo": "13:29",
            "locFrom": "丸尾①",
            "locTo": "高千穂河原",
            "category": "travel",
            "desc": "天候・道路状況が良ければえびの高原経由の周遊バスで高千穂河原へ。",
            "placeName": "高千穂河原",
            "linkType": "access",
            "linkId": "acc_kirishima_loop"
          },
          {
            "id": "d6_s4",
            "timeFrom": "13:29",
            "timeTo": "15:20",
            "locFrom": "高千穂河原",
            "locTo": "高千穂河原",
            "category": "sightseeing",
            "desc": "古宮址と鳥居、ビジターセンターを見学。通行可能な道を歩き、登頂は別日に。",
            "placeName": "高千穂河原",
            "linkType": "guide",
            "linkId": "guide_takachihogawara"
          },
          {
            "id": "d6_s10",
            "timeFrom": "15:30",
            "timeTo": "16:26",
            "locFrom": "高千穂河原",
            "locTo": "丸尾②",
            "category": "travel",
            "desc": "最終の周遊バスで丸尾②へ。乗り場③に移動。",
            "placeName": "丸尾②",
            "linkType": "access",
            "linkId": "acc_kirishima_loop"
          },
          {
            "id": "d6_s5",
            "timeFrom": "17:03",
            "timeTo": "17:31",
            "locFrom": "丸尾③",
            "locTo": "霧島神宮駅",
            "category": "travel",
            "desc": "霧島神宮駅へ。特急への乗り換えは11分。",
            "placeName": "霧島神宮駅",
            "linkType": "access",
            "linkId": "acc_kirishima"
          },
          {
            "id": "d6_s11",
            "timeFrom": "17:42",
            "timeTo": "18:45",
            "locFrom": "霧島神宮駅",
            "locTo": "鹿児島中央駅",
            "category": "travel",
            "desc": "特急きりしま13号で鹿児島中央へ。遅れたら17:55発の普通列車を確認。駅からの移動時間を含む。",
            "placeName": "鹿児島中央駅",
            "linkType": "access",
            "linkId": "acc_kirishima"
          },
          {
            "id": "d6_s6",
            "timeFrom": "19:00",
            "timeTo": "20:15",
            "locFrom": "鹿児島中央駅",
            "locTo": "鹿児島中央駅周辺",
            "category": "meal",
            "desc": "鹿児島ラーメン、または4日目に行けなかった場合は黒かつ亭へ。",
            "placeName": "鹿児島中央駅周辺",
            "linkType": "food"
          }
        ],
        "needsAttention": false,
        "transitLegs": [
          {
            "fare": 4180,
            "kind": "jr",
            "operator": "jr kirishima limited express return (¥4,180)"
          },
          {
            "fare": 1500,
            "kind": "nonJr",
            "operator": "kirishima bus day pass including the mountain loop (¥1,500)"
          },
          {
            "fare": 0,
            "kind": "nonJr",
            "operator": "early taxi to the shrine is extra. use the 09:51 bus for the budgeted route."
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
        "travelBase": 7960,
        "travelActualAdd": 0,
        "fun": 9000,
        "hotel": "アパホテル〈宮崎駅橘通〉",
        "hotelUrl": "https://www.apahotel.com/hotel/kyushu-okinawa/miyazaki/miyazakieki-tachibanadori/",
        "jrOnly": 7960,
        "totalAllLegs": 7960,
        "passCovered": false,
        "legs": [
          "JR Kyushu '36+3' Friday Black Route Car 5 Green Seat-Only (30 seats): 11:22 Kagoshima-Chuo → 15:40 Miyazaki (¥7,960)"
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
            "linkType": "access",
            "linkId": "acc_jr36p3"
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
            "desc": "おぐら本店でチキン南蛮。夜のラストオーダーは19:50。",
            "placeName": "おぐら本店 宮崎",
            "linkType": "food",
            "linkId": "food_miyazaki_nanban"
          }
        ],
        "needsAttention": false,
        "transitLegs": [
          {
            "fare": 7960,
            "kind": "jr",
            "operator": "jr kyushu '36+3' friday black route car 5 green seat-only (30 seats): 11:22 kagoshima-chuo → 15:40 miyazaki (¥7,960)"
          }
        ]
      },
      {
        "day": 8,
        "dow": "土",
        "date": "2027-02-27",
        "region": "宮崎",
        "routeJp": "Day 8：青島 → 鵜戸神宮 → 干潮の青島",
        "routeEn": "Aoshima at both tides · 09:15 high and 16:18 low",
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
        "tip": "2月27日宮崎の予測は満潮09:15（158cm）、干潮16:18（36cm）。岩棚は岸から観賞。鵜戸神宮15:27発に乗る。次便は青島17:06着。",
        "timeSlots": [
          {
            "id": "d8_s5",
            "timeFrom": "06:45",
            "timeTo": "07:10",
            "locFrom": "アパホテル〈宮崎駅橘通〉",
            "locTo": "アパホテル〈宮崎駅橘通〉",
            "category": "stay",
            "desc": "西新宿のホテル宛てに宅急便をフロントで依頼。前夜に受付時間を確認し、伝票を準備。",
            "placeName": "アパホテル〈宮崎駅橘通〉",
            "linkType": "hotel",
            "linkId": "3"
          },
          {
            "id": "d8_s1",
            "timeFrom": "07:40",
            "timeTo": "08:28",
            "locFrom": "宮崎駅",
            "locTo": "青島",
            "category": "travel",
            "desc": "宮崎駅発の海岸方面バスを利用（土曜ダイヤ）。",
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
            "desc": "満潮09:15頃の海岸を撮影し、青島神社と島内を散策。午後の干潮時と見比べる。",
            "placeName": "青島神社",
            "linkType": "guide",
            "linkId": "guide_aoshima"
          },
          {
            "id": "d8_s3",
            "timeFrom": "11:00",
            "timeTo": "11:45",
            "locFrom": "青島",
            "locTo": "青島",
            "category": "meal",
            "desc": "バス停近くで海鮮の早めの昼食かテイクアウト。",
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
            "desc": "日南方面のバスで鵜戸神宮へ。",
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
            "desc": "海食洞の本殿を参拝し、海岸の景色を楽しむ。15:15までにバス停に戻る。",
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
            "desc": "青島行きの北上便に乗り、干潮に合わせて途中下車。",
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
            "desc": "干潮予測16:18頃に姿を現す岩棚を観賞。バス停へ戻る時間を確保。",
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
            "desc": "宮崎駅へ戻る。",
            "placeName": "宮崎駅",
            "linkType": "access",
            "linkId": "acc_nichinan"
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
        ],
        "needsAttention": false,
        "transitLegs": [
          {
            "fare": 2000,
            "kind": "nonJr",
            "operator": "digital visit miyazaki bus pass via my route / klook / kkday (¥2,000 — saves ¥500 vs paper)"
          },
          {
            "fare": 2500,
            "kind": "nonJr",
            "operator": "yamato takkyubin suitcase forward: miyazaki apa → tokyo nishishinjuku apa (¥2,500, 2-day transit)"
          }
        ]
      },
      {
        "day": 9,
        "dow": "日",
        "date": "2027-02-28",
        "region": "高千穂",
        "routeJp": "Day 9：高千穂峡 → 天岩戸神社・天安河原 → 熊本",
        "routeEn": "Noon boat target · West Sanctuary and Amano Yasukawara · 16:57 bus",
        "stay": 10500,
        "travelBase": 6700,
        "travelActualAdd": 0,
        "fun": 11500,
        "hotel": "アパホテル〈熊本桜町バスターミナル南〉",
        "hotelUrl": "https://www.apahotel.com/hotel/kyushu-okinawa/kumamoto/kumamoto-nichigin/",
        "jrOnly": 0,
        "totalAllLegs": 6700,
        "passCovered": false,
        "legs": [
          "Kagura Liner Miyazaki 08:30 → Takachiho BC 10:55 (¥3,500, 36 seats w/ toilet & USB)",
          "ふれあいバス岩戸線（片道¥200、予備¥100込みで地元交通費¥500）。タクシー別途。",
          "Takachiho-go 16:57 → Kumamoto Sakuramachi BT 19:50 (¥2,700, ONLY afternoon bus)"
        ],
        "tip": "2/14 09:00日本時間（08:00シンガポール時間）に正午の貸しボートを予約。完全予約制、¥5,100。昼食持参。遅れたら高千穂神社を省略。13:54発に乗れなければタクシーを確保するか岩戸を見送り、16:57発を優先。",
        "timeSlots": [
          {
            "id": "d9_s1",
            "timeFrom": "08:30",
            "timeTo": "10:55",
            "locFrom": "宮崎駅",
            "locTo": "高千穂バスセンター",
            "category": "travel",
            "desc": "チェックアウトし、昼食を用意して宮崎駅08:30発のかぐらライナーに乗車。",
            "placeName": "高千穂バスセンター",
            "linkType": "access",
            "linkId": "acc_miyakoh"
          },
          {
            "id": "d9_s7",
            "timeFrom": "11:00",
            "timeTo": "11:35",
            "locFrom": "高千穂バスセンター",
            "locTo": "高千穂峡",
            "category": "travel",
            "desc": "貸しボート乗り場へ直行。遅れたらタクシー利用。",
            "placeName": "高千穂峡",
            "linkType": "guide",
            "linkId": "guide_takachiho"
          },
          {
            "id": "d9_s8",
            "timeFrom": "11:35",
            "timeTo": "12:00",
            "locFrom": "高千穂峡",
            "locTo": "高千穂峡",
            "category": "sightseeing",
            "desc": "先に貸しボート受付へ。時間に余裕があれば近くの展望所へ。",
            "placeName": "高千穂峡",
            "linkType": "guide",
            "linkId": "guide_takachiho"
          },
          {
            "id": "d9_s2",
            "timeFrom": "12:00",
            "timeTo": "12:30",
            "locFrom": "高千穂峡",
            "locTo": "真名井の滝",
            "category": "sightseeing",
            "desc": "正午の貸しボートで真名井の滝へ。要事前予約。",
            "placeName": "真名井の滝",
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
            "desc": "持参した昼食をとる。和（なごみ）はボート欠航時の候補。",
            "placeName": "高千穂峡",
            "linkType": "food"
          },
          {
            "id": "d9_s4",
            "timeFrom": "12:40",
            "timeTo": "13:40",
            "locFrom": "高千穂峡",
            "locTo": "高千穂バスセンター",
            "category": "sightseeing",
            "desc": "坂を上ってバスセンターへ。時間に余裕がある時のみ高千穂神社に参拝。",
            "placeName": "高千穂神社",
            "linkType": "guide"
          },
          {
            "id": "d9_s9",
            "timeFrom": "13:54",
            "timeTo": "14:09",
            "locFrom": "高千穂バスセンター",
            "locTo": "岩戸",
            "category": "travel",
            "desc": "ふれあいバス岩戸線、¥200。",
            "placeName": "岩戸",
            "linkType": "access",
            "linkId": "acc_iwato"
          },
          {
            "id": "d9_s10",
            "timeFrom": "14:10",
            "timeTo": "14:30",
            "locFrom": "岩戸",
            "locTo": "天岩戸神社 西本宮",
            "category": "sightseeing",
            "desc": "天岩戸神社西本宮を参拝し、遥拝所案内の時刻を確認。",
            "placeName": "天岩戸神社 西本宮",
            "linkType": "guide",
            "linkId": "guide_amano_iwato"
          },
          {
            "id": "d9_s11",
            "timeFrom": "14:30",
            "timeTo": "14:50",
            "locFrom": "天岩戸神社 西本宮",
            "locTo": "天岩戸神社 西本宮",
            "category": "sightseeing",
            "desc": "14:30の天岩戸遥拝所案内が目標。開始時刻は現地掲示を確認。",
            "placeName": "天岩戸神社 西本宮",
            "linkType": "guide",
            "linkId": "guide_amano_iwato"
          },
          {
            "id": "d9_s12",
            "timeFrom": "14:50",
            "timeTo": "15:45",
            "locFrom": "天岩戸神社 西本宮",
            "locTo": "天安河原",
            "category": "sightseeing",
            "desc": "川沿いを片道約10分歩き、洞窟と積み石を見学。15:55までに岩戸バス停へ。",
            "placeName": "天安河原",
            "linkType": "guide",
            "linkId": "guide_amano_iwato"
          },
          {
            "id": "d9_s13",
            "timeFrom": "16:10",
            "timeTo": "16:25",
            "locFrom": "岩戸",
            "locTo": "高千穂バスセンター",
            "category": "travel",
            "desc": "ふれあいバスで戻る（¥200）。バスセンターで16:57発を待つ。",
            "placeName": "高千穂バスセンター",
            "linkType": "access",
            "linkId": "acc_iwato"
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
            "linkType": "access",
            "linkId": "acc_takachiho_bus"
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
        ],
        "needsAttention": false,
        "transitLegs": [
          {
            "fare": 3500,
            "kind": "nonJr",
            "operator": "kagura liner miyazaki 08:30 → takachiho bc 10:55 (¥3,500, 36 seats w/ toilet & usb)"
          },
          {
            "fare": 500,
            "kind": "nonJr",
            "operator": "fureai bus to iwato (¥200 each way, ¥500 local allowance including ¥100 spare). taxis extra."
          },
          {
            "fare": 2700,
            "kind": "nonJr",
            "operator": "takachiho-go 16:57 → kumamoto sakuramachi bt 19:50 (¥2,700, only afternoon bus)"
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
        "travelBase": 3400,
        "travelActualAdd": 0,
        "fun": 3000,
        "hotel": "黒川温泉 山みず木（タイプC・予約済）",
        "hotelUrl": "https://www.489pro-x.com/ja/s/yamamizuki/",
        "jrOnly": 0,
        "totalAllLegs": 3400,
        "passCovered": false,
        "legs": [
          "Kyushu Odan Bus #3: 08:35 Kumamoto Sakuramachi BT [Stop 6] → 11:15 Kurokawa Onsen (¥3,400, book 2 mo prior Jan 1 on J-Bus)"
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
            "linkType": "access",
            "linkId": "acc_oudan_bus"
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
            "desc": "黒川温泉街と点灯前の竹灯籠を散策。予約した山みず木の送迎車に乗る。",
            "placeName": "黒川温泉",
            "linkType": "guide",
            "linkId": "guide_kurokawa"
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
            "timeTo": "20:00",
            "locFrom": "山みず木",
            "locTo": "山みず木",
            "category": "meal",
            "desc": "山みず木で季節の会席と馬刺し。夕食時刻と夜の移動手段は到着時に確認。",
            "placeName": "山みず木（黒川温泉）",
            "linkType": "food",
            "linkId": "food_yamamizuki_kaiseki"
          },
          {
            "id": "d10_s6",
            "timeFrom": "20:00",
            "timeTo": "21:30",
            "locFrom": "山みず木",
            "locTo": "黒川温泉街",
            "category": "sightseeing",
            "desc": "湯あかりは21:30まで。往復の交通手段を確保でき、夕食後に余裕があれば見学。",
            "placeName": "黒川温泉街",
            "linkType": "guide",
            "linkId": "guide_kurokawa"
          }
        ],
        "needsAttention": false,
        "bookingRef": "Booked (Type C · Half-Board)",
        "transitLegs": [
          {
            "fare": 3400,
            "kind": "nonJr",
            "operator": "kyushu odan bus #3: 08:35 kumamoto sakuramachi bt [stop 6] → 11:15 kurokawa onsen (¥3,400, book 2 mo prior jan 1 on j-bus)"
          }
        ]
      },
      {
        "day": 11,
        "dow": "火",
        "date": "2027-03-02",
        "region": "熊本",
        "routeJp": "Day 11：黒川温泉 → 草千里・阿蘇火山博物館 → 熊本",
        "routeEn": "Kusasenri and the caldera · Check live crater access",
        "stay": 10000,
        "travelBase": 5950,
        "travelActualAdd": 0,
        "fun": 7500,
        "hotel": "アパホテル〈熊本桜町バスターミナル南〉",
        "hotelUrl": "https://www.apahotel.com/hotel/kyushu-okinawa/kumamoto/kumamoto-nichigin/",
        "jrOnly": 1150,
        "totalAllLegs": 5950,
        "passCovered": false,
        "legs": [
          "Kyushu Odan Bus #2: 10:45 Kurokawa → 11:33 Aso Stn (¥1,600, book 2 mo prior Jan 2 on J-Bus)",
          "Sanko Aso Tozan Line RT (¥2,000, non-reserved)",
          "JR Hohi Line / Bus Aso → Kumamoto (¥2,350)"
        ],
        "tip": "2026年12月時点で警戒レベル2。3/2朝に最新の規制を確認。火口見学は規制解除時のみ。11:50のバスが満員なら次便は12:45。",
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
            "linkType": "access",
            "linkId": "acc_oudan_bus"
          },
          {
            "id": "d11_s7",
            "timeFrom": "11:50",
            "timeTo": "12:16",
            "locFrom": "阿蘇駅前",
            "locTo": "草千里",
            "category": "travel",
            "desc": "到着後すぐに登山バスの列へ。草千里阿蘇火山博物館前で下車。",
            "placeName": "草千里",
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
            "desc": "ニュー草千里の草千里食堂であか牛丼。",
            "placeName": "ニュー草千里 草千里食堂",
            "linkType": "food",
            "linkId": "food_aso_akaushi"
          },
          {
            "id": "d11_s4",
            "timeFrom": "13:10",
            "timeTo": "15:30",
            "locFrom": "草千里",
            "locTo": "阿蘇火山博物館",
            "category": "sightseeing",
            "desc": "草千里散策と火山博物館。火口方面は規制を確認し、15:30までにバス停へ戻る。",
            "placeName": "草千里・阿蘇火山博物館",
            "linkType": "guide",
            "linkId": "guide_aso"
          },
          {
            "id": "d11_s8",
            "timeFrom": "15:45",
            "timeTo": "16:13",
            "locFrom": "草千里",
            "locTo": "阿蘇駅前",
            "category": "travel",
            "desc": "登山バスで阿蘇駅へ戻る。",
            "placeName": "阿蘇駅前",
            "linkType": "access",
            "linkId": "acc_aso_bus"
          },
          {
            "id": "d11_s5",
            "timeFrom": "16:30",
            "timeTo": "18:30",
            "locFrom": "阿蘇駅",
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
        ],
        "needsAttention": false,
        "transitLegs": [
          {
            "fare": 1600,
            "kind": "nonJr",
            "operator": "kyushu odan bus #2: 10:45 kurokawa → 11:33 aso stn (¥1,600, book 2 mo prior jan 2 on j-bus)"
          },
          {
            "fare": 2000,
            "kind": "nonJr",
            "operator": "sanko aso tozan line rt (¥2,000, non-reserved)"
          },
          {
            "fare": 2350,
            "kind": "mixed",
            "operator": "jr hohi line / bus aso → kumamoto (¥2,350)",
            "jrFare": 1150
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
        "travelBase": 20180,
        "travelActualAdd": 0,
        "fun": 7000,
        "hotel": "アパホテル＆リゾート〈西新宿五丁目駅タワー〉",
        "hotelUrl": "https://www.apahotel.com/resort/nishishinjuku-gochome-ekimae-tower/",
        "jrOnly": 760,
        "totalAllLegs": 5180,
        "passCovered": false,
        "legs": [
          "JR Hohi Line Kumamoto → Tateno (¥760)",
          "Minamiaso Railway Tateno → Takamori (¥550, post-Oct 2026 fare)",
          "Takamori Stn ↔ Kamishikimi Shrine Taxi RT (¥2,000; 14:08 Town Bus loops via Kyukamura)",
          "Sanko Takamori-go Bus 15:00 Takamori Stn → 16:03 KMJ Airport (¥1,160, non-reserved, LAST of 3/day)",
          "ANA Super Value KMJ ~20:25 → HND ~22:00 (¥15,000, 20kg bag)",
          "Keikyu + Toei Oedo HND → Nishishinjuku-gochome (¥710; last weekday train 23:29 JST → 00:38)"
        ],
        "tip": "15:00発のたかもり号に乗るため14:30までに高森駅へ。空港16:03着、¥1,160。18:16発たかちほ号の空港までの区間は予約不可、空席時のみ。",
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
            "linkType": "access",
            "linkId": "acc_minamiaso"
          },
          {
            "id": "d12_s2",
            "timeFrom": "10:45",
            "timeTo": "12:15",
            "locFrom": "高森駅",
            "locTo": "上色見熊野座神社",
            "category": "sightseeing",
            "desc": "タクシーで上色見熊野座神社へ。灯籠の参道と穿戸岩を散策。帰りの車を予約。田楽を見送れば滞在延長可。",
            "placeName": "上色見熊野座神社",
            "linkType": "guide",
            "linkId": "guide_kamishikimi"
          },
          {
            "id": "d12_s3",
            "timeFrom": "12:30",
            "timeTo": "14:00",
            "locFrom": "高森",
            "locTo": "高森",
            "category": "meal",
            "desc": "早めに入店でき帰路を確保した時のみ高森田楽の里へ。遅れたら高森駅近くで昼食。",
            "placeName": "高森田楽の里",
            "linkType": "food",
            "linkId": "food_takamori_dengaku"
          },
          {
            "id": "d12_s7",
            "timeFrom": "14:00",
            "timeTo": "14:30",
            "locFrom": "高森",
            "locTo": "高森駅",
            "category": "travel",
            "desc": "14:30までに駅に戻り、荷物を回収。観光案内所で御朱印を確認し、空港行きの列へ。",
            "placeName": "高森駅",
            "linkType": "guide",
            "linkId": "guide_takamori"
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
            "linkType": "access",
            "linkId": "acc_takamori_bus"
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
            "linkType": "access",
            "linkId": "acc_ana_kmj"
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
        ],
        "needsAttention": false,
        "transitLegs": [
          {
            "fare": 760,
            "kind": "jr",
            "operator": "jr hohi line kumamoto → tateno (¥760)"
          },
          {
            "fare": 550,
            "kind": "nonJr",
            "operator": "minamiaso railway tateno → takamori (¥550, post-oct 2026 fare)"
          },
          {
            "fare": 2000,
            "kind": "nonJr",
            "operator": "takamori stn ↔ kamishikimi shrine taxi rt (¥2,000; 14:08 town bus loops via kyukamura)"
          },
          {
            "fare": 1160,
            "kind": "nonJr",
            "operator": "sanko takamori-go bus 15:00 takamori stn → 16:03 kmj airport (¥1,160, non-reserved, last of 3/day)"
          },
          {
            "fare": 15000,
            "kind": "air",
            "operator": "ana super value kmj ~20:25 → hnd ~22:00 (¥15,000, 20kg bag)"
          },
          {
            "fare": 710,
            "kind": "nonJr",
            "operator": "keikyu + toei oedo hnd → nishishinjuku-gochome (¥710; last weekday train 23:29 jst → 00:38)"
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
        ],
        "needsAttention": false,
        "transitLegs": [
          {
            "fare": 1200,
            "kind": "mixed",
            "operator": "tokyo metro / toei / jr local transit (¥1,200)",
            "jrFare": 600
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
        ],
        "needsAttention": false,
        "transitLegs": [
          {
            "fare": 10350,
            "kind": "mixed",
            "operator": "jr tokaido / kodama tokyo ↔ shin-fuji / fujikawa rt (¥10,350)",
            "jrFare": 5540
          },
          {
            "fare": 1200,
            "kind": "nonJr",
            "operator": "local fujikawa bus/taxi (¥1,200)"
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
        ],
        "needsAttention": false,
        "transitLegs": [
          {
            "fare": 1200,
            "kind": "mixed",
            "operator": "tokyo metro / jr local transit (¥1,200)",
            "jrFare": 600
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
        "tip": "鉄道は都度購入で計算。JR九州レールパスを利用しても「36ぷらす3」は別途グリーン料金等が必要です。娯楽費に国際観光旅客税3,000円を含みます。総額の目安は508,940円（1シンガポールドル＝124.66円でS$4,082.62）。",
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
        ],
        "needsAttention": false,
        "transitLegs": [
          {
            "fare": 2210,
            "kind": "nonJr",
            "operator": "toei oedo + keisei access express → narita airport (¥2,210)"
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
    "stayBookingRefs": {
      "2027-03-01|黒川温泉 山みず木（タイプc・予約済）": "Booked (Type C · Half-Board)"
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
        "note": "ボート欠航時の候補。昼11:00〜14:30。岩戸行き13:54発を優先。",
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
        "dish": "囲炉裏で焼く高森田楽",
        "place": "高森田楽の里",
        "url": "https://www.dengakunosato.com/eigyouannai.html",
        "tabelogScore": "★3.49",
        "tabelogUrl": "https://tabelog.com/kumamoto/A4302/A430202/43000684/",
        "transitLevel": "bus",
        "transitText": "🟡 高森駅への帰りの車を手配",
        "sourceTag": "九州・2026年12月確認",
        "note": "3/3は冬季営業。早めに入店でき、14:30までに駅へ戻る手段がある場合のみ。追加タクシー代に注意。",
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
        "day": "鉄道",
        "place": "京成アクセス特急（成田空港 ↔ 都内）",
        "url": "https://www.keisei.co.jp/",
        "note": "成田空港第1ターミナルから水道橋・西新宿方面へ最安直通（約¥1,410）。"
      },
      {
        "id": "acc_ana_fuk",
        "area": "福岡",
        "day": "D2",
        "place": "ANA NH273 羽田第2ターミナル → 福岡",
        "url": "https://www.ana.co.jp/guide/plan/airinfo/dom-timetable/pdf/timetable_all_20270201_20270327.pdf#page=3",
        "note": "2月21日19:35発、21:40着。予約済み。時刻表3ページ参照。手荷物受取後、地下鉄で博多へ。"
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
        "id": "acc_kamado",
        "area": "福岡",
        "day": "D4",
        "place": "まほろば号 竈門神社",
        "url": "https://www.city.dazaifu.lg.jp/site/communitybus/46670.html",
        "note": "2/23は祝日ダイヤ。太宰府駅10:52 → 11:00。帰りは12:10または12:40。"
      },
      {
        "id": "acc_kagoshima_kotsu",
        "area": "鹿児島",
        "day": "D5",
        "place": "桜島フェリー・アイランドビュー",
        "url": "https://www.kotsu-city-kagoshima.jp/wp/wp-content/uploads/2026/10/19b0ccb7636fddf90a1cda2a24229445.pdf",
        "note": "フェリーで約15分。周遊バスで湯之平展望所へ。港へ戻り、フェリーで鹿児島市内へ。"
      },
      {
        "id": "acc_kirishima",
        "area": "鹿児島",
        "day": "D6",
        "place": "霧島神宮・丸尾 路線バス",
        "url": "https://www.city-kirishima.jp/kikaku/kurashi/kotsukikan/bus/documents/20261001citybus.pdf#page=2",
        "note": "早朝便利用時のタクシーは別料金。バス利用なら霧島神宮駅09:51 → 神宮10:04。神宮11:09 → 丸尾11:24。丸尾③17:03 → 駅17:31。"
      },
      {
        "id": "acc_kirishima_loop",
        "area": "鹿児島",
        "day": "D6",
        "place": "霧島連山周遊バス",
        "url": "https://www.city-kirishima.jp/kirikan/kanko/bus/renzan.html",
        "note": "丸尾①12:30 → 高千穂河原13:29。帰りは最終15:30 → 丸尾②16:26。積雪・運休情報を確認。"
      },
      {
        "id": "acc_kirishima_pass",
        "area": "鹿児島",
        "day": "D6",
        "place": "霧島のったりおりたりマイプラン・¥1,500",
        "url": "https://www.city-kirishima.jp/kirikan/kanko/leisure/busitinitijyousyaken.html",
        "note": "駅の販売所は10時開店。事前にデジタル乗車券を購入。"
      },
      {
        "id": "acc_jr36p3",
        "area": "宮崎",
        "day": "D&S列車",
        "place": "JR九州「36ぷらす3」金曜・黒の路",
        "url": "https://www.jrkyushu-36plus3.jp/api/uploads/26120201.pdf",
        "note": "鹿児島中央11:22発→大隅大川原→宮崎15:40着。5号車グリーン席（30席・約¥7,960）。12/16 11:00運行確認・1/19事前申込・1/26 10:00一般発売。"
      },
      {
        "id": "acc_jr_pass",
        "area": "九州",
        "day": "参考",
        "place": "JR九州レールパス公式案内",
        "url": "https://www.jrkyushu.co.jp/english/railpass/railpass.html",
        "note": "乗車券は都度購入。試算では「36ぷらす3」（鹿児島中央→宮崎）の7,960円全額をJR利用分として計上しています。パスとの比較時はグリーン料金等の追加費用を考慮してください。"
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
        "id": "acc_nichinan",
        "area": "宮崎",
        "day": "D8",
        "place": "日南海岸 土曜ダイヤ",
        "url": "https://www.miyakoh.co.jp/rosen/0_jikoku/2-09_20261001.pdf#page=2",
        "note": "2ページ。宮崎駅07:40 → 青島08:28、青島12:03 → 鵜戸神宮12:37、鵜戸神宮15:27 → 青島16:01、青島17:06 → 宮崎駅18:00。"
      },
      {
        "id": "acc_iwato",
        "area": "高千穂",
        "day": "D9",
        "place": "ふれあいバス 岩戸線",
        "url": "https://www.takachiho-kanko.info/datas/files/2026/10/29/8aa29bf624796a031aa7954dfa84c3c3454aa0d1.pdf",
        "note": "日曜運行、片道¥200。高千穂BC13:54 → 岩戸14:09、岩戸16:10 → 高千穂BC16:25。16:57の便まで32分。"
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
        "note": "2ヶ月前より発車オーライネットで予約（1/1・1/2発売）。Day 10 08:35→11:15（¥3,400）、Day 11 10:45→11:33（¥1,600）。"
      },
      {
        "id": "acc_aso_bus",
        "area": "熊本",
        "day": "D11",
        "place": "阿蘇駅前 ↔ 草千里 阿蘇登山線",
        "url": "https://www.sankobus.jp/bus/asosen/jikoku/",
        "note": "先着順。阿蘇駅前11:50 → 草千里12:16、帰り15:45 → 16:13。片道¥1,000。直前に運行状況を確認。"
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
        "day": "D12",
        "place": "たかもり号 阿蘇くまもと空港行き",
        "url": "https://www.sankobus.jp/bus/takamori/jikoku/",
        "note": "15:00発のたかもり号に乗るため14:30までに高森駅へ。空港16:03着、¥1,160。18:16発たかちほ号の空港までの区間は予約不可、空席時のみ。"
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
        "day": "D3",
        "location": "宮地嶽神社「光の道」夕陽のまつり",
        "url": "https://miyajidake.shop-pro.jp/?pid=194260351",
        "note": "2027年2月19〜28日。初穂料¥6,000。当日受付09:30〜16:00、16:15までに集合、16:30祭典。2/22日没は18:09頃。"
      },
      {
        "id": "guide_dazaifu",
        "area": "福岡",
        "day": "D4",
        "location": "太宰府天満宮・梅の季節",
        "url": "https://www.dazaifutenmangu.or.jp/faq",
        "note": "梅は約6,000本。見頃は天候次第。2/23は祝日のため早めに参拝。"
      },
      {
        "id": "guide_kamado",
        "area": "福岡",
        "day": "D4",
        "location": "宝満宮 竈門神社",
        "url": "https://kamadojinja.or.jp/access/",
        "note": "太宰府駅から約10分。交通案内でまほろば号の祝日ダイヤを確認。"
      },
      {
        "id": "guide_senganen",
        "area": "鹿児島",
        "day": "D5",
        "location": "仙巌園・桜島と菜の花",
        "url": "https://www.senganen.jp/events/nanohana-2026/",
        "note": "菜の花展示は2027年1月18日〜2月28日。2/24は御殿と錦江湾の眺望も楽しむ。"
      },
      {
        "id": "guide_kirishima",
        "area": "鹿児島",
        "day": "D6",
        "location": "霧島神宮・社殿と御神木",
        "url": "https://kirishimajingu.or.jp/precincts/",
        "note": "見開き御朱印の授与は現地確認。丸尾行き11:09発に間に合うよう参拝。"
      },
      {
        "id": "guide_kirishima_area",
        "area": "鹿児島",
        "day": "D6",
        "location": "霧島・丸尾滝",
        "url": "https://kirishimakankou.com/",
        "note": "丸尾から滝まで片道徒歩約7分。12:30発の周遊バスは丸尾①から。"
      },
      {
        "id": "guide_takachihogawara",
        "area": "鹿児島",
        "day": "D6",
        "location": "高千穂河原・古宮址",
        "url": "https://takachiho-visitorcenter.org/about/",
        "note": "古宮址と鳥居を見学。散策前にビジターセンターで通行規制を確認。"
      },
      {
        "id": "guide_aoshima",
        "area": "宮崎",
        "day": "D8",
        "location": "青島神社・冬季の授与時間",
        "url": "https://aoshima-jinja.jp/news/sample-news2/",
        "note": "通常の冬季の御朱印授与は08:30〜17:00。直前に最新の案内を確認。"
      },
      {
        "id": "guide_aoshima_tides",
        "area": "宮崎",
        "day": "D8",
        "location": "青島・鬼の洗濯板と潮位表",
        "url": "https://www.data.jma.go.jp/kaiyou/db/tide/suisan/suisan.php?LV=DL&S_HILO=on&de=07&ds=21&me=03&ms=02&stn=MG&ye=2027&ys=2027",
        "note": "気象庁・宮崎の2027年2月27日予測。満潮09:15（158cm）、干潮16:18（36cm）。現地の波と水位に注意。"
      },
      {
        "id": "guide_udo",
        "area": "宮崎",
        "day": "D8",
        "location": "鵜戸神宮・海食洞の本殿",
        "url": "https://www.udojingu.or.jp/access/",
        "note": "バス停から片道10分以上と階段移動の時間を確保。うさぎの切り絵御朱印は当日の授与状況を確認。"
      },
      {
        "id": "guide_takachiho",
        "area": "高千穂",
        "day": "D9",
        "location": "高千穂峡・2月貸しボート営業カレンダー",
        "url": "https://takachiho-kanko.info/boat/detail.php?month=02&year=2027",
        "note": "2/28は完全予約制。1艇¥5,100。2/14日本時間09:00に準備リストの予約サイトで正午枠を狙う。"
      },
      {
        "id": "guide_amano_iwato",
        "area": "高千穂",
        "day": "D9",
        "location": "天岩戸神社西本宮・天安河原",
        "url": "https://www.takachiho-kanko.info/sightseeing/6/",
        "note": "14:30の遥拝所案内を現地で確認。天安河原は別の洞窟で西本宮から徒歩片道約10分。15:55までに岩戸へ。"
      },
      {
        "id": "guide_yamamizuki",
        "area": "黒川温泉",
        "day": "D10",
        "location": "山みず木・送迎案内",
        "url": "https://yamamizuki.com/access/",
        "note": "送迎は事前予約。湯あかり見学は夜間の往復手段を別途確認。"
      },
      {
        "id": "guide_kurokawa",
        "area": "黒川温泉",
        "day": "D10",
        "location": "黒川温泉 湯あかり・点灯マップ",
        "url": "https://www.kurokawaonsen.or.jp/event/yuakari/",
        "note": "2026年12月19日〜2027年3月31日、17:00〜21:30。夕食後は帰路を確保できた時のみ。"
      },
      {
        "id": "guide_aso",
        "area": "熊本",
        "day": "D11",
        "location": "阿蘇中岳・火口規制情報",
        "url": "https://www.aso-volcano.jp/",
        "note": "3/2朝にガス・立入規制の状況を確認。草千里と火山博物館を中心に。"
      },
      {
        "id": "guide_kamishikimi",
        "area": "熊本",
        "day": "D12",
        "location": "上色見熊野座神社",
        "url": "https://www.town.kumamoto-takamori.lg.jp/site/kanko/1951.html",
        "note": "石灯籠が並ぶ参道から本殿、穿戸岩へ。御朱印は高森の観光案内所で確認。"
      },
      {
        "id": "guide_takamori",
        "area": "熊本",
        "day": "D12",
        "location": "高森駅観光案内所",
        "url": "https://asotakamori-kanko.com/about/",
        "note": "手荷物預かり・タクシー・御朱印はこちらで確認。空港バスのため14:30までに駅へ。"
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
        "title": "2月22日 宮地嶽神社「光の道」特別観覧席（¥6,000）",
        "sub": "参列日を確認。当日9:30〜16:00に現地受付。16:15までに控え室へ戻り、16:30の祭典に参列。",
        "url": "https://miyajidake.shop-pro.jp/?pid=194260351"
      },
      {
        "id": "prep_hotels",
        "title": "アパホテル7滞在分の予約内容を照合",
        "sub": "予約済みの宿は維持。2/21博多、3/3西新宿は遅い到着になるため、チェックイン時刻を確認。",
        "url": "https://www.apahotel.com/hotel/kyushu-okinawa/miyazaki/miyazakieki-tachibanadori/"
      },
      {
        "id": "prep_nh273",
        "title": "2月21日 ANA NH273 予約済み",
        "sub": "羽田第2ターミナル19:35 → 福岡21:40。仮計上の¥12,500は購入額を確認後に更新。",
        "url": "https://www.ana.co.jp/guide/plan/airinfo/dom-timetable/pdf/timetable_all_20270201_20270327.pdf#page=3"
      },
      {
        "id": "prep_flights",
        "title": "3月3日 熊本 → 羽田の便を確認",
        "sub": "復路の便と西新宿までの乗り継ぎを確認。航空運賃は¥15,000で仮計上。",
        "url": "https://www.ana.co.jp/en/jp/"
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
        "title": "2027/1/19(事前申込)・1/26(一般) 10:00 JST：「36ぷらす3」5号車グリーン席（約¥7,960）",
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
        "id": "prep_kirishima",
        "title": "2月25日 霧島の乗車券と山の状況を確認",
        "sub": "デジタル1日券を事前購入。タクシーを手配するか09:51発のバスを利用。当朝に火山情報・積雪・運行状況を確認。",
        "url": "https://www.data.jma.go.jp/vois/data/report/activity_info/551"
      },
      {
        "id": "prep_takachiho_boat",
        "title": "2/14 09:00日本時間（08:00シンガポール時間）に2/28正午のボートを予約（¥5,100）",
        "sub": "完全予約制。3Dセキュアで15分以内に決済。遅い時間枠では13:54発の岩戸行きに間に合わないため注意。6日前から取消料あり。",
        "url": "https://eipro.jp/takachiho1/terms/view/toppage"
      },
      {
        "id": "prep_yamamizuki",
        "title": "山みず木（予約済み）送迎と夜の交通を確認",
        "sub": "3/1の11:15着に合わせた迎えと、3/2の10:45発に間に合う送りを予約。夕食後の湯あかりへの往復も別途確認。",
        "url": "https://yamamizuki.com/access/"
      },
      {
        "id": "prep_takkyubin",
        "title": "2月26〜27日 朝のバス前に荷物を発送",
        "sub": "2/26に両ホテルの発送・受取を確認して伝票を記入。2/27朝の出発前に預け、早朝不可なら前夜に依頼。3/3までの必需品は手元に。",
        "url": "https://www.apahotel.com/resort/nishishinjuku-gochome-ekimae-tower/"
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
  "updatedAt": "2026-12-17T19:07:44.828Z",
  "_activeLangHint": "en",
  "createdAt": "2026-12-11T02:15:00.000Z"
};
};
