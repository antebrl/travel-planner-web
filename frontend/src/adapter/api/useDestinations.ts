import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useApiClient } from "./useApiClient";
import { handleApiError } from "./common";
import { DestinationCreate, DestinationUpdate } from "./__generated";

// Hook for fetching all destinations
export const useDestinations = (search?: string) => {
  const apiClient = useApiClient();

  return useQuery({
    queryKey: ["destinations", { search }],
    queryFn: async () => {
      try {
        const response = await apiClient.destinations.destinationsGet(search);
        return response.data;
      } catch (error) {
        throw new Error(handleApiError(error));
      }
    },
  });
};

// Hook for fetching a single destination by ID
export const useDestinationById = (
  id: string,
  withRelations: boolean = true
) => {
  const apiClient = useApiClient();

  return useQuery({
    queryKey: ["destination", id, { withRelations }],
    queryFn: async () => {
      try {
        const response =
          await apiClient.destinations.destinationsDestinationIdGet(
            id,
            withRelations
          );
        return response.data;
      } catch (error) {
        throw new Error(handleApiError(error));
      }
    },
    enabled: !!id,
  });
};

// Hook for creating a new destination
export const useCreateDestination = () => {
  const queryClient = useQueryClient();
  const apiClient = useApiClient();

  return useMutation({
    mutationFn: async (newDestination: DestinationCreate) => {
      try {
        const response = await apiClient.destinations.destinationsPost(
          newDestination
        );
        return response.data;
      } catch (error) {
        throw new Error(handleApiError(error));
      }
    },
    onSuccess: () => {
      // Invalidate and refetch destinations query
      queryClient.invalidateQueries({ queryKey: ["destinations"] });
    },
  });
};

// Hook for updating a destination
export const useUpdateDestination = (id: string) => {
  const queryClient = useQueryClient();
  const apiClient = useApiClient();

  return useMutation({
    mutationKey: ["updateDestination", id],
    mutationFn: async (updatedDestination: DestinationUpdate) => {
      try {
        const response =
          await apiClient.destinations.destinationsDestinationIdPut(
            id,
            updatedDestination
          );
        return response.data;
      } catch (error) {
        throw new Error(handleApiError(error));
      }
    },
    onSuccess: (data) => {
      // Update the specific destination in the cache
      queryClient.setQueryData(["destination", id], data);
      // Also invalidate the list query
      queryClient.invalidateQueries({ queryKey: ["destinations"] });
      // Ensure we refetch the trip data to get fresh data from the server
      queryClient.invalidateQueries({ queryKey: ["destination", id] });
      queryClient.invalidateQueries({ queryKey: ['trip'], exact: false });
    },
  });
};

// Hook for deleting a destination
export const useDeleteDestination = () => {
  const queryClient = useQueryClient();
  const apiClient = useApiClient();

  return useMutation({
    mutationFn: async (id: string) => {
      try {
        await apiClient.destinations.destinationsDestinationIdDelete(id);
        return id;
      } catch (error) {
        throw new Error(handleApiError(error));
      }
    },
    onSuccess: (id) => {
      // Remove from cache
      queryClient.removeQueries({ queryKey: ["destination", id] });
      // Invalidate and refetch destinations query
      queryClient.invalidateQueries({ queryKey: ["destination", id] });
      //For simplicity: invalidate all trips, as they could contain this destination
      queryClient.invalidateQueries({ queryKey: ['trip'], exact: false });
      queryClient.invalidateQueries({ queryKey: ["destinations"] });
      queryClient.invalidateQueries({ queryKey: ["trips"] });
    },
  });
};
