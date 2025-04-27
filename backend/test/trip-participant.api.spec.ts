import { tripParticipant } from '../src/database/schema/trip-participant.schema';
import { TestApi } from './helpers/api';


type Participant = typeof tripParticipant.$inferSelect;

describe('Trip Participant API Integration Tests', () => {
  const api = new TestApi();

  beforeAll(async () => {
    await api.setup();
  });

  afterAll(async () => {
    await api.teardown();
  });

  describe('POST /api/trips/:tripId/participants', () => {
    it('should add a participant to a trip', async () => {
      const trip = await api.createTrip({
        name: 'Group Vacation',
        description: 'Friends trip',
      });

      const participant = {
        name: 'Charlie',
      };

      const response = await api.post(
        `/api/trips/${trip.id}/participants`,
        participant,
      );

      expect(response.status).toBe(201);
      expect(response.body.name).toBe(participant.name);
      expect(response.body.tripId).toBe(trip.id);
    });

    it('should return 404 for adding participant to non-existent trip', async () => {
      const nonExistentId = '00000000-0000-0000-0000-000000000000';
      const participant = {
        name: 'Dave',
      };

      const response = await api.post(
        `/api/trips/${nonExistentId}/participants`,
        participant,
      );

      expect(response.status).toBe(404);
    });
  });

  describe('DELETE /api/trips/:tripId/participants/:participantId', () => {
    it('should remove a participant from a trip', async () => {
      // Create a trip with a participant
      const trip = await api.createTrip({
        name: 'Family Reunion',
        description: 'Annual gathering',
        participants: [{ name: 'Uncle Bob' }],
      });

      const participantId = trip.participants[0].id;

      const response = await api.delete(
        `/api/trips/${trip.id}/participants/${participantId}`,
      );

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
      const response = await api.delete(
        `/api/trips/${trip.id}/participants/${nonExistentId}`,
      );

      expect(response.status).toBe(404);
    });
  });

  describe('Trip with participants creation and retrieval', () => {
    it('should create a new trip with participants', async () => {
      const newTrip = {
        name: 'Cruise Vacation',
        description: 'Caribbean cruise',
        startDate: '2023-11-01',
        endDate: '2023-11-15',
        budget: 250000, // $2,500.00
        participants: [{ name: 'Alice' }, { name: 'Bob' }],
      };

      const response = await api.post('/api/trips', newTrip);

      expect(response.status).toBe(201);
      expect(response.body.participants).toHaveLength(2);
      expect(
        response.body.participants.map((p: Participant) => p.name),
      ).toContain('Alice');
      expect(
        response.body.participants.map((p: Participant) => p.name),
      ).toContain('Bob');
    });

    it('should return trip with participants when withRelations=true', async () => {
      const trip = await api.createTrip({
        name: 'Group Trip',
        description: 'Friends getaway',
        participants: [{ name: 'John' }, { name: 'Jane' }],
      });

      const response = await api.get(
        `/api/trips/${trip.id}?withRelations=true`,
      );

      expect(response.status).toBe(200);
      expect(response.body.participants).toBeDefined();
      expect(response.body.participants.length).toBe(2);
      expect(
        response.body.participants.map((p: Participant) => p.name),
      ).toContain('John');
      expect(
        response.body.participants.map((p: Participant) => p.name),
      ).toContain('Jane');
    });
  });
});
