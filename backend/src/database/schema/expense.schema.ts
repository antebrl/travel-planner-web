import { relations } from 'drizzle-orm';
import {
  date,
  integer,
  pgEnum,
  pgTable,
  text,
  uuid,
  varchar,
} from 'drizzle-orm/pg-core';
import { commonSchema } from './common.schema';
import { trip } from './trip.schema';
import { tripParticipant } from './trip-participant.schema'; // Import tripParticipant schema

export const expenseCategoryEnum = pgEnum('expense_category', [
  'food',
  'transport',
  'accommodation',
  'activities',
  'other',
]);

export const expense = pgTable('expenses', {
  ...commonSchema,
  tripId: uuid()
    .notNull()
    .references(() => trip.id, { onDelete: 'cascade' }),
  amount: integer().notNull(), // Store amount in cents to avoid floating point issues
  category: expenseCategoryEnum().notNull(),
  name: varchar({ length: 256 }).notNull(),
  date: date().notNull().defaultNow(),
  paidById: uuid().references(() => tripParticipant.id, {
    onDelete: 'set null',
  }), // Optional reference to the participant who paid
});

export const expenseRelations = relations(expense, ({ one }) => ({
  trip: one(trip, {
    fields: [expense.tripId],
    references: [trip.id],
  }),
  paidBy: one(tripParticipant, {
    fields: [expense.paidById],
    references: [tripParticipant.id],
  }),
}));
