import { relations } from 'drizzle-orm';
import { date, pgTable, primaryKey, uuid } from 'drizzle-orm/pg-core';
import { destination } from './destination.schema';
import { trip } from './trip.schema';

//junction table for many-to-many relationship between trip and destination
export const tripsToDestinations = pgTable(
  'trips_to_destinations',
  {
    tripId: uuid('trip_id')
      .notNull()
      .references(() => trip.id, { onDelete: 'cascade' }),
    destinationId: uuid('destination_id')
      .notNull()
      .references(() => destination.id, { onDelete: 'cascade' }),
    startDate: date(),
    endDate: date(),
  },
  (t) => ({
    pk: primaryKey({ columns: [t.tripId, t.destinationId] }),
  }),
);

export const tripsToDestinationsRelations = relations(
  tripsToDestinations,
  ({ one }) => ({
    trip: one(trip, {
      fields: [tripsToDestinations.tripId],
      references: [trip.id],
    }),
    destination: one(destination, {
      fields: [tripsToDestinations.destinationId],
      references: [destination.id],
    }),
  }),
);