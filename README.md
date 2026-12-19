# Japan Trip Planner · v5.1.0

Plan a Japan trip in English or Japanese, with an itinerary, offline map, hotel nights, rail comparisons and a shared budget.

[Open the web app](https://weicheng-x.github.io/Japan-Trip-Planner/) · [Download the portable Windows app, single-file HTML or example trips](https://github.com/weicheng-x/Japan-Trip-Planner/releases/latest)

## What changed in 5.1

- Check the group cost of a stay against the budget and the exported workbook. The rate editor keeps the original quote.
- Select a bar in **Budget** for the day's costs, or choose a category to compare days. Narrow screens scroll the chart independently.
- **Split** keeps the day's hotel and cost visible with the map. Wider screens put more tools in the top bar. Seasonal effects stay on the cover.
- Shopping and dining edits keep keyboard focus. **Sort by time** supports Undo. Older cached exchange rates show their date.

## Plan your first day

1. Explore the sample or choose **New**. Enter up to 60 days. Dates and destinations can stay open. Arrange stops, adjust their durations and use **Revisit** for a return stay. Check the dates in the preview. Hotel suggestions and estimates are optional.
2. Select a date, then **Add plan**. Enter an activity, start and end. Add a destination, a saved guide, a restaurant, or a link under **Venue and links**. **Add & continue** opens the next entry. You can also fill a gap between plans.
3. To enter several activities, choose **Paste several**. Review the rows and any overlaps before adding them. Undo removes the whole batch. These two lines work as a starting point.

   ```text
   09:00–10:30 Visit the shrine
   11:00–12:00 Walk to the gorge
   ```

   For spreadsheet rows, copy columns in the order **start, end, activity, category, from, to, map search name**. The last four columns are optional. Use tab separators and leave out the header.
4. **Edit day** changes the area, route, notes, accommodation and costs. **Fares** accepts JR, other ground transport, mixed fares with a JR share, and flights. Only ground fares enter the rail comparison.
5. Use **All days** to review the trip or **Edit list** for multi-day changes. Dragging activities changes their order and keeps the original times. Changing a start time restores chronological insertion. **Copy to days** previews repeating a stay or selected journeys and protects booked nights.

### Follow the route

Open **Overview** for the trip or choose **Split** or **Map** on a day. Drag to pan. Expand the map for more space. A small marker with a count groups nearby places. Select it to zoom in, or open the list under the map to choose an individual place. Select a place to see the activities and dates that use it.

The route connects recognized locations in itinerary order. It is a planning sketch. The lines do not follow roads or railway tracks. Locations can represent a town, district, station or landmark. For a precise pin in Japan, enter latitude and longitude, such as `32.701, 131.301`, or a map URL containing the destination coordinates. A shortened link or a map camera position alone cannot provide a pin offline. **Plans without a pin** lets you add missing locations.

The map runs locally without a tile service, sign-up, API key or third-party logo overlay. A text credit below the map links to the boundary data. Google Maps links open separately. External pages and live exchange rates need internet access. Planning, manual FX rates, saved trips and file exports work offline once the app is available.

### Check what the trip costs

- **Stays** groups consecutive nights at one hotel and keeps return visits separate. A day can end in a different city. When the hotel name identifies one area in the offline place list, the stay uses that area. Otherwise it uses the day area.
- **Booking note** is optional. Save a confirmation number or reminder for one stay. The note icon means you entered text. The planner cannot verify a reservation.
- **Nightly rates** let you split ¥10,000 across three nights as ¥3,333, ¥3,333 and ¥3,334. In per-person mode, choose whether to share the room. With separate rooms, enter the total for one person. Stays and Budget show the cost for everyone.
- **Budget** shows category shares, daily spending, the ledger, your spending limit and trip-wide costs. Enter amounts in whole yen. Trip settings includes the currency and rate.
- **Rail passes** compares individual tickets and eligible passes. Check the operator, line, dates and JR portion for uncertain services. A preview changes the budget only when applied. Prices, coverage and sample schedules are estimates. Verify them with the operator before booking.
- **More** lists the tools that do not fit in the top bar, including local transport and guides. A plan can link to an existing entry. Official sites and Tabelog reviews have separate links. Use the checklist on Overview for reservations and other preparation.

## Where your trips live

The app keeps a working copy on this device. **Save** creates a named snapshot or updates one you choose. **Share / Export** writes a portable file. The web app, a downloaded HTML file and the Windows app can have separate storage. Use a trip file or backup to move between them. Keep a backup before clearing browser storage, changing devices or replacing your offline file.

| Item | Storage and purpose |
| --- | --- |
| Eight built-in itineraries | Recreated from the bilingual catalogs in `src/data/` when opened. |
| Two February 2027 examples | Added to saved trips on first use. Untouched examples refresh on upgrade. Saving or importing over an example makes it a personal copy. Deleted examples stay deleted. The [Kyushu](itineraries/Kyushu_Unique_16d_Feb2027.jptrip.json) and [Winter Sakura](itineraries/Winter_Sakura_16d_Feb2027.jptrip.json) files are available separately. |
| Working copy and named trips | Browser local storage uses `jpTripPlanner_v6_state` and `jpTripPlanner_v6_presets`. Electron also keeps `jp-trip-planner-state.json` in its user data directory. Opening the app normalizes valid saved trips and records the current app version. |
| One trip | A `.jptrip.json` file uses the `jp-trip-planner-preset-v3` format. The app, local state and portable file have separate version numbers. |
| Full backup | A JSON backup includes the working copy and all saved trips. Restoring it replaces local planner data after confirmation. |
| Excel, CSV and print | Use the eight-sheet workbook for analysis. PDF or print produces a separate itinerary with timed activities, stays, costs, checklists and references. In a browser, choose Save as PDF in the print dialog. |

Check notes, links and booking references before sharing an export. There is no account or cloud sync.

## Development

Use Node.js 24 and npm. The app uses plain JavaScript, CSS and SVG. Electron and its builder are development dependencies. `src/index.html` defines the stylesheet and script order for all targets.

```sh
npm ci
npm run check
npm test
npm run test:ui
npm start
npm run smoke
```

The UI suite uses an isolated, offline Electron profile. It creates a blank trip and enters the 16-day Kyushu schedule and fares through the planner controls. It also covers day navigation, shared costs, map interaction, editing, Undo and a 60-day trip. The layout tests cover the 22-day sample in both languages at 320, 390 and 1440 CSS pixels.

```sh
node scripts/export-feb2027-files.js
npm run build:html
npm run build:pages
npm run build:win
```

- `dist-web/JP_Trip_Planner.html` embeds the offline app. `dist-pages/` contains the web deployment. On Windows, `dist/` contains the portable executable and unpacked build. Run `npm run build:icon` after changing `src/assets/mark.svg`.
- Pushes to `main` run [Pages](.github/workflows/pages.yml). A matching version tag such as `v5.1.0` runs the [Windows release](.github/workflows/release.yml) with the HTML, Windows executable and both itinerary/workbook pairs.

## Map data and credits

The offline SVG is an adaptation of the Japanese Ministry of Land, Infrastructure, Transport and Tourism’s [National Land Numerical Information, administrative areas](https://nlftp.mlit.go.jp/ksj/gml/datalist/KsjTmplt-N03-v3_0.html) (2021 edition). The [geometry builder](scripts/build-japan-geo.js) projects and simplifies [SmartNews Japan Topography](https://github.com/smartnews-smri/japan-topography) boundaries for 47 prefectures and 1,747 municipalities, with [municipal names](https://github.com/piuccio/open-data-jp-municipalities) and additional tourist areas. See the [MLIT usage terms](https://nlftp.mlit.go.jp/ksj/other/agreement.html).

The [offline location list](src/data/map-landmarks.js) uses approximate points. Reference locations include the following.

- [Airports in Japan](https://en.wikipedia.org/wiki/List_of_airports_in_Japan)
- Tokyo and Shizuoka — [Tokyo Station](https://en.wikipedia.org/wiki/Tokyo_Station), [Ueno](https://en.wikipedia.org/wiki/Ueno_Station), [Shinjuku](https://en.wikipedia.org/wiki/Shinjuku_Station), [Shinagawa](https://en.wikipedia.org/wiki/Shinagawa_Station), [Shinjuku Gyoen](https://en.wikipedia.org/wiki/Shinjuku_Gyo-en), [Sakura Jingu](https://www.navitime.co.jp/poi?spot=00011-030303218), [Meiji Jingu](https://en.wikipedia.org/wiki/Meiji_Shrine), [Nezu Shrine](https://en.wikipedia.org/wiki/Nezu_Shrine), [Hama-rikyu](https://en.wikipedia.org/wiki/Hama-riky%C5%AB_Gardens), [Rikugien](https://en.wikipedia.org/wiki/Rikugi-en_Gardens), [Shizuoka Station](https://en.wikipedia.org/wiki/Shizuoka_Station), [Fujikawa](https://zh.wikipedia.org/wiki/%E5%AF%8C%E5%A3%AB%E5%B7%9D%E8%BB%8A%E7%AB%99), [EXPASA](https://www.navitime.co.jp/poi?spot=02007-00000000239), [Shin-Fuji](https://en.wikipedia.org/wiki/Shin-Fuji_Station_%28Shizuoka%29), [Shimizu Ward](https://en.wikipedia.org/wiki/Shimizu-ku) and [Miho no Matsubara](https://en.wikipedia.org/wiki/Miho_no_Matsubara).
- Kyushu transport — [Hakata](https://es.wikipedia.org/wiki/Estaci%C3%B3n_de_Hakata), [Kumamoto](https://en.wikipedia.org/wiki/Kumamoto_Station), [Sakuramachi](https://www.navitime.co.jp/poi?spot=01394-KMJ0187), [Kagoshima-Chuo](https://en.wikipedia.org/wiki/Kagoshima-Ch%C5%AB%C5%8D_Station), [Miyazaki](https://en.wikipedia.org/wiki/Miyazaki_Station), [Kirishima-Jingu](https://www.wikidata.org/wiki/Q6415333), [Aso](https://en.wikipedia.org/wiki/Aso_Station_%28Kumamoto%29) and [Takamori](https://en.wikipedia.org/wiki/Takamori_Station).
- Kyushu places — [Miyajidake](https://en.wikipedia.org/wiki/Miyajidake_Shrine), [Dazaifu](https://en.wikipedia.org/wiki/Dazaifu_Tenmang%C5%AB), [Kamado](https://en.wikipedia.org/wiki/Kamado_Shrine), [Sengan-en](https://en.wikipedia.org/wiki/Sengan-en), [Sakurajima](https://gbank.gsj.jp/volcano/Quat_Vol/volcano_data/K20.html), [Yunohira](https://commons.wikimedia.org/wiki/Category%3AYunohira_Observatory), [Kirishima Jingu](https://en.wikipedia.org/wiki/Kirishima_Shrine), [Maruo Falls](https://seasons.gizumo.net/reading/nature-maruo-falls/), [Takachiho-gawara](https://www.wikidata.org/wiki/Q10566710), [Aoshima](https://en.wikipedia.org/wiki/Aoshima_Shrine), [Udo Jingu](https://en.wikipedia.org/wiki/Udo_Jing%C5%AB), [Amano Iwato](https://en.wikipedia.org/wiki/Amanoiwato_Shrine), [Kusasenri](https://en.wikipedia.org/wiki/Aso_Volcano_Museum) and [Kamishikimi](https://en.wikipedia.org/wiki/Kamishikimi_Kumanoimasu_Shrine).

Additional point references include [Senso-ji](https://en.wikipedia.org/wiki/Sens%C5%8D-ji), [Ueno Park](https://en.wikipedia.org/wiki/Ueno_Park), [Toyosu](https://en.wikipedia.org/wiki/Toyosu_Market), [Omoide Yokocho · GeoNames](https://www.geonames.org/12022150/shinjuku-omoide-yokocho.html), [Oishi Park](https://mapfan.com/spots/SC34A%2CJ%2CQME), [Atami Ginza](https://travelscale.jp/spot/atami-ginza-shotengai/), [Kiyomizu-dera](https://en.wikipedia.org/wiki/Kiyomizu-dera), [Kitano Tenmangu](https://en.wikipedia.org/wiki/Kitano_Tenmang%C5%AB), [Fushimi Inari](https://en.wikipedia.org/wiki/Fushimi_Inari-taisha), [Yudofu Sagano](https://www.navitime.co.jp/poi?spot=02301-1700233), [Shiroyama](https://www.japanpass.com/en/explore/gifu/shirakawa-go/shiroyama-viewpoint/), [Shinhotaka Onsen](https://mapfan.com/spots/SCH%2CJ%2CSC4) and [Nishihotakaguchi](https://commons.wikimedia.org/wiki/File%3A071123_Hotaka_Mountains_view_from_Nishihotaka-guchi_Station_Shinhotaka_Ropeway_Japan01s.jpg).

The planner code is available under the [MIT License](LICENSE).
