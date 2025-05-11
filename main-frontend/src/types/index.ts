export interface Trip {
  id: string;
  name: string;
  description: string;
  startDate: string;
  endDate: string;
  image: string;
  participants: string[];
  destinationIds: string[];
}

export interface Destination {
  id: string;
  name: string;
  description: string;
  location: string;
  startDate?: string;
  endDate?: string;
  activities: string[];
  images: string[];
  coordinates: {
    latitude: number;
    longitude: number;
  };
}

export interface SearchFilters {
  name?: string;
  date?: string;
  destinationId?: string;
}