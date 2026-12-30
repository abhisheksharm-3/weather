import type { AirPollutionPropsType, PollutantInfoType } from "@/types/component-types";
import { AQI_BANDS, getAqiBand, getAqiScalePercent } from "@/lib/air-quality";

const POLLUTANTS: PollutantInfoType[] = [
  { name: "CO", key: "carbon_monoxide", description: "Carbon Monoxide" },
  { name: "NO₂", key: "nitrogen_dioxide", description: "Nitrogen Dioxide" },
  { name: "O₃", key: "ozone", description: "Ozone" },
  { name: "SO₂", key: "sulphur_dioxide", description: "Sulfur Dioxide" },
  { name: "PM2.5", key: "pm2_5", description: "Fine Particles" },
  { name: "PM10", key: "pm10", description: "Coarse Particles" },
];

function AirQualityHeading() {
  return (
    <h2 className="text-[11px] uppercase tracking-widest text-[hsl(var(--muted-foreground))] font-medium">
      Air Quality (US AQI)
    </h2>
  );
}

/** Shows the US AQI. Each pollutant's bar is coloured and sized by its own US AQI sub-index. */
export function AirPollution({ data }: AirPollutionPropsType) {
  if (!data || data.us_aqi === null) {
    return (
      <div className="space-y-4">
        <AirQualityHeading />
        <p className="text-sm text-[hsl(var(--muted-foreground))]">
          Air quality isn't available for this place right now.
        </p>
      </div>
    );
  }

  const aqi = data.us_aqi;
  const band = getAqiBand(aqi);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4">
        <AirQualityHeading />
        <span className="text-sm font-medium text-right">
          {Math.round(aqi)} <span className={band.textColor}>{band.label}</span>
        </span>
      </div>

      <div className="space-y-3">
        <div className="flex h-1.5 overflow-hidden">
          {AQI_BANDS.map(({ label, barColor }) => (
            <div key={label} className={`flex-1 ${barColor}`} />
          ))}
        </div>
        <div className="relative h-0">
          <div
            className="absolute -top-5 w-2 h-2 bg-[hsl(var(--foreground))] transform -translate-x-1/2"
            style={{ left: `${getAqiScalePercent(aqi)}%` }}
          />
        </div>
        <div className="flex text-[10px] text-center text-[hsl(var(--muted-foreground))]">
          {AQI_BANDS.map(({ label, scaleLabel }) => (
            <span key={label} className="flex-1">{scaleLabel}</span>
          ))}
        </div>
      </div>

      <div className="border-t border-[hsl(var(--border))]" />

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-6">
        {POLLUTANTS.map((pollutant) => {
          const value = data[pollutant.key];
          const pollutantAqi = data[`us_aqi_${pollutant.key}`];

          return (
            <div key={pollutant.key} className="space-y-2">
              <div className="flex items-baseline justify-between gap-2">
                <span className="text-xs font-medium">{pollutant.name}</span>
                <span className="text-[10px] text-[hsl(var(--muted-foreground))]">
                  μg/m³
                </span>
              </div>
              <div className="text-lg font-light">{value?.toFixed(1) ?? "–"}</div>
              <div className="h-1 bg-[hsl(var(--muted))]">
                {pollutantAqi !== null && (
                  <div
                    className={`h-full ${getAqiBand(pollutantAqi).barColor}`}
                    style={{ width: `${getAqiScalePercent(pollutantAqi)}%` }}
                  />
                )}
              </div>
              <p className="text-[10px] text-[hsl(var(--muted-foreground))] hidden sm:block">
                {pollutant.description}
              </p>
            </div>
          );
        })}
      </div>

      <div className="pt-4 border-t border-[hsl(var(--border))]">
        <p className="text-xs text-[hsl(var(--muted-foreground))] leading-relaxed">
          {band.advice}
        </p>
      </div>
    </div>
  );
}
