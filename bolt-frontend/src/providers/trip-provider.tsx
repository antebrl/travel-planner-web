import {
  PropsWithChildren,
  createContext,
  useContext,
  useState,
  useCallback,
} from 'react';
import { useToast } from '@/hooks/use-toast';
import { useQueryClient } from '@tanstack/react-query';
import { useApiClient } from '@/adapter/api/useApiClient';
import { useTrips, useCreateTrip, useDeleteTrip } from '@/adapter/api/useTrips';
import {
  useDestinations,
  useCreateDestination,
  useDeleteDestination,
} from '@/adapter/api/useDestinations';
import { Trip, Destination, TripCreate, TripUpdate, DestinationCreate, DestinationUpdate, TripDestinationLinkExisting } from '@/adapter/api/__generated';

interface TripContextType {
  isLoading: boolean;
  isSaving: boolean;
  error: string | null;
  trips: Trip[];
  destinations: Destination[];
  addTrip: (trip: TripCreate) => Promise<void>;
  updateTrip: (id: string, updatedTrip: TripUpdate) => Promise<void>;
  deleteTrip: (id: string) => Promise<void>;
  addDestination: (destination: DestinationCreate) => Promise<void>;
  updateDestination: (
    id: string,
    updatedDestination: DestinationUpdate
  ) => Promise<void>;
  deleteDestination: (id: string) => Promise<void>;
  addDestinationToTrip: (
    tripId: string,
    destinationId: string
  ) => Promise<void>;
  removeDestinationFromTrip: (
    tripId: string,
    destinationId: string
  ) => Promise<void>;
  searchTrips: (
    query: string,
    dateRange?: { startDate: string; endDate: string }
  ) => Trip[];
  getTripsForDestination: (destinationId: string) => Trip[];
  getTrip: (id: string) => Trip | undefined;
  getDestination: (id: string) => Destination | undefined;
  getDestinationsForTrip: (tripId: string) => Destination[];
}

const TripContext = createContext<TripContextType | undefined>(undefined);

