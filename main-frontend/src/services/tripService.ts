import { Trip, Destination, SearchFilters } from '../types';
import { trips, destinations } from '../data/mockData';

let tripsData = [...trips];
let destinationsData = [...destinations];

// Helper to generate unique IDs
const generateId = () => {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
};

// Get all trips
export const getAllTrips = (): Trip[] => {
  return tripsData;
};

// Get trip by ID
export const getTripById = (id: string): Trip | undefined => {
  return tripsData.find(trip => trip.id === id);
};

// Create a new trip
export const createTrip = (tripData: Omit<Trip, 'id'>): Trip => {
  const newTrip: Trip = {
    ...tripData,
    id: generateId()
  };
  tripsData = [...tripsData, newTrip];
  return newTrip;
};

// Update a trip
export const updateTrip = (id: string, tripData: Partial<Trip>): Trip | undefined => {
  const index = tripsData.findIndex(trip => trip.id === id);
  if (index === -1) return undefined;

  const updatedTrip = { ...tripsData[index], ...tripData };
  tripsData = [...tripsData.slice(0, index), updatedTrip, ...tripsData.slice(index + 1)];
  return updatedTrip;
};

// Delete a trip
export const deleteTrip = (id: string): boolean => {
  const initialLength = tripsData.length;
  tripsData = tripsData.filter(trip => trip.id !== id);
  return tripsData.length !== initialLength;
};

// Search trips by name or date
export const searchTrips = (filters: SearchFilters): Trip[] => {
  return tripsData.filter(trip => {
    // Filter by name if provided
    if (filters.name && !trip.name.toLowerCase().includes(filters.name.toLowerCase())) {
      return false;
    }
    
    // Filter by date if provided
    if (filters.date) {
      const date = new Date(filters.date);
      const startDate = new Date(trip.startDate);
      const endDate = new Date(trip.endDate);
      if (date < startDate || date > endDate) {
        return false;
      }
    }
    
    // Filter by destination if provided
    if (filters.destinationId && !trip.destinationIds.includes(filters.destinationId)) {
      return false;
    }
    
    return true;
  });
};

// Get all trips for a specific destination
export const getTripsByDestination = (destinationId: string): Trip[] => {
  return tripsData.filter(trip => trip.destinationIds.includes(destinationId));
};

// Get all destinations
export const getAllDestinations = (): Destination[] => {
  return destinationsData;
};

// Get destination by ID
export const getDestinationById = (id: string): Destination | undefined => {
  return destinationsData.find(destination => destination.id === id);
};

// Get destinations for a trip
export const getDestinationsForTrip = (tripId: string): Destination[] => {
  const trip = getTripById(tripId);
  if (!trip) return [];
  return trip.destinationIds.map(id => getDestinationById(id)).filter(Boolean) as Destination[];
};

// Create a new destination
export const createDestination = (destinationData: Omit<Destination, 'id'>): Destination => {
  const newDestination: Destination = {
    ...destinationData,
    id: generateId()
  };
  destinationsData = [...destinationsData, newDestination];
  return newDestination;
};

// Update a destination
export const updateDestination = (id: string, destinationData: Partial<Destination>): Destination | undefined => {
  const index = destinationsData.findIndex(destination => destination.id === id);
  if (index === -1) return undefined;

  const updatedDestination = { ...destinationsData[index], ...destinationData };
  destinationsData = [...destinationsData.slice(0, index), updatedDestination, ...destinationsData.slice(index + 1)];
  return updatedDestination;
};

// Delete a destination
export const deleteDestination = (id: string): boolean => {
  const initialLength = destinationsData.length;
  destinationsData = destinationsData.filter(destination => destination.id !== id);
  
  // Also remove this destination from any trips that include it
  tripsData = tripsData.map(trip => ({
    ...trip,
    destinationIds: trip.destinationIds.filter(destId => destId !== id)
  }));
  
  return destinationsData.length !== initialLength;
};

// Add a destination to a trip
export const addDestinationToTrip = (tripId: string, destinationId: string): Trip | undefined => {
  const trip = getTripById(tripId);
  const destination = getDestinationById(destinationId);
  
  if (!trip || !destination) return undefined;
  if (trip.destinationIds.includes(destinationId)) return trip;
  
  return updateTrip(tripId, {
    destinationIds: [...trip.destinationIds, destinationId]
  });
};

// Remove a destination from a trip
export const removeDestinationFromTrip = (tripId: string, destinationId: string): Trip | undefined => {
  const trip = getTripById(tripId);
  
  if (!trip) return undefined;
  if (!trip.destinationIds.includes(destinationId)) return trip;
  
  return updateTrip(tripId, {
    destinationIds: trip.destinationIds.filter(id => id !== destinationId)
  });
};