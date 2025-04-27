import express, { Application, Request, Response, NextFunction } from 'express';
import request from 'supertest';
import { IdParamMiddleware } from '../src/middleware/id-param.middleware';
import { TripRepository } from '../src/database/repository/trip.repository';
import { DestinationRepository } from '../src/database/repository/destination.repository';
import { ExpenseRepository } from '../src/database/repository/expense.repository';
import { ZodError } from 'zod';

// --- Mock Repositories ---
const mockTripRepository = {
  getTripById: jest.fn(),
};

const mockDestinationRepository = {
  getDestinationById: jest.fn(),
};

const mockExpenseRepository = {
  getExpenseById: jest.fn(),
};

// --- Test Data ---
const TEST_IDS = {
  VALID_UUID: 'a1b2c3d4-e5f6-7890-1234-567890abcdef',
  VALID_UUID_2: 'b2c3d4e5-f6a7-8901-2345-67890abcdef0',
  VALID_UUID_3: 'c3d4e5f6-a7b8-9012-3456-7890abcdef01',
  NON_EXISTENT_UUID: '11111111-1111-1111-1111-111111111111',
  INVALID_UUID: 'not-a-uuid',
};

const sampleTrip = { id: TEST_IDS.VALID_UUID, name: 'Test Trip' };
const sampleDestination = { id: TEST_IDS.VALID_UUID_2, name: 'Test Destination' };
const sampleExpense = { id: TEST_IDS.VALID_UUID_3, description: 'Test Expense' };