export const TripProvider = ({ children }: PropsWithChildren) => {
  const { toast } = useToast();
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const queryClient = useQueryClient();
  const apiClient = useApiClient();

  // API hooks
  const { data: trips = [], isLoading: isLoadingTrips } = useTrips();
  const { data: destinations = [], isLoading: isLoadingDestinations } =
    useDestinations();
  const { mutateAsync: createTripMutation } = useCreateTrip();
  const { mutateAsync: deleteTripMutation } = useDeleteTrip();
  const { mutateAsync: createDestinationMutation } = useCreateDestination();
  const { mutateAsync: deleteDestinationMutation } = useDeleteDestination();

  // Helper for error handling
  const handleError = useCallback(
    (error: unknown) => {
      const message =
        error instanceof Error ? error.message : 'An unexpected error occurred';
      setError(message);
      toast({
        title: 'Error',
        description: message,
        variant: 'destructive',
      });
    },
    [toast]
  );

  const addTrip = useCallback(
    async (trip: TripCreate) => {
      try {
        setIsSaving(true);
        await createTripMutation(trip);
        toast({
          title: 'Success',
          description: 'Trip created successfully!',
        });
      } catch (error) {
        handleError(error);
      } finally {
        setIsSaving(false);
      }
    },
    [createTripMutation, handleError, toast]
  );

  const updateTrip = useCallback(
    async (id: string, updatedTrip: TripUpdate) => {
      try {
        setIsSaving(true);
        await apiClient.trips.tripsTripIdPut(id, updatedTrip);

        toast({
          title: 'Success',
          description: 'Trip updated successfully!',
        });
        // Invalidate relevant queries
        queryClient.invalidateQueries({ queryKey: ['trips'] });
        queryClient.invalidateQueries({ queryKey: ['trip', id] });
      } catch (error) {
        handleError(error);
      } finally {
        setIsSaving(false);
      }
    },
    [apiClient.trips, handleError, queryClient, toast]
  );

  const deleteTrip = useCallback(
    async (id: string) => {
      try {
        setIsSaving(true);
        await deleteTripMutation(id);
        toast({
          title: 'Success',
          description: 'Trip deleted successfully!',
        });
      } catch (error) {
        handleError(error);
      } finally {
        setIsSaving(false);
      }
    },
    [deleteTripMutation, handleError, toast]
  );

  const addDestination = useCallback(
    async (destination: DestinationCreate) => {
      try {
        setIsSaving(true);
        await createDestinationMutation(destination);
        toast({
          title: 'Success',
          description: 'Destination created successfully!',
        });
      } catch (error) {
        handleError(error);
      } finally {
        setIsSaving(false);
      }
    },
    [createDestinationMutation, handleError, toast]
  );

  const updateDestination = useCallback(
    async (id: string, updatedDestination: DestinationUpdate) => {
      try {
        setIsSaving(true);
        await apiClient.destinations.destinationsDestinationIdPut(
          id,
          updatedDestination
        );

        toast({
          title: 'Success',
          description: 'Destination updated successfully!',
        });
        // Invalidate relevant queries
        queryClient.invalidateQueries({ queryKey: ['destinations'] });
        queryClient.invalidateQueries({ queryKey: ['destination', id] });
      } catch (error) {
        handleError(error);
      } finally {
        setIsSaving(false);
      }
    },
    [apiClient.destinations, handleError, queryClient, toast]
  );

  const deleteDestination = useCallback(
    async (id: string) => {
      try {
        setIsSaving(true);
        await deleteDestinationMutation(id);
        toast({
          title: 'Success',
          description: 'Destination deleted successfully!',
        });
      } catch (error) {
        handleError(error);
      } finally {
        setIsSaving(false);
      }
    },
    [deleteDestinationMutation, handleError, toast]
  );

  const addDestinationToTrip = useCallback(
    async (tripId: string, destinationId: string) => {
      try {
        setIsSaving(true);
        const payload: TripDestinationLinkExisting = { destinationId };
        await apiClient.tripDestinations.tripsTripIdDestinationsPost(
          tripId,
          payload
        );

        toast({
          title: 'Success',
          description: 'Destination added to trip!',
        });
        // Invalidate relevant queries
        queryClient.invalidateQueries({
          queryKey: ['tripDestinations', tripId],
        });
        queryClient.invalidateQueries({ queryKey: ['trip', tripId] });
      } catch (error) {
        handleError(error);
      } finally {
        setIsSaving(false);
      }
    },
    [apiClient.tripDestinations, handleError, queryClient, toast]
  );

  const removeDestinationFromTrip = useCallback(
    async (tripId: string, destinationId: string) => {
      try {
        setIsSaving(true);
        await apiClient.tripDestinations.tripsTripIdDestinationsDestinationIdDelete(
          tripId,
          destinationId
        );

        toast({
          title: 'Success',
          description: 'Destination removed from trip!',
        });
        // Invalidate relevant queries
        queryClient.invalidateQueries({
          queryKey: ['tripDestinations', tripId],
        });
        queryClient.invalidateQueries({ queryKey: ['trip', tripId] });
      } catch (error) {
        handleError(error);
      } finally {
        setIsSaving(false);
      }
    },
    [apiClient.tripDestinations, handleError, queryClient, toast]
  );

  const searchTrips = useCallback(
    (
      query: string,
      dateRange?: { startDate: string; endDate: string }
    ): Trip[] => {
      return trips.filter((trip) => {
        const nameMatch = trip.name.toLowerCase().includes(query.toLowerCase());
        const descriptionMatch =
          trip.description?.toLowerCase()?.includes(query.toLowerCase()) ||
          false;

        let dateMatch = true;
        if (dateRange && trip.startDate && trip.endDate) {
          const tripStart = new Date(trip.startDate);
          const tripEnd = new Date(trip.endDate);
          const searchStart = new Date(dateRange.startDate);
          const searchEnd = new Date(dateRange.endDate);

          dateMatch =
            (tripStart >= searchStart && tripStart <= searchEnd) ||
            (tripEnd >= searchStart && tripEnd <= searchEnd) ||
            (tripStart <= searchStart && tripEnd >= searchEnd);
        }

        return (nameMatch || descriptionMatch) && dateMatch;
      });
    },
    [trips]
  );

  const getTripsForDestination = useCallback(
    (destinationId: string): Trip[] => {
      return trips.filter((trip) =>
        trip.destinations?.some((dest) => dest.id === destinationId)
      );
    },
    [trips]
  );

  const getTrip = useCallback(
    (id: string): Trip | undefined => {
      return trips.find((trip) => trip.id === id);
    },
    [trips]
  );

  const getDestination = useCallback(
    (id: string): Destination | undefined => {
      return destinations.find((destination) => destination.id === id);
    },
    [destinations]
  );

  const getDestinationsForTrip = useCallback(
    (tripId: string): Destination[] => {
      const trip = trips.find((trip) => trip.id === tripId);
      if (!trip || !trip.destinations) return [];

      return trip.destinations.map((tripDest) => {
        // Convert TripDestination to Destination
        return {
          id: tripDest.id,
          name: tripDest.name,
          description: tripDest.description,
          images: tripDest.images,
          activities: tripDest.activities,
        };
      });
    },
    [trips]
  );

  const isLoading = isLoadingTrips || isLoadingDestinations;

  return (
    <TripContext.Provider
      value={{
        isLoading,
        isSaving,
        error,
        trips,
        destinations,
        addTrip,
        updateTrip,
        deleteTrip,
        addDestination,
        updateDestination,
        deleteDestination,
        addDestinationToTrip,
        removeDestinationFromTrip,
        searchTrips,
        getTripsForDestination,
        getTrip,
        getDestination,
        getDestinationsForTrip,
      }}
    >
      {children}
    </TripContext.Provider>
  );
};

export const useTrip = () => {
  const context = useContext(TripContext);
  if (context === undefined) {
    throw new Error('useTrip must be used within a TripProvider');
  }
  return context;
};
