import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { BaseLayout } from "@/components/BaseLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { apiClient } from "@/adapter/api/apiClient";
import { formatCurrency } from "@/lib/utils";
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Legend,
  Tooltip,
} from "recharts";

interface Trip {
  id: string;
  name: string;
  description?: string;
  startDate?: string;
  endDate?: string;
  imageUrl?: string;
  budget?: number;
  destinations?: Destination[];
  expenses?: Expense[];
}

interface Destination {
  id: string;
  name: string;
  description?: string;
  startDate?: string;
  endDate?: string;
  weather?: WeatherForecast;
}

interface WeatherForecast {
  summary: string;
  temperature: number;
  unit: string;
  dailyForecasts: DailyForecast[];
}

interface DailyForecast {
  date: string;
  minTemp: number;
  maxTemp: number;
  description: string;
}

interface Expense {
  id: string;
  name: string;
  amount: number;
  category: "transportation" | "accommodation" | "food" | "activities" | "other";
  date?: string;
}

const EXPENSE_COLORS = {
  transportation: "#FF8042",
  accommodation: "#00C49F",
  food: "#FFBB28",
  activities: "#0088FE",
  other: "#FF0000",
};

export const TripDetailsPage = () => {
  const { tripId } = useParams();
  const navigate = useNavigate();
  const [trip, setTrip] = useState<Trip | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadTrip = async () => {
      try {
        const response = await apiClient.get(`/trips/${tripId}`);
        setTrip(response.data);
      } catch (error) {
        console.error("Error loading trip:", error);
      } finally {
        setLoading(false);
      }
    };

    loadTrip();
  }, [tripId]);

  const loadWeather = async (destinationId: string) => {
    try {
      const response = await apiClient.get(
        `/trips/${tripId}/destinations/${destinationId}/weather`
      );
      const updatedTrip = { ...trip };
      const destination = updatedTrip.destinations?.find(
        (d) => d.id === destinationId
      );
      if (destination) {
        destination.weather = response.data;
        setTrip(updatedTrip);
      }
    } catch (error) {
      console.error("Error loading weather:", error);
    }
  };

  if (loading) {
    return <div>Loading...</div>;
  }

  if (!trip) {
    return <div>Trip not found</div>;
  }

  const totalExpenses = trip.expenses?.reduce((sum, expense) => sum + expense.amount, 0) || 0;
  const expensesByCategory = trip.expenses?.reduce((acc, expense) => {
    acc[expense.category] = (acc[expense.category] || 0) + expense.amount;
    return acc;
  }, {} as Record<string, number>);

  const pieChartData = Object.entries(expensesByCategory || {}).map(([category, amount]) => ({
    name: category.charAt(0).toUpperCase() + category.slice(1),
    value: amount,
  }));

  return (
    <BaseLayout>
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <h1 className="text-3xl font-bold">{trip.name}</h1>
          <div className="space-x-2">
            <Button variant="outline" onClick={() => navigate("/trips")}>
              Back to Trips
            </Button>
            <Button onClick={() => navigate(`/trips/${tripId}/edit`)}>
              Edit Trip
            </Button>
          </div>
        </div>

        {trip.description && (
          <p className="text-lg text-muted-foreground">{trip.description}</p>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Trip Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {trip.startDate && trip.endDate && (
                <p>
                  <span className="font-medium">Dates:</span>{" "}
                  {new Date(trip.startDate).toLocaleDateString()} -{" "}
                  {new Date(trip.endDate).toLocaleDateString()}
                </p>
              )}
              {trip.budget && (
                <p>
                  <span className="font-medium">Budget:</span>{" "}
                  {formatCurrency(trip.budget)}
                </p>
              )}
              <p>
                <span className="font-medium">Total Expenses:</span>{" "}
                {formatCurrency(totalExpenses)}
              </p>
              {trip.budget && (
                <p>
                  <span className="font-medium">Remaining Budget:</span>{" "}
                  {formatCurrency(trip.budget - totalExpenses)}
                </p>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Expense Breakdown</CardTitle>
            </CardHeader>
            <CardContent>
              {pieChartData.length > 0 ? (
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={pieChartData}
                      dataKey="value"
                      nameKey="name"
                      cx="50%"
                      cy="50%"
                      outerRadius={80}
                      label
                    >
                      {pieChartData.map((entry, index) => (
                        <Cell
                          key={`cell-${index}`}
                          fill={
                            EXPENSE_COLORS[
                              entry.name.toLowerCase() as keyof typeof EXPENSE_COLORS
                            ]
                          }
                        />
                      ))}
                    </Pie>
                    <Tooltip
                      formatter={(value: number) => formatCurrency(value)}
                    />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              ) : (
                <p className="text-center text-muted-foreground">
                  No expenses recorded
                </p>
              )}
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <div className="flex justify-between items-center">
              <CardTitle>Destinations</CardTitle>
              <Button
                onClick={() => navigate(`/trips/${tripId}/destinations/add`)}
              >
                Add Destination
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {trip.destinations?.map((destination) => (
                <Card key={destination.id}>
                  <CardHeader>
                    <CardTitle>{destination.name}</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    {destination.description && (
                      <p className="text-sm text-muted-foreground">
                        {destination.description}
                      </p>
                    )}
                    {destination.startDate && destination.endDate && (
                      <p className="text-sm">
                        {new Date(destination.startDate).toLocaleDateString()} -{" "}
                        {new Date(destination.endDate).toLocaleDateString()}
                      </p>
                    )}
                    {!destination.weather && (
                      <Button
                        variant="outline"
                        onClick={() => loadWeather(destination.id)}
                      >
                        Load Weather
                      </Button>
                    )}
                    {destination.weather && (
                      <div className="space-y-2">
                        <p className="font-medium">Weather Forecast</p>
                        <p>{destination.weather.summary}</p>
                        <div className="grid grid-cols-1 gap-2">
                          {destination.weather.dailyForecasts.map((forecast) => (
                            <div
                              key={forecast.date}
                              className="flex justify-between items-center text-sm"
                            >
                              <span>
                                {new Date(forecast.date).toLocaleDateString()}
                              </span>
                              <span>
                                {forecast.minTemp}°{destination.weather?.unit} -{" "}
                                {forecast.maxTemp}°{destination.weather?.unit}
                              </span>
                              <span>{forecast.description}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="flex justify-between items-center">
              <CardTitle>Expenses</CardTitle>
              <Button onClick={() => navigate(`/trips/${tripId}/expenses/add`)}>
                Add Expense
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {trip.expenses?.map((expense) => (
                <div
                  key={expense.id}
                  className="flex justify-between items-center p-4 bg-accent rounded-lg"
                >
                  <div>
                    <h3 className="font-medium">{expense.name}</h3>
                    <p className="text-sm text-muted-foreground">
                      {expense.category.charAt(0).toUpperCase() +
                        expense.category.slice(1)}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-medium">{formatCurrency(expense.amount)}</p>
                    {expense.date && (
                      <p className="text-sm text-muted-foreground">
                        {new Date(expense.date).toLocaleDateString()}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </BaseLayout>
  );
};