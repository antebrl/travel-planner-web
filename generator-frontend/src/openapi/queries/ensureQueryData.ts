// generated with @7nohe/openapi-react-query-codegen@1.6.2 

import { type QueryClient } from "@tanstack/react-query";
import { DestinationsService, HealthService, TripDestinationsService, TripExpensesService, TripsService } from "../requests/services.gen";
import * as Common from "./common";
export const ensureUseHealthServiceGetHealthData = (queryClient: QueryClient) => queryClient.ensureQueryData({ queryKey: Common.UseHealthServiceGetHealthKeyFn(), queryFn: () => HealthService.getHealth() });
export const ensureUseDestinationsServiceGetDestinationsData = (queryClient: QueryClient, { search, withRelations }: {
  search?: string;
  withRelations?: boolean;
} = {}) => queryClient.ensureQueryData({ queryKey: Common.UseDestinationsServiceGetDestinationsKeyFn({ search, withRelations }), queryFn: () => DestinationsService.getDestinations({ search, withRelations }) });
export const ensureUseDestinationsServiceGetDestinationsByDestinationIdData = (queryClient: QueryClient, { destinationId, withRelations }: {
  destinationId: string;
  withRelations?: boolean;
}) => queryClient.ensureQueryData({ queryKey: Common.UseDestinationsServiceGetDestinationsByDestinationIdKeyFn({ destinationId, withRelations }), queryFn: () => DestinationsService.getDestinationsByDestinationId({ destinationId, withRelations }) });
export const ensureUseTripDestinationsServiceGetTripsByTripIdDestinationsData = (queryClient: QueryClient, { tripId }: {
  tripId: string;
}) => queryClient.ensureQueryData({ queryKey: Common.UseTripDestinationsServiceGetTripsByTripIdDestinationsKeyFn({ tripId }), queryFn: () => TripDestinationsService.getTripsByTripIdDestinations({ tripId }) });
export const ensureUseTripDestinationsServiceGetTripsByTripIdDestinationsByDestinationIdData = (queryClient: QueryClient, { destinationId, tripId }: {
  destinationId: string;
  tripId: string;
}) => queryClient.ensureQueryData({ queryKey: Common.UseTripDestinationsServiceGetTripsByTripIdDestinationsByDestinationIdKeyFn({ destinationId, tripId }), queryFn: () => TripDestinationsService.getTripsByTripIdDestinationsByDestinationId({ destinationId, tripId }) });
export const ensureUseTripDestinationsServiceGetTripsByTripIdDestinationsByDestinationIdWeatherData = (queryClient: QueryClient, { destinationId, tripId }: {
  destinationId: string;
  tripId: string;
}) => queryClient.ensureQueryData({ queryKey: Common.UseTripDestinationsServiceGetTripsByTripIdDestinationsByDestinationIdWeatherKeyFn({ destinationId, tripId }), queryFn: () => TripDestinationsService.getTripsByTripIdDestinationsByDestinationIdWeather({ destinationId, tripId }) });
export const ensureUseTripExpensesServiceGetTripsByTripIdExpensesData = (queryClient: QueryClient, { tripId }: {
  tripId: string;
}) => queryClient.ensureQueryData({ queryKey: Common.UseTripExpensesServiceGetTripsByTripIdExpensesKeyFn({ tripId }), queryFn: () => TripExpensesService.getTripsByTripIdExpenses({ tripId }) });
export const ensureUseTripExpensesServiceGetTripsByTripIdExpensesByExpenseIdData = (queryClient: QueryClient, { expenseId, tripId }: {
  expenseId: string;
  tripId: string;
}) => queryClient.ensureQueryData({ queryKey: Common.UseTripExpensesServiceGetTripsByTripIdExpensesByExpenseIdKeyFn({ expenseId, tripId }), queryFn: () => TripExpensesService.getTripsByTripIdExpensesByExpenseId({ expenseId, tripId }) });
export const ensureUseTripsServiceGetTripsData = (queryClient: QueryClient, { destinationId, endDate, search, startDate, withRelations }: {
  destinationId?: string;
  endDate?: string;
  search?: string;
  startDate?: string;
  withRelations?: boolean;
} = {}) => queryClient.ensureQueryData({ queryKey: Common.UseTripsServiceGetTripsKeyFn({ destinationId, endDate, search, startDate, withRelations }), queryFn: () => TripsService.getTrips({ destinationId, endDate, search, startDate, withRelations }) });
export const ensureUseTripsServiceGetTripsByTripIdData = (queryClient: QueryClient, { tripId, withRelations }: {
  tripId: string;
  withRelations?: boolean;
}) => queryClient.ensureQueryData({ queryKey: Common.UseTripsServiceGetTripsByTripIdKeyFn({ tripId, withRelations }), queryFn: () => TripsService.getTripsByTripId({ tripId, withRelations }) });
