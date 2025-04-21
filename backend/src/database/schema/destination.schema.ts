import { relations } from 'drizzle-orm';
import { pgTable, text, timestamp, uuid, varchar } from 'drizzle-orm/pg-core';
import { tripsToDestinations } from './trip-to-destination.schema';
import { commonSchema } from './common.schema';
import { trip } from './trip.schema';

export const destination = pgTable('destinations', {
  ...commonSchema,
  name: varchar({ length: 256 }).notNull(),
  description: text(),
});

//Foreign key contraint for relation tripsToDestinations: One destination can be included in many trips
export const destinationRelations = relations(destination, ({ many }) => ({
  trips: many(tripsToDestinations),
}));