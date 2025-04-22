export class WeatherRepository {
  private readonly baseUrl = 'https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline';

  constructor(private readonly apiKey: string) { }

  async getWeatherData(location: string, startDate: string, endDate: string) {
    const url = `${this.baseUrl}/${encodeURIComponent(location)}/${startDate}/${endDate}?unitGroup=metric&include=days&key=${this.apiKey}&contentType=json`;

    const response = await fetch(url);
    if (!response.ok) {
        const errorBody = await response.text();
        console.error(`Weather API request failed with status ${response.status}: ${errorBody}`);
        throw new Error(`Failed to fetch weather data. Status: ${response.status}`);
    }

    const data = await response.json();
    return data;
  }
}
