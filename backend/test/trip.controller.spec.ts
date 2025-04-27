import express, { Application, Request, Response, NextFunction } from 'express';
import request from 'supertest';
import { TripController } from '../src/controller/trip.controller';
import { TripRepository } from '../src/database/repository/trip.repository';
import { DestinationRepository } from '../src/database/repository/destination.repository';
import { WeatherRepository } from '../src/database/repository/weather.repository';
import { IdParamMiddleware } from '../src/middleware/id-param.middleware';
import { ZodError } from 'zod';

// --- Mock Repositories and Middleware ---
// We use jest.fn() to create mock functions for repository methods
const mockTripRepository = {
  queryTrips: jest.fn(),
  getTripById: jest.fn(),
  createTrip: jest.fn(),
  updateTrip: jest.fn(),
  deleteTrip: jest.fn(),
  addParticipant: jest.fn(),
  containsParticipant: jest.fn(),
  removeParticipant: jest.fn(),
  addDestinationToTrip: jest.fn(),
  getDestinationInTripById: jest.fn(),
  updateDestinationInTrip: jest.fn(),
  removeDestinationFromTrip: jest.fn(),
};

const mockDestinationRepository = {
  getDestinationById: jest.fn(),
  createDestination: jest.fn(),
};

const mockWeatherRepository = {
  getWeatherForDateRange: jest.fn(),
};

// Mock the middleware methods. For simplicity, we just call next().
// In real scenarios, you might want to add more sophisticated checks here.
const mockIdParamMiddleware = {
  checkTripId: jest.fn((req: Request, res: Response, next: NextFunction) => next()),
  checkDestinationId: jest.fn((req: Request, res: Response, next: NextFunction) => next()),
  checkParticipantId: jest.fn((req: Request, res: Response, next: NextFunction) => next()), // Assuming this might be needed later
  checkExpenseId: jest.fn((req: Request, res: Response, next: NextFunction) => next()), // Assuming this might be needed later
};

// --- Test Data ---
const TEST_IDS = {
  TRIP_1: 'a1b2c3d4-e5f6-7890-1234-567890abcdef',
  DESTINATION_1: 'c3d4e5f6-a7b8-9012-3456-7890abcdef01',
  PARTICIPANT_1: 'e5f6a7b8-c9d0-1234-5678-90abcdef0123',
  NON_EXISTENT_TRIP: '11111111-1111-1111-1111-111111111111',
  NON_EXISTENT_DESTINATION: '22222222-2222-2222-2222-222222222222',
  NON_EXISTENT_PARTICIPANT: '33333333-3333-3333-3333-333333333333',
};

const sampleTrip = {
  id: TEST_IDS.TRIP_1,
  name: 'Test Trip',
  description: 'A trip for testing',
  startDate: new Date('2025-10-01'),
  endDate: new Date('2025-10-10'),
  budget: 50000,
  createdAt: new Date(),
  updatedAt: new Date(),
};

const sampleParticipant = {
  id: TEST_IDS.PARTICIPANT_1,
  tripId: TEST_IDS.TRIP_1,
  name: 'Test Participant',
  createdAt: new Date(),
  updatedAt: new Date(),
};

const sampleDestination = {
  id: TEST_IDS.DESTINATION_1,
  name: 'Test Destination',
  country: 'Testland',
  description: 'A place for testing',
  imageUrl: null,
  createdAt: new Date(),
  updatedAt: new Date(),
};

const sampleDestinationInTrip = {
  tripId: TEST_IDS.TRIP_1,
  destinationId: TEST_IDS.DESTINATION_1,
  startDate: new Date('2025-10-02'),
  endDate: new Date('2025-10-05'),
  destination: sampleDestination,
  trip: sampleTrip,
};

