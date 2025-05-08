import axios from 'axios';
import { useMemo } from 'react';
import {
  Configuration,
  TripsApi,
  DestinationsApi,
  TripExpensesApi,
  TripParticipantsApi,
  TripDestinationsApi,
  HealthApi,
} from './__generated';
import { API_BASE_URL } from './config';

/**
 * Custom hook to get instances of all the API clients
 */
export const useApiClient = () => {
  return useMemo(() => {
    // Create configuration with base path
    const config = new Configuration({
      basePath: API_BASE_URL,
    });

    // Create API client instances
    return {
      trips: new TripsApi(config),
      destinations: new DestinationsApi(config),
      expenses: new TripExpensesApi(config),
      participants: new TripParticipantsApi(config),
      tripDestinations: new TripDestinationsApi(config),
      health: new HealthApi(config),
    };
  }, []);
};
