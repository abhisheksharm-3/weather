import { useEffect } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Layout } from "@/components/layout/Layout";
import { WeatherDashboard } from "@/components/weather/WeatherDashboard";
import { useWeatherStore } from "@/store/weatherStore";

/** Queries run even when the browser reports no connection, so being offline shows a message. */
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5,
      retry: 1,
      refetchOnWindowFocus: false,
      networkMode: "always",
      refetchOnReconnect: true,
    },
  },
});

function AppContent() {
  const requestCurrentLocation = useWeatherStore((state) => state.requestCurrentLocation);

  useEffect(() => {
    requestCurrentLocation();
  }, [requestCurrentLocation]);

  return (
    <Layout>
      <WeatherDashboard />
    </Layout>
  );
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AppContent />
    </QueryClientProvider>
  );
}
