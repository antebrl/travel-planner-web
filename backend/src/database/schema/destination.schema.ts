import { relations, sql } from 'drizzle-orm';
import {
  jsonb,
  pgTable,
  text,
  timestamp,
  uuid,
  varchar,
} from 'drizzle-orm/pg-core';
import { tripsToDestinations } from './trip-to-destination.schema';
import { commonSchema } from './common.schema';

export const destination = pgTable('destinations', {
  ...commonSchema,
  name: varchar({ length: 256 }).notNull(),
  description: text(),
  images: jsonb().$type<string[]>().default([]),
  activities: jsonb().$type<{ name: string; address?: string }[]>().default([]),
});

//Foreign key contraint for relation tripsToDestinations: One destination can be included in many trips
export const destinationRelations = relations(destination, ({ many }) => ({
  trips: many(tripsToDestinations),
}));
