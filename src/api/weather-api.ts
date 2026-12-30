import { apiGet } from "./api-client";
import { FORECAST_DAYS, toWeather } from "@/lib/forecast";
import type {
    AirQualityResponseType,
    AirQualityType,
    ForecastResponseType,
    GeocodingResponseType,
    GeocodingResultType,
    UnitsType,
    WeatherType,
} from "@/types/weather-types";

const GEOCODING_URL = "https://geocoding-api.open-meteo.com/v1/search";
const FORECAST_URL = "https://api.open-meteo.com/v1/forecast";
const AIR_QUALITY_URL = "https://air-quality-api.open-meteo.com/v1/air-quality";

const CURRENT_FIELDS = [
    "temperature_2m",
    "apparent_temperature",
    "relative_humidity_2m",
    "weather_code",
    "is_day",
    "cloud_cover",
    "pressure_msl",
    "surface_pressure",
    "visibility",
    "wind_speed_10m",
    "wind_direction_10m",
    "wind_gusts_10m",
] as const;

const HOURLY_FIELDS = [
    "temperature_2m",
    "apparent_temperature",
    "relative_humidity_2m",
    "precipitation_probability",
    "rain",
    "showers",
    "snowfall",
    "weather_code",
    "wind_speed_10m",
    "is_day",
] as const;

const DAILY_FIELDS = [
    "weather_code",
    "temperature_2m_max",
    "temperature_2m_min",
    "precipitation_probability_max",
    "sunrise",
    "sunset",
] as const;

const AIR_QUALITY_FIELDS = [
    "us_aqi",
    "us_aqi_pm2_5",
    "us_aqi_pm10",
    "us_aqi_nitrogen_dioxide",
    "us_aqi_ozone",
    "us_aqi_sulphur_dioxide",
    "us_aqi_carbon_monoxide",
    "pm2_5",
    "pm10",
    "nitrogen_dioxide",
    "ozone",
    "sulphur_dioxide",
    "carbon_monoxide",
] as const;

/** Finds up to five places whose name matches the query. */
export async function geocodeCity(
    city: string,
    signal: AbortSignal,
): Promise<GeocodingResultType[]> {
    const { results } = await apiGet<GeocodingResponseType>(
        GEOCODING_URL,
        { name: city, count: 5 },
        signal,
    );
    return results ?? [];
}

/**
 * Fetches current conditions and the forecast, with every time in the place's own time zone.
 *
 * `precipitation_unit` is deliberately not sent: asking for inches also switches visibility
 * from metres to feet. Rain, snow and visibility arrive in metric and are converted on display.
 */
export async function getWeather(
    lat: number,
    lon: number,
    units: UnitsType,
    signal: AbortSignal,
): Promise<WeatherType> {
    const response = await apiGet<ForecastResponseType>(
        FORECAST_URL,
        {
            latitude: lat,
            longitude: lon,
            timezone: "auto",
            forecast_days: FORECAST_DAYS + 1,
            temperature_unit: units === "metric" ? "celsius" : "fahrenheit",
            wind_speed_unit: units === "metric" ? "ms" : "mph",
            current: CURRENT_FIELDS,
            hourly: HOURLY_FIELDS,
            daily: DAILY_FIELDS,
        },
        signal,
    );
    return toWeather(response);
}

/** Fetches the current US AQI and pollutant levels for the given coordinates. */
export async function getAirQuality(
    lat: number,
    lon: number,
    signal: AbortSignal,
): Promise<AirQualityType> {
    const { current } = await apiGet<AirQualityResponseType>(
        AIR_QUALITY_URL,
        { latitude: lat, longitude: lon, current: AIR_QUALITY_FIELDS },
        signal,
    );
    return current;
}
