import { Router } from 'express';
import { TripController } from '../../controller/trip.controller';
import { IdParamMiddleware } from '../../middleware/id-param.middleware';
import { ExpenseController } from '../../controller/expense.controller';

export class TripExpenseRoutes {
  private router: Router;

  constructor(
    private readonly expenseController: ExpenseController,
  ) {
    this.router = Router({ mergeParams: true });
    this.initializeRoutes();
  }

  private initializeRoutes(): void {
    /**
     * @openapi
     * /trips/{tripId}/expenses:
     *   get:
     *     tags: [Trip Expenses]
     *     summary: Get Expenses for Trip
     *     description: Retrieves all expenses recorded for a specific trip.
     *     parameters:
     *       - $ref: '#/components/parameters/TripId'
     *     responses:
     *       200:
     *         description: A list of expenses for the trip.
     *         content:
     *           application/json:
     *             schema:
     *               type: array
     *               items:
     *                 $ref: '#/components/schemas/Expense'
     *       404:
     *         $ref: '#/components/responses/NotFound'
     *       500:
     *         $ref: '#/components/responses/InternalServerError'
     */
    this.router.get(
      '/',
      this.expenseController.getExpenses.bind(this.expenseController),
    );

    /**
     * @openapi
     * /trips/{tripId}/expenses:
     *   post:
     *     tags: [Trip Expenses]
     *     summary: Create Expense for Trip
     *     description: Adds a new expense record to a specific trip.
     *     parameters:
     *       - $ref: '#/components/parameters/TripId'
     *     requestBody:
     *       description: Expense details to be recorded.
     *       required: true
     *       content:
     *         application/json:
     *           schema:
     *             $ref: '#/components/schemas/ExpenseCreate'
     *     responses:
     *       201:
     *         description: Expense created successfully. Returns the created expense with ID.
     *         content:
     *           application/json:
     *             schema:
     *               $ref: '#/components/schemas/Expense'
     *       400:
     *         $ref: '#/components/responses/BadRequest'
     *       404:
     *         $ref: '#/components/responses/NotFound'
     *       500:
     *         $ref: '#/components/responses/InternalServerError'
     */
    this.router.post(
      '/',
      this.expenseController.createExpense.bind(this.expenseController),
    );

    /**
     * @openapi
     * /trips/{tripId}/expenses/{expenseId}:
     *   get:
     *     tags: [Trip Expenses]
     *     summary: Get Expense by ID
     *     description: Retrieves a specific expense record associated with a trip.
     *     parameters:
     *       - $ref: '#/components/parameters/TripId'
     *       - $ref: '#/components/parameters/ExpenseId'
     *     responses:
     *       200:
     *         description: Specific expense details.
     *         content:
     *           application/json:
     *             schema:
     *               $ref: '#/components/schemas/Expense'
     *       404:
     *         $ref: '#/components/responses/NotFound'
     *       500:
     *         $ref: '#/components/responses/InternalServerError'
     */
    this.router.get(
      '/:expenseId',
      this.expenseController.getExpenseById.bind(this.expenseController),
    );

    /**
     * @openapi
     * /trips/{tripId}/expenses/{expenseId}:
     *   put:
     *     tags: [Trip Expenses]
     *     summary: Update Expense
     *     description: Updates an existing expense record for a trip. Allows partial updates.
     *     parameters:
     *       - $ref: '#/components/parameters/TripId'
     *       - $ref: '#/components/parameters/ExpenseId'
     *     requestBody:
     *       description: Expense properties to update. All fields are optional.
     *       required: true
     *       content:
     *         application/json:
     *           schema:
     *             $ref: '#/components/schemas/ExpenseUpdate'
     *     responses:
     *       200:
     *         description: Expense updated successfully. Returns the updated expense.
     *         content:
     *           application/json:
     *             schema:
     *               $ref: '#/components/schemas/Expense'
     *       400:
     *         $ref: '#/components/responses/BadRequest'
     *       404:
     *         $ref: '#/components/responses/NotFound'
     *       500:
     *         $ref: '#/components/responses/InternalServerError'
     */
    this.router.put(
      '/:expenseId',
      this.expenseController.updateExpense.bind(this.expenseController),
    );

    /**
     * @openapi
     * /trips/{tripId}/expenses/{expenseId}:
     *   delete:
     *     tags: [Trip Expenses]
     *     summary: Delete Expense
     *     description: Deletes a specific expense record from a trip.
     *     parameters:
     *       - $ref: '#/components/parameters/TripId'
     *       - $ref: '#/components/parameters/ExpenseId'
     *     responses:
     *       204:
     *         description: Expense deleted successfully. No content.
     *       404:
     *         $ref: '#/components/responses/NotFound'
     *       500:
     *         $ref: '#/components/responses/InternalServerError'
     */
    this.router.delete(
      '/:expenseId',
      this.expenseController.deleteExpense.bind(this.expenseController),
    );
  }

  public getRouter(): Router {
    return this.router;
  }
} 