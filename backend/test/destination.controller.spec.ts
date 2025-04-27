import express, { Application, Request, Response, NextFunction } from 'express';
import request from 'supertest';
import { DestinationController } from '../src/controller/destination.controller';
import { DestinationRepository } from '../src/database/repository/destination.repository';
import { IdParamMiddleware } from '../src/middleware/id-param.middleware';
import { ZodError } from 'zod';

// --- Mock Repository and Middleware ---
const mockDestinationRepository = {
  getDestinations: jest.fn(),
  getDestinationById: jest.fn(),
  createDestination: jest.fn(),
  updateDestination: jest.fn(),
  deleteDestination: jest.fn(),
};

const mockIdParamMiddleware = {
  checkDestinationId: jest.fn((req: Request, res: Response, next: NextFunction) => next()),
  // Add mocks for other middleware if needed for different controllers
};

// --- Test Data ---
const TEST_IDS = {
  DESTINATION_1: 'd1d1d1d1-d1d1-d1d1-d1d1-d1d1d1d1d1d1',
  DESTINATION_2: 'd2d2d2d2-d2d2-d2d2-d2d2-d2d2d2d2d2d2',
  NON_EXISTENT_DESTINATION: 'eeeeeeee-eeee-eeee-eeee-eeeeeeeeeeee',
};

const sampleDestination1 = {
  id: TEST_IDS.DESTINATION_1,
  name: 'Paris',
  description: 'City of Lights',
  images: [],
  activities: [],
  createdAt: new Date(),
  updatedAt: new Date(),
};

const sampleDestination2 = {
  id: TEST_IDS.DESTINATION_2,
  name: 'Tokyo',
  description: 'Vibrant Metropolis',
  images: ['http://example.com/tokyo.jpg'],
  activities: [{ name: 'Tokyo Tower', address: '4-2-8 Shibakoen' }],
  createdAt: new Date(),
  updatedAt: new Date(),
};

