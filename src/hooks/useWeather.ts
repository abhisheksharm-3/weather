import { skipToken, useQuery } from "@tanstack/react-query";
import { geocodeCity, getAirQuality, getWeather } from "@/api/weather-api";
import type { LocationType } from "@/types/store-types";
import type { UnitsType } from "@/types/weather-types";

/** Shortest query Open-Meteo answers. Two characters match exact names only. */
export const MIN_SEARCH_LENGTH = 2;

/** Finds places by name. A request still running when `city` changes is cancelled. */
export function useGeocode(city: string, isEnabled: boolean) {
  return useQuery({
    queryKey: ["geocode", city],
    queryFn: ({ signal }) => geocodeCity(city, signal),
    enabled: isEnabled && city.length >= MIN_SEARCH_LENGTH,
    staleTime: 1000 * 60 * 60,
    gcTime: 1000 * 60 * 60 * 24,
  });
}

/** Fetches current conditions and the forecast. Idle while `location` is null. */
export function useWeather(location: LocationType | null, units: UnitsType) {
  return useQuery({
    queryKey: ["weather", location?.lat, location?.lon, units],
    queryFn: location
      ? ({ signal }) => getWeather(location.lat, location.lon, units, signal)
      : skipToken,
  });
}

/** Fetches current air quality. Separate from the weather so either can fail alone. */
export function useAirQuality(location: LocationType | null) {
  return useQuery({
    queryKey: ["air-quality", location?.lat, location?.lon],
    queryFn: location
      ? ({ signal }) => getAirQuality(location.lat, location.lon, signal)
      : skipToken,
  });
}
