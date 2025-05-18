import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useApiClient } from './useApiClient';
import { handleApiError } from './common';
import {
  TripDestinationCreateNew,
  TripDestinationLinkExisting,
  TripDestinationUpdate,
} from './__generated';

// Hook for fetching all destinations of a trip
export const useTripDestinations = (tripId: string) => {
  const apiClient = useApiClient();

  return useQuery({
    queryKey: ['tripDestinations', tripId],
    queryFn: async () => {
      try {
        const response =
          await apiClient.tripDestinations.tripsTripIdDestinationsGet(tripId);
        return response.data;
      } catch (error) {
        throw new Error(handleApiError(error));
      }
    },
    enabled: !!tripId,
  });
};

// Hook for fetching a specific destination of a trip
export const useTripDestination = (tripId: string, destinationId: string) => {
  const apiClient = useApiClient();

  return useQuery({
    queryKey: ['tripDestination', tripId, destinationId],
    queryFn: async () => {
      try {
        const response =
          await apiClient.tripDestinations.tripsTripIdDestinationsDestinationIdGet(
            tripId,
            destinationId,
          );
        return response.data;
      } catch (error) {
        throw new Error(handleApiError(error));
      }
    },
    enabled: !!tripId && !!destinationId,
  });
};

// Hook for adding a destination to a trip (link existing destination)
export const useAddDestinationToTrip = (tripId: string) => {
  const queryClient = useQueryClient();
  const apiClient = useApiClient();

  return useMutation({
    mutationKey: ['addDestinationToTrip', tripId],
    mutationFn: async (payload: TripDestinationLinkExisting) => {
      try {
        const response =
          await apiClient.tripDestinations.tripsTripIdDestinationsPost(
            tripId,
            payload,
          );
        return response.data;
      } catch (error) {
        throw new Error(handleApiError(error));
      }
    },
    onSuccess: (_data, payload) => {
      // Invalidate trip destinations and trip data
      queryClient.invalidateQueries({ queryKey: ['tripDestinations', tripId] });
      queryClient.invalidateQueries({ queryKey: ['destinations'] });
      queryClient.invalidateQueries({ queryKey: ['trips'] });
      queryClient.invalidateQueries({ queryKey: ['trip', tripId] });
      queryClient.invalidateQueries({
        queryKey: [
          'destination',
          payload.destinationId,
          { withRelations: true },
        ],
      });
    },
  });
};

// Hook for creating a new destination and adding it to a trip
export const useCreateDestinationForTrip = (tripId: string) => {
  const queryClient = useQueryClient();
  const apiClient = useApiClient();

  return useMutation({
    mutationKey: ['createDestinationForTrip', tripId],
    mutationFn: async (payload: TripDestinationCreateNew) => {
      try {
        const response =
          await apiClient.tripDestinations.tripsTripIdDestinationsPost(
            tripId,
            payload,
          );
        return response.data;
      } catch (error) {
        throw new Error(handleApiError(error));
      }
    },
    onSuccess: () => {
      // Invalidate trip destinations, trip data, and all destinations
      queryClient.invalidateQueries({ queryKey: ['tripDestinations', tripId] });
      queryClient.invalidateQueries({ queryKey: ['trip', tripId] });
      queryClient.invalidateQueries({ queryKey: ['destinations'] });
      queryClient.invalidateQueries({ queryKey: ['trips'] });
    },
  });
};

// Hook for updating a destination within a trip
export const useUpdateTripDestination = (
  tripId: string,
  destinationId: string,
) => {
  const queryClient = useQueryClient();
  const apiClient = useApiClient();

  return useMutation({
    mutationKey: ['updateTripDestination', tripId, destinationId],
    mutationFn: async (update: TripDestinationUpdate) => {
      try {
        const response =
          await apiClient.tripDestinations.tripsTripIdDestinationsDestinationIdPut(
            tripId,
            destinationId,
            update,
          );
        return response.data;
      } catch (error) {
        throw new Error(handleApiError(error));
      }
    },
    onSuccess: () => {
      // Invalidate trip destinations and trip data
      queryClient.invalidateQueries({ queryKey: ['tripDestinations', tripId] });
      queryClient.invalidateQueries({
        queryKey: ['tripDestination', tripId, destinationId],
      });
      queryClient.invalidateQueries({ queryKey: ['trip', tripId] });
      queryClient.invalidateQueries({
        queryKey: ['destination', destinationId, { withRelations: true }],
      });
      queryClient.invalidateQueries({
        queryKey: ['tripDestinationWeather', tripId, destinationId],
      });
    },
  });
};

// Hook for removing a destination from a trip
export const useRemoveDestinationFromTrip = (tripId: string) => {
  const queryClient = useQueryClient();
  const apiClient = useApiClient();

  return useMutation({
    mutationKey: ['removeDestinationFromTrip', tripId],
    mutationFn: async (destinationId: string) => {
      try {
        await apiClient.tripDestinations.tripsTripIdDestinationsDestinationIdDelete(
          tripId,
          destinationId,
        );
        return destinationId;
      } catch (error) {
        throw new Error(handleApiError(error));
      }
    },
    onSuccess: (destinationId) => {
      // Invalidate trip destinations and trip data
      queryClient.invalidateQueries({ queryKey: ['tripDestinations', tripId] });
      queryClient.removeQueries({
        queryKey: ['tripDestination', tripId, destinationId],
      });
      queryClient.invalidateQueries({ queryKey: ['destinations'] });
      queryClient.invalidateQueries({ queryKey: ['trips'] });
      queryClient.invalidateQueries({ queryKey: ['trip', tripId] });
      queryClient.invalidateQueries({
        queryKey: ['destination', destinationId, { withRelations: true }],
      });
      queryClient.invalidateQueries({
        queryKey: ['tripDestinationWeather', tripId, destinationId],
      });
    },
  });
};

// Hook for getting weather forecast for a destination in a trip
export const useTripDestinationWeather = (
  tripId: string,
  destinationId: string,
  enabled: boolean = true,
) => {
  const apiClient = useApiClient();

  return useQuery({
    queryKey: ['tripDestinationWeather', tripId, destinationId],
    queryFn: async () => {
      try {
        const response =
          await apiClient.tripDestinations.tripsTripIdDestinationsDestinationIdWeatherGet(
            tripId,
            destinationId,
          );
        return response.data;
      } catch (error) {
        throw new Error(handleApiError(error));
      }
    },
    enabled: enabled && !!tripId && !!destinationId,
    staleTime: 1000 * 60 * 30, // Weather data is fresh for 30 minutes
  });
};
