import { relations } from 'drizzle-orm';
import { pgTable, uuid, varchar } from 'drizzle-orm/pg-core';
import { commonSchema } from './common.schema';
import { trip } from './trip.schema';
import { expense } from './expense.schema';

export const tripParticipant = pgTable('trip_participants', {
  ...commonSchema,
  tripId: uuid('trip_id')
    .notNull()
    .references(() => trip.id, { onDelete: 'cascade' }),
  name: varchar({ length: 256 }).notNull(),
});

export const tripParticipantRelations = relations(
  tripParticipant,
  ({ one, many }) => ({
    trip: one(trip, {
      fields: [tripParticipant.tripId],
      references: [trip.id],
    }),
    paidExpenses: many(expense),
  }),
);
