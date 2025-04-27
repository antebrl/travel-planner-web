import { Request, Response } from 'express';
import { ExpenseRepository } from '../database/repository/expense.repository';
import {
  createExpenseSchema,
  updateExpenseSchema,
} from '../validation/body/expense.validation';
import { TripRepository } from '../database/repository/trip.repository';

export class ExpenseController {
  constructor(
    private readonly expenseRepository: ExpenseRepository,
    private readonly tripRepository: TripRepository,
  ) {}

  async createExpense(req: Request, res: Response) {
    const { tripId } = req.params;
    const validatedBody = createExpenseSchema.parse(req.body);

    if (validatedBody.paidById) {
      const participant = await this.tripRepository.containsParticipant(
        tripId,
        validatedBody.paidById,
      );
      if (!participant) {
        res
          .status(404)
          .json({
            errors: [
              `Participant ${validatedBody.paidById} not found in trip ${tripId}`,
            ],
          });
        return;
      }
    }

    const newExpense = await this.expenseRepository.createExpense(
      tripId,
      validatedBody,
    );

    res.status(201).json(newExpense);
  }

  async getExpenses(req: Request, res: Response) {
    const { tripId } = req.params;
    const expenses = await this.expenseRepository.getExpensesByTripId(tripId);

    res.status(200).json(expenses);
  }

  async getExpenseById(req: Request, res: Response) {
    const { tripId, expenseId } = req.params;
    const expense = await this.expenseRepository.getExpenseById(
      tripId,
      expenseId,
    );

    res.status(200).json(expense);
  }

  async updateExpense(req: Request, res: Response) {
    const { tripId, expenseId } = req.params;
    const validatedBody = updateExpenseSchema.parse(req.body);

    const updatedExpense = await this.expenseRepository.updateExpense(
      tripId,
      expenseId,
      validatedBody,
    );

    res.status(200).json(updatedExpense);
  }

  async deleteExpense(req: Request, res: Response) {
    const { tripId, expenseId } = req.params;

    const deletedExpense = await this.expenseRepository.deleteExpense(
      tripId,
      expenseId,
    );

    res.status(204).send();
  }
}
