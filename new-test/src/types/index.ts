export interface DateRange {
  startDate: string;
  endDate: string;
}

export interface Location {
  latitude: number;
  longitude: number;
}

export interface Destination {
  id: string;
  name: string;
  description: string;
  images: string[];
  activities: string[];
  dateRange: DateRange;
  location: Location;
}

export interface Trip {
  id: string;
  name: string;
  description: string;
  image: string;
  dateRange: DateRange;
  destinationIds: string[];
  participants: string[];
  budget: number;
}