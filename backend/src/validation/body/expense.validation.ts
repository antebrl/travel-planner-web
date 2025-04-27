import { z } from 'zod';
import { expenseCategoryEnum } from '../../database/schema/expense.schema';
import { dateString } from '../zod-helpers.validation';

export const createExpenseSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  amount: z
    .number()
    .int()
    .positive('Amount must be a positive integer (in cents)'),
  category: z.enum(expenseCategoryEnum.enumValues),
  date: dateString.optional(),
  paidById: z.string().uuid().optional(),
});

export const updateExpenseSchema = createExpenseSchema.partial();

export type CreateExpense = z.infer<typeof createExpenseSchema>;
export type UpdateExpense = z.infer<typeof updateExpenseSchema>;
