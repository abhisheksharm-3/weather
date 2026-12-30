import { useWeatherStore } from "@/store/weatherStore";
import { useAirQuality, useWeather } from "@/hooks/useWeather";
import { getConnectionMessage } from "@/lib/weather-formatters";
import { CurrentWeather } from "./CurrentWeather";
import { Forecast } from "./Forecast";
import { AirPollution } from "./AirPollution";
import { LoadingSkeleton } from "./LoadingSkeleton";
import { WelcomeScreen } from "./WelcomeScreen";
import { ErrorScreen } from "./ErrorScreen";

export function WeatherDashboard() {
  const {
    location,
    isLoadingLocation,
    locationError,
    units,
    requestCurrentLocation,
  } = useWeatherStore();

  const { data: weather, isLoading: isLoadingWeather, refetch } = useWeather(location, units);
  const { data: airQuality, isLoading: isLoadingAirQuality } = useAirQuality(location);

  if (isLoadingLocation || isLoadingWeather || isLoadingAirQuality) {
    return <LoadingSkeleton />;
  }

  if (!location) {
    return (
      <WelcomeScreen
        onUseCurrentLocation={requestCurrentLocation}
        locationError={locationError}
      />
    );
  }

  if (!weather) {
    return (
      <ErrorScreen
        message={getConnectionMessage()}
        onRetry={() => void refetch()}
      />
    );
  }

  return (
    <div className="space-y-8 sm:space-y-12">
      {locationError && (
        <p role="alert" className="text-sm text-[hsl(var(--destructive))]">
          {locationError}
        </p>
      )}
      <CurrentWeather current={weather.current} units={units} location={location} />
      <Forecast weather={weather} units={units} />
      <AirPollution data={airQuality} />
    </div>
  );
}
