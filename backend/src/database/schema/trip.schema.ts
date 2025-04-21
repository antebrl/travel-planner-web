import { relations } from 'drizzle-orm';
import { date, pgTable, text, uuid, varchar } from 'drizzle-orm/pg-core';
import { tripsToDestinations } from './trip-to-destination.schema';
import { commonSchema } from './common.schema';
import { tripParticipant } from './trip-participant.schema';

export const trip = pgTable('trips', {
  ...commonSchema,
  name: varchar({ length: 256 }).notNull(),
  description: text(),
  startDate: date(),
  endDate: date(),
  imageUrl: varchar({ length: 1024 }),
});

//Foreign key contraint for relation tripsToDestinations: One trip can have many destinations
export const tripRelations = relations(trip, ({ many }) => ({
  destinations: many(tripsToDestinations),
  participants: many(tripParticipant),
}));