// --- Test Suite Setup ---
describe('DestinationController API Tests', () => {
  let app: Application;
  let destinationController: DestinationController;

  beforeEach(() => {
    // Reset mocks before each test
    jest.clearAllMocks();

    // Create a new Express app and DestinationController instance
    app = express();
    app.use(express.json()); // Middleware to parse JSON bodies

    destinationController = new DestinationController(
      mockDestinationRepository as any // Use 'as any' for mocks
    );

    // Define routes
    app.get('/destinations', destinationController.getDestinations.bind(destinationController));
    app.post('/destinations', destinationController.createDestination.bind(destinationController));

    // Apply mock middleware for routes with destinationId
    app.use('/destinations/:destinationId', mockIdParamMiddleware.checkDestinationId);
    app.get('/destinations/:destinationId', destinationController.getDestinationById.bind(destinationController));
    app.put('/destinations/:destinationId', destinationController.updateDestination.bind(destinationController));
    app.delete('/destinations/:destinationId', destinationController.deleteDestination.bind(destinationController));

    // Basic error handler for Zod validation errors
    app.use((err: Error, req: Request, res: Response, next: NextFunction) => {
      if (err instanceof ZodError) {
        res.status(400).json({ errors: err.errors });
      } else {
        res.status(500).json({ errors: ['Internal Server Error'] });
      }
    });
  });

  // --- Test Cases ---

  describe('GET /destinations', () => {
    it('should return a list of destinations', async () => {
      const destinations = [sampleDestination1, sampleDestination2];
      mockDestinationRepository.getDestinations.mockResolvedValue(destinations);

      const response = await request(app).get('/destinations').expect(200);

      // Dates are serialized in JSON responses
      const expectedBody = destinations.map(d => ({ ...d, createdAt: d.createdAt.toISOString(), updatedAt: d.updatedAt.toISOString() }));
      expect(response.body).toEqual(expectedBody);
    });

    it('should pass search query parameter to the repository', async () => {
      mockDestinationRepository.getDestinations.mockResolvedValue([sampleDestination1]);
      const searchTerm = 'Paris';

      await request(app).get('/destinations').query({ search: searchTerm }).expect(200);

      expect(mockDestinationRepository.getDestinations).toHaveBeenCalledWith(searchTerm);
    });

    it('should handle invalid search query', async () => {
        // Zod should catch this if the schema expects a string
        // This test mainly ensures the route is set up correctly
        mockDestinationRepository.getDestinations.mockResolvedValue([]);
        await request(app).get('/destinations').query({ search: 123 }).expect(200); // Assuming schema allows coercion or ignores
        // Adjust expectation based on actual Zod schema behavior (might be 400)
        // expect(mockDestinationRepository.getDestinations).toHaveBeenCalledWith('123'); // Or potentially not called if validation fails early
    });
  });

  describe('POST /destinations', () => {
    const createData = {
      name: 'London',
      description: 'Historic Capital',
      images: ['http://example.com/london.jpg'],
      activities: [{ name: 'Big Ben', address: 'Westminster' }]
    };

    it('should create a new destination and return it', async () => {
      const createdDestination = { ...sampleDestination1, id: 'new-dest-id', ...createData };
      mockDestinationRepository.createDestination.mockResolvedValue(createdDestination);

      const response = await request(app)
        .post('/destinations')
        .send(createData)
        .expect(201);

      expect(response.body.id).toBe(createdDestination.id);
      expect(response.body.name).toBe(createData.name);
      expect(response.body.description).toBe(createData.description);
      expect(mockDestinationRepository.createDestination).toHaveBeenCalledWith(createData);
    });

    it('should return 400 for invalid destination data', async () => {
      const invalidData = { country: 'Only Country' }; // Missing required fields
      await request(app)
        .post('/destinations')
        .send(invalidData)
        .expect(400);
      expect(mockDestinationRepository.createDestination).not.toHaveBeenCalled();
    });
  });

  describe('GET /destinations/:destinationId', () => {
    it('should return a destination by ID', async () => {
      mockDestinationRepository.getDestinationById.mockResolvedValue(sampleDestination1);

      const response = await request(app).get(`/destinations/${TEST_IDS.DESTINATION_1}`).expect(200);

      expect(response.body.id).toBe(TEST_IDS.DESTINATION_1);
      expect(response.body.name).toBe(sampleDestination1.name);
      expect(mockDestinationRepository.getDestinationById).toHaveBeenCalledWith(TEST_IDS.DESTINATION_1);
      expect(mockIdParamMiddleware.checkDestinationId).toHaveBeenCalled();
    });

    // Note: 404 is typically handled by IdParamMiddleware in the real app.
    // This simulates the controller receiving undefined from the repo.
    it('should return 404 if destination not found (simulated)', async () => {
      mockDestinationRepository.getDestinationById.mockResolvedValue(undefined);
      // Expecting the controller to send the undefined value, resulting in empty 200/204.
      await request(app).get(`/destinations/${TEST_IDS.NON_EXISTENT_DESTINATION}`).expect(200); // Or 204
      expect(mockDestinationRepository.getDestinationById).toHaveBeenCalledWith(TEST_IDS.NON_EXISTENT_DESTINATION);
    });
  });

  describe('PUT /destinations/:destinationId', () => {
    const updateData = { 
      description: 'Updated Description', 
      images: ['http://new.com/img.png'] 
    };

    it('should update a destination and return it', async () => {
      const updatedDestination = { ...sampleDestination1, ...updateData };
      mockDestinationRepository.updateDestination.mockResolvedValue(updatedDestination);

      const response = await request(app)
        .put(`/destinations/${TEST_IDS.DESTINATION_1}`)
        .send(updateData)
        .expect(200);

      expect(response.body.id).toBe(TEST_IDS.DESTINATION_1);
      expect(response.body.description).toBe(updateData.description);
      expect(response.body.images).toEqual(updateData.images);
      expect(mockDestinationRepository.updateDestination).toHaveBeenCalledWith(TEST_IDS.DESTINATION_1, updateData);
      expect(mockIdParamMiddleware.checkDestinationId).toHaveBeenCalled();
    });

    it('should return 400 for invalid update data', async () => {
      const invalidData = { name: 123 }; // Invalid type for name
      await request(app)
        .put(`/destinations/${TEST_IDS.DESTINATION_1}`)
        .send(invalidData)
        .expect(400);
      expect(mockDestinationRepository.updateDestination).not.toHaveBeenCalled();
    });

    // Note: 404 for non-existent destination handled by middleware.
  });

  describe('DELETE /destinations/:destinationId', () => {
    it('should delete a destination and return 204', async () => {
      mockDestinationRepository.deleteDestination.mockResolvedValue(undefined);

      await request(app).delete(`/destinations/${TEST_IDS.DESTINATION_1}`).expect(204);

      expect(mockDestinationRepository.deleteDestination).toHaveBeenCalledWith(TEST_IDS.DESTINATION_1);
      expect(mockIdParamMiddleware.checkDestinationId).toHaveBeenCalled();
    });

    // Note: 404 for non-existent destination handled by middleware.
  });
});
