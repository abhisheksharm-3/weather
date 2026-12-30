import { createElement } from "react";
import { getWeatherCondition } from "@/lib/weather-codes";
import type { WeatherIconPropsType } from "@/types/component-types";

/** Draws the icon for a weather code, labelled for screen readers. */
export function WeatherIcon({ code, isDay, className }: WeatherIconPropsType) {
  const { label, icon } = getWeatherCondition(code, isDay);
  return createElement(icon, {
    className,
    strokeWidth: 1.25,
    role: "img",
    "aria-label": label,
  });
}
