import { TestDatabase } from './helpers/database';
import { TripRepository } from '../src/database/repository/trip.repository';
import { DestinationRepository } from '../src/database/repository/destination.repository';
import { CreateTrip, UpdateTrip } from '../src/validation/body/trip.validation';
import { AddParticipant } from '../src/validation/body/participant.validation';
import { AddExistingDestinationToTrip, DestinationInTrip } from '../src/validation/body/trip-to-destination.validation';
import { trip } from '../src/database/schema/trip.schema';
import { tripParticipant } from '../src/database/schema/trip-participant.schema';
import { tripsToDestinations } from '../src/database/schema/trip-to-destination.schema';

// Define constant IDs for testing to ensure consistency and avoid magic strings
const TEST_IDS = {
  TRIP_1: 'a1b2c3d4-e5f6-7890-1234-567890abcdef',
  TRIP_2: 'b2c3d4e5-f6a7-8901-2345-67890abcdef0',
  TRIP_3: 'c3d4e5f6-a7b8-9012-3456-7890abcdef12', // Fixed: Added missing character to make valid UUID
  DESTINATION_1: 'c3d4e5f6-a7b8-9012-3456-7890abcdef01',
  DESTINATION_2: 'd4e5f6a7-b8c9-0123-4567-890abcdef012',
  PARTICIPANT_1: 'e5f6a7b8-c9d0-1234-5678-90abcdef0123',
  PARTICIPANT_2: 'f6a7b8c9-d0e1-2345-6789-0abcdef01234',
  NON_EXISTENT_TRIP: '11111111-1111-1111-1111-111111111111',
  NON_EXISTENT_DESTINATION: '22222222-2222-2222-2222-222222222222',
  NON_EXISTENT_PARTICIPANT: '33333333-3333-3333-3333-333333333333',
} as const;

// Define interfaces for the expected returned trip with relations
interface TripWithRelations {
  id: string;
  name: string;
  description: string | null;
  startDate: string | null;
  endDate: string | null;
  budget: number | null;
  imageUrl: string | null;
  createdAt: Date | null;
  updatedAt: Date | null;
  participants?: {
    id: string;
    tripId: string;
    name: string;
    createdAt: Date | null;
    updatedAt: Date | null;
  }[];
  destinations?: {
    tripId: string;
    destinationId: string;
    startDate: string | null;
    endDate: string | null;
    destination: {
      id: string;
      name: string;
      description: string | null;
      // other destination properties
    };
    trip?: any;
  }[];
}

