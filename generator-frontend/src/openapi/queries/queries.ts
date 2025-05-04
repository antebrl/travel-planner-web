// generated with @7nohe/openapi-react-query-codegen@1.6.2 

import { UseMutationOptions, UseQueryOptions, useMutation, useQuery } from "@tanstack/react-query";
import { DestinationsService, HealthService, TripDestinationsService, TripExpensesService, TripParticipantsService, TripsService } from "../requests/services.gen";
import { DestinationBase, DestinationCreate, ExpenseBase, ExpenseCreate, ParticipantCreate, TripBase, TripCreate, TripDestinationCreateNew, TripDestinationLinkExisting, TripDestinationUpdate } from "../requests/types.gen";
import * as Common from "./common";
export const useHealthServiceGetHealth = <TData = Common.HealthServiceGetHealthDefaultResponse, TError = unknown, TQueryKey extends Array<unknown> = unknown[]>(queryKey?: TQueryKey, options?: Omit<UseQueryOptions<TData, TError>, "queryKey" | "queryFn">) => useQuery<TData, TError>({ queryKey: Common.UseHealthServiceGetHealthKeyFn(queryKey), queryFn: () => HealthService.getHealth() as TData, ...options });
export const useDestinationsServiceGetDestinations = <TData = Common.DestinationsServiceGetDestinationsDefaultResponse, TError = unknown, TQueryKey extends Array<unknown> = unknown[]>({ search, withRelations }: {
  search?: string;
  withRelations?: boolean;
} = {}, queryKey?: TQueryKey, options?: Omit<UseQueryOptions<TData, TError>, "queryKey" | "queryFn">) => useQuery<TData, TError>({ queryKey: Common.UseDestinationsServiceGetDestinationsKeyFn({ search, withRelations }, queryKey), queryFn: () => DestinationsService.getDestinations({ search, withRelations }) as TData, ...options });
export const useDestinationsServiceGetDestinationsByDestinationId = <TData = Common.DestinationsServiceGetDestinationsByDestinationIdDefaultResponse, TError = unknown, TQueryKey extends Array<unknown> = unknown[]>({ destinationId, withRelations }: {
  destinationId: string;
  withRelations?: boolean;
}, queryKey?: TQueryKey, options?: Omit<UseQueryOptions<TData, TError>, "queryKey" | "queryFn">) => useQuery<TData, TError>({ queryKey: Common.UseDestinationsServiceGetDestinationsByDestinationIdKeyFn({ destinationId, withRelations }, queryKey), queryFn: () => DestinationsService.getDestinationsByDestinationId({ destinationId, withRelations }) as TData, ...options });
export const useTripDestinationsServiceGetTripsByTripIdDestinations = <TData = Common.TripDestinationsServiceGetTripsByTripIdDestinationsDefaultResponse, TError = unknown, TQueryKey extends Array<unknown> = unknown[]>({ tripId }: {
  tripId: string;
}, queryKey?: TQueryKey, options?: Omit<UseQueryOptions<TData, TError>, "queryKey" | "queryFn">) => useQuery<TData, TError>({ queryKey: Common.UseTripDestinationsServiceGetTripsByTripIdDestinationsKeyFn({ tripId }, queryKey), queryFn: () => TripDestinationsService.getTripsByTripIdDestinations({ tripId }) as TData, ...options });
export const useTripDestinationsServiceGetTripsByTripIdDestinationsByDestinationId = <TData = Common.TripDestinationsServiceGetTripsByTripIdDestinationsByDestinationIdDefaultResponse, TError = unknown, TQueryKey extends Array<unknown> = unknown[]>({ destinationId, tripId }: {
  destinationId: string;
  tripId: string;
}, queryKey?: TQueryKey, options?: Omit<UseQueryOptions<TData, TError>, "queryKey" | "queryFn">) => useQuery<TData, TError>({ queryKey: Common.UseTripDestinationsServiceGetTripsByTripIdDestinationsByDestinationIdKeyFn({ destinationId, tripId }, queryKey), queryFn: () => TripDestinationsService.getTripsByTripIdDestinationsByDestinationId({ destinationId, tripId }) as TData, ...options });
export const useTripDestinationsServiceGetTripsByTripIdDestinationsByDestinationIdWeather = <TData = Common.TripDestinationsServiceGetTripsByTripIdDestinationsByDestinationIdWeatherDefaultResponse, TError = unknown, TQueryKey extends Array<unknown> = unknown[]>({ destinationId, tripId }: {
  destinationId: string;
  tripId: string;
}, queryKey?: TQueryKey, options?: Omit<UseQueryOptions<TData, TError>, "queryKey" | "queryFn">) => useQuery<TData, TError>({ queryKey: Common.UseTripDestinationsServiceGetTripsByTripIdDestinationsByDestinationIdWeatherKeyFn({ destinationId, tripId }, queryKey), queryFn: () => TripDestinationsService.getTripsByTripIdDestinationsByDestinationIdWeather({ destinationId, tripId }) as TData, ...options });
export const useTripExpensesServiceGetTripsByTripIdExpenses = <TData = Common.TripExpensesServiceGetTripsByTripIdExpensesDefaultResponse, TError = unknown, TQueryKey extends Array<unknown> = unknown[]>({ tripId }: {
  tripId: string;
}, queryKey?: TQueryKey, options?: Omit<UseQueryOptions<TData, TError>, "queryKey" | "queryFn">) => useQuery<TData, TError>({ queryKey: Common.UseTripExpensesServiceGetTripsByTripIdExpensesKeyFn({ tripId }, queryKey), queryFn: () => TripExpensesService.getTripsByTripIdExpenses({ tripId }) as TData, ...options });
export const useTripExpensesServiceGetTripsByTripIdExpensesByExpenseId = <TData = Common.TripExpensesServiceGetTripsByTripIdExpensesByExpenseIdDefaultResponse, TError = unknown, TQueryKey extends Array<unknown> = unknown[]>({ expenseId, tripId }: {
  expenseId: string;
  tripId: string;
}, queryKey?: TQueryKey, options?: Omit<UseQueryOptions<TData, TError>, "queryKey" | "queryFn">) => useQuery<TData, TError>({ queryKey: Common.UseTripExpensesServiceGetTripsByTripIdExpensesByExpenseIdKeyFn({ expenseId, tripId }, queryKey), queryFn: () => TripExpensesService.getTripsByTripIdExpensesByExpenseId({ expenseId, tripId }) as TData, ...options });
export const useTripsServiceGetTrips = <TData = Common.TripsServiceGetTripsDefaultResponse, TError = unknown, TQueryKey extends Array<unknown> = unknown[]>({ destinationId, endDate, search, startDate, withRelations }: {
  destinationId?: string;
  endDate?: string;
  search?: string;
  startDate?: string;
  withRelations?: boolean;
} = {}, queryKey?: TQueryKey, options?: Omit<UseQueryOptions<TData, TError>, "queryKey" | "queryFn">) => useQuery<TData, TError>({ queryKey: Common.UseTripsServiceGetTripsKeyFn({ destinationId, endDate, search, startDate, withRelations }, queryKey), queryFn: () => TripsService.getTrips({ destinationId, endDate, search, startDate, withRelations }) as TData, ...options });
export const useTripsServiceGetTripsByTripId = <TData = Common.TripsServiceGetTripsByTripIdDefaultResponse, TError = unknown, TQueryKey extends Array<unknown> = unknown[]>({ tripId, withRelations }: {
  tripId: string;
  withRelations?: boolean;
}, queryKey?: TQueryKey, options?: Omit<UseQueryOptions<TData, TError>, "queryKey" | "queryFn">) => useQuery<TData, TError>({ queryKey: Common.UseTripsServiceGetTripsByTripIdKeyFn({ tripId, withRelations }, queryKey), queryFn: () => TripsService.getTripsByTripId({ tripId, withRelations }) as TData, ...options });
export const useDestinationsServicePostDestinations = <TData = Common.DestinationsServicePostDestinationsMutationResult, TError = unknown, TContext = unknown>(options?: Omit<UseMutationOptions<TData, TError, {
  requestBody: DestinationCreate;
}, TContext>, "mutationFn">) => useMutation<TData, TError, {
  requestBody: DestinationCreate;
}, TContext>({ mutationFn: ({ requestBody }) => DestinationsService.postDestinations({ requestBody }) as unknown as Promise<TData>, ...options });
export const useTripDestinationsServicePostTripsByTripIdDestinations = <TData = Common.TripDestinationsServicePostTripsByTripIdDestinationsMutationResult, TError = unknown, TContext = unknown>(options?: Omit<UseMutationOptions<TData, TError, {
  requestBody: TripDestinationLinkExisting | TripDestinationCreateNew;
  tripId: string;
}, TContext>, "mutationFn">) => useMutation<TData, TError, {
  requestBody: TripDestinationLinkExisting | TripDestinationCreateNew;
  tripId: string;
}, TContext>({ mutationFn: ({ requestBody, tripId }) => TripDestinationsService.postTripsByTripIdDestinations({ requestBody, tripId }) as unknown as Promise<TData>, ...options });
export const useTripExpensesServicePostTripsByTripIdExpenses = <TData = Common.TripExpensesServicePostTripsByTripIdExpensesMutationResult, TError = unknown, TContext = unknown>(options?: Omit<UseMutationOptions<TData, TError, {
  requestBody: ExpenseCreate;
  tripId: string;
}, TContext>, "mutationFn">) => useMutation<TData, TError, {
  requestBody: ExpenseCreate;
  tripId: string;
}, TContext>({ mutationFn: ({ requestBody, tripId }) => TripExpensesService.postTripsByTripIdExpenses({ requestBody, tripId }) as unknown as Promise<TData>, ...options });
export const useTripParticipantsServicePostTripsByTripIdParticipants = <TData = Common.TripParticipantsServicePostTripsByTripIdParticipantsMutationResult, TError = unknown, TContext = unknown>(options?: Omit<UseMutationOptions<TData, TError, {
  requestBody: ParticipantCreate;
  tripId: string;
}, TContext>, "mutationFn">) => useMutation<TData, TError, {
  requestBody: ParticipantCreate;
  tripId: string;
}, TContext>({ mutationFn: ({ requestBody, tripId }) => TripParticipantsService.postTripsByTripIdParticipants({ requestBody, tripId }) as unknown as Promise<TData>, ...options });
export const useTripsServicePostTrips = <TData = Common.TripsServicePostTripsMutationResult, TError = unknown, TContext = unknown>(options?: Omit<UseMutationOptions<TData, TError, {
  requestBody: TripCreate;
}, TContext>, "mutationFn">) => useMutation<TData, TError, {
  requestBody: TripCreate;
}, TContext>({ mutationFn: ({ requestBody }) => TripsService.postTrips({ requestBody }) as unknown as Promise<TData>, ...options });
export const useDestinationsServicePutDestinationsByDestinationId = <TData = Common.DestinationsServicePutDestinationsByDestinationIdMutationResult, TError = unknown, TContext = unknown>(options?: Omit<UseMutationOptions<TData, TError, {
  destinationId: string;
  requestBody: DestinationBase;
}, TContext>, "mutationFn">) => useMutation<TData, TError, {
  destinationId: string;
  requestBody: DestinationBase;
}, TContext>({ mutationFn: ({ destinationId, requestBody }) => DestinationsService.putDestinationsByDestinationId({ destinationId, requestBody }) as unknown as Promise<TData>, ...options });
export const useTripDestinationsServicePutTripsByTripIdDestinationsByDestinationId = <TData = Common.TripDestinationsServicePutTripsByTripIdDestinationsByDestinationIdMutationResult, TError = unknown, TContext = unknown>(options?: Omit<UseMutationOptions<TData, TError, {
  destinationId: string;
  requestBody: TripDestinationUpdate;
  tripId: string;
}, TContext>, "mutationFn">) => useMutation<TData, TError, {
  destinationId: string;
  requestBody: TripDestinationUpdate;
  tripId: string;
}, TContext>({ mutationFn: ({ destinationId, requestBody, tripId }) => TripDestinationsService.putTripsByTripIdDestinationsByDestinationId({ destinationId, requestBody, tripId }) as unknown as Promise<TData>, ...options });
export const useTripExpensesServicePutTripsByTripIdExpensesByExpenseId = <TData = Common.TripExpensesServicePutTripsByTripIdExpensesByExpenseIdMutationResult, TError = unknown, TContext = unknown>(options?: Omit<UseMutationOptions<TData, TError, {
  expenseId: string;
  requestBody: ExpenseBase;
  tripId: string;
}, TContext>, "mutationFn">) => useMutation<TData, TError, {
  expenseId: string;
  requestBody: ExpenseBase;
  tripId: string;
}, TContext>({ mutationFn: ({ expenseId, requestBody, tripId }) => TripExpensesService.putTripsByTripIdExpensesByExpenseId({ expenseId, requestBody, tripId }) as unknown as Promise<TData>, ...options });
export const useTripsServicePutTripsByTripId = <TData = Common.TripsServicePutTripsByTripIdMutationResult, TError = unknown, TContext = unknown>(options?: Omit<UseMutationOptions<TData, TError, {
  requestBody: TripBase;
  tripId: string;
}, TContext>, "mutationFn">) => useMutation<TData, TError, {
  requestBody: TripBase;
  tripId: string;
}, TContext>({ mutationFn: ({ requestBody, tripId }) => TripsService.putTripsByTripId({ requestBody, tripId }) as unknown as Promise<TData>, ...options });
export const useDestinationsServiceDeleteDestinationsByDestinationId = <TData = Common.DestinationsServiceDeleteDestinationsByDestinationIdMutationResult, TError = unknown, TContext = unknown>(options?: Omit<UseMutationOptions<TData, TError, {
  destinationId: string;
}, TContext>, "mutationFn">) => useMutation<TData, TError, {
  destinationId: string;
}, TContext>({ mutationFn: ({ destinationId }) => DestinationsService.deleteDestinationsByDestinationId({ destinationId }) as unknown as Promise<TData>, ...options });
export const useTripDestinationsServiceDeleteTripsByTripIdDestinationsByDestinationId = <TData = Common.TripDestinationsServiceDeleteTripsByTripIdDestinationsByDestinationIdMutationResult, TError = unknown, TContext = unknown>(options?: Omit<UseMutationOptions<TData, TError, {
  destinationId: string;
  tripId: string;
}, TContext>, "mutationFn">) => useMutation<TData, TError, {
  destinationId: string;
  tripId: string;
}, TContext>({ mutationFn: ({ destinationId, tripId }) => TripDestinationsService.deleteTripsByTripIdDestinationsByDestinationId({ destinationId, tripId }) as unknown as Promise<TData>, ...options });
export const useTripExpensesServiceDeleteTripsByTripIdExpensesByExpenseId = <TData = Common.TripExpensesServiceDeleteTripsByTripIdExpensesByExpenseIdMutationResult, TError = unknown, TContext = unknown>(options?: Omit<UseMutationOptions<TData, TError, {
  expenseId: string;
  tripId: string;
}, TContext>, "mutationFn">) => useMutation<TData, TError, {
  expenseId: string;
  tripId: string;
}, TContext>({ mutationFn: ({ expenseId, tripId }) => TripExpensesService.deleteTripsByTripIdExpensesByExpenseId({ expenseId, tripId }) as unknown as Promise<TData>, ...options });
export const useTripParticipantsServiceDeleteTripsByTripIdParticipantsByParticipantId = <TData = Common.TripParticipantsServiceDeleteTripsByTripIdParticipantsByParticipantIdMutationResult, TError = unknown, TContext = unknown>(options?: Omit<UseMutationOptions<TData, TError, {
  participantId: string;
  tripId: string;
}, TContext>, "mutationFn">) => useMutation<TData, TError, {
  participantId: string;
  tripId: string;
}, TContext>({ mutationFn: ({ participantId, tripId }) => TripParticipantsService.deleteTripsByTripIdParticipantsByParticipantId({ participantId, tripId }) as unknown as Promise<TData>, ...options });
export const useTripsServiceDeleteTripsByTripId = <TData = Common.TripsServiceDeleteTripsByTripIdMutationResult, TError = unknown, TContext = unknown>(options?: Omit<UseMutationOptions<TData, TError, {
  tripId: string;
}, TContext>, "mutationFn">) => useMutation<TData, TError, {
  tripId: string;
}, TContext>({ mutationFn: ({ tripId }) => TripsService.deleteTripsByTripId({ tripId }) as unknown as Promise<TData>, ...options });
