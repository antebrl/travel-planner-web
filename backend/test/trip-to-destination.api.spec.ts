import { destination } from '../src/database/schema/destination.schema';
import { tripsToDestinations } from '../src/database/schema/trip-to-destination.schema';
import { TestApi } from './helpers/api';

type Destination = typeof destination.$inferSelect;
type TripDestination = typeof tripsToDestinations.$inferSelect;

describe('Trip-to-Destination API Integration Tests', () => {
  const api = new TestApi();

  beforeAll(async () => {
    await api.setup();
  });

  afterAll(async () => {
    await api.teardown();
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

      const response = await api.post(
        `/api/trips/${trip.id}/destinations`,
        destinationToTrip,
      );

      expect(response.status).toBe(201);
      expect(response.body.destinations).toBeDefined();
      expect(
        response.body.destinations.some(
          ({ destination: d }: { destination: Destination }) =>
            d.id === destination.id,
        ),
      ).toBe(true);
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

      const response = await api.post(
        `/api/trips/${trip.id}/destinations`,
        newDestination,
      );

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

      const response = await api.post(
        `/api/trips/${nonExistentId}/destinations`,
        destinationToTrip,
      );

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

      const response = await api.post(
        `/api/trips/${trip.id}/destinations`,
        destinationToTrip,
      );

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

      const response = await api.get(
        `/api/trips/${trip.id}/destinations/${destination.id}`,
      );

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

      const response = await api.get(
        `/api/trips/${trip.id}/destinations/${destination.id}`,
      );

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

      const response = await api.put(
        `/api/trips/${trip.id}/destinations/${destination.id}`,
        updateData,
      );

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

      const response = await api.put(
        `/api/trips/${trip.id}/destinations/${destination.id}`,
        updateData,
      );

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

      const response = await api.delete(
        `/api/trips/${trip.id}/destinations/${destination.id}`,
      );

      expect(response.status).toBe(204);

      // Verify the destination is removed from the trip
      const getResponse = await api.get(
        `/api/trips/${trip.id}/destinations/${destination.id}`,
      );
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

      const response = await api.delete(
        `/api/trips/${trip.id}/destinations/${destination.id}`,
      );

      expect(response.status).toBe(404);
    });
  });

  describe('Filter trips by destination', () => {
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

      const response = await api.get(
        `/api/trips?destinationId=${destination.id}`,
      );

      expect(response.status).toBe(200);
      expect(response.body.some((t: Destination) => t.id === trip.id)).toBe(
        true,
      );
    });
  });

  describe('GET /api/trips/:tripId/destinations', () => {
    it('should get all destinations of a trip', async () => {
      // Create a trip
      const trip = await api.createTrip({
        name: 'European Tour',
        description: 'Visiting multiple cities',
      });

      // Create and add multiple destinations to the trip
      const destinations = await Promise.all([
        api.createDestination({
          name: 'Paris',
          description: 'City of Love',
        }),
        api.createDestination({
          name: 'Rome',
          description: 'Eternal City',
        }),
      ]);

      // Add destinations to trip
      await Promise.all(
        destinations.map((destination) =>
          api.addDestinationToTrip(trip.id, {
            destinationId: destination.id,
            startDate: '2023-09-01',
            endDate: '2023-09-05',
          }),
        ),
      );

      const response = await api.get(`/api/trips/${trip.id}/destinations`);

      expect(response.status).toBe(200);
      expect(response.body).toHaveLength(2);
      expect(
        response.body.every((d: TripDestination) =>
          destinations.some((dest) => dest.id === d.destinationId),
        ),
      ).toBe(true);
    });

    it('should return empty array for trip with no destinations', async () => {
      const trip = await api.createTrip({
        name: 'Empty Trip',
        description: 'No destinations yet',
      });

      const response = await api.get(`/api/trips/${trip.id}/destinations`);

      expect(response.status).toBe(200);
      expect(response.body).toHaveLength(0);
    });

    it('should return 404 for non-existent trip', async () => {
      const nonExistentId = '00000000-0000-0000-0000-000000000000';
      const response = await api.get(
        `/api/trips/${nonExistentId}/destinations`,
      );

      expect(response.status).toBe(404);
    });
  });
});
