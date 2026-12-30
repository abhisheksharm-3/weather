import type { ReactNode } from "react";
import type { LocationType } from "./store-types";
import type {
    AirQualityType,
    CurrentConditionsType,
    PollutantKeyType,
    UnitsType,
    WeatherType,
} from "./weather-types";

export interface LayoutPropsType {
    children: ReactNode;
}

export interface SearchBarPropsType {
    onLocationSelect: (lat: number, lon: number, name: string) => void;
    onUseCurrentLocation: () => void;
    isLoadingLocation?: boolean;
}

export interface UnitTogglePropsType {
    units: UnitsType;
    onToggle: (units: UnitsType) => void;
}

export interface CurrentWeatherPropsType {
    current: CurrentConditionsType;
    units: UnitsType;
    location: LocationType;
}

export interface ForecastPropsType {
    weather: WeatherType;
    units: UnitsType;
}

export interface WeatherIconPropsType {
    code: number;
    isDay: boolean;
    className: string;
}

export interface AirPollutionPropsType {
    data: AirQualityType | undefined;
}

export interface PollutantInfoType {
    name: string;
    key: PollutantKeyType;
    description: string;
}

export interface DetailItemPropsType {
    icon?: ReactNode;
    label: string;
    value: string;
    subValue?: string;
}

export interface WelcomeScreenPropsType {
    onUseCurrentLocation: () => void;
    locationError: string | null;
}

export interface ErrorScreenPropsType {
    message: string;
    onRetry: () => void;
}
