// generated with @7nohe/openapi-react-query-codegen@1.6.2 

import { UseQueryResult } from "@tanstack/react-query";
import { DestinationsService, HealthService, TripDestinationsService, TripExpensesService, TripParticipantsService, TripsService } from "../requests/services.gen";
export type HealthServiceGetHealthDefaultResponse = Awaited<ReturnType<typeof HealthService.getHealth>>;
export type HealthServiceGetHealthQueryResult<TData = HealthServiceGetHealthDefaultResponse, TError = unknown> = UseQueryResult<TData, TError>;
export const useHealthServiceGetHealthKey = "HealthServiceGetHealth";
export const UseHealthServiceGetHealthKeyFn = (queryKey?: Array<unknown>) => [useHealthServiceGetHealthKey, ...(queryKey ?? [])];
export type DestinationsServiceGetDestinationsDefaultResponse = Awaited<ReturnType<typeof DestinationsService.getDestinations>>;
export type DestinationsServiceGetDestinationsQueryResult<TData = DestinationsServiceGetDestinationsDefaultResponse, TError = unknown> = UseQueryResult<TData, TError>;
export const useDestinationsServiceGetDestinationsKey = "DestinationsServiceGetDestinations";
export const UseDestinationsServiceGetDestinationsKeyFn = ({ search, withRelations }: {
  search?: string;
  withRelations?: boolean;
} = {}, queryKey?: Array<unknown>) => [useDestinationsServiceGetDestinationsKey, ...(queryKey ?? [{ search, withRelations }])];
export type DestinationsServiceGetDestinationsByDestinationIdDefaultResponse = Awaited<ReturnType<typeof DestinationsService.getDestinationsByDestinationId>>;
export type DestinationsServiceGetDestinationsByDestinationIdQueryResult<TData = DestinationsServiceGetDestinationsByDestinationIdDefaultResponse, TError = unknown> = UseQueryResult<TData, TError>;
export const useDestinationsServiceGetDestinationsByDestinationIdKey = "DestinationsServiceGetDestinationsByDestinationId";
export const UseDestinationsServiceGetDestinationsByDestinationIdKeyFn = ({ destinationId, withRelations }: {
  destinationId: string;
  withRelations?: boolean;
}, queryKey?: Array<unknown>) => [useDestinationsServiceGetDestinationsByDestinationIdKey, ...(queryKey ?? [{ destinationId, withRelations }])];
export type TripDestinationsServiceGetTripsByTripIdDestinationsDefaultResponse = Awaited<ReturnType<typeof TripDestinationsService.getTripsByTripIdDestinations>>;
export type TripDestinationsServiceGetTripsByTripIdDestinationsQueryResult<TData = TripDestinationsServiceGetTripsByTripIdDestinationsDefaultResponse, TError = unknown> = UseQueryResult<TData, TError>;
export const useTripDestinationsServiceGetTripsByTripIdDestinationsKey = "TripDestinationsServiceGetTripsByTripIdDestinations";
export const UseTripDestinationsServiceGetTripsByTripIdDestinationsKeyFn = ({ tripId }: {
  tripId: string;
}, queryKey?: Array<unknown>) => [useTripDestinationsServiceGetTripsByTripIdDestinationsKey, ...(queryKey ?? [{ tripId }])];
export type TripDestinationsServiceGetTripsByTripIdDestinationsByDestinationIdDefaultResponse = Awaited<ReturnType<typeof TripDestinationsService.getTripsByTripIdDestinationsByDestinationId>>;
export type TripDestinationsServiceGetTripsByTripIdDestinationsByDestinationIdQueryResult<TData = TripDestinationsServiceGetTripsByTripIdDestinationsByDestinationIdDefaultResponse, TError = unknown> = UseQueryResult<TData, TError>;
export const useTripDestinationsServiceGetTripsByTripIdDestinationsByDestinationIdKey = "TripDestinationsServiceGetTripsByTripIdDestinationsByDestinationId";
export const UseTripDestinationsServiceGetTripsByTripIdDestinationsByDestinationIdKeyFn = ({ destinationId, tripId }: {
  destinationId: string;
  tripId: string;
}, queryKey?: Array<unknown>) => [useTripDestinationsServiceGetTripsByTripIdDestinationsByDestinationIdKey, ...(queryKey ?? [{ destinationId, tripId }])];
export type TripDestinationsServiceGetTripsByTripIdDestinationsByDestinationIdWeatherDefaultResponse = Awaited<ReturnType<typeof TripDestinationsService.getTripsByTripIdDestinationsByDestinationIdWeather>>;
export type TripDestinationsServiceGetTripsByTripIdDestinationsByDestinationIdWeatherQueryResult<TData = TripDestinationsServiceGetTripsByTripIdDestinationsByDestinationIdWeatherDefaultResponse, TError = unknown> = UseQueryResult<TData, TError>;
export const useTripDestinationsServiceGetTripsByTripIdDestinationsByDestinationIdWeatherKey = "TripDestinationsServiceGetTripsByTripIdDestinationsByDestinationIdWeather";
export const UseTripDestinationsServiceGetTripsByTripIdDestinationsByDestinationIdWeatherKeyFn = ({ destinationId, tripId }: {
  destinationId: string;
  tripId: string;
}, queryKey?: Array<unknown>) => [useTripDestinationsServiceGetTripsByTripIdDestinationsByDestinationIdWeatherKey, ...(queryKey ?? [{ destinationId, tripId }])];
export type TripExpensesServiceGetTripsByTripIdExpensesDefaultResponse = Awaited<ReturnType<typeof TripExpensesService.getTripsByTripIdExpenses>>;
export type TripExpensesServiceGetTripsByTripIdExpensesQueryResult<TData = TripExpensesServiceGetTripsByTripIdExpensesDefaultResponse, TError = unknown> = UseQueryResult<TData, TError>;
export const useTripExpensesServiceGetTripsByTripIdExpensesKey = "TripExpensesServiceGetTripsByTripIdExpenses";
export const UseTripExpensesServiceGetTripsByTripIdExpensesKeyFn = ({ tripId }: {
  tripId: string;
}, queryKey?: Array<unknown>) => [useTripExpensesServiceGetTripsByTripIdExpensesKey, ...(queryKey ?? [{ tripId }])];
export type TripExpensesServiceGetTripsByTripIdExpensesByExpenseIdDefaultResponse = Awaited<ReturnType<typeof TripExpensesService.getTripsByTripIdExpensesByExpenseId>>;
export type TripExpensesServiceGetTripsByTripIdExpensesByExpenseIdQueryResult<TData = TripExpensesServiceGetTripsByTripIdExpensesByExpenseIdDefaultResponse, TError = unknown> = UseQueryResult<TData, TError>;
export const useTripExpensesServiceGetTripsByTripIdExpensesByExpenseIdKey = "TripExpensesServiceGetTripsByTripIdExpensesByExpenseId";
export const UseTripExpensesServiceGetTripsByTripIdExpensesByExpenseIdKeyFn = ({ expenseId, tripId }: {
  expenseId: string;
  tripId: string;
}, queryKey?: Array<unknown>) => [useTripExpensesServiceGetTripsByTripIdExpensesByExpenseIdKey, ...(queryKey ?? [{ expenseId, tripId }])];
export type TripsServiceGetTripsDefaultResponse = Awaited<ReturnType<typeof TripsService.getTrips>>;
export type TripsServiceGetTripsQueryResult<TData = TripsServiceGetTripsDefaultResponse, TError = unknown> = UseQueryResult<TData, TError>;
export const useTripsServiceGetTripsKey = "TripsServiceGetTrips";
export const UseTripsServiceGetTripsKeyFn = ({ destinationId, endDate, search, startDate, withRelations }: {
  destinationId?: string;
  endDate?: string;
  search?: string;
  startDate?: string;
  withRelations?: boolean;
} = {}, queryKey?: Array<unknown>) => [useTripsServiceGetTripsKey, ...(queryKey ?? [{ destinationId, endDate, search, startDate, withRelations }])];
export type TripsServiceGetTripsByTripIdDefaultResponse = Awaited<ReturnType<typeof TripsService.getTripsByTripId>>;
export type TripsServiceGetTripsByTripIdQueryResult<TData = TripsServiceGetTripsByTripIdDefaultResponse, TError = unknown> = UseQueryResult<TData, TError>;
export const useTripsServiceGetTripsByTripIdKey = "TripsServiceGetTripsByTripId";
export const UseTripsServiceGetTripsByTripIdKeyFn = ({ tripId, withRelations }: {
  tripId: string;
  withRelations?: boolean;
}, queryKey?: Array<unknown>) => [useTripsServiceGetTripsByTripIdKey, ...(queryKey ?? [{ tripId, withRelations }])];
export type DestinationsServicePostDestinationsMutationResult = Awaited<ReturnType<typeof DestinationsService.postDestinations>>;
export type TripDestinationsServicePostTripsByTripIdDestinationsMutationResult = Awaited<ReturnType<typeof TripDestinationsService.postTripsByTripIdDestinations>>;
export type TripExpensesServicePostTripsByTripIdExpensesMutationResult = Awaited<ReturnType<typeof TripExpensesService.postTripsByTripIdExpenses>>;
export type TripParticipantsServicePostTripsByTripIdParticipantsMutationResult = Awaited<ReturnType<typeof TripParticipantsService.postTripsByTripIdParticipants>>;
export type TripsServicePostTripsMutationResult = Awaited<ReturnType<typeof TripsService.postTrips>>;
export type DestinationsServicePutDestinationsByDestinationIdMutationResult = Awaited<ReturnType<typeof DestinationsService.putDestinationsByDestinationId>>;
export type TripDestinationsServicePutTripsByTripIdDestinationsByDestinationIdMutationResult = Awaited<ReturnType<typeof TripDestinationsService.putTripsByTripIdDestinationsByDestinationId>>;
export type TripExpensesServicePutTripsByTripIdExpensesByExpenseIdMutationResult = Awaited<ReturnType<typeof TripExpensesService.putTripsByTripIdExpensesByExpenseId>>;
export type TripsServicePutTripsByTripIdMutationResult = Awaited<ReturnType<typeof TripsService.putTripsByTripId>>;
export type DestinationsServiceDeleteDestinationsByDestinationIdMutationResult = Awaited<ReturnType<typeof DestinationsService.deleteDestinationsByDestinationId>>;
export type TripDestinationsServiceDeleteTripsByTripIdDestinationsByDestinationIdMutationResult = Awaited<ReturnType<typeof TripDestinationsService.deleteTripsByTripIdDestinationsByDestinationId>>;
export type TripExpensesServiceDeleteTripsByTripIdExpensesByExpenseIdMutationResult = Awaited<ReturnType<typeof TripExpensesService.deleteTripsByTripIdExpensesByExpenseId>>;
export type TripParticipantsServiceDeleteTripsByTripIdParticipantsByParticipantIdMutationResult = Awaited<ReturnType<typeof TripParticipantsService.deleteTripsByTripIdParticipantsByParticipantId>>;
export type TripsServiceDeleteTripsByTripIdMutationResult = Awaited<ReturnType<typeof TripsService.deleteTripsByTripId>>;
