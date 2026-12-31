# Weather

Current conditions, a five-day forecast and air quality for any city, shown in that city's own local time.

[Open the live site](https://weather-woad-delta-60.vercel.app)

![Pune in the dark theme: temperature, wind, pressure, visibility, sunrise and sunset](docs/screenshot.png)

## The interesting part

This is my third weather app. I built it as a live coding assignment for a job. The first two, from 2023, are plain JavaScript. This one uses React and TypeScript, built with Vite. Both older apps are still up as I left them:

| | Built | Made with | Weather from |
|---|---|---|---|
| [weather-website](https://github.com/abhisheksharm-3/weather-website) | April 2023 | One HTML file and one script | WeatherAPI |
| [new_weather_website](https://github.com/abhisheksharm-3/new_weather_website) | June and July 2023 | JavaScript modules, no framework | OpenWeather |
| This one | February 2026 | React 19, TypeScript, Tailwind 4 | OpenWeather, then Open-Meteo |

The newest one wasn't better at everything. The first app already waited 300 ms for typing to stop before it searched. The second already showed hours on the city's own clock. The third did neither until its last update. All three shipped an API key to the browser. Only this one has stopped.

The code worth reading is [`src/lib/forecast.ts`](src/lib/forecast.ts). Open-Meteo sends each city's local time with no offset, and that file keeps it that way, so a day in Honolulu starts at midnight in Honolulu wherever you're reading from. [`src/lib/weather.test.ts`](src/lib/weather.test.ts) checks this as a viewer in India.

## What to know

- Theme and units are remembered. The city isn't, so each visit asks for your location or a search.
- The hourly strip has 12 steps of three hours, which is 36 hours.
- Air quality is the US AQI, from 0 to 500. It's a model estimate, not a reading from a nearby station.
- A day's icon is its most severe weather, so one overcast hour can label a sunny day.
- Pressure stays in hPa in both unit systems.
- There's no server and no key. If Open-Meteo is down, the app says so and has nothing else to show.

## Run it

Needs Node 22.18 or newer.

```bash
npm install
npm run dev
npm test
npm run build
```

## Data

- [Weather data by Open-Meteo.com](https://open-meteo.com/), under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Values are rounded, and some are converted to other units. The free service is for non-commercial use only.
- Air quality from the [Copernicus Atmosphere Monitoring Service](https://atmosphere.copernicus.eu/) (CAMS), through Open-Meteo.
- City search uses [GeoNames](https://www.geonames.org/), through Open-Meteo.

## History

| Date | What changed |
|---|---|
| 12 Feb 2026 | Built in three commits, on OpenWeather |
| 31 Dec 2026 | Moved to Open-Meteo, removed the API key, fixed city time zones and the theme on load |

## Parked

I built this on 12 February 2026. The last update took out the API key and the need for a server, and fixed the clock so every city shows its own time. The design and features are the ones from February. It's finished.

## License

MIT
