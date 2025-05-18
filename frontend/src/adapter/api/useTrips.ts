import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useApiClient } from './useApiClient';
import { handleApiError } from './common';
import { TripCreate, TripUpdate } from './__generated';

// Hook for fetching all trips
export const useTrips = (filters?: {
  search?: string;
  destinationId?: string;
  startDate?: string;
  endDate?: string;
}) => {
  const apiClient = useApiClient();

  return useQuery({
    queryKey: ['trips', filters],
    queryFn: async () => {
      try {
        const response = await apiClient.trips.tripsGet(
          filters?.search,
          filters?.destinationId,
          true,
          filters?.startDate,
          filters?.endDate,
        );
        return response.data;
      } catch (error) {
        throw new Error(handleApiError(error));
      }
    },
  });
};

// Hook for fetching a single trip by ID
export const useTripById = (id: string) => {
  const apiClient = useApiClient();

  return useQuery({
    queryKey: ['trip', id],
    queryFn: async () => {
      try {
        const response = await apiClient.trips.tripsTripIdGet(id);
        return response.data;
      } catch (error) {
        throw new Error(handleApiError(error));
      }
    },
    enabled: !!id,
  });
};

// Hook for creating a new trip
export const useCreateTrip = () => {
  const queryClient = useQueryClient();
  const apiClient = useApiClient();

  return useMutation({
    mutationFn: async (newTrip: TripCreate) => {
      try {
        const response = await apiClient.trips.tripsPost(newTrip);
        return response.data;
      } catch (error) {
        throw new Error(handleApiError(error));
      }
    },
    onSuccess: () => {
      // Invalidate and refetch trips query
      queryClient.invalidateQueries({ queryKey: ['trips'] });
    },
  });
};

// Hook for updating a trip
export const useUpdateTrip = (id: string) => {
  const queryClient = useQueryClient();
  const apiClient = useApiClient();

  return useMutation({
    mutationKey: ['updateTrip', id],
    mutationFn: async (updatedTrip: TripUpdate) => {
      try {
        const response = await apiClient.trips.tripsTripIdPut(id, updatedTrip);
        return response.data;
      } catch (error) {
        throw new Error(handleApiError(error));
      }
    },
    onSuccess: (data) => {
      // Update the specific trip in the cache
      queryClient.setQueryData(['trip', id], data);
      // Also invalidate the list query
      queryClient.invalidateQueries({ queryKey: ['trips'] });

      // Ensure we refetch the trip data to get fresh data from the server
      queryClient.invalidateQueries({ queryKey: ['trip', id] });
      queryClient.invalidateQueries({
        queryKey: ['destination'],
        exact: false,
      });
    },
  });
};

// Hook for deleting a trip
export const useDeleteTrip = () => {
  const queryClient = useQueryClient();
  const apiClient = useApiClient();

  return useMutation({
    mutationFn: async (id: string) => {
      try {
        await apiClient.trips.tripsTripIdDelete(id);
        return id;
      } catch (error) {
        throw new Error(handleApiError(error));
      }
    },
    onSuccess: (id) => {
      // Remove from cache
      queryClient.removeQueries({ queryKey: ['trip', id] });
      // Invalidate and refetch trips query
      queryClient.invalidateQueries({ queryKey: ['trip', id] });
      //For simplicity: invalidate all trips, as they could contain this destination
      queryClient.invalidateQueries({
        queryKey: ['destination'],
        exact: false,
      });
      queryClient.invalidateQueries({ queryKey: ['destinations'] });
      queryClient.invalidateQueries({ queryKey: ['trips'] });
    },
  });
};
