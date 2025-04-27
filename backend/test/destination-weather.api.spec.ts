import { TestApi } from './helpers/api';
import { WeatherRepository } from '../src/database/repository/weather.repository';

// Mock the WeatherRepository
jest.mock('../src/database/repository/weather.repository');

describe('Destination Weather API Integration Tests', () => {
  const api = new TestApi();
  
  // Setup mock implementation for the WeatherRepository
  const mockGetWeatherForDateRange = jest.fn();
  
  beforeAll(async () => {
    await api.setup();
    
    // Set up the mock implementation for getWeatherForDateRange
    (WeatherRepository.prototype.getWeatherForDateRange as jest.Mock).mockImplementation(
      mockGetWeatherForDateRange
    );
  });

  afterAll(async () => {
    await api.teardown();
    jest.restoreAllMocks();
  });

  beforeEach(() => {
    mockGetWeatherForDateRange.mockReset();
  });

  describe('GET /api/trips/:tripId/destinations/:destinationId/weather', () => {
    it('should return weather data for a destination in a trip', async () => {
      // Mock weather data response
      const mockWeatherData = [
        {
            "datetime": "2025-04-16",
            "tempmax": 23.8,
            "tempmin": 11.9,
            "temp": 17.7,
            "conditions": "Rain, Partially cloudy",
            "icon": "showers-day",
            "source": "obs",
            "normal": {
                "tempmax": [
                    14.2,
                    19.7,
                    25.8
                ],
                "tempmin": [
                    4.5,
                    9.1,
                    13
                ]
            }
        },
        {
            "datetime": "2025-04-17",
            "tempmax": 18.1,
            "tempmin": 12.5,
            "temp": 14.7,
            "conditions": "Rain, Partially cloudy",
            "icon": "showers-day",
            "source": "obs",
            "normal": {
                "tempmax": [
                    12.1,
                    19.6,
                    26
                ],
                "tempmin": [
                    5.1,
                    9.9,
                    13.1
                ]
            }
        }
    ];
      
      mockGetWeatherForDateRange.mockResolvedValue(mockWeatherData);
      
      // Create a trip and destination
      const trip = await api.createTrip({
        name: 'Paris Getaway',
        description: 'City break in Paris'
      });

      const destination = await api.createDestination({
        name: 'Paris',
        description: 'The City of Light'
      });

      // Add destination to trip with dates
      await api.addDestinationToTrip(trip.id, {
        destinationId: destination.id,
        startDate: '2025-04-16',
        endDate: '2025-04-17'
      });

      // Get weather data
      const response = await api.get(`/api/trips/${trip.id}/destinations/${destination.id}/weather`);

      expect(response.status).toBe(200);
      expect(mockGetWeatherForDateRange).toHaveBeenCalledWith('Paris', '2025-04-16', '2025-04-17');
      expect(response.body).toEqual(mockWeatherData);
    });

    // Edge Cases
    it('should return 404 when destination is not in trip', async () => {
      // Create a trip and destination but don't add destination to trip
      const trip = await api.createTrip({
        name: 'Rome Trip',
        description: 'Visit Rome'
      });

      const destination = await api.createDestination({
        name: 'Rome',
        description: 'The Eternal City'
      });

      // Try to get weather without adding destination to trip
      const response = await api.get(`/api/trips/${trip.id}/destinations/${destination.id}/weather`);

      expect(response.status).toBe(404);
      expect(response.body.errors).toBeDefined();
      expect(response.body.errors[0]).toContain('not in trip');
      expect(mockGetWeatherForDateRange).not.toHaveBeenCalled();
    });

    it('should return 404 for non-existent trip', async () => {
      const nonExistentId = '00000000-0000-0000-0000-000000000000';
      const destination = await api.createDestination({
        name: 'Berlin',
        description: 'German capital'
      });

      const response = await api.get(`/api/trips/${nonExistentId}/destinations/${destination.id}/weather`);

      expect(response.status).toBe(404);
      expect(mockGetWeatherForDateRange).not.toHaveBeenCalled();
    });

    it('should return 404 for non-existent destination', async () => {
      const trip = await api.createTrip({
        name: 'Mystery Tour',
        description: 'Unknown destinations'
      });

      const nonExistentId = '00000000-0000-0000-0000-000000000000';
      
      const response = await api.get(`/api/trips/${trip.id}/destinations/${nonExistentId}/weather`);

      expect(response.status).toBe(404);
      expect(mockGetWeatherForDateRange).not.toHaveBeenCalled();
    });

    it('should return 422 when date range is not set for the destination', async () => {
      // Create a trip and destination
      const trip = await api.createTrip({
        name: 'London Weekend',
        description: 'Weekend in London'
      });

      const destination = await api.createDestination({
        name: 'London',
        description: 'Capital of UK'
      });

      // Add destination to trip without specifying dates
      await api.addDestinationToTrip(trip.id, {
        destinationId: destination.id
        // No startDate or endDate
      });

      // Get weather data
      const response = await api.get(`/api/trips/${trip.id}/destinations/${destination.id}/weather`);

      expect(response.status).toBe(422);
      expect(response.body.errors).toBeDefined();
      expect(response.body.errors[0]).toContain('startDate or endDate not set');
      expect(mockGetWeatherForDateRange).not.toHaveBeenCalled();
    });

    it('should return 500 when weather service fails', async () => {
      // Setup mock to throw an error
      mockGetWeatherForDateRange.mockRejectedValue(new Error('Weather API error'));
      
      // Create a trip and destination
      const trip = await api.createTrip({
        name: 'Tokyo Trip',
        description: 'Visit Japan'
      });

      const destination = await api.createDestination({
        name: 'Tokyo',
        description: 'Japanese capital'
      });

      // Add destination to trip with dates
      await api.addDestinationToTrip(trip.id, {
        destinationId: destination.id,
        startDate: '2023-08-01',
        endDate: '2023-08-10'
      });

      // Get weather data
      const response = await api.get(`/api/trips/${trip.id}/destinations/${destination.id}/weather`);

      expect(response.status).toBe(503);
      expect(response.body.errors).toBeDefined();
      expect(response.body.errors[0]).toContain('Failed to fetch weather data');
      expect(mockGetWeatherForDateRange).toHaveBeenCalledWith('Tokyo', '2023-08-01', '2023-08-10');
    });
  });
});