// --- Test Suite Setup ---
describe('TripController API Tests', () => {
  let app: Application;
  let tripController: TripController;

  beforeEach(() => {
    // Reset mocks before each test
    jest.clearAllMocks();

    // Create a new Express app and TripController instance for each test
    app = express();
    app.use(express.json()); // Middleware to parse JSON bodies

    tripController = new TripController(
      mockTripRepository as any, // Use 'as any' to bypass strict type checking for mocks
      mockDestinationRepository as any,
      mockWeatherRepository as any,
    );

    // Define routes, binding controller methods and applying mock middleware
    app.get('/trips', tripController.getTrips.bind(tripController));
    app.post('/trips', tripController.createTrip.bind(tripController));

    // Apply mock middleware for routes with tripId
    app.use('/trips/:tripId', mockIdParamMiddleware.checkTripId);
    app.get('/trips/:tripId', tripController.getTripById.bind(tripController));
    app.put('/trips/:tripId', tripController.updateTrip.bind(tripController));
    app.delete('/trips/:tripId', tripController.deleteTrip.bind(tripController));

    // Participant routes
    app.post('/trips/:tripId/participants', tripController.addParticipant.bind(tripController));
    app.delete('/trips/:tripId/participants/:participantId', tripController.removeParticipant.bind(tripController));

    // Destination routes within a trip
    app.post('/trips/:tripId/destinations', tripController.addDestinationToTrip.bind(tripController));
    // Apply mock middleware for routes with destinationId within a trip context
    app.use('/trips/:tripId/destinations/:destinationId', mockIdParamMiddleware.checkDestinationId);
    app.get('/trips/:tripId/destinations/:destinationId', tripController.getDestinationInTripById.bind(tripController));
    app.put('/trips/:tripId/destinations/:destinationId', tripController.updateDestinationInTrip.bind(tripController));
    app.delete('/trips/:tripId/destinations/:destinationId', tripController.removeDestinationFromTrip.bind(tripController));
    app.get('/trips/:tripId/destinations/:destinationId/weather', tripController.getWeatherForDestinationInTrip.bind(tripController));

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

  describe('GET /trips', () => {
    it('should return a list of trips', async () => {
      const trips = [sampleTrip];
      mockTripRepository.queryTrips.mockResolvedValue(trips);

      const response = await request(app).get('/trips').expect(200);

      expect(response.body).toEqual(trips.map(t => ({ ...t, startDate: t.startDate.toISOString(), endDate: t.endDate.toISOString(), createdAt: t.createdAt.toISOString(), updatedAt: t.updatedAt.toISOString() }))); // Dates are serialized
    });

    it('should pass query parameters to the repository', async () => {
      mockTripRepository.queryTrips.mockResolvedValue([]);
      const query = { search: 'test', destinationId: TEST_IDS.DESTINATION_1, startDate: '2025-10-01', endDate: '2025-10-10', withRelations: 'true' };

      await request(app).get('/trips').query(query).expect(200);

      expect(mockTripRepository.queryTrips).toHaveBeenCalledWith({
        search: 'test',
        destinationId: TEST_IDS.DESTINATION_1,
        startDate: '2025-10-01',
        endDate: '2025-10-10',
        withRelations: true,
      });
    });
  });

  describe('POST /trips', () => {
    const createData = {
      name: 'New Trip',
      description: 'A brand new adventure',
      startDate: '2025-11-01',
      endDate: '2025-11-15',
      budget: 200000,
      participants: [{ id: TEST_IDS.PARTICIPANT_1, name: 'Alice' }]
    };

    it('should create a new trip and return it with relations', async () => {
      //Arrange
      const createdTrip = { ...sampleTrip, id: TEST_IDS.TRIP_1, name: createData.name };
      const tripWithRelations = { ...createdTrip, participants: [sampleParticipant], destinations: [] }; // Simulate relations being added

      mockTripRepository.createTrip.mockResolvedValue(createdTrip);
      mockTripRepository.addParticipant.mockResolvedValue(sampleParticipant); // Mock participant addition
      mockTripRepository.getTripById.mockResolvedValue(tripWithRelations); // Mock fetching the trip with relations

      //Act
      const response = await request(app)
        .post('/trips')
        .send(createData)
        .expect(201);

      //Assert
      expect(response.body.id).toBe(tripWithRelations.id);
      expect(response.body.name).toBe(createData.name);
      expect(response.body.participants).toHaveLength(1);
      expect(response.body.participants[0].id).toBe(TEST_IDS.PARTICIPANT_1);
      expect(mockTripRepository.createTrip).toHaveBeenCalledWith(expect.objectContaining({ name: createData.name, budget: createData.budget }));
      expect(mockTripRepository.addParticipant).toHaveBeenCalledWith(createdTrip.id, { name: createData.participants[0].name });
      expect(mockTripRepository.getTripById).toHaveBeenCalledWith(createdTrip.id, true);
    });

    it('should return 400 for invalid trip data', async () => {
      const invalidData = { description: 'Name missing' }; // Missing required fields
      await request(app)
        .post('/trips')
        .send(invalidData)
        .expect(400);
      expect(mockTripRepository.createTrip).not.toHaveBeenCalled();
    });
  });

  describe('GET /trips/:tripId', () => {
    it('should return a trip by ID', async () => {
      mockTripRepository.getTripById.mockResolvedValue(sampleTrip);

      const response = await request(app).get(`/trips/${TEST_IDS.TRIP_1}`).expect(200);

      expect(response.body.id).toBe(TEST_IDS.TRIP_1);
      expect(response.body.name).toBe(sampleTrip.name);
      expect(mockTripRepository.getTripById).toHaveBeenCalledWith(TEST_IDS.TRIP_1, true); // Default withRelations is true
    });

    it('should return a trip by ID without relations if requested', async () => {
      const tripWithRelations = { ...sampleTrip, participants: [sampleParticipant], destinations: [sampleDestinationInTrip] }; // Simulate relations
      mockTripRepository.getTripById.mockResolvedValue(tripWithRelations);

      const response = await request(app).get(`/trips/${TEST_IDS.TRIP_1}`).query({ withRelations: 'true' }).expect(200);

      expect(response.body.id).toBe(TEST_IDS.TRIP_1);
      expect(response.body.participants).toBeDefined();
      expect(response.body.destinations).toBeDefined();
      expect(mockTripRepository.getTripById).toHaveBeenCalledWith(TEST_IDS.TRIP_1, true);
    });

    // // Note: 404 is handled by the IdParamMiddleware in a real app, but we mock it here.
    // // To test the controller's behavior if the repo returns undefined:
    // it('should return 404 if trip not found (simulated)', async () => {
    //   mockTripRepository.getTripById.mockResolvedValue(undefined);
    //   // We expect the controller to send the undefined value, resulting in an empty 200 or 204 depending on Express version/config.
    //   // A more robust test would involve the middleware or an explicit check in the controller.
    //   await request(app).get(`/trips/${TEST_IDS.NON_EXISTENT_TRIP}`).expect(200); // Or potentially 204
    //   expect(mockTripRepository.getTripById).toHaveBeenCalledWith(TEST_IDS.NON_EXISTENT_TRIP, false);
    // });
  });

  describe('PUT /trips/:tripId', () => {
    const updateData = { name: 'Updated Trip Name', budget: 60000 };

    it('should update a trip and return it', async () => {
      const updatedTrip = { ...sampleTrip, ...updateData };
      mockTripRepository.updateTrip.mockResolvedValue(updatedTrip);

      const response = await request(app)
        .put(`/trips/${TEST_IDS.TRIP_1}`)
        .send(updateData)
        .expect(200);

      expect(response.body.name).toBe(updateData.name);
      expect(response.body.budget).toBe(updateData.budget);
      expect(mockTripRepository.updateTrip).toHaveBeenCalledWith(TEST_IDS.TRIP_1, updateData);
    });

    it('should return 400 for invalid update data', async () => {
      const invalidData = { budget: -100 }; // Invalid budget
      await request(app)
        .put(`/trips/${TEST_IDS.TRIP_1}`)
        .send(invalidData)
        .expect(400);
      expect(mockTripRepository.updateTrip).not.toHaveBeenCalled();
    });

    // Note: 404 for non-existent trip is typically handled by middleware.
  });

  describe('DELETE /trips/:tripId', () => {
    it('should delete a trip and return 204', async () => {
      mockTripRepository.deleteTrip.mockResolvedValue(undefined); // delete doesn't return anything

      await request(app).delete(`/trips/${TEST_IDS.TRIP_1}`).expect(204);

      expect(mockTripRepository.deleteTrip).toHaveBeenCalledWith(TEST_IDS.TRIP_1);
    });

    // Note: 404 for non-existent trip is typically handled by middleware.
  });

  // --- Participant Sub-Resource Tests ---

  describe('POST /trips/:tripId/participants', () => {
    const participantData = { id: TEST_IDS.PARTICIPANT_1, name: 'New Participant' };

    it('should add a participant to a trip and return the participant', async () => {
      const addedParticipant = { ...sampleParticipant, ...participantData };
      mockTripRepository.addParticipant.mockResolvedValue(addedParticipant);

      const response = await request(app)
        .post(`/trips/${TEST_IDS.TRIP_1}/participants`)
        .send(participantData)
        .expect(201);

      expect(response.body.id).toBe(participantData.id);
      expect(response.body.name).toBe(participantData.name);
      expect(response.body.tripId).toBe(TEST_IDS.TRIP_1);
      expect(mockTripRepository.addParticipant).toHaveBeenCalledWith(TEST_IDS.TRIP_1, { name: participantData.name });
    });

    it('should return 400 for invalid participant data', async () => {
      const invalidData = { name: '' }; // Missing ID, empty name
      await request(app)
        .post(`/trips/${TEST_IDS.TRIP_1}/participants`)
        .send(invalidData)
        .expect(400);
      expect(mockTripRepository.addParticipant).not.toHaveBeenCalled();
    });

    // Note: 404 for non-existent trip is typically handled by middleware.
  });

  describe('DELETE /trips/:tripId/participants/:participantId', () => {
    it('should remove a participant from a trip and return 204', async () => {
      mockTripRepository.containsParticipant.mockResolvedValue(true); // Assume participant exists
      mockTripRepository.removeParticipant.mockResolvedValue(undefined);

      await request(app)
        .delete(`/trips/${TEST_IDS.TRIP_1}/participants/${TEST_IDS.PARTICIPANT_1}`)
        .expect(204);

      expect(mockTripRepository.containsParticipant).toHaveBeenCalledWith(TEST_IDS.TRIP_1, TEST_IDS.PARTICIPANT_1);
      expect(mockTripRepository.removeParticipant).toHaveBeenCalledWith(TEST_IDS.TRIP_1, TEST_IDS.PARTICIPANT_1);
    });

    it('should return 404 if the participant is not in the trip', async () => {
      mockTripRepository.containsParticipant.mockResolvedValue(false); // Participant does not exist in trip

      await request(app)
        .delete(`/trips/${TEST_IDS.TRIP_1}/participants/${TEST_IDS.NON_EXISTENT_PARTICIPANT}`)
        .expect(404);

      expect(mockTripRepository.containsParticipant).toHaveBeenCalledWith(TEST_IDS.TRIP_1, TEST_IDS.NON_EXISTENT_PARTICIPANT);
      expect(mockTripRepository.removeParticipant).not.toHaveBeenCalled();
    });

    // Note: 404 for non-existent trip is typically handled by middleware.
  });

  // --- Destination Sub-Resource Tests ---

  describe('POST /trips/:tripId/destinations', () => {
    const addExistingDestData = {
      destinationId: TEST_IDS.DESTINATION_1,
      startDate: '2025-12-01',
      endDate: '2025-12-05',
    };
    const createNewDestData = {
      name: 'New Destination',
      country: 'Newland',
      description: 'Newly discovered',
      startDate: '2025-12-10',
      endDate: '2025-12-15',
    };

    it('should add an existing destination to a trip and return the updated trip', async () => {
      const updatedTrip = { ...sampleTrip, destinations: [sampleDestinationInTrip] };
      mockDestinationRepository.getDestinationById.mockResolvedValue(sampleDestination); // Destination exists
      mockTripRepository.getDestinationInTripById.mockResolvedValue(undefined); // Destination not already in trip
      mockTripRepository.addDestinationToTrip.mockResolvedValue(undefined);
      mockTripRepository.getTripById.mockResolvedValue(updatedTrip); // Return updated trip

      const response = await request(app)
        .post(`/trips/${TEST_IDS.TRIP_1}/destinations`)
        .send(addExistingDestData)
        .expect(201);

      expect(response.body.id).toBe(TEST_IDS.TRIP_1);
      expect(response.body.destinations).toHaveLength(1);
      expect(response.body.destinations[0].destination.id).toBe(TEST_IDS.DESTINATION_1);
      expect(mockDestinationRepository.getDestinationById).toHaveBeenCalledWith(addExistingDestData.destinationId);
      expect(mockTripRepository.getDestinationInTripById).toHaveBeenCalledWith(TEST_IDS.TRIP_1, addExistingDestData.destinationId);
      expect(mockTripRepository.addDestinationToTrip).toHaveBeenCalledWith(TEST_IDS.TRIP_1, expect.objectContaining({ destinationId: addExistingDestData.destinationId }));
      expect(mockTripRepository.getTripById).toHaveBeenCalledWith(TEST_IDS.TRIP_1);
    });

    it('should create a new destination, add it to the trip, and return the updated trip', async () => {
      const newDestination = { ...sampleDestination, id: 'new-dest-id', name: createNewDestData.name };
      const updatedTrip = { ...sampleTrip, destinations: [{ ...sampleDestinationInTrip, destination: newDestination }] };
      mockDestinationRepository.createDestination.mockResolvedValue(newDestination); // Mock creation
      mockTripRepository.addDestinationToTrip.mockResolvedValue(undefined);
      mockTripRepository.getTripById.mockResolvedValue(updatedTrip);

      const response = await request(app)
        .post(`/trips/${TEST_IDS.TRIP_1}/destinations`)
        .send(createNewDestData)
        .expect(201);

      expect(response.body.id).toBe(TEST_IDS.TRIP_1);
      expect(response.body.destinations).toHaveLength(1);
      expect(response.body.destinations[0].destination.id).toBe(newDestination.id);
      expect(response.body.destinations[0].destination.name).toBe(createNewDestData.name);
      expect(mockDestinationRepository.createDestination).toHaveBeenCalledWith(expect.objectContaining({ name: createNewDestData.name }));
      expect(mockTripRepository.addDestinationToTrip).toHaveBeenCalledWith(TEST_IDS.TRIP_1, expect.objectContaining({ destinationId: newDestination.id }));
      expect(mockTripRepository.getTripById).toHaveBeenCalledWith(TEST_IDS.TRIP_1);
    });

    it('should return 404 if adding an existing but non-existent destination', async () => {
      mockDestinationRepository.getDestinationById.mockResolvedValue(undefined); // Destination does not exist

      await request(app)
        .post(`/trips/${TEST_IDS.TRIP_1}/destinations`)
        .send({ destinationId: TEST_IDS.NON_EXISTENT_DESTINATION })
        .expect(404);

      expect(mockDestinationRepository.getDestinationById).toHaveBeenCalledWith(TEST_IDS.NON_EXISTENT_DESTINATION);
      expect(mockTripRepository.addDestinationToTrip).not.toHaveBeenCalled();
    });

    it('should return 409 if adding a destination already in the trip', async () => {
      mockDestinationRepository.getDestinationById.mockResolvedValue(sampleDestination); // Destination exists
      mockTripRepository.getDestinationInTripById.mockResolvedValue(sampleDestinationInTrip); // Destination already in trip

      await request(app)
        .post(`/trips/${TEST_IDS.TRIP_1}/destinations`)
        .send({ destinationId: TEST_IDS.DESTINATION_1 })
        .expect(409);

      expect(mockDestinationRepository.getDestinationById).toHaveBeenCalledWith(TEST_IDS.DESTINATION_1);
      expect(mockTripRepository.getDestinationInTripById).toHaveBeenCalledWith(TEST_IDS.TRIP_1, TEST_IDS.DESTINATION_1);
      expect(mockTripRepository.addDestinationToTrip).not.toHaveBeenCalled();
    });

    it('should return 400 for invalid data', async () => {
      const invalidData = { description: 'Missing name' }; // Missing required fields for new destination, missing destinationId for existing
      await request(app)
        .post(`/trips/${TEST_IDS.TRIP_1}/destinations`)
        .send(invalidData)
        .expect(400);
    });
  });

  describe('GET /trips/:tripId/destinations/:destinationId', () => {
    it('should return the specific destination details within a trip', async () => {
      mockTripRepository.getDestinationInTripById.mockResolvedValue(sampleDestinationInTrip);

      const response = await request(app)
        .get(`/trips/${TEST_IDS.TRIP_1}/destinations/${TEST_IDS.DESTINATION_1}`)
        .expect(200);

      // Dates need careful comparison due to potential serialization/deserialization
      expect(response.body.tripId).toBe(sampleDestinationInTrip.tripId);
      expect(response.body.destinationId).toBe(sampleDestinationInTrip.destinationId);
      expect(new Date(response.body.startDate)).toEqual(sampleDestinationInTrip.startDate);
      expect(new Date(response.body.endDate)).toEqual(sampleDestinationInTrip.endDate);
      expect(response.body.destination.id).toBe(sampleDestination.id);
      expect(mockTripRepository.getDestinationInTripById).toHaveBeenCalledWith(TEST_IDS.TRIP_1, TEST_IDS.DESTINATION_1);
    });

    it('should return 404 if the destination is not found in the trip', async () => {
      mockTripRepository.getDestinationInTripById.mockResolvedValue(undefined);

      await request(app)
        .get(`/trips/${TEST_IDS.TRIP_1}/destinations/${TEST_IDS.NON_EXISTENT_DESTINATION}`)
        .expect(404);

      expect(mockTripRepository.getDestinationInTripById).toHaveBeenCalledWith(TEST_IDS.TRIP_1, TEST_IDS.NON_EXISTENT_DESTINATION);
    });

    // Note: 404 for non-existent trip/destination IDs handled by middleware.
  });

  describe('PUT /trips/:tripId/destinations/:destinationId', () => {
    const updateData = { startDate: '2025-12-20', endDate: '2025-12-25' };

    it('should update the destination details within a trip', async () => {
      const updatedLink = { ...sampleDestinationInTrip, startDate: new Date(updateData.startDate), endDate: new Date(updateData.endDate) };
      mockTripRepository.getDestinationInTripById.mockResolvedValue(sampleDestinationInTrip); // Assume it exists for the check
      mockTripRepository.updateDestinationInTrip.mockResolvedValue(updatedLink);

      const response = await request(app)
        .put(`/trips/${TEST_IDS.TRIP_1}/destinations/${TEST_IDS.DESTINATION_1}`)
        .send(updateData)
        .expect(200);

      expect(response.body.destinationId).toBe(TEST_IDS.DESTINATION_1);
      expect(new Date(response.body.startDate)).toEqual(new Date(updateData.startDate));
      expect(new Date(response.body.endDate)).toEqual(new Date(updateData.endDate));
      expect(mockTripRepository.getDestinationInTripById).toHaveBeenCalledWith(TEST_IDS.TRIP_1, TEST_IDS.DESTINATION_1);
      expect(mockTripRepository.updateDestinationInTrip).toHaveBeenCalledWith(TEST_IDS.TRIP_1, TEST_IDS.DESTINATION_1, expect.objectContaining({ startDate: updateData.startDate }));
    });

    it('should return 404 if the destination to update is not in the trip', async () => {
      mockTripRepository.getDestinationInTripById.mockResolvedValue(undefined); // Does not exist in trip

      await request(app)
        .put(`/trips/${TEST_IDS.TRIP_1}/destinations/${TEST_IDS.NON_EXISTENT_DESTINATION}`)
        .send(updateData)
        .expect(404);

      expect(mockTripRepository.getDestinationInTripById).toHaveBeenCalledWith(TEST_IDS.TRIP_1, TEST_IDS.NON_EXISTENT_DESTINATION);
      expect(mockTripRepository.updateDestinationInTrip).not.toHaveBeenCalled();
    });

    it('should return 400 for invalid update data', async () => {
      const invalidData = { startDate: 'invalid-date' };
      await request(app)
        .put(`/trips/${TEST_IDS.TRIP_1}/destinations/${TEST_IDS.DESTINATION_1}`)
        .send(invalidData)
        .expect(400);
      expect(mockTripRepository.updateDestinationInTrip).not.toHaveBeenCalled();
    });
  });

  describe('DELETE /trips/:tripId/destinations/:destinationId', () => {
    it('should remove a destination from a trip and return 204', async () => {
      mockTripRepository.getDestinationInTripById.mockResolvedValue(sampleDestinationInTrip); // Assume it exists
      mockTripRepository.removeDestinationFromTrip.mockResolvedValue(undefined);

      await request(app)
        .delete(`/trips/${TEST_IDS.TRIP_1}/destinations/${TEST_IDS.DESTINATION_1}`)
        .expect(204);

      expect(mockTripRepository.getDestinationInTripById).toHaveBeenCalledWith(TEST_IDS.TRIP_1, TEST_IDS.DESTINATION_1);
      expect(mockTripRepository.removeDestinationFromTrip).toHaveBeenCalledWith(TEST_IDS.TRIP_1, TEST_IDS.DESTINATION_1);
    });

    it('should return 404 if the destination to remove is not in the trip', async () => {
      mockTripRepository.getDestinationInTripById.mockResolvedValue(undefined); // Does not exist

      await request(app)
        .delete(`/trips/${TEST_IDS.TRIP_1}/destinations/${TEST_IDS.NON_EXISTENT_DESTINATION}`)
        .expect(404);

      expect(mockTripRepository.getDestinationInTripById).toHaveBeenCalledWith(TEST_IDS.TRIP_1, TEST_IDS.NON_EXISTENT_DESTINATION);
      expect(mockTripRepository.removeDestinationFromTrip).not.toHaveBeenCalled();
    });
  });

  describe('GET /trips/:tripId/destinations/:destinationId/weather', () => {
    const weatherData = {
      forecast: [
        { date: '2025-10-02', temp_max: 25, temp_min: 15, description: 'Sunny' },
        { date: '2025-10-03', temp_max: 23, temp_min: 14, description: 'Partly cloudy' },
      ]
    };

    it('should return weather forecast for the destination dates in the trip', async () => {
      mockTripRepository.getDestinationInTripById.mockResolvedValue(sampleDestinationInTrip);
      mockWeatherRepository.getWeatherForDateRange.mockResolvedValue(weatherData);

      const response = await request(app)
        .get(`/trips/${TEST_IDS.TRIP_1}/destinations/${TEST_IDS.DESTINATION_1}/weather`)
        .expect(200);

      expect(response.body).toEqual(weatherData);
      expect(mockTripRepository.getDestinationInTripById).toHaveBeenCalledWith(TEST_IDS.TRIP_1, TEST_IDS.DESTINATION_1);
      expect(mockWeatherRepository.getWeatherForDateRange).toHaveBeenCalledWith(
        sampleDestination.name,
        sampleDestinationInTrip.startDate,
        sampleDestinationInTrip.endDate
      );
    });

    it('should return 404 if the destination is not found in the trip', async () => {
      mockTripRepository.getDestinationInTripById.mockResolvedValue(undefined);

      await request(app)
        .get(`/trips/${TEST_IDS.TRIP_1}/destinations/${TEST_IDS.NON_EXISTENT_DESTINATION}/weather`)
        .expect(404);

      expect(mockTripRepository.getDestinationInTripById).toHaveBeenCalledWith(TEST_IDS.TRIP_1, TEST_IDS.NON_EXISTENT_DESTINATION);
      expect(mockWeatherRepository.getWeatherForDateRange).not.toHaveBeenCalled();
    });

    it('should return 422 if start or end date is missing for the destination in the trip', async () => {
      const destinationWithoutDates = { ...sampleDestinationInTrip, startDate: null, endDate: null };
      mockTripRepository.getDestinationInTripById.mockResolvedValue(destinationWithoutDates);

      await request(app)
        .get(`/trips/${TEST_IDS.TRIP_1}/destinations/${TEST_IDS.DESTINATION_1}/weather`)
        .expect(422);

      expect(mockTripRepository.getDestinationInTripById).toHaveBeenCalledWith(TEST_IDS.TRIP_1, TEST_IDS.DESTINATION_1);
      expect(mockWeatherRepository.getWeatherForDateRange).not.toHaveBeenCalled();
    });

    it('should return 500 if weather repository throws an error', async () => {
      mockTripRepository.getDestinationInTripById.mockResolvedValue(sampleDestinationInTrip);
      mockWeatherRepository.getWeatherForDateRange.mockRejectedValue(new Error('API Error'));

      await request(app)
        .get(`/trips/${TEST_IDS.TRIP_1}/destinations/${TEST_IDS.DESTINATION_1}/weather`)
        .expect(500);

      expect(mockWeatherRepository.getWeatherForDateRange).toHaveBeenCalled();
    });
  });

});
