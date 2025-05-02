import axios from "axios";
import { Configuration, TripsApi, DestinationsApi, TripExpensesApi, TripParticipantsApi, TripDestinationsApi } from "./__generated";
import { useMemo } from "react";

export function useApiClient() {
  return useMemo(() => {
    const basePath = "/api";
    const axiosInstance = axios.create();
    const config = new Configuration({ basePath });

    return {
      trips: new TripsApi(config, basePath, axiosInstance),
      destinations: new DestinationsApi(config, basePath, axiosInstance),
      expenses: new TripExpensesApi(config, basePath, axiosInstance),
      participants: new TripParticipantsApi(config, basePath, axiosInstance),
      tripDestinations: new TripDestinationsApi(config, basePath, axiosInstance),
    };
  }, []);
}
