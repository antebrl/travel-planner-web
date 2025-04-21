// import { TestDatabase } from './helpers/database';
// import { TripRepository } from '../src/database/repository/trip.repository';
// import { DestinationRepository } from '../src/database/repository/destination.repository';

// const TEST_IDS = {
//   TRIP_1: '123e4567-e89b-12d3-a456-426614174000',
//   TRIP_2: '123e4567-e89b-12d3-a456-426614174001',
//   DESTINATION_1: '123e4567-e89b-12d3-a456-426614174002',
//   DESTINATION_2: '123e4567-e89b-12d3-a456-426614174003',
// } as const;

// describe('TripRepository Integration Tests', () => {
//   const testDatabase = new TestDatabase();
//   let tripRepository: TripRepository;
//   let destinationRepository: DestinationRepository;

//   beforeAll(async () => {
//     await testDatabase.setup();
//     tripRepository = new TripRepository(testDatabase.database);
//     destinationRepository = new DestinationRepository(testDatabase.database);
//   });

//   afterAll(async () => {
//     await testDatabase.teardown();
//   });

//   describe('CRUD Operations', () => {
//     it('should create and retrieve a trip', async () => {
//       // Arrange
//       const tripData = {
//         name: 'Summer Vacation',
//         description: 'A wonderful summer trip',
//         startDate: '2024-07-01',
//         endDate: '2024-07-15',
//       };

//       // Act
//       const createdTrip = await tripRepository.createTrip(tripData);
//       const retrievedTrip = await tripRepository.getTripById(createdTrip.id);

//       // Assert
//       expect(retrievedTrip).toBeDefined();
//       expect(retrievedTrip?.name).toBe(tripData.name);
//       expect(retrievedTrip?.description).toBe(tripData.description);
//       expect(retrievedTrip?.startDate?.toString()).toBe(tripData.startDate);
//       expect(retrievedTrip?.endDate?.toString()).toBe(tripData.endDate);
//     });

//     it('should update a trip', async () => {
//       // Arrange
//       const tripData = {
//         name: 'Winter Vacation',
//         description: 'A cold winter trip',
//       };
//       const createdTrip = await tripRepository.createTrip(tripData);

//       // Act
//       const updateData = {
//         name: 'Updated Winter Vacation',
//         description: 'An even colder winter trip',
//       };
//       const updatedTrip = await tripRepository.updateTrip(createdTrip.id, updateData);

//       // Assert
//       expect(updatedTrip.name).toBe(updateData.name);
//       expect(updatedTrip.description).toBe(updateData.description);
//     });

//     it('should delete a trip', async () => {
//       // Arrange
//       const tripData = {
//         name: 'Trip to Delete',
//         description: 'This trip will be deleted',
//       };
//       const createdTrip = await tripRepository.createTrip(tripData);

//       // Act
//       await tripRepository.deleteTrip(createdTrip.id);
//       const retrievedTrip = await tripRepository.getTripById(createdTrip.id);

//       // Assert
//       expect(retrievedTrip).toBeNull();
//     });
//   });

//   describe('Trip-Destination Relationships', () => {
//     it('should add and remove destinations from a trip', async () => {
//       // Arrange
//       const trip = await tripRepository.createTrip({
//         name: 'Europe Tour',
//         description: 'Touring through Europe',
//       });

//       const destination = await destinationRepository.createDestination({
//         name: 'Paris',
//         description: 'City of Love',
//         location: 'France',
//       });

//       // Act - Add destination
//       await tripRepository.addDestinationToTrip(trip.id, destination.id);
//       let tripWithDestinations = await tripRepository.getTripById(trip.id);

//       // Assert - Destination added
//       expect(tripWithDestinations?.tripsToDestinations).toHaveLength(1);
//       expect(tripWithDestinations?.tripsToDestinations[0].destination.name).toBe('Paris');

//       // Act - Remove destination
//       await tripRepository.removeDestinationFromTrip(trip.id, destination.id);
//       tripWithDestinations = await tripRepository.getTripById(trip.id);

//       // Assert - Destination removed
//       expect(tripWithDestinations?.tripsToDestinations).toHaveLength(0);
//     });
//   });

//   describe('Search Operations', () => {
//     it('should search trips by name', async () => {
//       // Arrange
//       await tripRepository.createTrip({
//         name: 'Beach Vacation',
//         description: 'Relaxing at the beach',
//       });
//       await tripRepository.createTrip({
//         name: 'Mountain Hiking',
//         description: 'Adventure in the mountains',
//       });

//       // Act
//       const searchResults = await tripRepository.searchTrips('Beach');

//       // Assert
//       expect(searchResults).toHaveLength(1);
//       expect(searchResults[0].name).toBe('Beach Vacation');
//     });

//     it('should search trips by date', async () => {
//       // Arrange
//       await tripRepository.createTrip({
//         name: 'Summer Trip',
//         startDate: '2024-06-01',
//         endDate: '2024-06-15',
//       });
//       await tripRepository.createTrip({
//         name: 'Winter Trip',
//         startDate: '2024-12-01',
//         endDate: '2024-12-15',
//       });

//       // Act
//       const searchResults = await tripRepository.searchTrips('2024-06');

//       // Assert
//       expect(searchResults).toHaveLength(1);
//       expect(searchResults[0].name).toBe('Summer Trip');
//     });
//   });
// });