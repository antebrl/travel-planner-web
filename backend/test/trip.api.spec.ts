import { TestApi } from './helpers/api';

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
      const trip1 = await api.createTrip({
        name: 'Summer Vacation',
        description: 'Beach trip',
        startDate: '2023-07-01',
        endDate: '2023-07-15',
      });

      const trip2 = await api.createTrip({
        name: 'Winter Holiday',
        description: 'Ski trip',
        startDate: '2023-12-20',
        endDate: '2023-12-30',
      });

      const response = await api.get('/api/trips');

      expect(response.status).toBe(200);
      expect(response.body.length).toBeGreaterThanOrEqual(2);
      expect(response.body.map((t: any) => t.name)).toContain('Summer Vacation');
      expect(response.body.map((t: any) => t.name)).toContain('Winter Holiday');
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

      const response = await api.get('/api/trips?startDate=2023-03-01&endDate=2023-04-01');

      expect(response.status).toBe(200);
      expect(response.body.some((trip: any) => trip.name === 'Spring Break')).toBe(true);
      expect(response.body.every((trip: any) => trip.name !== 'Fall Getaway')).toBe(true);
    });

    it('should filter trips by destination', async () => {
      // Create a destination
      const destination = await api.createDestination({
        name: 'Paris',
        description: 'City of Love',
      });

      // Create a trip with this destination
      const trip = await api.createTrip({
        name: 'Paris Adventure',
        description: 'Exploring Paris',
        startDate: '2023-06-01',
        endDate: '2023-06-10',
      });

      // Add the destination to the trip
      await api.addDestinationToTrip(trip.id, {
        destinationId: destination.id,
        startDate: '2023-06-01',
        endDate: '2023-06-10',
      });

      const response = await api.get(`/api/trips?destinationId=${destination.id}`);

      expect(response.status).toBe(200);
      expect(response.body.some((t: any) => t.id === trip.id)).toBe(true);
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

    it('should return trip with relations when withRelations=true', async () => {
      // Create a trip with participants
      const trip = await api.createTrip({
        name: 'Group Trip',
        description: 'Friends getaway',
        participants: [
          { name: 'John' },
          { name: 'Jane' }
        ]
      });

      const response = await api.get(`/api/trips/${trip.id}?withRelations=true`);

      expect(response.status).toBe(200);
      expect(response.body.participants).toBeDefined();
      expect(response.body.participants.length).toBe(2);
      expect(response.body.participants.map((p: any) => p.name)).toContain('John');
      expect(response.body.participants.map((p: any) => p.name)).toContain('Jane');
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
        participants: [
          { name: 'Alice' },
          { name: 'Bob' }
        ]
      };

      const response = await api.post('/api/trips', newTrip);

      expect(response.status).toBe(201);
      expect(response.body.name).toBe(newTrip.name);
      expect(response.body.description).toBe(newTrip.description);
      expect(response.body.startDate).toBe(newTrip.startDate);
      expect(response.body.endDate).toBe(newTrip.endDate);
      expect(response.body.budget).toBe(newTrip.budget);
      expect(response.body.participants).toHaveLength(2);
      expect(response.body.participants.map((p: any) => p.name)).toContain('Alice');
      expect(response.body.participants.map((p: any) => p.name)).toContain('Bob');
      expect(response.body.id).toBeDefined();
      expect(response.body.createdAt).toBeDefined();
      expect(response.body.updatedAt).toBeDefined();
    });

    it('should return 400 for invalid trip data', async () => {
      const invalidTrip = {
        // Missing required name field
        description: 'Invalid trip'
      };

      const response = await api.post('/api/trips', invalidTrip);

      expect(response.status).toBe(400);
    });

    it('should validate date ranges', async () => {
      const tripWithInvalidDates = {
        name: 'Invalid Date Trip',
        startDate: '2023-12-15',
        endDate: '2023-12-01' // End date before start date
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

  describe('POST /api/trips/:tripId/participants', () => {
    it('should add a participant to a trip', async () => {
      const trip = await api.createTrip({
        name: 'Group Vacation',
        description: 'Friends trip',
      });

      const participant = {
        name: 'Charlie'
      };

      const response = await api.post(`/api/trips/${trip.id}/participants`, participant);

      expect(response.status).toBe(201);
      expect(response.body.name).toBe(participant.name);
      expect(response.body.tripId).toBe(trip.id);
    });

    it('should return 404 for adding participant to non-existent trip', async () => {
      const nonExistentId = '00000000-0000-0000-0000-000000000000';
      const participant = {
        name: 'Dave'
      };

      const response = await api.post(`/api/trips/${nonExistentId}/participants`, participant);

      expect(response.status).toBe(404);
    });
  });

  describe('DELETE /api/trips/:tripId/participants/:participantId', () => {
    it('should remove a participant from a trip', async () => {
      // Create a trip with a participant
      const trip = await api.createTrip({
        name: 'Family Reunion',
        description: 'Annual gathering',
        participants: [
          { name: 'Uncle Bob' }
        ]
      });

      const participantId = trip.participants[0].id;

      const response = await api.delete(`/api/trips/${trip.id}/participants/${participantId}`);

      expect(response.status).toBe(204);

      // Verify the participant is removed
      const getResponse = await api.get(`/api/trips/${trip.id}`);
      expect(getResponse.body.participants).toHaveLength(0);
    });

    it('should return 404 for removing non-existent participant', async () => {
      const trip = await api.createTrip({
        name: 'Small Group Trip',
        description: 'Just a few people',
      });

      const nonExistentId = '00000000-0000-0000-0000-000000000000';
      const response = await api.delete(`/api/trips/${trip.id}/participants/${nonExistentId}`);

      expect(response.status).toBe(404);
    });
  });

  describe('POST /api/trips/:tripId/destinations', () => {
    it('should add an existing destination to a trip', async () => {
      const trip = await api.createTrip({
        name: 'European Tour',
        description: 'Visiting multiple cities',
      });

      const destination = await api.createDestination({
        name: 'Rome',
        description: 'Eternal City',
      });

      const destinationToTrip = {
        destinationId: destination.id,
        startDate: '2023-09-01',
        endDate: '2023-09-05',
      };

      const response = await api.post(`/api/trips/${trip.id}/destinations`, destinationToTrip);

      expect(response.status).toBe(201);
      expect(response.body.destinations).toBeDefined();
      expect(response.body.destinations.some((d: any) => d.destination?.id === destination.id)).toBe(true);
    });

    it('should create and add a new destination to a trip', async () => {
      // Generate a unique destination name to avoid interference with other tests
      const uniqueDestinationName = `Tokyo-${Date.now()}`;

      const trip = await api.createTrip({
        name: 'Asian Adventure',
        description: 'Exploring Asia',
      });

      const newDestination = {
        name: uniqueDestinationName,
        description: 'Japanese capital',
        startDate: '2023-10-01',
        endDate: '2023-10-07',
      };

      const response = await api.post(`/api/trips/${trip.id}/destinations`, newDestination);

      expect(response.status).toBe(201);
      expect(response.body.destinations).toBeDefined();

      // Get the updated trip to verify the destination was added
      const updatedTripResponse = await api.get(`/api/trips/${trip.id}`);
      expect(updatedTripResponse.status).toBe(200);

      // Check if the destination was added to the trip
      let foundDestination = false;
      if (updatedTripResponse.body.destinations) {
        for (const d of updatedTripResponse.body.destinations) {
          if (d.destination && d.destination.name === uniqueDestinationName) {
            foundDestination = true;
            break;
          }
        }
      }

      expect(foundDestination).toBe(true);
    });

    it('should return 404 for adding destination to non-existent trip', async () => {
      const nonExistentId = '00000000-0000-0000-0000-000000000000';
      const destination = await api.createDestination({
        name: 'Berlin',
        description: 'German capital',
      });

      const destinationToTrip = {
        destinationId: destination.id,
      };

      const response = await api.post(`/api/trips/${nonExistentId}/destinations`, destinationToTrip);

      expect(response.status).toBe(404);
    });

    it('should return 404 for adding non-existent destination to trip', async () => {
      const trip = await api.createTrip({
        name: 'Mystery Tour',
        description: 'Unknown destinations',
      });

      const nonExistentId = '00000000-0000-0000-0000-000000000000';
      const destinationToTrip = {
        destinationId: nonExistentId,
      };

      const response = await api.post(`/api/trips/${trip.id}/destinations`, destinationToTrip);

      expect(response.status).toBe(404);
    });
  });

  describe('GET /api/trips/:tripId/destinations/:destinationId', () => {
    it('should get a destination in a trip', async () => {
      // Create a trip and destination
      const trip = await api.createTrip({
        name: 'Beach Vacation',
        description: 'Relaxing by the sea',
      });

      const destination = await api.createDestination({
        name: 'Maldives',
        description: 'Tropical paradise',
      });

      // Add destination to trip
      await api.addDestinationToTrip(trip.id, {
        destinationId: destination.id,
        startDate: '2023-07-10',
        endDate: '2023-07-20',
      });

      const response = await api.get(`/api/trips/${trip.id}/destinations/${destination.id}`);

      expect(response.status).toBe(200);
      expect(response.body.destinationId).toBe(destination.id);
      expect(response.body.tripId).toBe(trip.id);
      expect(response.body.startDate).toBe('2023-07-10');
      expect(response.body.endDate).toBe('2023-07-20');
    });

    it('should return 404 for destination not in trip', async () => {
      const trip = await api.createTrip({
        name: 'Short Trip',
        description: 'Quick getaway',
      });

      const destination = await api.createDestination({
        name: 'Venice',
        description: 'City of canals',
      });

      // Don't add the destination to the trip

      const response = await api.get(`/api/trips/${trip.id}/destinations/${destination.id}`);

      expect(response.status).toBe(404);
    });
  });

  describe('PUT /api/trips/:tripId/destinations/:destinationId', () => {
    it('should update a destination in a trip', async () => {
      // Create a trip and destination
      const trip = await api.createTrip({
        name: 'Island Hopping',
        description: 'Visiting multiple islands',
      });

      const destination = await api.createDestination({
        name: 'Bali',
        description: 'Indonesian paradise',
      });

      // Add destination to trip
      await api.addDestinationToTrip(trip.id, {
        destinationId: destination.id,
        startDate: '2023-08-01',
        endDate: '2023-08-05',
      });

      // Update the dates
      const updateData = {
        startDate: '2023-08-01',
        endDate: '2023-08-10', // Extended stay
      };

      const response = await api.put(`/api/trips/${trip.id}/destinations/${destination.id}`, updateData);

      expect(response.status).toBe(200);
      expect(response.body.startDate).toBe(updateData.startDate);
      expect(response.body.endDate).toBe(updateData.endDate);
    });

    it('should return 404 for updating destination not in trip', async () => {
      const trip = await api.createTrip({
        name: 'City Break',
        description: 'Urban exploration',
      });

      const destination = await api.createDestination({
        name: 'Prague',
        description: 'Czech capital',
      });

      // Don't add the destination to the trip

      const updateData = {
        startDate: '2023-09-01',
        endDate: '2023-09-05',
      };

      const response = await api.put(`/api/trips/${trip.id}/destinations/${destination.id}`, updateData);

      expect(response.status).toBe(404);
    });
  });

  describe('DELETE /api/trips/:tripId/destinations/:destinationId', () => {
    it('should remove a destination from a trip', async () => {
      // Create a trip and destination
      const trip = await api.createTrip({
        name: 'Cultural Tour',
        description: 'Museums and galleries',
      });

      const destination = await api.createDestination({
        name: 'Florence',
        description: 'Renaissance art',
      });

      // Add destination to trip
      await api.addDestinationToTrip(trip.id, {
        destinationId: destination.id,
      });

      const response = await api.delete(`/api/trips/${trip.id}/destinations/${destination.id}`);

      expect(response.status).toBe(204);

      // Verify the destination is removed from the trip
      const getResponse = await api.get(`/api/trips/${trip.id}/destinations/${destination.id}`);
      expect(getResponse.status).toBe(404);
    });

    it('should return 404 for removing destination not in trip', async () => {
      const trip = await api.createTrip({
        name: 'Adventure Trip',
        description: 'Outdoor activities',
      });

      const destination = await api.createDestination({
        name: 'Swiss Alps',
        description: 'Mountain range',
      });

      // Don't add the destination to the trip

      const response = await api.delete(`/api/trips/${trip.id}/destinations/${destination.id}`);

      expect(response.status).toBe(404);
    });
  });
});
