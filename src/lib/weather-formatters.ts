import type { GeocodingResultType, UnitsType } from "@/types/weather-types";

const METERS_PER_MILE = 1609.34;
const MM_PER_INCH = 25.4;
const CM_PER_INCH = 2.54;

const WIND_DIRECTIONS = [
    "N", "NNE", "NE", "ENE",
    "E", "ESE", "SE", "SSE",
    "S", "SSW", "SW", "WSW",
    "W", "WNW", "NW", "NNW",
] as const;

/** Returns a compass direction string for the given wind degree. */
export function getWindDirection(deg: number): string {
    return WIND_DIRECTIONS[Math.round(deg / 22.5) % 16];
}

/** Returns the temperature unit symbol for the given unit system. */
export function getTempUnit(units: UnitsType): string {
    return units === "metric" ? "°C" : "°F";
}

/** Returns the wind speed unit string for the given unit system. */
export function getSpeedUnit(units: UnitsType): string {
    return units === "metric" ? "m/s" : "mph";
}

/**
 * Formats a place's local time, such as `2026-12-31T07:30`, without shifting it to the viewer's zone.
 * @param time - Local ISO time or date, with no offset.
 */
export function formatTime(time: string, options?: Intl.DateTimeFormatOptions): string {
    return new Date(`${time}Z`).toLocaleTimeString("en-US", {
        timeZone: "UTC",
        hour: "2-digit",
        minute: "2-digit",
        ...options,
    });
}

/**
 * Formats a place's local calendar date without shifting it to the viewer's zone.
 * @param date - Local date, such as `2026-12-31`.
 */
export function formatDate(date: string, options: Intl.DateTimeFormatOptions): string {
    return new Date(`${date}T00:00Z`).toLocaleDateString("en-US", {
        timeZone: "UTC",
        ...options,
    });
}

/** Formats visibility from meters to km (metric) or miles (imperial). */
export function formatVisibility(meters: number | null, units: UnitsType): string {
    if (meters === null) return "No data";
    return units === "metric"
        ? `${(meters / 1000).toFixed(1)} km`
        : `${(meters / METERS_PER_MILE).toFixed(1)} mi`;
}

/** Formats rainfall from millimetres to mm (metric) or inches (imperial). */
export function formatRain(mm: number, units: UnitsType): string {
    return units === "metric" ? `${mm.toFixed(1)} mm` : `${(mm / MM_PER_INCH).toFixed(2)} in`;
}

/** Formats snowfall from centimetres to cm (metric) or inches (imperial). */
export function formatSnow(cm: number, units: UnitsType): string {
    return units === "metric" ? `${cm.toFixed(1)} cm` : `${(cm / CM_PER_INCH).toFixed(1)} in`;
}

/** Formats coordinates with hemisphere letters, such as `36.8485°S, 174.7633°E`. */
export function formatCoordinates(lat: number, lon: number): string {
    const latitude = `${Math.abs(lat).toFixed(4)}°${lat < 0 ? "S" : "N"}`;
    const longitude = `${Math.abs(lon).toFixed(4)}°${lon < 0 ? "W" : "E"}`;
    return `${latitude}, ${longitude}`;
}

/** Returns a place's full name, such as `Pune, Maharashtra, IN`. */
export function formatPlaceName({ name, admin1, country_code }: GeocodingResultType): string {
    return [name, admin1, country_code].filter(Boolean).join(", ");
}

/** Returns what to tell the user when Open-Meteo could not be reached. */
export function getConnectionMessage(): string {
    return navigator.onLine
        ? "Open-Meteo, the weather source, isn't answering. Try again in a few minutes."
        : "You're offline. Reconnect to the internet and try again.";
}
