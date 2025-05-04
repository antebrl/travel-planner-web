// generated with @7nohe/openapi-react-query-codegen@1.6.2 

import { UseQueryOptions, useSuspenseQuery } from "@tanstack/react-query";
import { DestinationsService, HealthService, TripDestinationsService, TripExpensesService, TripsService } from "../requests/services.gen";
import * as Common from "./common";
export const useHealthServiceGetHealthSuspense = <TData = Common.HealthServiceGetHealthDefaultResponse, TError = unknown, TQueryKey extends Array<unknown> = unknown[]>(queryKey?: TQueryKey, options?: Omit<UseQueryOptions<TData, TError>, "queryKey" | "queryFn">) => useSuspenseQuery<TData, TError>({ queryKey: Common.UseHealthServiceGetHealthKeyFn(queryKey), queryFn: () => HealthService.getHealth() as TData, ...options });
export const useDestinationsServiceGetDestinationsSuspense = <TData = Common.DestinationsServiceGetDestinationsDefaultResponse, TError = unknown, TQueryKey extends Array<unknown> = unknown[]>({ search, withRelations }: {
  search?: string;
  withRelations?: boolean;
} = {}, queryKey?: TQueryKey, options?: Omit<UseQueryOptions<TData, TError>, "queryKey" | "queryFn">) => useSuspenseQuery<TData, TError>({ queryKey: Common.UseDestinationsServiceGetDestinationsKeyFn({ search, withRelations }, queryKey), queryFn: () => DestinationsService.getDestinations({ search, withRelations }) as TData, ...options });
export const useDestinationsServiceGetDestinationsByDestinationIdSuspense = <TData = Common.DestinationsServiceGetDestinationsByDestinationIdDefaultResponse, TError = unknown, TQueryKey extends Array<unknown> = unknown[]>({ destinationId, withRelations }: {
  destinationId: string;
  withRelations?: boolean;
}, queryKey?: TQueryKey, options?: Omit<UseQueryOptions<TData, TError>, "queryKey" | "queryFn">) => useSuspenseQuery<TData, TError>({ queryKey: Common.UseDestinationsServiceGetDestinationsByDestinationIdKeyFn({ destinationId, withRelations }, queryKey), queryFn: () => DestinationsService.getDestinationsByDestinationId({ destinationId, withRelations }) as TData, ...options });
export const useTripDestinationsServiceGetTripsByTripIdDestinationsSuspense = <TData = Common.TripDestinationsServiceGetTripsByTripIdDestinationsDefaultResponse, TError = unknown, TQueryKey extends Array<unknown> = unknown[]>({ tripId }: {
  tripId: string;
}, queryKey?: TQueryKey, options?: Omit<UseQueryOptions<TData, TError>, "queryKey" | "queryFn">) => useSuspenseQuery<TData, TError>({ queryKey: Common.UseTripDestinationsServiceGetTripsByTripIdDestinationsKeyFn({ tripId }, queryKey), queryFn: () => TripDestinationsService.getTripsByTripIdDestinations({ tripId }) as TData, ...options });
export const useTripDestinationsServiceGetTripsByTripIdDestinationsByDestinationIdSuspense = <TData = Common.TripDestinationsServiceGetTripsByTripIdDestinationsByDestinationIdDefaultResponse, TError = unknown, TQueryKey extends Array<unknown> = unknown[]>({ destinationId, tripId }: {
  destinationId: string;
  tripId: string;
}, queryKey?: TQueryKey, options?: Omit<UseQueryOptions<TData, TError>, "queryKey" | "queryFn">) => useSuspenseQuery<TData, TError>({ queryKey: Common.UseTripDestinationsServiceGetTripsByTripIdDestinationsByDestinationIdKeyFn({ destinationId, tripId }, queryKey), queryFn: () => TripDestinationsService.getTripsByTripIdDestinationsByDestinationId({ destinationId, tripId }) as TData, ...options });
export const useTripDestinationsServiceGetTripsByTripIdDestinationsByDestinationIdWeatherSuspense = <TData = Common.TripDestinationsServiceGetTripsByTripIdDestinationsByDestinationIdWeatherDefaultResponse, TError = unknown, TQueryKey extends Array<unknown> = unknown[]>({ destinationId, tripId }: {
  destinationId: string;
  tripId: string;
}, queryKey?: TQueryKey, options?: Omit<UseQueryOptions<TData, TError>, "queryKey" | "queryFn">) => useSuspenseQuery<TData, TError>({ queryKey: Common.UseTripDestinationsServiceGetTripsByTripIdDestinationsByDestinationIdWeatherKeyFn({ destinationId, tripId }, queryKey), queryFn: () => TripDestinationsService.getTripsByTripIdDestinationsByDestinationIdWeather({ destinationId, tripId }) as TData, ...options });
export const useTripExpensesServiceGetTripsByTripIdExpensesSuspense = <TData = Common.TripExpensesServiceGetTripsByTripIdExpensesDefaultResponse, TError = unknown, TQueryKey extends Array<unknown> = unknown[]>({ tripId }: {
  tripId: string;
}, queryKey?: TQueryKey, options?: Omit<UseQueryOptions<TData, TError>, "queryKey" | "queryFn">) => useSuspenseQuery<TData, TError>({ queryKey: Common.UseTripExpensesServiceGetTripsByTripIdExpensesKeyFn({ tripId }, queryKey), queryFn: () => TripExpensesService.getTripsByTripIdExpenses({ tripId }) as TData, ...options });
export const useTripExpensesServiceGetTripsByTripIdExpensesByExpenseIdSuspense = <TData = Common.TripExpensesServiceGetTripsByTripIdExpensesByExpenseIdDefaultResponse, TError = unknown, TQueryKey extends Array<unknown> = unknown[]>({ expenseId, tripId }: {
  expenseId: string;
  tripId: string;
}, queryKey?: TQueryKey, options?: Omit<UseQueryOptions<TData, TError>, "queryKey" | "queryFn">) => useSuspenseQuery<TData, TError>({ queryKey: Common.UseTripExpensesServiceGetTripsByTripIdExpensesByExpenseIdKeyFn({ expenseId, tripId }, queryKey), queryFn: () => TripExpensesService.getTripsByTripIdExpensesByExpenseId({ expenseId, tripId }) as TData, ...options });
export const useTripsServiceGetTripsSuspense = <TData = Common.TripsServiceGetTripsDefaultResponse, TError = unknown, TQueryKey extends Array<unknown> = unknown[]>({ destinationId, endDate, search, startDate, withRelations }: {
  destinationId?: string;
  endDate?: string;
  search?: string;
  startDate?: string;
  withRelations?: boolean;
} = {}, queryKey?: TQueryKey, options?: Omit<UseQueryOptions<TData, TError>, "queryKey" | "queryFn">) => useSuspenseQuery<TData, TError>({ queryKey: Common.UseTripsServiceGetTripsKeyFn({ destinationId, endDate, search, startDate, withRelations }, queryKey), queryFn: () => TripsService.getTrips({ destinationId, endDate, search, startDate, withRelations }) as TData, ...options });
export const useTripsServiceGetTripsByTripIdSuspense = <TData = Common.TripsServiceGetTripsByTripIdDefaultResponse, TError = unknown, TQueryKey extends Array<unknown> = unknown[]>({ tripId, withRelations }: {
  tripId: string;
  withRelations?: boolean;
}, queryKey?: TQueryKey, options?: Omit<UseQueryOptions<TData, TError>, "queryKey" | "queryFn">) => useSuspenseQuery<TData, TError>({ queryKey: Common.UseTripsServiceGetTripsByTripIdKeyFn({ tripId, withRelations }, queryKey), queryFn: () => TripsService.getTripsByTripId({ tripId, withRelations }) as TData, ...options });
