import { z } from 'zod';
import { expenseCategoryEnum } from '../../database/schema/expense.schema';
import { dateString } from '../zod-helpers.validation';

/**
 * @openapi
 * components:
 *   schemas:
 *     ExpenseCategory:
 *       type: string
 *       enum:
 *         - transportation
 *         - accommodation
 *         - food
 *         - activities
 *         - other
 *       description: Category of the expense.
 *       example: food
 * 
 *     ExpenseBase:
 *       type: object
 *       properties:
 *         name:
 *           type: string
 *           description: Name or description of the expense.
 *           example: Lunch at Restaurant ABC
 *         amount:
 *           type: integer
 *           format: int64
 *           description: Amount of the expense in integer cents.
 *           example: 2550
 *         category:
 *           $ref: '#/components/schemas/ExpenseCategory'
 *         date:
 *           type: string
 *           format: date
 *           description: Optional date the expense occurred (YYYY-MM-DD). Defaults to current date if omitted on creation.
 *           example: '2025-07-20'
 *         paidById:
 *           type: string
 *           format: uuid
 *           description: Optional UUID of the trip participant who paid this expense.
 *           example: '<participant-id>'
 * 
 *     ExpenseCreate:
 *       allOf:
 *         - $ref: '#/components/schemas/ExpenseBase'
 *       required:
 *         - name
 *         - amount
 *         - category
 * 
 *     ExpenseUpdate:
 *       allOf:
 *         - $ref: '#/components/schemas/ExpenseBase'
 * 
 *     Expense:
 *       allOf:
 *         - $ref: '#/components/schemas/ExpenseBase'
 *         - type: object
 *           properties:
 *             id:
 *               type: string
 *               format: uuid
 *               description: Unique identifier for the expense record.
 *               example: 'd4e5f6a7-b8c9-0123-4567-890abcdef012'
 *             tripId:
 *                type: string
 *                format: uuid
 *                description: ID of the trip this expense belongs to.
 *           required:
 *             - id
 *             - name
 *             - amount
 *             - category
 *             - tripId
 */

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
