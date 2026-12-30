/** The US EPA air quality index: its six bands, their colours and the EPA's health advice. */
interface AqiBandType {
    max: number;
    label: string;
    scaleLabel: string;
    textColor: string;
    barColor: string;
    advice: string;
}

/** US AQI bands from cleanest to worst. `max` is the highest index value in the band. */
export const AQI_BANDS: AqiBandType[] = [
    {
        max: 50,
        label: "Good",
        scaleLabel: "Good",
        textColor: "text-green-500",
        barColor: "bg-green-500",
        advice: "Air quality is satisfactory and poses little or no risk.",
    },
    {
        max: 100,
        label: "Moderate",
        scaleLabel: "Moderate",
        textColor: "text-yellow-500",
        barColor: "bg-yellow-500",
        advice: "Air quality is acceptable. People who are unusually sensitive to air pollution should consider shorter, easier outdoor activity.",
    },
    {
        max: 150,
        label: "Unhealthy for sensitive groups",
        scaleLabel: "Sensitive",
        textColor: "text-orange-500",
        barColor: "bg-orange-500",
        advice: "Children, older adults and people with heart or lung disease should cut back on long or heavy outdoor exertion. Most other people are unlikely to be affected.",
    },
    {
        max: 200,
        label: "Unhealthy",
        scaleLabel: "Unhealthy",
        textColor: "text-red-500",
        barColor: "bg-red-500",
        advice: "Some people may feel health effects, and sensitive groups more seriously. Everyone should cut back on long or heavy outdoor exertion.",
    },
    {
        max: 300,
        label: "Very unhealthy",
        scaleLabel: "Very unhealthy",
        textColor: "text-purple-500",
        barColor: "bg-purple-500",
        advice: "The risk of health effects is higher for everyone. Avoid long or heavy outdoor exertion. Sensitive groups should stay indoors.",
    },
    {
        max: 500,
        label: "Hazardous",
        scaleLabel: "Hazardous",
        textColor: "text-rose-800",
        barColor: "bg-rose-800",
        advice: "Health emergency: everyone is likely to be affected. Avoid all outdoor physical activity.",
    },
];

function getBandIndex(aqi: number): number {
    const index = AQI_BANDS.findIndex((band) => Math.round(aqi) <= band.max);
    return index === -1 ? AQI_BANDS.length - 1 : index;
}

/** Returns the band a US AQI value falls in. Values above 500 are Hazardous. */
export function getAqiBand(aqi: number): AqiBandType {
    return AQI_BANDS[getBandIndex(aqi)];
}

/** Returns where a US AQI value sits, from 0 to 100, on a scale that gives each band equal width. */
export function getAqiScalePercent(aqi: number): number {
    const index = getBandIndex(aqi);
    const min = index === 0 ? 0 : AQI_BANDS[index - 1].max;
    const shareOfBand = Math.min(Math.max((aqi - min) / (AQI_BANDS[index].max - min), 0), 1);
    return ((index + shareOfBand) / AQI_BANDS.length) * 100;
}