describe('TripRepository Integration Tests', () => {
  const testDatabase = new TestDatabase();
  let tripRepository: TripRepository;
  let destinationRepository: DestinationRepository; // Needed for creating destinations to link

  beforeAll(async () => {
    await testDatabase.setup();
    tripRepository = new TripRepository(testDatabase.database);
    destinationRepository = new DestinationRepository(testDatabase.database);

    // Pre-populate destinations needed for tests
    await destinationRepository.createDestination({
      id: TEST_IDS.DESTINATION_1,
      name: 'Paris',
      description: 'City of Lights',
    });
    await destinationRepository.createDestination({
      id: TEST_IDS.DESTINATION_2,
      name: 'Tokyo',
      description: 'Vibrant Metropolis',
    });
  });

  afterAll(async () => {
    await testDatabase.teardown();
  });

  // Clear trip-related tables before each test to ensure isolation
  beforeEach(async () => {
    await testDatabase.database.delete(tripParticipant);
    await testDatabase.database.delete(tripsToDestinations);
    await testDatabase.database.delete(trip);
  });

  describe('createTrip', () => {
    it('should create a new trip successfully', async () => {
      const tripData: CreateTrip = {
        id: TEST_IDS.TRIP_1,
        name: 'European Adventure',
        description: 'A trip through Europe',
        startDate: '2025-06-01',
        endDate: '2025-06-15',
        budget: 300000, // in cents
      };

      const createdTrip = await tripRepository.createTrip(tripData);

      expect(createdTrip).toBeDefined();
      expect(createdTrip.id).toBe(tripData.id);
      expect(createdTrip.name).toBe(tripData.name);
      expect(createdTrip.description).toBe(tripData.description);
      expect(createdTrip.startDate).toEqual(tripData.startDate);
      expect(createdTrip.endDate).toEqual(tripData.endDate);
      expect(createdTrip.budget).toBe(tripData.budget);

      // Verify trip was actually persisted by fetching it from the database
      const fetchedTrip = await tripRepository.getTripById(TEST_IDS.TRIP_1);
      expect(fetchedTrip).toBeDefined();
      expect(fetchedTrip!.id).toBe(tripData.id);
      expect(fetchedTrip!.name).toBe(tripData.name);
      expect(fetchedTrip!.description).toBe(tripData.description);
      expect(fetchedTrip!.startDate).toEqual(tripData.startDate);
      expect(fetchedTrip!.endDate).toEqual(tripData.endDate);
      expect(fetchedTrip!.budget).toBe(tripData.budget);
    });
  });

  describe('getTripById', () => {
    let createdTripId: string;

    beforeEach(async () => {
      // Create a trip to be fetched
      const tripData: CreateTrip = {
        id: TEST_IDS.TRIP_1,
        name: 'Get Me Trip',
        startDate: '2025-07-01',
        endDate: '2025-07-10',
      };
      const trip = await tripRepository.createTrip(tripData);
      createdTripId = trip.id;

      // Add a participant and destination for relation testing
      await tripRepository.addParticipant(createdTripId, { name: 'Alice' });
      await tripRepository.addDestinationToTrip(createdTripId, { 
        destinationId: TEST_IDS.DESTINATION_1, 
        startDate: '2025-07-02', 
        endDate: '2025-07-05' 
      });
    });

    it('should retrieve a trip by its ID without relations', async () => {
      const foundTrip = await tripRepository.getTripById(createdTripId, false);

      expect(foundTrip).toBeDefined();
      expect(foundTrip!.id).toBe(createdTripId);
      expect(foundTrip!.name).toBe('Get Me Trip');
      // When relations are not included, these properties shouldn't exist
      expect((foundTrip as any).participants).toBeUndefined();
      expect((foundTrip as any).destinations).toBeUndefined();
    });

    it('should retrieve a trip by its ID including relations', async () => {
      const foundTrip = await tripRepository.getTripById(createdTripId, true) as TripWithRelations;

      expect(foundTrip).toBeDefined();
      expect(foundTrip.id).toBe(createdTripId);
      expect(foundTrip.name).toBe('Get Me Trip');
      // With relations, check the related data is included
      expect(foundTrip.participants).toBeDefined();
      expect(foundTrip.participants!.length).toBe(1);
      expect(foundTrip.participants![0].name).toBe('Alice');
      expect(foundTrip.destinations).toBeDefined();
      expect(foundTrip.destinations!.length).toBe(1);
      expect(foundTrip.destinations![0].destination.id).toBe(TEST_IDS.DESTINATION_1);
      expect(foundTrip.destinations![0].destination.name).toBe('Paris');
    });

    it('should return undefined for a non-existent trip ID', async () => {
      const foundTrip = await tripRepository.getTripById(TEST_IDS.NON_EXISTENT_TRIP);
      expect(foundTrip).toBeUndefined();
    });
  });

  describe('updateTrip', () => {
    let tripToUpdateId: string;

    beforeEach(async () => {
      const tripData: CreateTrip = {
        id: TEST_IDS.TRIP_1,
        name: 'Initial Name',
        description: 'Initial Description',
        startDate: '2025-08-01',
        endDate: '2025-08-10',
        budget: 100000,
      };
      const createdTrip = await tripRepository.createTrip(tripData);
      tripToUpdateId = createdTrip.id;
    });

    it('should update an existing trip successfully', async () => {
      const updateData: UpdateTrip = {
        name: 'Updated Name',
        description: 'Updated Description',
        budget: 150000,
      };

      const updatedTrip = await tripRepository.updateTrip(tripToUpdateId, updateData);

      expect(updatedTrip).toBeDefined();
      expect(updatedTrip.id).toBe(tripToUpdateId);
      expect(updatedTrip.name).toBe(updateData.name);
      expect(updatedTrip.description).toBe(updateData.description);
      expect(updatedTrip.budget).toBe(updateData.budget);
      // Ensure other fields remain unchanged
      expect(updatedTrip.startDate).toEqual('2025-08-01');

      // Verify the update was persisted by fetching the trip again
      const fetchedTrip = await tripRepository.getTripById(tripToUpdateId);
      expect(fetchedTrip).toBeDefined();
      expect(fetchedTrip!.name).toBe(updateData.name);
      expect(fetchedTrip!.description).toBe(updateData.description);
      expect(fetchedTrip!.budget).toBe(updateData.budget);
      expect(fetchedTrip!.startDate).toEqual('2025-08-01');
    });

    it('should return undefined when trying to update a non-existent trip', async () => {
      const updateData: UpdateTrip = { name: 'Won\'t Update' };
      const updatedTrip = await tripRepository.updateTrip(TEST_IDS.NON_EXISTENT_TRIP, updateData);
      expect(updatedTrip).toBeUndefined();
    });
  });

  describe('deleteTrip', () => {
    let tripToDeleteId: string;

    beforeEach(async () => {
      const tripData: CreateTrip = {
        id: TEST_IDS.TRIP_1,
        name: 'To Be Deleted',
      };
      const createdTrip = await tripRepository.createTrip(tripData);
      tripToDeleteId = createdTrip.id;
    });

    it('should delete an existing trip successfully', async () => {
      await tripRepository.deleteTrip(tripToDeleteId);
      const foundTrip = await tripRepository.getTripById(tripToDeleteId);
      expect(foundTrip).toBeUndefined();
    });

    it('should not throw an error when trying to delete a non-existent trip', async () => {
      await expect(tripRepository.deleteTrip(TEST_IDS.NON_EXISTENT_TRIP)).resolves.not.toThrow();
    });
  });

  describe('queryTrips', () => {
    beforeEach(async () => {
      // Create sample trips for querying
      await tripRepository.createTrip({ id: TEST_IDS.TRIP_1, name: 'Summer Vacation', startDate: '2025-07-15', endDate: '2025-07-25' });
      await tripRepository.createTrip({ id: TEST_IDS.TRIP_2, name: 'Winter Getaway', startDate: '2025-12-10', endDate: '2025-12-20' });
      await tripRepository.createTrip({ id: TEST_IDS.TRIP_3, name: 'Paris Weekend', startDate: '2025-09-05', endDate: '2025-09-08' });

      // Add destinations to trips for filtering
      await tripRepository.addDestinationToTrip(TEST_IDS.TRIP_1, { destinationId: TEST_IDS.DESTINATION_1 }); // Summer Vacation -> Paris
      await tripRepository.addDestinationToTrip(TEST_IDS.TRIP_3, { destinationId: TEST_IDS.DESTINATION_1 }); // Paris Weekend -> Paris
      await tripRepository.addDestinationToTrip(TEST_IDS.TRIP_2, { destinationId: TEST_IDS.DESTINATION_2 }); // Winter Getaway -> Tokyo
    });

    it('should return all trips when no filters are applied', async () => {
      const trips = await tripRepository.queryTrips({ withRelations: false });
      expect(trips).toHaveLength(3);
    });

    it('should filter trips by search term (case-insensitive)', async () => {
      const trips = await tripRepository.queryTrips({ withRelations: false, search: 'vacation' });
      expect(trips).toHaveLength(1);
      expect(trips[0].name).toBe('Summer Vacation');
    });

    it('should filter trips by destination ID', async () => {
      const trips = await tripRepository.queryTrips({ withRelations: false, destinationId: TEST_IDS.DESTINATION_1 });
      expect(trips).toHaveLength(2);
      const tripNames = trips.map(t => t.name).sort();
      expect(tripNames).toEqual(['Paris Weekend', 'Summer Vacation']);
    });

    it('should filter trips by start date', async () => {
      const trips = await tripRepository.queryTrips({ withRelations: false, startDate: '2025-10-01' });
      expect(trips).toHaveLength(1);
      expect(trips[0].name).toBe('Winter Getaway');
    });

    it('should filter trips by end date', async () => {
      const trips = await tripRepository.queryTrips({ withRelations: false, endDate: '2025-08-01' });
      expect(trips).toHaveLength(1);
      expect(trips[0].name).toBe('Summer Vacation');
    });

    it('should filter trips by date range', async () => {
      const trips = await tripRepository.queryTrips({ 
        withRelations: false, 
        startDate: '2025-07-01', 
        endDate: '2025-09-30' 
      });
      expect(trips).toHaveLength(2);
      const tripNames = trips.map(t => t.name).sort();
      expect(tripNames).toEqual(['Paris Weekend', 'Summer Vacation']);
    });

    it('should combine multiple filters (search and destination)', async () => {
      const trips = await tripRepository.queryTrips({ 
        withRelations: false, 
        search: 'weekend', 
        destinationId: TEST_IDS.DESTINATION_1 
      });
      expect(trips).toHaveLength(1);
      expect(trips[0].name).toBe('Paris Weekend');
    });

    it('should return trips with relations when requested', async () => {
      const trips = await tripRepository.queryTrips({ 
        withRelations: true, 
        destinationId: TEST_IDS.DESTINATION_1 
      }) as TripWithRelations[];
      
      expect(trips).toHaveLength(2);
      const parisWeekend = trips.find(t => t.name === 'Paris Weekend');
      expect(parisWeekend).toBeDefined();
      expect(parisWeekend?.destinations).toBeDefined();
      expect(parisWeekend?.destinations?.length).toBe(1);
      expect(parisWeekend?.destinations?.[0].destination.id).toBe(TEST_IDS.DESTINATION_1);
    });
  });

  describe('Participant Management', () => {
    let testTripId: string;

    beforeEach(async () => {
      const tripData: CreateTrip = { id: TEST_IDS.TRIP_1, name: 'Trip With Participants' };
      const createdTrip = await tripRepository.createTrip(tripData);
      testTripId = createdTrip.id;
    });

    describe('addParticipant', () => {
      it('should add a participant to a trip', async () => {
        const participantData: AddParticipant = { name: 'Alice' };
        const addedParticipant = await tripRepository.addParticipant(testTripId, participantData);

        expect(addedParticipant).toBeDefined();
        expect(addedParticipant.name).toBe(participantData.name);
        expect(addedParticipant.tripId).toBe(testTripId);

        // Verify by fetching the trip with relations
        const tripWithParticipants = await tripRepository.getTripById(testTripId, true) as TripWithRelations;
        expect(tripWithParticipants?.participants?.length).toBe(1);
        expect(tripWithParticipants?.participants?.[0].name).toBe('Alice');
      });
    });

    describe('containsParticipant', () => {
      let participantId: string;
      
      beforeEach(async () => {
        // Add a participant for checking and capture the assigned ID
        const participant = await tripRepository.addParticipant(testTripId, { name: 'Alice' });
        participantId = participant.id;
      });

      it('should return true if the participant is in the trip', async () => {
        const contains = await tripRepository.containsParticipant(testTripId, participantId);
        expect(contains).toBe(true);
      });

      it('should return false if the participant is not in the trip', async () => {
        const contains = await tripRepository.containsParticipant(testTripId, TEST_IDS.NON_EXISTENT_PARTICIPANT);
        expect(contains).toBe(false);
      });

      it('should return false if the trip does not exist', async () => {
        const contains = await tripRepository.containsParticipant(TEST_IDS.NON_EXISTENT_TRIP, participantId);
        expect(contains).toBe(false);
      });
    });

    describe('removeParticipant', () => {
      let participantId1: string;
      let participantId2: string;
      
      beforeEach(async () => {
        // Add participants to be removed and capture the assigned IDs
        const participant1 = await tripRepository.addParticipant(testTripId, { name: 'Alice' });
        const participant2 = await tripRepository.addParticipant(testTripId, { name: 'Bob' });
        participantId1 = participant1.id;
        participantId2 = participant2.id;
      });

      it('should remove a participant from a trip', async () => {
        await tripRepository.removeParticipant(testTripId, participantId1);

        const contains = await tripRepository.containsParticipant(testTripId, participantId1);
        expect(contains).toBe(false);

        // Verify the other participant remains
        const tripWithParticipants = await tripRepository.getTripById(testTripId, true) as TripWithRelations;
        expect(tripWithParticipants?.participants?.length).toBe(1);
        expect(tripWithParticipants?.participants?.[0].id).toBe(participantId2);
      });

      it('should not throw an error when removing a non-existent participant from a trip', async () => {
        await expect(tripRepository.removeParticipant(testTripId, TEST_IDS.NON_EXISTENT_PARTICIPANT)).resolves.not.toThrow();
        // Verify participants remain unchanged
        const tripWithParticipants = await tripRepository.getTripById(testTripId, true) as TripWithRelations;
        expect(tripWithParticipants?.participants?.length).toBe(2);
      });

      it('should not throw an error when removing a participant from a non-existent trip', async () => {
        await expect(tripRepository.removeParticipant(TEST_IDS.NON_EXISTENT_TRIP, participantId1)).resolves.not.toThrow();
      });
    });
  });

  describe('Destination Management in Trip', () => {
    let testTripId: string;

    beforeEach(async () => {
      const tripData: CreateTrip = { id: TEST_IDS.TRIP_1, name: 'Trip With Destinations' };
      const createdTrip = await tripRepository.createTrip(tripData);
      testTripId = createdTrip.id;
    });

    describe('addDestinationToTrip', () => {
      it('should add an existing destination to a trip', async () => {
        const destinationData: AddExistingDestinationToTrip = {
          destinationId: TEST_IDS.DESTINATION_1,
          startDate: '2025-09-10',
          endDate: '2025-09-15',
        };
        await tripRepository.addDestinationToTrip(testTripId, destinationData);

        // Verify by fetching the trip with relations
        const tripWithDestinations = await tripRepository.getTripById(testTripId, true) as TripWithRelations;
        expect(tripWithDestinations?.destinations?.length).toBe(1);
        expect(tripWithDestinations?.destinations?.[0].destination.id).toBe(TEST_IDS.DESTINATION_1);
        expect(tripWithDestinations?.destinations?.[0].startDate).toEqual(destinationData.startDate);
        expect(tripWithDestinations?.destinations?.[0].endDate).toEqual(destinationData.endDate);
      });

      it('should not add the same destination twice (onConflictDoNothing)', async () => {
        const destinationData: AddExistingDestinationToTrip = { destinationId: TEST_IDS.DESTINATION_1 };
        await tripRepository.addDestinationToTrip(testTripId, destinationData);
        await expect(tripRepository.addDestinationToTrip(testTripId, destinationData)).resolves.not.toThrow(); // Should not throw due to conflict

        const tripWithDestinations = await tripRepository.getTripById(testTripId, true) as TripWithRelations;
        expect(tripWithDestinations?.destinations?.length).toBe(1); // Still only one entry
      });
    });

    describe('getDestinationInTripById', () => {
      beforeEach(async () => {
        // Add a destination for checking
        await tripRepository.addDestinationToTrip(testTripId, { 
          destinationId: TEST_IDS.DESTINATION_1, 
          startDate: '2025-10-01', 
          endDate: '2025-10-05' 
        });
      });

      it('should retrieve details of a specific destination within a trip', async () => {
        const destinationInTrip = await tripRepository.getDestinationInTripById(testTripId, TEST_IDS.DESTINATION_1);

        expect(destinationInTrip).toBeDefined();
        expect(destinationInTrip?.tripId).toBe(testTripId);
        expect(destinationInTrip?.destinationId).toBe(TEST_IDS.DESTINATION_1);
        expect(destinationInTrip?.startDate).toEqual('2025-10-01');
        expect(destinationInTrip?.endDate).toEqual('2025-10-05');
        expect(destinationInTrip?.destination).toBeDefined();
        expect(destinationInTrip?.destination.name).toBe('Paris');
        expect(destinationInTrip?.trip).toBeDefined();
        expect(destinationInTrip?.trip.name).toBe('Trip With Destinations');
      });

      it('should return undefined if the destination is not in the trip', async () => {
        const destinationInTrip = await tripRepository.getDestinationInTripById(testTripId, TEST_IDS.DESTINATION_2);
        expect(destinationInTrip).toBeUndefined();
      });

      it('should return undefined if the trip does not exist', async () => {
        const destinationInTrip = await tripRepository.getDestinationInTripById(TEST_IDS.NON_EXISTENT_TRIP, TEST_IDS.DESTINATION_1);
        expect(destinationInTrip).toBeUndefined();
      });
    });

    describe('updateDestinationInTrip', () => {
      beforeEach(async () => {
        // Add a destination to be updated
        await tripRepository.addDestinationToTrip(testTripId, { 
          destinationId: TEST_IDS.DESTINATION_1, 
          startDate: '2025-11-01', 
          endDate: '2025-11-05' 
        });
      });

      it('should update the details (dates) of a destination within a trip', async () => {
        const updateData: DestinationInTrip = {
          startDate: '2025-11-02',
          endDate: '2025-11-06',
        };
        const updatedLink = await tripRepository.updateDestinationInTrip(testTripId, TEST_IDS.DESTINATION_1, updateData);

        expect(updatedLink).toBeDefined();
        expect(updatedLink.tripId).toBe(testTripId);
        expect(updatedLink.destinationId).toBe(TEST_IDS.DESTINATION_1);
        expect(updatedLink.startDate).toEqual(updateData.startDate);
        expect(updatedLink.endDate).toEqual(updateData.endDate);

        // Verify the update
        const fetchedLink = await tripRepository.getDestinationInTripById(testTripId, TEST_IDS.DESTINATION_1);
        expect(fetchedLink?.startDate).toEqual(updateData.startDate);
        expect(fetchedLink?.endDate).toEqual(updateData.endDate);
      });

      it('should return undefined if the destination is not in the trip being updated', async () => {
        const updateData: DestinationInTrip = { startDate: '2025-11-02' };
        const updatedLink = await tripRepository.updateDestinationInTrip(testTripId, TEST_IDS.DESTINATION_2, updateData);
        expect(updatedLink).toBeUndefined();
      });
    });

    describe('removeDestinationFromTrip', () => {
      beforeEach(async () => {
        // Add destinations to be removed
        await tripRepository.addDestinationToTrip(testTripId, { destinationId: TEST_IDS.DESTINATION_1 });
        await tripRepository.addDestinationToTrip(testTripId, { destinationId: TEST_IDS.DESTINATION_2 });
      });

      it('should remove a destination from a trip', async () => {
        await tripRepository.removeDestinationFromTrip(testTripId, TEST_IDS.DESTINATION_1);

        const destinationInTrip = await tripRepository.getDestinationInTripById(testTripId, TEST_IDS.DESTINATION_1);
        expect(destinationInTrip).toBeUndefined();

        // Verify the other destination remains
        const tripWithDestinations = await tripRepository.getTripById(testTripId, true) as TripWithRelations;
        expect(tripWithDestinations?.destinations?.length).toBe(1);
        expect(tripWithDestinations?.destinations?.[0].destination.id).toBe(TEST_IDS.DESTINATION_2);
      });

      it('should not throw an error when removing a non-existent destination from a trip', async () => {
        await expect(tripRepository.removeDestinationFromTrip(testTripId, TEST_IDS.NON_EXISTENT_DESTINATION)).resolves.not.toThrow();
        // Verify destinations remain unchanged
        const tripWithDestinations = await tripRepository.getTripById(testTripId, true) as TripWithRelations;
        expect(tripWithDestinations?.destinations?.length).toBe(2);
      });

      it('should not throw an error when removing a destination from a non-existent trip', async () => {
        await expect(tripRepository.removeDestinationFromTrip(TEST_IDS.NON_EXISTENT_TRIP, TEST_IDS.DESTINATION_1)).resolves.not.toThrow();
      });
    });
  });
});
