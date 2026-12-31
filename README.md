![Jarvis: know when to leave](share.png)

# Jarvis

A driving assistant for the iPhone Home Screen, made for UK roads. It tells you when to leave, shows the road ahead, guides you turn by turn and keeps a log of your drives. The places in the picture are invented.

## What it does
- **Now:** how long the drive is, when to go, and what is in the way.
- **Map:** search, fuel prices, traffic, rain and aircraft.
- **Drive:** full screen directions, with junctions drawn from their real shape, speed limits, and your own car on the road.
- **Car:** fill-ups, mileage, parking, MOT, tax and insurance dates. It is not connected to the car, so fuel left is an estimate.
- **Log:** every drive, with a replay, badges and road bingo.
- **Jarvis:** ask by voice or by typing. Answers come from an AI and can be wrong.

## How it is made
One web page on GitHub Pages, and a small private server (a Cloudflare Worker) that holds the keys. There are no keys, addresses or drives in this repository. Your places and drives stay on your phone, unless you turn on cloud backup to your own Worker. Questions, routes and searches go through that Worker to the services below.

## Please drive safely
Set your route before you set off and keep your phone in a holder. Directions, speed limits and warnings can be wrong or out of date. Road signs come first.

## Credits
**Maps and roads**
- Map data © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright), available under the Open Database Licence. Also used through Overpass and Photon.
- Map © [MapTiler](https://www.maptiler.com/copyright/) when a MapTiler key is set, otherwise [OpenFreeMap](https://openfreemap.org) with [OpenMapTiles](https://www.openmaptiles.org).
- Routes, traffic, speed limits and search © TomTom.
- Maps are drawn with MapLibre GL JS in Jarvis' own style. Roofs are cut with [earcut](https://github.com/mapbox/earcut), ISC License, Copyright Mapbox. Buildings come from the map. Their windows, the street lamps and the garden trees are decoration.
- Relief: [Mapzen terrain tiles](https://github.com/tilezen/joerd/blob/master/docs/attribution.md), including Environment Agency data.

**Weather**
- [Weather data by Open-Meteo.com](https://open-meteo.com), CC BY 4.0, simplified for display. Includes Met Office, Copernicus and GeoNames data.
- [Weather data by RainViewer](https://www.rainviewer.com).
- Met Office Weather Warnings, © Crown copyright, Met Office.
- Aurora alerts: [AuroraWatch UK](https://aurorawatch.lancs.ac.uk), Lancaster University.

**Public data**
- Contains public sector information licensed under the [Open Government Licence v3.0](https://www.nationalarchives.gov.uk/doc/open-government-licence/version/3/): GOV.UK Fuel Finder, GOV.UK bank holidays, data.police.uk, and Department for Transport road safety data.
- This uses Environment Agency flood and river level data from the real-time data API (Beta).
- Through postcodes.io: Contains Ordnance Survey data © Crown copyright and database right 2025. Contains Royal Mail data © Royal Mail copyright and database right 2025. Contains National Statistics data © Crown copyright and database right 2025. Contains NRS data © Crown copyright and database right 2025.

**Everything else**
- Aircraft: [adsb.lol](https://www.adsb.lol), ODbL 1.0, and [adsb.fi](https://adsb.fi).
- Place facts: [Wikipedia](https://en.wikipedia.org), CC BY-SA 4.0, shortened.
- Headlines: BBC News and Google News. Each story belongs to its publisher.
- Conversation: Claude, by Anthropic. Optional voice: elevenlabs.io.
- Typeface: Schibsted Grotesk. Copyright 2023 The Schibsted-Grotesk Project Authors (https://github.com/schibsted/schibsted-grotesk). Licensed under the [SIL Open Font License 1.1](https://scripts.sil.org/OFL). The copy here has fewer characters than the original.

None of these organisations endorses this app.
