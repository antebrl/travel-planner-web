import { expense } from '../src/database/schema/expense.schema';
import { TestApi } from './helpers/api';

type Expense = typeof expense.$inferSelect;

describe('Expense API Integration Tests', () => {
  const api = new TestApi();
  let tripId: string;

  beforeAll(async () => {
    await api.setup();

    // Create a trip to use for expense tests
    const trip = await api.createTrip({
      name: 'Expense Test Trip',
      description: 'Trip for testing expenses',
      startDate: '2023-06-01',
      endDate: '2023-06-10',
      participants: [{ name: 'John' }, { name: 'Jane' }],
    });

    tripId = trip.id;
  });

  afterAll(async () => {
    await api.teardown();
  });

  describe('GET /api/trips/:tripId/expenses', () => {
    it('should return an empty array when no expenses exist', async () => {
      // Create a new trip with no expenses
      const emptyTrip = await api.createTrip({
        name: 'Empty Expense Trip',
        description: 'Trip with no expenses',
      });

      const response = await api.get(`/api/trips/${emptyTrip.id}/expenses`);

      expect(response.status).toBe(200);
      expect(response.body).toEqual([]);
    });

    it('should return all expenses for a trip', async () => {
      // Create test expenses
      await api.createExpense(tripId, {
        name: 'Hotel',
        amount: 15000, // $150.00
        category: 'accommodation',
        date: '2023-06-02',
      });

      await api.createExpense(tripId, {
        name: 'Dinner',
        amount: 5000, // $50.00
        category: 'food',
        date: '2023-06-03',
      });

      const response = await api.get(`/api/trips/${tripId}/expenses`);

      expect(response.status).toBe(200);
      expect(response.body.length).toBeGreaterThanOrEqual(2);
      expect(response.body.map((e: Expense) => e.name)).toContain('Hotel');
      expect(response.body.map((e: Expense) => e.name)).toContain('Dinner');
    });

    it('should return 404 for non-existent trip ID', async () => {
      const nonExistentId = '00000000-0000-0000-0000-000000000000';
      const response = await api.get(`/api/trips/${nonExistentId}/expenses`);

      expect(response.status).toBe(404);
    });
  });

  describe('POST /api/trips/:tripId/expenses', () => {
    it('should create a new expense', async () => {
      const newExpense = {
        name: 'Flight Tickets',
        amount: 30000, // $300.00
        category: 'transport',
        date: '2023-06-01',
      };

      const response = await api.post(
        `/api/trips/${tripId}/expenses`,
        newExpense,
      );

      expect(response.status).toBe(201);
      expect(response.body.name).toBe(newExpense.name);
      expect(response.body.amount).toBe(newExpense.amount);
      expect(response.body.category).toBe(newExpense.category);
      expect(response.body.date).toBe(newExpense.date);
      expect(response.body.tripId).toBe(tripId);
      expect(response.body.id).toBeDefined();
      expect(response.body.createdAt).toBeDefined();
      expect(response.body.updatedAt).toBeDefined();
    });

    it('should create an expense with a participant as payer', async () => {
      // Get the trip with participants
      const tripResponse = await api.get(`/api/trips/${tripId}`);
      const participant = tripResponse.body.participants[0];

      const newExpense = {
        name: 'Museum Tickets',
        amount: 2000, // $20.00
        category: 'activities',
        date: '2023-06-05',
        paidById: participant.id,
      };

      const response = await api.post(
        `/api/trips/${tripId}/expenses`,
        newExpense,
      );

      expect(response.status).toBe(201);
      expect(response.body.name).toBe(newExpense.name);
      expect(response.body.paidById).toBe(participant.id);
    });

    it('should return 400 for invalid expense data', async () => {
      const invalidExpense = {
        // Missing required name field
        amount: 1000,
        category: 'food',
      };

      const response = await api.post(
        `/api/trips/${tripId}/expenses`,
        invalidExpense,
      );

      expect(response.status).toBe(400);
    });

    it('should return 400 for invalid category', async () => {
      const expenseWithInvalidCategory = {
        name: 'Invalid Category Expense',
        amount: 1000,
        category: 'invalid-category', // Not in the enum
      };

      const response = await api.post(
        `/api/trips/${tripId}/expenses`,
        expenseWithInvalidCategory,
      );

      expect(response.status).toBe(400);
    });

    it('should return 404 for non-existent participant ID', async () => {
      const nonExistentId = '00000000-0000-0000-0000-000000000000';
      const expenseWithNonExistentParticipant = {
        name: 'Taxi',
        amount: 2500,
        category: 'transport',
        paidById: nonExistentId,
      };

      const response = await api.post(
        `/api/trips/${tripId}/expenses`,
        expenseWithNonExistentParticipant,
      );

      expect(response.status).toBe(404);
    });
  });

  describe('GET /api/trips/:tripId/expenses/:expenseId', () => {
    it('should return an expense by ID', async () => {
      // Create a test expense
      const expense = await api.createExpense(tripId, {
        name: 'Lunch',
        amount: 1500, // $15.00
        category: 'food',
        date: '2023-06-04',
      });

      const response = await api.get(
        `/api/trips/${tripId}/expenses/${expense.id}`,
      );

      expect(response.status).toBe(200);
      expect(response.body.id).toBe(expense.id);
      expect(response.body.name).toBe('Lunch');
      expect(response.body.amount).toBe(1500);
      expect(response.body.category).toBe('food');
    });

    it('should return 404 for non-existent expense ID', async () => {
      const nonExistentId = '00000000-0000-0000-0000-000000000000';
      const response = await api.get(
        `/api/trips/${tripId}/expenses/${nonExistentId}`,
      );

      expect(response.status).toBe(404);
    });
  });

  describe('PUT /api/trips/:tripId/expenses/:expenseId', () => {
    it('should update an existing expense', async () => {
      // Create a test expense
      const expense = await api.createExpense(tripId, {
        name: 'Souvenir',
        amount: 1000, // $10.00
        category: 'other',
        date: '2023-06-08',
      });

      const updateData = {
        name: 'Expensive Souvenir',
        amount: 2000, // $20.00
      };

      const response = await api.put(
        `/api/trips/${tripId}/expenses/${expense.id}`,
        updateData,
      );

      expect(response.status).toBe(200);
      expect(response.body.id).toBe(expense.id);
      expect(response.body.name).toBe(updateData.name);
      expect(response.body.amount).toBe(updateData.amount);
      expect(response.body.category).toBe(expense.category); // Should remain unchanged
    });

    it('should update the payer of an expense', async () => {
      // Create a test expense
      const expense = await api.createExpense(tripId, {
        name: 'Breakfast',
        amount: 800, // $8.00
        category: 'food',
        date: '2023-06-09',
      });

      // Get the trip with participants
      const tripResponse = await api.get(`/api/trips/${tripId}`);
      const participant = tripResponse.body.participants[1]; // Use the second participant

      const updateData = {
        paidById: participant.id,
      };

      const response = await api.put(
        `/api/trips/${tripId}/expenses/${expense.id}`,
        updateData,
      );

      expect(response.status).toBe(200);
      expect(response.body.paidById).toBe(participant.id);
    });

    it('should return 404 for updating non-existent expense', async () => {
      const nonExistentId = '00000000-0000-0000-0000-000000000000';
      const updateData = {
        name: 'Updated Name',
      };

      const response = await api.put(
        `/api/trips/${tripId}/expenses/${nonExistentId}`,
        updateData,
      );

      expect(response.status).toBe(404);
    });

    it('should allow partial updates', async () => {
      // Create a test expense
      const expense = await api.createExpense(tripId, {
        name: 'Snacks',
        amount: 500, // $5.00
        category: 'food',
        date: '2023-06-07',
      });

      // Only update the name
      const updateData = {
        name: 'Healthy Snacks',
      };

      const response = await api.put(
        `/api/trips/${tripId}/expenses/${expense.id}`,
        updateData,
      );

      expect(response.status).toBe(200);
      expect(response.body.name).toBe(updateData.name);
      expect(response.body.amount).toBe(expense.amount); // Should remain unchanged
      expect(response.body.category).toBe(expense.category); // Should remain unchanged
      expect(response.body.date).toBe(expense.date); // Should remain unchanged
    });
  });

  describe('DELETE /api/trips/:tripId/expenses/:expenseId', () => {
    it('should delete an existing expense', async () => {
      // Create a test expense
      const expense = await api.createExpense(tripId, {
        name: 'Parking',
        amount: 1200, // $12.00
        category: 'transport',
        date: '2023-06-06',
      });

      const deleteResponse = await api.delete(
        `/api/trips/${tripId}/expenses/${expense.id}`,
      );
      expect(deleteResponse.status).toBe(204);

      // Verify the expense is deleted
      const getResponse = await api.get(
        `/api/trips/${tripId}/expenses/${expense.id}`,
      );
      expect(getResponse.status).toBe(404);
    });

    it('should return 404 for deleting non-existent expense', async () => {
      const nonExistentId = '00000000-0000-0000-0000-000000000000';
      const response = await api.delete(
        `/api/trips/${tripId}/expenses/${nonExistentId}`,
      );

      expect(response.status).toBe(404);
    });
  });

  describe('Edge Cases', () => {
    it('should handle very large expense amounts', async () => {
      const largeExpense = {
        name: 'Luxury Hotel',
        amount: 1000000, // $10,000.00
        category: 'accommodation',
        date: '2023-06-05',
      };

      const response = await api.post(
        `/api/trips/${tripId}/expenses`,
        largeExpense,
      );

      expect(response.status).toBe(201);
      expect(response.body.amount).toBe(largeExpense.amount);
    });

    it('should reject negative expense amounts', async () => {
      const negativeExpense = {
        name: 'Refund',
        amount: -1000, // -$10.00
        category: 'other',
        date: '2023-06-07',
      };

      const response = await api.post(
        `/api/trips/${tripId}/expenses`,
        negativeExpense,
      );

      expect(response.status).toBe(400);
    });

    it('should reject zero expense amounts', async () => {
      const zeroExpense = {
        name: 'Free Item',
        amount: 0,
        category: 'other',
        date: '2023-06-08',
      };

      const response = await api.post(
        `/api/trips/${tripId}/expenses`,
        zeroExpense,
      );

      expect(response.status).toBe(400);
    });

    it('should handle expenses with future dates', async () => {
      // Get a date 1 year in the future
      const futureDate = new Date();
      futureDate.setFullYear(futureDate.getFullYear() + 1);
      const futureDateString = futureDate.toISOString().split('T')[0]; // Format as YYYY-MM-DD

      const futureExpense = {
        name: 'Future Expense',
        amount: 5000,
        category: 'other',
        date: futureDateString,
      };

      const response = await api.post(
        `/api/trips/${tripId}/expenses`,
        futureExpense,
      );

      expect(response.status).toBe(201);
      expect(response.body.date).toBe(futureDateString);
    });
  });
});
