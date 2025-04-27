import { and, eq } from 'drizzle-orm';
import type { Database } from '..';
import {
  CreateExpenseDto,
  UpdateExpenseDto,
} from '../../validation/body/expense.validation';
import { expense } from '../schema/expense.schema';

export class ExpenseRepository {
  constructor(private readonly database: Database) {}

  async createExpense(tripId: string, data: CreateExpenseDto) {
    const [newExpense] = await this.database
      .insert(expense)
      .values({ ...data, tripId })
      .returning();
    return newExpense;
  }

  async getExpensesByTripId(tripId: string) {
    return this.database
      .select()
      .from(expense)
      .where(eq(expense.tripId, tripId));
  }

  async getExpenseById(tripId: string, expenseId: string) {
    const [result] = await this.database
      .select()
      .from(expense)
      .where(and(eq(expense.id, expenseId), eq(expense.tripId, tripId)));
    return result;
  }

  async updateExpense(
    tripId: string,
    expenseId: string,
    data: UpdateExpenseDto,
  ) {
    const [updatedExpense] = await this.database
      .update(expense)
      .set(data)
      .where(and(eq(expense.id, expenseId), eq(expense.tripId, tripId)))
      .returning();
    return updatedExpense;
  }

  async deleteExpense(tripId: string, expenseId: string) {
    const [deletedExpense] = await this.database
      .delete(expense)
      .where(and(eq(expense.id, expenseId), eq(expense.tripId, tripId)))
      .returning();
    return deletedExpense;
  }
}
