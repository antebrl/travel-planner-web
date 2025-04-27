import { relations } from 'drizzle-orm';
import { date, integer, pgTable, text, varchar } from 'drizzle-orm/pg-core';
import { tripsToDestinations } from './trip-to-destination.schema';
import { commonSchema } from './common.schema';
import { tripParticipant } from './trip-participant.schema';
import { expense } from './expense.schema'; // Import the expense schema

export const trip = pgTable('trips', {
  ...commonSchema,
  name: varchar({ length: 256 }).notNull(),
  description: text(),
  startDate: date(),
  endDate: date(),
  imageUrl: varchar({ length: 1024 }),
  budget: integer(), // in cents
});

export const tripRelations = relations(trip, ({ many }) => ({
  destinations: many(tripsToDestinations),
  participants: many(tripParticipant),
  expenses: many(expense),
}));
