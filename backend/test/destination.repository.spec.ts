// import { TestDatabase } from './helpers/database';
// import { DestinationRepository } from '../src/database/repository/destination.repository';

// describe('DestinationRepository Integration Tests', () => {
//   const testDatabase = new TestDatabase();
//   let repository: DestinationRepository;

//   beforeAll(async () => {
//     await testDatabase.setup();
//     repository = new DestinationRepository(testDatabase.database);
//   });

//   afterAll(async () => {
//     await testDatabase.teardown();
//   });

//   describe('CRUD Operations', () => {
//     it('should create and retrieve a destination', async () => {
//       // Arrange
//       const destinationData = {
//         name: 'Paris',
//         description: 'City of Love',
//         location: 'France',
//       };

//       // Act
//       const createdDestination = await repository.createDestination(destinationData);
//       const retrievedDestination = await repository.getDestinationById(createdDestination.id);

//       // Assert
//       expect(retrievedDestination).toBeDefined();
//       expect(retrievedDestination?.name).toBe(destinationData.name);
//       expect(retrievedDestination?.description).toBe(destinationData.description);
//       expect(retrievedDestination?.location).toBe(destinationData.location);
//     });

//     it('should update a destination', async () => {
//       // Arrange
//       const destinationData = {
//         name: 'London',
//         description: 'Big Ben and more',
//         location: 'UK',
//       };
//       const createdDestination = await repository.createDestination(destinationData);

//       // Act
//       const updateData = {
//         name: 'London City',
//         description: 'Capital of England',
//       };
//       const updatedDestination = await repository.updateDestination(
//         createdDestination.id,
//         updateData,
//       );

//       // Assert
//       expect(updatedDestination.name).toBe(updateData.name);
//       expect(updatedDestination.description).toBe(updateData.description);
//       expect(updatedDestination.location).toBe(destinationData.location); // Unchanged
//     });

//     it('should delete a destination', async () => {
//       // Arrange
//       const destinationData = {
//         name: 'Berlin',
//         description: 'Historic city',
//         location: 'Germany',
//       };
//       const createdDestination = await repository.createDestination(destinationData);

//       // Act
//       await repository.deleteDestination(createdDestination.id);
//       const retrievedDestination = await repository.getDestinationById(createdDestination.id);

//       // Assert
//       expect(retrievedDestination).toBeNull();
//     });
//   });

//   describe('Search Operations', () => {
//     it('should search destinations by name', async () => {
//       // Arrange
//       await repository.createDestination({
//         name: 'Tokyo',
//         description: 'Japanese capital',
//         location: 'Japan',
//       });
//       await repository.createDestination({
//         name: 'Kyoto',
//         description: 'Cultural city',
//         location: 'Japan',
//       });

//       // Act
//       const searchResults = await repository.searchDestinations('Tok');

//       // Assert
//       expect(searchResults).toHaveLength(1);
//       expect(searchResults[0].name).toBe('Tokyo');
//     });

//     it('should return empty array when no matches found', async () => {
//       // Act
//       const searchResults = await repository.searchDestinations('NonExistentPlace');

//       // Assert
//       expect(searchResults).toHaveLength(0);
//     });
//   });
// });