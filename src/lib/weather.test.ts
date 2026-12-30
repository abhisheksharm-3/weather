import assert from "node:assert/strict";
import { test } from "node:test";
import { Cloud, CloudMoon, CloudSun } from "lucide-react";
import { groupByDay, toWeather } from "./forecast.ts";
import { formatDate, formatTime } from "./weather-formatters.ts";
import { getWeatherCondition } from "./weather-codes.ts";
import type { ForecastResponseType } from "../types/weather-types.ts";

/** Runs the tests as a viewer in India, so leaks of the viewer's or the UTC date show up. */
process.env.TZ = "Asia/Kolkata";

const HONOLULU_DATES = ["2026-12-29", "2026-12-30", "2026-12-31", "2027-01-01"];

/** Four days of Honolulu hours, read at 5:15 PM on 30 December, when it is already the 31st in UTC. */
function buildHonoluluResponse(): ForecastResponseType {
    const time = HONOLULU_DATES.flatMap((date) =>
        Array.from({ length: 24 }, (_, hour) => `${date}T${String(hour).padStart(2, "0")}:00`),
    );
    const zeros = time.map(() => 0);
    return {
        current: {
            time: "2026-12-30T17:15",
            temperature_2m: 26,
            apparent_temperature: 27,
            relative_humidity_2m: 60,
            weather_code: 2,
            is_day: 1,
            cloud_cover: 40,
            pressure_msl: 1016,
            surface_pressure: 1014,
            visibility: 30000,
            wind_speed_10m: 5,
            wind_direction_10m: 60,
            wind_gusts_10m: 9,
        },
        hourly: {
            time,
            temperature_2m: zeros,
            apparent_temperature: zeros,
            relative_humidity_2m: zeros,
            precipitation_probability: time.map((t) => (t === "2026-12-30T20:00" ? 70 : 0)),
            rain: zeros,
            showers: zeros,
            snowfall: zeros,
            weather_code: zeros,
            wind_speed_10m: zeros,
            is_day: zeros,
        },
        daily: {
            time: HONOLULU_DATES,
            weather_code: [0, 61, 3, 0],
            temperature_2m_max: [28, 27, 26, 25],
            temperature_2m_min: [21, 20, 19, 18],
            precipitation_probability_max: [0, 70, 10, 0],
            sunrise: HONOLULU_DATES.map((date) => `${date}T07:08`),
            sunset: HONOLULU_DATES.map((date) => `${date}T17:59`),
        },
    };
}

test("Honolulu's forecast is grouped by Honolulu's own days", () => {
    const { current, days, steps } = toWeather(buildHonoluluResponse());
    const groups = groupByDay(steps);

    assert.equal(days[0].date, "2026-12-30");
    assert.equal(current.tempMax, 27);
    assert.deepEqual(
        groups["2026-12-30"].map((step) => step.time.slice(11)),
        ["17:00", "20:00", "23:00"],
    );
    assert.equal(groups["2026-12-31"][0].time, "2026-12-31T02:00");
    assert.equal(steps[0].rainChance, 70);
    assert.equal(steps[1].rainChance, 0);
    assert.equal(formatDate(days[0].date, { weekday: "long" }), "Wednesday");
    assert.equal(formatTime(current.sunset!), "05:59 PM");
});

test("weather codes map to labels and to day or night icons", () => {
    assert.deepEqual(getWeatherCondition(2, true), { label: "Partly cloudy", icon: CloudSun });
    assert.deepEqual(getWeatherCondition(2, false), { label: "Partly cloudy", icon: CloudMoon });
    assert.deepEqual(getWeatherCondition(3, false), { label: "Overcast", icon: Cloud });
    assert.equal(getWeatherCondition(65, true).label, "Heavy rain");
    assert.equal(getWeatherCondition(12345, true).label, "Unknown");
});
