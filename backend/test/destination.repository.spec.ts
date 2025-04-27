import { TestDatabase } from './helpers/database';
import { DestinationRepository } from '../src/database/repository/destination.repository';
import { CreateDestination, UpdateDestination } from '../src/validation/body/destination.validation';
import { destination } from '../src/database/schema/destination.schema';

// Define constant IDs for testing
const TEST_IDS = {
  DESTINATION_1: 'd1d1d1d1-d1d1-d1d1-d1d1-d1d1d1d1d1d1',
  DESTINATION_2: 'd2d2d2d2-d2d2-d2d2-d2d2-d2d2d2d2d2d2',
  DESTINATION_3: 'd3d3d3d3-d3d3-d3d3-d3d3-d3d3d3d3d3d3',
  NON_EXISTENT_DESTINATION: 'eeeeeeee-eeee-eeee-eeee-eeeeeeeeeeee',
} as const;

describe('DestinationRepository Integration Tests', () => {
  const testDatabase = new TestDatabase();
  let repository: DestinationRepository;

  beforeAll(async () => {
    await testDatabase.setup();
    repository = new DestinationRepository(testDatabase.database);
  });

  afterAll(async () => {
    await testDatabase.teardown();
  });

  // Clear destination table before each test
  beforeEach(async () => {
    await testDatabase.database.delete(destination);
  });

  describe('createDestination', () => {
    it('should create a new destination successfully', async () => {
      const destinationData: CreateDestination = {
        id: TEST_IDS.DESTINATION_1,
        name: 'Rome',
        description: 'The Eternal City',
        images: ['http://example.com/rome.jpg'],
        activities: [{ name: 'Colosseum Tour', address: 'Piazza del Colosseo' }]
      };

      const createdDestination = await repository.createDestination(destinationData);

      expect(createdDestination).toBeDefined();
      expect(createdDestination.id).toBe(destinationData.id);
      expect(createdDestination.name).toBe(destinationData.name);
      expect(createdDestination.description).toBe(destinationData.description);
      expect(createdDestination.images).toEqual(destinationData.images);
      expect(createdDestination.activities).toEqual(destinationData.activities);
      
      // Verify the destination was actually persisted by fetching it from the database
      const fetchedDestination = await repository.getDestinationById(TEST_IDS.DESTINATION_1);
      expect(fetchedDestination).toBeDefined();
      expect(fetchedDestination!.id).toBe(destinationData.id);
      expect(fetchedDestination!.name).toBe(destinationData.name);
      expect(fetchedDestination!.description).toBe(destinationData.description);
      expect(fetchedDestination!.images).toEqual(destinationData.images);
      expect(fetchedDestination!.activities).toEqual(destinationData.activities);
    });
  });

  describe('getDestinationById', () => {
    beforeEach(async () => {
      // Create a destination to be fetched
      await repository.createDestination({ id: TEST_IDS.DESTINATION_1, name: 'Rome', description: 'Italy' });
    });

    it('should retrieve a destination by its ID', async () => {
      const foundDestination = await repository.getDestinationById(TEST_IDS.DESTINATION_1);

      expect(foundDestination).toBeDefined();
      expect(foundDestination?.id).toBe(TEST_IDS.DESTINATION_1);
      expect(foundDestination?.name).toBe('Rome');
    });

    it('should return undefined for a non-existent destination ID', async () => {
      const foundDestination = await repository.getDestinationById(TEST_IDS.NON_EXISTENT_DESTINATION);
      expect(foundDestination).toBeUndefined();
    });
  });

  describe('getDestinations', () => {
    beforeEach(async () => {
      // Create sample destinations for querying
      await repository.createDestination({ id: TEST_IDS.DESTINATION_1, name: 'Rome', description: 'Italy' });
      await repository.createDestination({ id: TEST_IDS.DESTINATION_2, name: 'Berlin', description: 'Germany' });
      await repository.createDestination({ id: TEST_IDS.DESTINATION_3, name: 'Barcelona', description: 'Spain' });
    });

    it('should return all destinations when no search term is provided', async () => {
      const destinations = await repository.getDestinations();
      expect(destinations).toHaveLength(3);
    });

    it('should filter destinations by search term (case-insensitive)', async () => {
      const destinations = await repository.getDestinations('rome');
      expect(destinations).toHaveLength(1);
      expect(destinations[0].name).toBe('Rome');
    });

    it('should filter destinations by partial search term', async () => {
      const destinations = await repository.getDestinations('ber');
      expect(destinations).toHaveLength(1); // Berlin
      const names = destinations.map(d => d.name).sort();
      expect(names).toEqual(['Berlin']);
    });

    it('should return an empty array if no destinations match the search term', async () => {
      const destinations = await repository.getDestinations('nonexistent');
      expect(destinations).toHaveLength(0);
    });
  });

  describe('updateDestination', () => {
    beforeEach(async () => {
      // Create a destination to be updated
      await repository.createDestination({ 
        id: TEST_IDS.DESTINATION_1, 
        name: 'Old Name', 
        description: 'Old Description',
        images: ['http://example.com/old.jpg'],
        activities: [{ name: 'Old Activity' }] 
      });
    });

    it('should update an existing destination successfully', async () => {
      const updateData: UpdateDestination = {
        name: 'New Name',
        description: 'New Description',
        images: ['http://example.com/new.jpg'],
      };

      const updatedDestination = await repository.updateDestination(TEST_IDS.DESTINATION_1, updateData);

      expect(updatedDestination).toBeDefined();
      expect(updatedDestination.id).toBe(TEST_IDS.DESTINATION_1);
      expect(updatedDestination.name).toBe(updateData.name);
      expect(updatedDestination.description).toBe(updateData.description);
      expect(updatedDestination.images).toEqual(updateData.images);
      
      // Verify the update was persisted by fetching the destination again
      const fetchedDestination = await repository.getDestinationById(TEST_IDS.DESTINATION_1);
      expect(fetchedDestination).toBeDefined();
      expect(fetchedDestination!.name).toBe(updateData.name);
      expect(fetchedDestination!.description).toBe(updateData.description);
      expect(fetchedDestination!.images).toEqual(updateData.images);
      // Activities should remain unchanged as they weren't updated
      expect(fetchedDestination!.activities).toEqual([{ name: 'Old Activity' }]);
    });

    it('should return undefined when trying to update a non-existent destination', async () => {
      const updateData: UpdateDestination = { name: 'Won\'t Update' };
      const updatedDestination = await repository.updateDestination(TEST_IDS.NON_EXISTENT_DESTINATION, updateData);
      expect(updatedDestination).toBeUndefined();
      
      // Verify that no new destination was created
      const destinations = await repository.getDestinations();
      expect(destinations).toHaveLength(1); // Only the one created in beforeEach
    });
  });

  describe('deleteDestination', () => {
    beforeEach(async () => {
      // Create a destination to be deleted
      await repository.createDestination({ id: TEST_IDS.DESTINATION_1, name: 'To Be Deleted', description: 'N/A' });
    });

    it('should delete an existing destination successfully', async () => {
      // Verify the destination exists before deletion
      let foundDestination = await repository.getDestinationById(TEST_IDS.DESTINATION_1);
      expect(foundDestination).toBeDefined();
      
      await repository.deleteDestination(TEST_IDS.DESTINATION_1);
      
      // Verify the destination no longer exists after deletion
      foundDestination = await repository.getDestinationById(TEST_IDS.DESTINATION_1);
      expect(foundDestination).toBeUndefined();
    });

    it('should not throw an error when trying to delete a non-existent destination', async () => {
      await expect(repository.deleteDestination(TEST_IDS.NON_EXISTENT_DESTINATION)).resolves.not.toThrow();
      
      // Verify that the existing destination wasn't affected
      const destinations = await repository.getDestinations();
      expect(destinations).toHaveLength(1);
      expect(destinations[0].id).toBe(TEST_IDS.DESTINATION_1);
    });
  });
});
