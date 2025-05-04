// generated with @7nohe/openapi-react-query-codegen@1.6.2 

import { type QueryClient } from "@tanstack/react-query";
import { DestinationsService, HealthService, TripDestinationsService, TripExpensesService, TripsService } from "../requests/services.gen";
import * as Common from "./common";
export const prefetchUseHealthServiceGetHealth = (queryClient: QueryClient) => queryClient.prefetchQuery({ queryKey: Common.UseHealthServiceGetHealthKeyFn(), queryFn: () => HealthService.getHealth() });
export const prefetchUseDestinationsServiceGetDestinations = (queryClient: QueryClient, { search, withRelations }: {
  search?: string;
  withRelations?: boolean;
} = {}) => queryClient.prefetchQuery({ queryKey: Common.UseDestinationsServiceGetDestinationsKeyFn({ search, withRelations }), queryFn: () => DestinationsService.getDestinations({ search, withRelations }) });
export const prefetchUseDestinationsServiceGetDestinationsByDestinationId = (queryClient: QueryClient, { destinationId, withRelations }: {
  destinationId: string;
  withRelations?: boolean;
}) => queryClient.prefetchQuery({ queryKey: Common.UseDestinationsServiceGetDestinationsByDestinationIdKeyFn({ destinationId, withRelations }), queryFn: () => DestinationsService.getDestinationsByDestinationId({ destinationId, withRelations }) });
export const prefetchUseTripDestinationsServiceGetTripsByTripIdDestinations = (queryClient: QueryClient, { tripId }: {
  tripId: string;
}) => queryClient.prefetchQuery({ queryKey: Common.UseTripDestinationsServiceGetTripsByTripIdDestinationsKeyFn({ tripId }), queryFn: () => TripDestinationsService.getTripsByTripIdDestinations({ tripId }) });
export const prefetchUseTripDestinationsServiceGetTripsByTripIdDestinationsByDestinationId = (queryClient: QueryClient, { destinationId, tripId }: {
  destinationId: string;
  tripId: string;
}) => queryClient.prefetchQuery({ queryKey: Common.UseTripDestinationsServiceGetTripsByTripIdDestinationsByDestinationIdKeyFn({ destinationId, tripId }), queryFn: () => TripDestinationsService.getTripsByTripIdDestinationsByDestinationId({ destinationId, tripId }) });
export const prefetchUseTripDestinationsServiceGetTripsByTripIdDestinationsByDestinationIdWeather = (queryClient: QueryClient, { destinationId, tripId }: {
  destinationId: string;
  tripId: string;
}) => queryClient.prefetchQuery({ queryKey: Common.UseTripDestinationsServiceGetTripsByTripIdDestinationsByDestinationIdWeatherKeyFn({ destinationId, tripId }), queryFn: () => TripDestinationsService.getTripsByTripIdDestinationsByDestinationIdWeather({ destinationId, tripId }) });
export const prefetchUseTripExpensesServiceGetTripsByTripIdExpenses = (queryClient: QueryClient, { tripId }: {
  tripId: string;
}) => queryClient.prefetchQuery({ queryKey: Common.UseTripExpensesServiceGetTripsByTripIdExpensesKeyFn({ tripId }), queryFn: () => TripExpensesService.getTripsByTripIdExpenses({ tripId }) });
export const prefetchUseTripExpensesServiceGetTripsByTripIdExpensesByExpenseId = (queryClient: QueryClient, { expenseId, tripId }: {
  expenseId: string;
  tripId: string;
}) => queryClient.prefetchQuery({ queryKey: Common.UseTripExpensesServiceGetTripsByTripIdExpensesByExpenseIdKeyFn({ expenseId, tripId }), queryFn: () => TripExpensesService.getTripsByTripIdExpensesByExpenseId({ expenseId, tripId }) });
export const prefetchUseTripsServiceGetTrips = (queryClient: QueryClient, { destinationId, endDate, search, startDate, withRelations }: {
  destinationId?: string;
  endDate?: string;
  search?: string;
  startDate?: string;
  withRelations?: boolean;
} = {}) => queryClient.prefetchQuery({ queryKey: Common.UseTripsServiceGetTripsKeyFn({ destinationId, endDate, search, startDate, withRelations }), queryFn: () => TripsService.getTrips({ destinationId, endDate, search, startDate, withRelations }) });
export const prefetchUseTripsServiceGetTripsByTripId = (queryClient: QueryClient, { tripId, withRelations }: {
  tripId: string;
  withRelations?: boolean;
}) => queryClient.prefetchQuery({ queryKey: Common.UseTripsServiceGetTripsByTripIdKeyFn({ tripId, withRelations }), queryFn: () => TripsService.getTripsByTripId({ tripId, withRelations }) });
