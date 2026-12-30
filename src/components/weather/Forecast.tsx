import type { ForecastPropsType } from "@/types/component-types";
import { groupByDay } from "@/lib/forecast";
import {
  formatDate,
  formatTime,
  getSpeedUnit,
  getTempUnit,
} from "@/lib/weather-formatters";
import { getWeatherCondition } from "@/lib/weather-codes";
import { Droplets, Wind, Thermometer } from "lucide-react";
import { WeatherIcon } from "./WeatherIcon";

export function Forecast({ weather, units }: ForecastPropsType) {
  const tempUnit = getTempUnit(units);
  const speedUnit = getSpeedUnit(units);

  const { steps, days } = weather;
  const stepsByDay = groupByDay(steps);
  const lowestTemp = Math.min(...days.map((day) => day.minTemp));
  const highestTemp = Math.max(...days.map((day) => day.maxTemp));
  const tempRange = highestTemp - lowestTemp || 1;

  return (
    <div className="space-y-10">
      <section className="space-y-4">
        <h2 className="text-[11px] uppercase tracking-widest text-[hsl(var(--muted-foreground))] font-medium">
          5-Day Forecast
        </h2>

        <div className="space-y-1">
          {days.map((day, index) => {
            const { label } = getWeatherCondition(day.weatherCode, true);
            const isToday = index === 0;

            const barStart = ((day.minTemp - lowestTemp) / tempRange) * 100;
            const barWidth = ((day.maxTemp - day.minTemp) / tempRange) * 100;

            return (
              <div
                key={day.date}
                className="grid grid-cols-[1fr_auto_1fr] sm:grid-cols-[120px_80px_1fr_160px] items-center gap-3 py-3 border-b border-[hsl(var(--border))] last:border-0"
              >
                <div className="flex flex-col sm:flex-row sm:items-center sm:gap-2">
                  <span className="text-sm font-medium">
                    {isToday
                      ? "Today"
                      : formatDate(day.date, { weekday: "short" })}
                  </span>
                  <span className="text-xs text-[hsl(var(--muted-foreground))] sm:hidden">
                    {formatDate(day.date, { month: "short", day: "numeric" })}
                  </span>
                </div>

                <div className="flex flex-col items-center gap-1">
                  <WeatherIcon
                    code={day.weatherCode}
                    isDay
                    className="h-7 w-7 sm:h-8 sm:w-8"
                  />
                  <div className="flex items-center gap-1 text-[11px] text-[hsl(var(--muted-foreground))]">
                    <Droplets className="h-3 w-3" strokeWidth={1.5} />
                    <span>{day.rainChance}%</span>
                  </div>
                </div>

                <div className="flex items-center gap-2 sm:gap-3 justify-end sm:justify-start">
                  <span className="text-sm font-medium w-8 text-right">
                    {Math.round(day.minTemp)}°
                  </span>

                  <div className="hidden sm:block w-20 lg:w-32 h-1.5 bg-[hsl(var(--muted))] relative">
                    <div
                      className="absolute h-full bg-gradient-to-r from-[hsl(var(--muted-foreground))] to-[hsl(var(--foreground))]"
                      style={{
                        left: `${barStart}%`,
                        width: `${Math.max(barWidth, 8)}%`,
                      }}
                    />
                  </div>

                  <span className="text-sm font-medium w-8">
                    {Math.round(day.maxTemp)}°
                  </span>
                </div>

                <span className="hidden sm:block text-xs text-[hsl(var(--muted-foreground))] text-right truncate">
                  {label}
                </span>
              </div>
            );
          })}
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-[11px] uppercase tracking-widest text-[hsl(var(--muted-foreground))] font-medium">
          Hourly Forecast
        </h2>

        <div className="overflow-x-auto -mx-4 sm:-mx-6 px-4 sm:px-6 hide-scrollbar touch-scroll">
          <div
            className="flex gap-1"
            style={{ width: "max-content", minWidth: "100%" }}
          >
            {steps.slice(0, 12).map((item, index) => {
              const isNow = index === 0;
              return (
                <div
                  key={item.time}
                  className={`flex flex-col items-center py-4 px-3 sm:px-4 min-w-[60px] sm:min-w-[72px] ${isNow
                      ? "bg-[hsl(var(--muted))]"
                      : "hover:bg-[hsl(var(--muted))]/50"
                    } transition-colors`}
                >
                  <span
                    className={`text-xs ${isNow ? "font-medium" : "text-[hsl(var(--muted-foreground))]"}`}
                  >
                    {isNow
                      ? "Now"
                      : formatTime(item.time, {
                        hour: "numeric",
                        minute: undefined,
                      })}
                  </span>

                  <WeatherIcon code={item.weatherCode} isDay={item.isDay} className="h-6 w-6 my-3" />

                  <span className="text-sm font-medium">
                    {Math.round(item.temp)}°
                  </span>

                  {item.rainChance > 0 && (
                    <div className="flex items-center gap-0.5 mt-1.5 text-[10px] text-[hsl(var(--muted-foreground))]">
                      <Droplets className="h-2.5 w-2.5" strokeWidth={1.5} />
                      <span>{item.rainChance}%</span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-[11px] uppercase tracking-widest text-[hsl(var(--muted-foreground))] font-medium">
          Detailed Forecast
        </h2>

        <div className="space-y-6">
          {days.slice(0, 3).map(({ date }) => (
            <div key={date} className="space-y-3">
              <h3 className="text-sm font-medium pb-2 border-b border-[hsl(var(--border))]">
                {formatDate(date, {
                  weekday: "long",
                  month: "short",
                  day: "numeric",
                })}
              </h3>

              <div className="space-y-2 sm:space-y-0 sm:grid sm:grid-cols-2 lg:grid-cols-4 sm:gap-3">
                {stepsByDay[date].map((item) => (
                  <div
                    key={item.time}
                    className="flex items-center justify-between sm:flex-col sm:items-start p-3 sm:p-4 border border-[hsl(var(--border))] hover:bg-[hsl(var(--muted))]/30 transition-colors"
                  >
                    <div className="flex items-center gap-3 sm:w-full sm:justify-between sm:mb-3">
                      <span className="text-sm font-medium min-w-[56px]">
                        {formatTime(item.time)}
                      </span>
                      <WeatherIcon code={item.weatherCode} isDay={item.isDay} className="h-6 w-6" />
                    </div>

                    <div className="flex items-baseline gap-1 sm:mb-2">
                      <span className="text-2xl sm:text-3xl font-light">
                        {Math.round(item.temp)}
                      </span>
                      <span className="text-sm text-[hsl(var(--muted-foreground))]">
                        {tempUnit}
                      </span>
                    </div>

                    <div className="hidden sm:block space-y-1.5 w-full">
                      <p className="text-xs text-[hsl(var(--muted-foreground))] capitalize truncate">
                        {getWeatherCondition(item.weatherCode, item.isDay).label}
                      </p>
                      <div className="flex items-center gap-3 text-[11px] text-[hsl(var(--muted-foreground))]">
                        <span className="flex items-center gap-1">
                          <Thermometer
                            className="h-3 w-3"
                            strokeWidth={1.5}
                          />
                          {Math.round(item.feelsLike)}°
                        </span>
                        <span className="flex items-center gap-1">
                          <Droplets className="h-3 w-3" strokeWidth={1.5} />
                          {item.humidity}%
                        </span>
                        <span className="flex items-center gap-1">
                          <Wind className="h-3 w-3" strokeWidth={1.5} />
                          {Math.round(item.windSpeed)} {speedUnit}
                        </span>
                      </div>
                    </div>

                    <div className="flex sm:hidden items-center gap-3 text-[11px] text-[hsl(var(--muted-foreground))]">
                      <span className="flex items-center gap-1">
                        <Droplets className="h-3 w-3" strokeWidth={1.5} />
                        {item.rainChance}%
                      </span>
                      <span className="flex items-center gap-1">
                        <Wind className="h-3 w-3" strokeWidth={1.5} />
                        {Math.round(item.windSpeed)}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
