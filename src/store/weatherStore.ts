import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { ThemeType } from "@/types/weather-types";
import type { WeatherStateType } from "@/types/store-types";

const LOCATION_TIMEOUT_MS = 8000;
const LOCATION_UNANSWERED = "Your browser didn't share a location. Search for a city instead.";
const LOCATION_DENIED =
  "Location access is blocked. Allow it in your browser settings, or search for a city.";

let locationTimer: ReturnType<typeof setTimeout> | undefined;

/** Reads the theme that the inline script in index.html applied before the first paint. */
function getAppliedTheme(): ThemeType {
  return document.documentElement.classList.contains("dark") ? "dark" : "light";
}

function applyTheme(theme: ThemeType): void {
  document.documentElement.classList.toggle("dark", theme === "dark");
  localStorage.setItem("theme", theme);
}

export const useWeatherStore = create<WeatherStateType>()(
  persist(
    (set, get) => ({
      location: null,
      isLoadingLocation: false,
      locationError: null,
      units: "metric",
      theme: getAppliedTheme(),

      setLocation: (lat, lon, name) => {
        clearTimeout(locationTimer);
        set({ location: { lat, lon, name }, locationError: null, isLoadingLocation: false });
      },

      setUnits: (units) => {
        set({ units });
      },

      toggleTheme: () => {
        const next = get().theme === "light" ? "dark" : "light";
        applyTheme(next);
        set({ theme: next });
      },

      /**
       * Asks the browser for a location. A permission prompt nobody answers never calls back, so a
       * timer ends the wait. An answer that arrives after the user has picked a city is ignored.
       */
      requestCurrentLocation: () => {
        const previousLocation = get().location;
        const hasUserMovedOn = () => get().location !== previousLocation;
        const fail = (locationError: string) => {
          if (hasUserMovedOn()) return;
          clearTimeout(locationTimer);
          set({ isLoadingLocation: false, locationError });
        };

        if (!navigator.geolocation) {
          fail(LOCATION_UNANSWERED);
          return;
        }

        clearTimeout(locationTimer);
        set({ isLoadingLocation: true, locationError: null });
        locationTimer = setTimeout(() => fail(LOCATION_UNANSWERED), LOCATION_TIMEOUT_MS);

        navigator.geolocation.getCurrentPosition(
          ({ coords }) => {
            if (hasUserMovedOn()) return;
            get().setLocation(coords.latitude, coords.longitude, "Current Location");
          },
          (error) => {
            fail(error.code === error.PERMISSION_DENIED ? LOCATION_DENIED : LOCATION_UNANSWERED);
          },
          {
            enableHighAccuracy: true,
            timeout: LOCATION_TIMEOUT_MS,
            maximumAge: 0,
          },
        );
      },
    }),
    {
      name: "weather-storage",
      partialize: (state) => ({
        units: state.units,
      }),
    },
  ),
);