// --- Test Suite Setup ---
describe('IdParamMiddleware Tests', () => {
  let app: Application;
  let idParamMiddleware: IdParamMiddleware;

  beforeEach(() => {
    jest.clearAllMocks();

    app = express();
    app.use(express.json());

    idParamMiddleware = new IdParamMiddleware(
      mockDestinationRepository as any,
      mockTripRepository as any,
      mockExpenseRepository as any
    );

    // Define test routes applying the middleware
    app.get('/trips/:tripId', idParamMiddleware.checkTripId, (req, res) => res.sendStatus(200));
    app.get('/destinations/:destinationId', idParamMiddleware.checkDestinationId, (req, res) => res.sendStatus(200));
    // For checkExpenseId, we need both tripId and expenseId in params
    app.get('/trips/:tripId/expenses/:expenseId', idParamMiddleware.checkTripId, idParamMiddleware.checkExpenseId, (req, res) => res.sendStatus(200));

    // Basic error handler for Zod validation errors
    app.use((err: Error, req: Request, res: Response, next: NextFunction) => {
      if (err instanceof ZodError) {
        res.status(400).json({ errors: err.errors });
      } else {
        // console.error("Unhandled error:", err); // Optional: log other errors
        res.status(500).json({ errors: ['Internal Server Error'] });
      }
    });
  });

  // --- Test Cases ---

  describe('checkTripId Middleware', () => {
    it('should call next() if trip ID is valid and trip exists', async () => {
      mockTripRepository.getTripById.mockResolvedValue(sampleTrip);

      await request(app)
        .get(`/trips/${TEST_IDS.VALID_UUID}`)
        .expect(200);

      expect(mockTripRepository.getTripById).toHaveBeenCalledWith(TEST_IDS.VALID_UUID, false);
    });

    it('should return 404 if trip ID is valid but trip does not exist', async () => {
      mockTripRepository.getTripById.mockResolvedValue(undefined);

      const response = await request(app)
        .get(`/trips/${TEST_IDS.NON_EXISTENT_UUID}`)
        .expect(404);

      expect(response.body.errors).toContain(`Trip ${TEST_IDS.NON_EXISTENT_UUID} not found`);
      expect(mockTripRepository.getTripById).toHaveBeenCalledWith(TEST_IDS.NON_EXISTENT_UUID, false);
    });

    it('should return 400 if trip ID is invalid (not a UUID)', async () => {
      const response = await request(app)
        .get(`/trips/${TEST_IDS.INVALID_UUID}`)
        .expect(400);

      expect(response.body.errors).toBeDefined();
      expect(response.body.errors[0].message).toBe('Invalid uuid'); // Zod error message
      expect(mockTripRepository.getTripById).not.toHaveBeenCalled();
    });
  });

  describe('checkDestinationId Middleware', () => {
    it('should call next() if destination ID is valid and destination exists', async () => {
      mockDestinationRepository.getDestinationById.mockResolvedValue(sampleDestination);

      await request(app)
        .get(`/destinations/${TEST_IDS.VALID_UUID_2}`)
        .expect(200);

      expect(mockDestinationRepository.getDestinationById).toHaveBeenCalledWith(TEST_IDS.VALID_UUID_2);
    });

    it('should return 404 if destination ID is valid but destination does not exist', async () => {
      mockDestinationRepository.getDestinationById.mockResolvedValue(undefined);

      const response = await request(app)
        .get(`/destinations/${TEST_IDS.NON_EXISTENT_UUID}`)
        .expect(404);

      expect(response.body.errors).toContain(`Destination ${TEST_IDS.NON_EXISTENT_UUID} not found`);
      expect(mockDestinationRepository.getDestinationById).toHaveBeenCalledWith(TEST_IDS.NON_EXISTENT_UUID);
    });

    it('should return 400 if destination ID is invalid (not a UUID)', async () => {
      const response = await request(app)
        .get(`/destinations/${TEST_IDS.INVALID_UUID}`)
        .expect(400);

      expect(response.body.errors).toBeDefined();
      expect(response.body.errors[0].message).toBe('Invalid uuid');
      expect(mockDestinationRepository.getDestinationById).not.toHaveBeenCalled();
    });
  });

  describe('checkExpenseId Middleware', () => {
    // This middleware runs *after* checkTripId in the test route setup
    it('should call next() if trip and expense IDs are valid and expense exists in trip', async () => {
      mockTripRepository.getTripById.mockResolvedValue(sampleTrip); // Assume trip exists for checkTripId
      mockExpenseRepository.getExpenseById.mockResolvedValue(sampleExpense);

      await request(app)
        .get(`/trips/${TEST_IDS.VALID_UUID}/expenses/${TEST_IDS.VALID_UUID_3}`)
        .expect(200);

      expect(mockTripRepository.getTripById).toHaveBeenCalledWith(TEST_IDS.VALID_UUID, false); // From checkTripId
      expect(mockExpenseRepository.getExpenseById).toHaveBeenCalledWith(TEST_IDS.VALID_UUID, TEST_IDS.VALID_UUID_3);
    });

    it('should return 404 if expense ID is valid but expense does not exist in the trip', async () => {
      mockTripRepository.getTripById.mockResolvedValue(sampleTrip); // Assume trip exists
      mockExpenseRepository.getExpenseById.mockResolvedValue(undefined);

      const response = await request(app)
        .get(`/trips/${TEST_IDS.VALID_UUID}/expenses/${TEST_IDS.NON_EXISTENT_UUID}`)
        .expect(404);

      expect(response.body.errors).toContain(`Expense ${TEST_IDS.NON_EXISTENT_UUID} not found in trip ${TEST_IDS.VALID_UUID}`);
      expect(mockTripRepository.getTripById).toHaveBeenCalledWith(TEST_IDS.VALID_UUID, false);
      expect(mockExpenseRepository.getExpenseById).toHaveBeenCalledWith(TEST_IDS.VALID_UUID, TEST_IDS.NON_EXISTENT_UUID);
    });

    it('should return 400 if expense ID is invalid (not a UUID)', async () => {
      mockTripRepository.getTripById.mockResolvedValue(sampleTrip); // Assume trip exists

      const response = await request(app)
        .get(`/trips/${TEST_IDS.VALID_UUID}/expenses/${TEST_IDS.INVALID_UUID}`)
        .expect(400);

      expect(response.body.errors).toBeDefined();
      expect(response.body.errors[0].message).toBe('Invalid uuid');
      expect(mockTripRepository.getTripById).toHaveBeenCalledWith(TEST_IDS.VALID_UUID, false); // checkTripId still runs
      expect(mockExpenseRepository.getExpenseById).not.toHaveBeenCalled(); // checkExpenseId fails validation
    });

    // Note: The case where the tripId is invalid is handled by the checkTripId middleware first
    it('should return 404 from checkTripId if trip ID is invalid, before checkExpenseId runs', async () => {
        mockTripRepository.getTripById.mockResolvedValue(undefined); // Trip doesn't exist

        await request(app)
          .get(`/trips/${TEST_IDS.NON_EXISTENT_UUID}/expenses/${TEST_IDS.VALID_UUID_3}`)
          .expect(404); // Expect 404 from checkTripId

        expect(mockTripRepository.getTripById).toHaveBeenCalledWith(TEST_IDS.NON_EXISTENT_UUID, false);
        expect(mockExpenseRepository.getExpenseById).not.toHaveBeenCalled(); // checkExpenseId should not be reached
      });
  });
});
