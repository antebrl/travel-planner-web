import {
  Activity,
  Destination as ApiDestination,
  DestinationCreate as ApiDestinationCreate,
  DestinationUpdate as ApiDestinationUpdate,
  Expense as ApiExpense,
  ExpenseCategory,
  ExpenseCreate as ApiExpenseCreate,
  ExpenseUpdate as ApiExpenseUpdate,
  Participant as ApiParticipant,
  ParticipantCreate as ApiParticipantCreate,
  Trip as ApiTrip,
  TripCreate as ApiTripCreate,
  TripUpdate as ApiTripUpdate,
  TripDestination as ApiTripDestination,
  TripDestinationCreateNew as ApiTripDestinationCreateNew,
  TripDestinationLinkExisting as ApiTripDestinationLinkExisting,
  TripDestinationUpdate as ApiTripDestinationUpdate,
  WeatherForecast,
} from '@/adapter/api/__generated';

// Re-export all types from the generated API
export type {
  Activity,
  ApiDestination,
  ApiDestinationCreate,
  ApiDestinationUpdate,
  ApiExpense,
  ExpenseCategory,
  ApiExpenseCreate,
  ApiExpenseUpdate,
  ApiParticipant,
  ApiParticipantCreate,
  ApiTrip,
  ApiTripCreate,
  ApiTripUpdate,
  ApiTripDestination,
  ApiTripDestinationCreateNew,
  ApiTripDestinationLinkExisting,
  ApiTripDestinationUpdate,
  WeatherForecast,
};

// Application types that extend or alias the API types
export type Destination = ApiDestination;
export type DestinationCreate = ApiDestinationCreate;
export type DestinationUpdate = ApiDestinationUpdate;

export type Expense = ApiExpense;
export type ExpenseCreate = ApiExpenseCreate;
export type ExpenseUpdate = ApiExpenseUpdate;

export type Participant = ApiParticipant;
export type ParticipantCreate = ApiParticipantCreate;

export type Trip = ApiTrip;
export type TripCreate = ApiTripCreate;
export type TripUpdate = ApiTripUpdate;

export type TripDestination = ApiTripDestination;
export type TripDestinationCreateNew = ApiTripDestinationCreateNew;
export type TripDestinationLinkExisting = ApiTripDestinationLinkExisting;
export type TripDestinationUpdate = ApiTripDestinationUpdate;

export interface DateRange {
  startDate: string;
  endDate: string;
}

export interface Location {
  latitude: number;
  longitude: number;
}

export interface ApiError {
  message: string;
  code: string;
  details?: string;
}
