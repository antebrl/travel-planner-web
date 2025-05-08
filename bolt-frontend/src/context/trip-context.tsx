import { mockDestinations, mockTrips } from "@/data/mock-data";
import { Destination, Trip } from "@/types";
import { createContext, useContext, useEffect, useState } from "react";
import { useToast } from "@/hooks/use-toast";

interface TripContextType {
  trips: Trip[];
  destinations: Destination[];
  addTrip: (trip: Omit<Trip, "id">) => void;
  updateTrip: (id: string, updatedTrip: Partial<Trip>) => void;
  deleteTrip: (id: string) => void;
  addDestination: (destination: Omit<Destination, "id">) => void;
  updateDestination: (id: string, updatedDestination: Partial<Destination>) => void;
  deleteDestination: (id: string) => void;
  addDestinationToTrip: (tripId: string, destinationId: string) => void;
  removeDestinationFromTrip: (tripId: string, destinationId: string) => void;
  searchTrips: (query: string, dateRange?: { startDate: string; endDate: string }) => Trip[];
  getTripsForDestination: (destinationId: string) => Trip[];
  getTrip: (id: string) => Trip | undefined;
  getDestination: (id: string) => Destination | undefined;
  getDestinationsForTrip: (tripId: string) => Destination[];
}

const TripContext = createContext<TripContextType | undefined>(undefined);

export const TripProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [trips, setTrips] = useState<Trip[]>([]);
  const [destinations, setDestinations] = useState<Destination[]>([]);
  const { toast } = useToast();

  useEffect(() => {
    // Load mock data on initial render
    setTrips(mockTrips);
    setDestinations(mockDestinations);
  }, []);

  const addTrip = (trip: Omit<Trip, "id">) => {
    const newTrip: Trip = {
      ...trip,
      id: `t${Date.now()}`,
    };
    setTrips((prevTrips) => [...prevTrips, newTrip]);
    toast({
      title: "Success",
      description: "Trip created successfully!",
    });
  };

  const updateTrip = (id: string, updatedTrip: Partial<Trip>) => {
    setTrips((prevTrips) =>
      prevTrips.map((trip) =>
        trip.id === id ? { ...trip, ...updatedTrip } : trip
      )
    );
    toast({
      title: "Success",
      description: "Trip updated successfully!",
    });
  };

  const deleteTrip = (id: string) => {
    setTrips((prevTrips) => prevTrips.filter((trip) => trip.id !== id));
    toast({
      title: "Success",
      description: "Trip deleted successfully!",
    });
  };

  const addDestination = (destination: Omit<Destination, "id">) => {
    const newDestination: Destination = {
      ...destination,
      id: `d${Date.now()}`,
    };
    setDestinations((prevDestinations) => [...prevDestinations, newDestination]);
    toast({
      title: "Success",
      description: "Destination created successfully!",
    });
  };

  const updateDestination = (id: string, updatedDestination: Partial<Destination>) => {
    setDestinations((prevDestinations) =>
      prevDestinations.map((destination) =>
        destination.id === id
          ? { ...destination, ...updatedDestination }
          : destination
      )
    );
    toast({
      title: "Success",
      description: "Destination updated successfully!",
    });
  };

  const deleteDestination = (id: string) => {
    // First, remove this destination from any trips that include it
    setTrips((prevTrips) =>
      prevTrips.map((trip) => ({
        ...trip,
        destinationIds: trip.destinationIds.filter((destId) => destId !== id),
      }))
    );
    
    // Then delete the destination
    setDestinations((prevDestinations) =>
      prevDestinations.filter((destination) => destination.id !== id)
    );
    toast({
      title: "Success",
      description: "Destination deleted successfully!",
    });
  };

  const addDestinationToTrip = (tripId: string, destinationId: string) => {
    setTrips((prevTrips) =>
      prevTrips.map((trip) => {
        if (trip.id === tripId && !trip.destinationIds.includes(destinationId)) {
          return {
            ...trip,
            destinationIds: [...trip.destinationIds, destinationId],
          };
        }
        return trip;
      })
    );
    toast({
      title: "Success",
      description: "Destination added to trip!",
    });
  };

  const removeDestinationFromTrip = (tripId: string, destinationId: string) => {
    setTrips((prevTrips) =>
      prevTrips.map((trip) => {
        if (trip.id === tripId) {
          return {
            ...trip,
            destinationIds: trip.destinationIds.filter(
              (id) => id !== destinationId
            ),
          };
        }
        return trip;
      })
    );
    toast({
      title: "Success",
      description: "Destination removed from trip!",
    });
  };

  const searchTrips = (
    query: string,
    dateRange?: { startDate: string; endDate: string }
  ): Trip[] => {
    return trips.filter((trip) => {
      const nameMatch = trip.name.toLowerCase().includes(query.toLowerCase());
      const descriptionMatch = trip.description
        .toLowerCase()
        .includes(query.toLowerCase());
      
      let dateMatch = true;
      if (dateRange) {
        const tripStart = new Date(trip.dateRange.startDate);
        const tripEnd = new Date(trip.dateRange.endDate);
        const searchStart = new Date(dateRange.startDate);
        const searchEnd = new Date(dateRange.endDate);
        
        dateMatch = 
          (tripStart >= searchStart && tripStart <= searchEnd) || 
          (tripEnd >= searchStart && tripEnd <= searchEnd) ||
          (tripStart <= searchStart && tripEnd >= searchEnd);
      }
      
      return (nameMatch || descriptionMatch) && dateMatch;
    });
  };

  const getTripsForDestination = (destinationId: string): Trip[] => {
    return trips.filter((trip) =>
      trip.destinationIds.includes(destinationId)
    );
  };

  const getTrip = (id: string): Trip | undefined => {
    return trips.find((trip) => trip.id === id);
  };

  const getDestination = (id: string): Destination | undefined => {
    return destinations.find((destination) => destination.id === id);
  };

  const getDestinationsForTrip = (tripId: string): Destination[] => {
    const trip = trips.find((trip) => trip.id === tripId);
    if (!trip) return [];
    
    return destinations.filter((destination) => 
      trip.destinationIds.includes(destination.id)
    );
  };

  return (
    <TripContext.Provider
      value={{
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
    throw new Error("useTrip must be used within a TripProvider");
  }
  return context;
};