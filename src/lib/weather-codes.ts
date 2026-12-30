/** Labels and icons for the WMO weather codes Open-Meteo returns. */
import {
    Cloud,
    CloudDrizzle,
    CloudFog,
    CloudHail,
    CloudLightning,
    CloudMoon,
    CloudMoonRain,
    CloudRain,
    CloudRainWind,
    CloudSnow,
    CloudSun,
    CloudSunRain,
    Moon,
    Snowflake,
    Sun,
    type LucideIcon,
} from "lucide-react";

interface WeatherConditionType {
    label: string;
    icon: LucideIcon;
    nightIcon?: LucideIcon;
}

const WEATHER_CONDITIONS: Record<number, WeatherConditionType> = {
    0: { label: "Clear sky", icon: Sun, nightIcon: Moon },
    1: { label: "Mainly clear", icon: Sun, nightIcon: Moon },
    2: { label: "Partly cloudy", icon: CloudSun, nightIcon: CloudMoon },
    3: { label: "Overcast", icon: Cloud },
    45: { label: "Fog", icon: CloudFog },
    48: { label: "Freezing fog", icon: CloudFog },
    51: { label: "Light drizzle", icon: CloudDrizzle },
    53: { label: "Drizzle", icon: CloudDrizzle },
    55: { label: "Heavy drizzle", icon: CloudDrizzle },
    56: { label: "Light freezing drizzle", icon: CloudHail },
    57: { label: "Freezing drizzle", icon: CloudHail },
    61: { label: "Light rain", icon: CloudRain },
    63: { label: "Rain", icon: CloudRain },
    65: { label: "Heavy rain", icon: CloudRainWind },
    66: { label: "Light freezing rain", icon: CloudHail },
    67: { label: "Freezing rain", icon: CloudHail },
    71: { label: "Light snow", icon: CloudSnow },
    73: { label: "Snow", icon: CloudSnow },
    75: { label: "Heavy snow", icon: Snowflake },
    77: { label: "Snow grains", icon: CloudSnow },
    80: { label: "Light showers", icon: CloudSunRain, nightIcon: CloudMoonRain },
    81: { label: "Showers", icon: CloudSunRain, nightIcon: CloudMoonRain },
    82: { label: "Violent showers", icon: CloudRainWind },
    85: { label: "Light snow showers", icon: CloudSnow },
    86: { label: "Heavy snow showers", icon: Snowflake },
    95: { label: "Thunderstorm", icon: CloudLightning },
    96: { label: "Thunderstorm, light hail", icon: CloudLightning },
    97: { label: "Heavy thunderstorm", icon: CloudLightning },
    99: { label: "Thunderstorm, heavy hail", icon: CloudLightning },
};

const UNKNOWN_CONDITION: WeatherConditionType = { label: "Unknown", icon: Cloud };

/** Returns the label and the day or night icon for a WMO weather code. */
export function getWeatherCondition(
    code: number,
    isDay: boolean,
): { label: string; icon: LucideIcon } {
    const { label, icon, nightIcon } = WEATHER_CONDITIONS[code] ?? UNKNOWN_CONDITION;
    return { label, icon: isDay ? icon : (nightIcon ?? icon) };
}
