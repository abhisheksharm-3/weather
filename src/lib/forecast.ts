/** Turns an Open-Meteo forecast response into the days and three-hour steps the screens show. */
import type {
    ForecastResponseType,
    ForecastStepType,
    WeatherType,
} from "@/types/weather-types";

/** Days shown in the daily forecast, today included. */
export const FORECAST_DAYS = 5;

const HOURS_PER_STEP = 3;

/** Returns the calendar date of a local ISO time, such as `2026-12-31` for `2026-12-31T07:30`. */
export function getLocalDate(time: string): string {
    return time.slice(0, 10);
}

/** Groups forecast steps by the place's own calendar date, in order. */
export function groupByDay(steps: ForecastStepType[]): Record<string, ForecastStepType[]> {
    const groups: Record<string, ForecastStepType[]> = {};
    for (const step of steps) {
        (groups[getLocalDate(step.time)] ??= []).push(step);
    }
    return groups;
}

function getHighestChance(chances: (number | null)[]): number {
    return Math.max(0, ...chances.map((chance) => chance ?? 0));
}

/**
 * Builds the three-hour steps from the current hour onwards.
 * An hourly rain chance covers the hour before its timestamp, so a step reads the three entries after it.
 */
function toSteps({ current, hourly }: ForecastResponseType, startIndex: number): ForecastStepType[] {
    const steps: ForecastStepType[] = [];
    for (let i = startIndex; i + HOURS_PER_STEP < hourly.time.length; i += HOURS_PER_STEP) {
        steps.push({
            time: hourly.time[i],
            temp: hourly.temperature_2m[i],
            feelsLike: hourly.apparent_temperature[i],
            humidity: hourly.relative_humidity_2m[i],
            rainChance: getHighestChance(
                hourly.precipitation_probability.slice(i + 1, i + 1 + HOURS_PER_STEP),
            ),
            weatherCode: hourly.weather_code[i],
            windSpeed: hourly.wind_speed_10m[i],
            isDay: hourly.is_day[i] === 1,
        });
    }

    steps[0] = {
        ...steps[0],
        temp: current.temperature_2m,
        feelsLike: current.apparent_temperature,
        humidity: current.relative_humidity_2m,
        weatherCode: current.weather_code,
        windSpeed: current.wind_speed_10m,
        isDay: current.is_day === 1,
    };
    return steps;
}

/** Midnight for both sunrise and sunset is how Open-Meteo reports a day when the sun does neither. */
function hasSunriseAndSunset(sunrise: string, sunset: string): boolean {
    return !(sunrise.endsWith("T00:00") && sunset.endsWith("T00:00"));
}

/**
 * Maps the raw response to what the screens show.
 * The first day is the one the place's clock is in now, even if the response starts a day earlier.
 */
export function toWeather(response: ForecastResponseType): WeatherType {
    const { current, hourly, daily } = response;
    const hourIndex = hourly.time.findLastIndex((time) => time <= current.time);
    const today = daily.time.indexOf(getLocalDate(current.time));
    const hasSunTimes = hasSunriseAndSunset(daily.sunrise[today], daily.sunset[today]);

    return {
        current: {
            time: current.time,
            temp: current.temperature_2m,
            feelsLike: current.apparent_temperature,
            tempMax: daily.temperature_2m_max[today],
            tempMin: daily.temperature_2m_min[today],
            humidity: current.relative_humidity_2m,
            weatherCode: current.weather_code,
            isDay: current.is_day === 1,
            cloudCover: current.cloud_cover,
            seaLevelPressure: current.pressure_msl,
            groundPressure: current.surface_pressure,
            visibilityMeters: current.visibility,
            windSpeed: current.wind_speed_10m,
            windDirection: current.wind_direction_10m,
            windGust: current.wind_gusts_10m,
            rainMm: hourly.rain[hourIndex] + hourly.showers[hourIndex],
            snowCm: hourly.snowfall[hourIndex],
            sunrise: hasSunTimes ? daily.sunrise[today] : null,
            sunset: hasSunTimes ? daily.sunset[today] : null,
        },
        steps: toSteps(response, hourIndex),
        days: daily.time
            .map((date, i) => ({
                date,
                minTemp: daily.temperature_2m_min[i],
                maxTemp: daily.temperature_2m_max[i],
                rainChance: getHighestChance([daily.precipitation_probability_max[i]]),
                weatherCode: daily.weather_code[i],
            }))
            .slice(today, today + FORECAST_DAYS),
    };
}
