import { trip } from '../src/database/schema/trip.schema';
import { TestApi } from './helpers/api';

type Trip = typeof trip.$inferSelect;

describe('Trip API Integration Tests', () => {
  const api = new TestApi();

  beforeAll(async () => {
    await api.setup();
  });

  afterAll(async () => {
    await api.teardown();
  });

  describe('GET /api/trips', () => {
    it('should return an empty array when no trips exist', async () => {
      const response = await api.get('/api/trips');

      expect(response.status).toBe(200);
      expect(response.body).toEqual([]);
    });

    it('should return all trips', async () => {
      // Create test trips
      await api.createTrip({
        name: 'Summer Vacation',
        description: 'Beach trip',
        startDate: '2023-07-01',
        endDate: '2023-07-15',
      });

      await api.createTrip({
        name: 'Winter Holiday',
        description: 'Ski trip',
        startDate: '2023-12-20',
        endDate: '2023-12-30',
      });

      const response = await api.get('/api/trips');

      expect(response.status).toBe(200);
      expect(response.body.length).toBeGreaterThanOrEqual(2);
      expect(response.body.map((t: Trip) => t.name)).toContain(
        'Summer Vacation',
      );
      expect(response.body.map((t: Trip) => t.name)).toContain(
        'Winter Holiday',
      );
    });

    it('should filter trips by search term', async () => {
      // Create test trips if they don't exist
      await api.createTrip({
        name: 'Business Trip',
        description: 'Conference',
        startDate: '2023-09-10',
        endDate: '2023-09-15',
      });

      await api.createTrip({
        name: 'Family Trip',
        description: 'Visiting relatives',
        startDate: '2023-10-01',
        endDate: '2023-10-10',
      });

      const response = await api.get('/api/trips?search=Business');

      expect(response.status).toBe(200);
      expect(response.body.length).toBeGreaterThanOrEqual(1);
      expect(response.body[0].name).toBe('Business Trip');
    });

    it('should filter trips by date range', async () => {
      // Create test trips if they don't exist
      await api.createTrip({
        name: 'Spring Break',
        description: 'College trip',
        startDate: '2023-03-10',
        endDate: '2023-03-20',
      });

      await api.createTrip({
        name: 'Fall Getaway',
        description: 'Autumn colors',
        startDate: '2023-10-15',
        endDate: '2023-10-20',
      });

      const response = await api.get(
        '/api/trips?startDate=2023-03-01&endDate=2023-04-01',
      );

      expect(response.status).toBe(200);
      expect(
        response.body.some((trip: Trip) => trip.name === 'Spring Break'),
      ).toBe(true);
      expect(
        response.body.every((trip: Trip) => trip.name !== 'Fall Getaway'),
      ).toBe(true);
    });
  });

  describe('GET /api/trips/:id', () => {
    it('should return a trip by ID', async () => {
      const trip = await api.createTrip({
        name: 'Mountain Hiking',
        description: 'Adventure in the mountains',
        startDate: '2023-08-01',
        endDate: '2023-08-10',
      });

      const response = await api.get(`/api/trips/${trip.id}`);

      expect(response.status).toBe(200);
      expect(response.body.id).toBe(trip.id);
      expect(response.body.name).toBe('Mountain Hiking');
      expect(response.body.description).toBe('Adventure in the mountains');
    });

    it('should return 404 for non-existent trip ID', async () => {
      const nonExistentId = '00000000-0000-0000-0000-000000000000';
      const response = await api.get(`/api/trips/${nonExistentId}`);

      expect(response.status).toBe(404);
    });
  });

  describe('POST /api/trips', () => {
    it('should create a new trip', async () => {
      const newTrip = {
        name: 'Cruise Vacation',
        description: 'Caribbean cruise',
        startDate: '2023-11-01',
        endDate: '2023-11-15',
        budget: 250000, // $2,500.00
      };

      const response = await api.post('/api/trips', newTrip);

      expect(response.status).toBe(201);
      expect(response.body.name).toBe(newTrip.name);
      expect(response.body.description).toBe(newTrip.description);
      expect(response.body.startDate).toBe(newTrip.startDate);
      expect(response.body.endDate).toBe(newTrip.endDate);
      expect(response.body.budget).toBe(newTrip.budget);
      expect(response.body.id).toBeDefined();
      expect(response.body.createdAt).toBeDefined();
      expect(response.body.updatedAt).toBeDefined();
    });

    it('should return 400 for invalid trip data', async () => {
      const invalidTrip = {
        // Missing required name field
        description: 'Invalid trip',
      };

      const response = await api.post('/api/trips', invalidTrip);

      expect(response.status).toBe(400);
    });

    it('should validate date ranges', async () => {
      const tripWithInvalidDates = {
        name: 'Invalid Date Trip',
        startDate: '2023-12-15',
        endDate: '2023-12-01', // End date before start date
      };

      const response = await api.post('/api/trips', tripWithInvalidDates);

      expect(response.status).toBe(400);
    });
  });

  describe('PUT /api/trips/:id', () => {
    it('should update an existing trip', async () => {
      const trip = await api.createTrip({
        name: 'Road Trip',
        description: 'Driving across the country',
        startDate: '2023-05-01',
        endDate: '2023-05-15',
      });

      const updateData = {
        name: 'Epic Road Trip',
        description: 'Driving across the USA',
        startDate: '2023-05-01',
        endDate: '2023-05-20', // Extended end date
      };

      const response = await api.put(`/api/trips/${trip.id}`, updateData);

      expect(response.status).toBe(200);
      expect(response.body.id).toBe(trip.id);
      expect(response.body.name).toBe(updateData.name);
      expect(response.body.description).toBe(updateData.description);
      expect(response.body.endDate).toBe(updateData.endDate);
    });

    it('should return 404 for updating non-existent trip', async () => {
      const nonExistentId = '00000000-0000-0000-0000-000000000000';
      const updateData = {
        name: 'Updated Name',
      };

      const response = await api.put(`/api/trips/${nonExistentId}`, updateData);

      expect(response.status).toBe(404);
    });

    it('should allow partial updates', async () => {
      const trip = await api.createTrip({
        name: 'Weekend Getaway',
        description: 'Short trip',
        startDate: '2023-04-15',
        endDate: '2023-04-17',
      });

      // Only update the name
      const updateData = {
        name: 'Extended Weekend',
      };

      const response = await api.put(`/api/trips/${trip.id}`, updateData);

      expect(response.status).toBe(200);
      expect(response.body.name).toBe(updateData.name);
      expect(response.body.description).toBe(trip.description); // Should remain unchanged
      expect(response.body.startDate).toBe(trip.startDate); // Should remain unchanged
      expect(response.body.endDate).toBe(trip.endDate); // Should remain unchanged
    });
  });

  describe('DELETE /api/trips/:id', () => {
    it('should delete an existing trip', async () => {
      const trip = await api.createTrip({
        name: 'Camping Trip',
        description: 'Outdoor adventure',
        startDate: '2023-06-15',
        endDate: '2023-06-20',
      });

      const deleteResponse = await api.delete(`/api/trips/${trip.id}`);
      expect(deleteResponse.status).toBe(204);

      // Verify the trip is deleted
      const getResponse = await api.get(`/api/trips/${trip.id}`);
      expect(getResponse.status).toBe(404);
    });

    it('should return 404 for deleting non-existent trip', async () => {
      const nonExistentId = '00000000-0000-0000-0000-000000000000';
      const response = await api.delete(`/api/trips/${nonExistentId}`);

      expect(response.status).toBe(404);
    });
  });
});
