import { destination } from '../src/database/schema/destination.schema';
import { TestApi } from './helpers/api';

type Destination = typeof destination.$inferSelect;

describe('Destination API Integration Tests', () => {
  const api = new TestApi();

  beforeAll(async () => {
    await api.setup();
  });

  afterAll(async () => {
    await api.teardown();
  });

  describe('GET /api/destinations', () => {
    it('should return an empty array when no destinations exist', async () => {
      const response = await api.get('/api/destinations');

      expect(response.status).toBe(200);
      expect(response.body).toEqual([]);
    });

    it('should return all destinations', async () => {
      // Create test destinations
      await api.createDestination({
        name: 'Paris',
        description: 'City of Love',
      });

      await api.createDestination({
        name: 'London',
        description: 'Big Ben and more',
      });

      const response = await api.get('/api/destinations');

      expect(response.status).toBe(200);
      expect(response.body).toHaveLength(2);
      expect(response.body.map((d: Destination) => d.name)).toContain('Paris');
      expect(response.body.map((d: Destination) => d.name)).toContain('London');
    });

    it('should filter destinations by search term', async () => {
      // Create test destinations if they don't exist
      await api.createDestination({
        name: 'Tokyo',
        description: 'Japanese capital',
      });

      await api.createDestination({
        name: 'Kyoto',
        description: 'Cultural city',
      });

      const response = await api.get('/api/destinations?search=Tok');

      expect(response.status).toBe(200);
      expect(response.body).toHaveLength(1);
      expect(response.body[0].name).toBe('Tokyo');
    });
  });

  describe('GET /api/destinations/:id', () => {
    it('should return a destination by ID', async () => {
      const destination = await api.createDestination({
        name: 'Berlin',
        description: 'Historic city',
      });

      const response = await api.get(`/api/destinations/${destination.id}`);

      expect(response.status).toBe(200);
      expect(response.body.id).toBe(destination.id);
      expect(response.body.name).toBe('Berlin');
      expect(response.body.description).toBe('Historic city');
    });

    it('should return 404 for non-existent destination ID', async () => {
      const nonExistentId = '00000000-0000-0000-0000-000000000000';
      const response = await api.get(`/api/destinations/${nonExistentId}`);

      expect(response.status).toBe(404);
    });

    it('should return 400 for invalid destination ID format', async () => {
      const invalidId = 'not-a-uuid';
      const response = await api.get(`/api/destinations/${invalidId}`);

      expect(response.status).toBe(400);
    });
  });

  describe('POST /api/destinations', () => {
    it('should create a new destination', async () => {
      const newDestination = {
        name: 'Rome',
        description: 'Eternal City',
        images: ['https://example.com/rome.jpg'],
        activities: [
          { name: 'Visit Colosseum', address: 'Piazza del Colosseo' },
        ],
      };

      const response = await api.post('/api/destinations', newDestination);

      expect(response.status).toBe(201);
      expect(response.body.name).toBe(newDestination.name);
      expect(response.body.description).toBe(newDestination.description);
      expect(response.body.images).toEqual(newDestination.images);
      expect(response.body.activities).toEqual(newDestination.activities);
      expect(response.body.id).toBeDefined();
      expect(response.body.createdAt).toBeDefined();
      expect(response.body.updatedAt).toBeDefined();
    });

    it('should return 400 for invalid destination data', async () => {
      const invalidDestination = {
        // Missing required name field
        description: 'Invalid destination',
      };

      const response = await api.post('/api/destinations', invalidDestination);

      expect(response.status).toBe(400);
    });

    it('should validate image URLs', async () => {
      const destinationWithInvalidImage = {
        name: 'Invalid Image Destination',
        images: ['not-a-url'],
      };

      const response = await api.post(
        '/api/destinations',
        destinationWithInvalidImage,
      );

      expect(response.status).toBe(400);
    });
  });

  describe('PUT /api/destinations/:id', () => {
    it('should update an existing destination', async () => {
      const destination = await api.createDestination({
        name: 'Madrid',
        description: 'Spanish capital',
      });

      const updateData = {
        name: 'Madrid City',
        description: 'Capital of Spain',
      };

      const response = await api.put(
        `/api/destinations/${destination.id}`,
        updateData,
      );

      expect(response.status).toBe(200);
      expect(response.body.id).toBe(destination.id);
      expect(response.body.name).toBe(updateData.name);
      expect(response.body.description).toBe(updateData.description);
    });

    it('should return 404 for updating non-existent destination', async () => {
      const nonExistentId = '00000000-0000-0000-0000-000000000000';
      const updateData = {
        name: 'Updated Name',
      };

      const response = await api.put(
        `/api/destinations/${nonExistentId}`,
        updateData,
      );

      expect(response.status).toBe(404);
    });

    it('should allow partial updates', async () => {
      const destination = await api.createDestination({
        name: 'Barcelona',
        description: 'Coastal city',
      });

      // Only update the name
      const updateData = {
        name: 'Barcelona City',
      };

      const response = await api.put(
        `/api/destinations/${destination.id}`,
        updateData,
      );

      expect(response.status).toBe(200);
      expect(response.body.name).toBe(updateData.name);
      expect(response.body.description).toBe(destination.description); // Should remain unchanged
    });
  });

  describe('DELETE /api/destinations/:id', () => {
    it('should delete an existing destination', async () => {
      const destination = await api.createDestination({
        name: 'Vienna',
        description: 'City of Music',
      });

      const deleteResponse = await api.delete(
        `/api/destinations/${destination.id}`,
      );
      expect(deleteResponse.status).toBe(204);

      // Verify the destination is deleted
      const getResponse = await api.get(`/api/destinations/${destination.id}`);
      expect(getResponse.status).toBe(404);
    });

    it('should return 404 for deleting non-existent destination', async () => {
      const nonExistentId = '00000000-0000-0000-0000-000000000000';
      const response = await api.delete(`/api/destinations/${nonExistentId}`);

      expect(response.status).toBe(404);
    });
  });
});
