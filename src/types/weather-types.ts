export type UnitsType = "metric" | "imperial";

export type ThemeType = "light" | "dark";

/**
 * Open-Meteo forecast response, limited to the fields the app requests.
 * Times are the place's own clock time with no offset, such as `2026-12-31T07:30`.
 */
export interface ForecastResponseType {
    current: {
        time: string;
        temperature_2m: number;
        apparent_temperature: number;
        relative_humidity_2m: number;
        weather_code: number;
        is_day: number;
        cloud_cover: number;
        pressure_msl: number;
        surface_pressure: number;
        visibility: number | null;
        wind_speed_10m: number;
        wind_direction_10m: number;
        wind_gusts_10m: number;
    };
    hourly: {
        time: string[];
        temperature_2m: number[];
        apparent_temperature: number[];
        relative_humidity_2m: number[];
        precipitation_probability: (number | null)[];
        rain: number[];
        showers: number[];
        snowfall: number[];
        weather_code: number[];
        wind_speed_10m: number[];
        is_day: number[];
    };
    daily: {
        time: string[];
        weather_code: number[];
        temperature_2m_max: number[];
        temperature_2m_min: number[];
        precipitation_probability_max: (number | null)[];
        sunrise: string[];
        sunset: string[];
    };
}

export interface CurrentConditionsType {
    time: string;
    temp: number;
    feelsLike: number;
    tempMax: number;
    tempMin: number;
    humidity: number;
    weatherCode: number;
    isDay: boolean;
    cloudCover: number;
    seaLevelPressure: number;
    groundPressure: number;
    visibilityMeters: number | null;
    windSpeed: number;
    windDirection: number;
    windGust: number;
    rainMm: number;
    snowCm: number;
    sunrise: string | null;
    sunset: string | null;
}

/** One three-hour step. `rainChance` is the highest hourly chance, in percent, within the step. */
export interface ForecastStepType {
    time: string;
    temp: number;
    feelsLike: number;
    humidity: number;
    rainChance: number;
    weatherCode: number;
    windSpeed: number;
    isDay: boolean;
}

export interface ForecastDayType {
    date: string;
    minTemp: number;
    maxTemp: number;
    rainChance: number;
    weatherCode: number;
}

export interface WeatherType {
    current: CurrentConditionsType;
    steps: ForecastStepType[];
    days: ForecastDayType[];
}

export type PollutantKeyType =
    | "pm2_5"
    | "pm10"
    | "nitrogen_dioxide"
    | "ozone"
    | "sulphur_dioxide"
    | "carbon_monoxide";

/** Pollutant levels in μg/m³ with the US AQI sub-index for each. Null where the model has no data. */
export type AirQualityType = Record<
    "us_aqi" | PollutantKeyType | `us_aqi_${PollutantKeyType}`,
    number | null
>;

export interface AirQualityResponseType {
    current: AirQualityType;
}

/** `results` is absent when nothing matches. */
export interface GeocodingResponseType {
    results?: GeocodingResultType[];
}

export interface GeocodingResultType {
    id: number;
    name: string;
    latitude: number;
    longitude: number;
    country_code?: string;
    admin1?: string;
}
