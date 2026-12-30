import { Droplets, Wind, Eye, Gauge, Sunrise, Sunset } from "lucide-react";
import type { CurrentWeatherPropsType } from "@/types/component-types";
import {
  formatCoordinates,
  formatDate,
  formatRain,
  formatSnow,
  formatTime,
  formatVisibility,
  getSpeedUnit,
  getTempUnit,
  getWindDirection,
} from "@/lib/weather-formatters";
import { getLocalDate } from "@/lib/forecast";
import { getWeatherCondition } from "@/lib/weather-codes";
import { DetailItem } from "./DetailItem";
import { WeatherIcon } from "./WeatherIcon";

export function CurrentWeather({
  current,
  units,
  location,
}: CurrentWeatherPropsType) {
  const tempUnit = getTempUnit(units);
  const speedUnit = getSpeedUnit(units);
  const { label } = getWeatherCondition(current.weatherCode, current.isDay);

  return (
    <div className="space-y-8">
      <div className="space-y-1">
        <h1 className="text-lg font-medium tracking-tight">
          {location.name}
        </h1>
        <p className="text-sm text-[hsl(var(--muted-foreground))]">
          {formatDate(getLocalDate(current.time), {
            weekday: "long",
            month: "long",
            day: "numeric",
          })}
        </p>
      </div>

      <div className="flex items-start justify-between">
        <div className="space-y-1">
          <div className="text-7xl font-extralight tracking-tighter">
            {Math.round(current.temp)}
            <span className="text-4xl text-[hsl(var(--muted-foreground))]">
              {tempUnit}
            </span>
          </div>
          <p className="text-sm text-[hsl(var(--muted-foreground))] capitalize">
            {label}
          </p>
        </div>

        <div className="text-right space-y-2">
          <WeatherIcon
            code={current.weatherCode}
            isDay={current.isDay}
            className="h-20 w-20 ml-auto opacity-80"
          />
          <div className="text-sm text-[hsl(var(--muted-foreground))]">
            Feels like {Math.round(current.feelsLike)}
            {tempUnit}
          </div>
        </div>
      </div>

      <div className="flex items-center gap-4 text-sm">
        <span>
          H: {Math.round(current.tempMax)}
          {tempUnit}
        </span>
        <span className="text-[hsl(var(--muted-foreground))]">·</span>
        <span>
          L: {Math.round(current.tempMin)}
          {tempUnit}
        </span>
      </div>

      <div className="border-t border-[hsl(var(--border))]" />

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6">
        <DetailItem
          icon={<Droplets className="h-4 w-4" strokeWidth={1.5} />}
          label="Humidity"
          value={`${current.humidity}%`}
        />
        <DetailItem
          icon={<Wind className="h-4 w-4" strokeWidth={1.5} />}
          label="Wind"
          value={`${current.windSpeed.toFixed(1)} ${speedUnit}`}
          subValue={getWindDirection(current.windDirection)}
        />
        <DetailItem
          icon={<Gauge className="h-4 w-4" strokeWidth={1.5} />}
          label="Pressure"
          value={`${Math.round(current.seaLevelPressure)}`}
          subValue="hPa"
        />
        <DetailItem
          icon={<Eye className="h-4 w-4" strokeWidth={1.5} />}
          label="Visibility"
          value={formatVisibility(current.visibilityMeters, units)}
        />
        <DetailItem
          icon={<Sunrise className="h-4 w-4" strokeWidth={1.5} />}
          label="Sunrise"
          value={current.sunrise ? formatTime(current.sunrise) : "None today"}
        />
        <DetailItem
          icon={<Sunset className="h-4 w-4" strokeWidth={1.5} />}
          label="Sunset"
          value={current.sunset ? formatTime(current.sunset) : "None today"}
        />
      </div>

      <div className="border-t border-[hsl(var(--border))]" />
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
        <DetailItem label="Cloudiness" value={`${current.cloudCover}%`} />
        <DetailItem
          label="Wind Gust"
          value={`${current.windGust.toFixed(1)} ${speedUnit}`}
        />
        {current.rainMm > 0 && (
          <DetailItem label="Rain (1h)" value={formatRain(current.rainMm, units)} />
        )}
        {current.snowCm > 0 && (
          <DetailItem label="Snow (1h)" value={formatSnow(current.snowCm, units)} />
        )}
        <DetailItem
          label="Sea Level"
          value={`${Math.round(current.seaLevelPressure)} hPa`}
        />
        <DetailItem
          label="Ground Level"
          value={`${Math.round(current.groundPressure)} hPa`}
        />
      </div>

      <div className="text-xs text-[hsl(var(--muted-foreground))]">
        {formatCoordinates(location.lat, location.lon)}
      </div>
    </div>
  );
}
