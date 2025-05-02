import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { BaseLayout } from "@/components/BaseLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { apiClient } from "@/adapter/api/apiClient";
import { formatCurrency } from "@/lib/utils";

interface Trip {
  id: string;
  name: string;
  description?: string;
  startDate?: string;
  endDate?: string;
  imageUrl?: string;
  budget?: number;
}

export const TripsPage = () => {
  const navigate = useNavigate();
  const [trips, setTrips] = useState<Trip[]>([]);
  const [searchQuery, setSearchQuery] = useState("");

  const loadTrips = async (search?: string) => {
    try {
      const params = new URLSearchParams();
      if (search) {
        params.append("search", search);
      }
      const response = await apiClient.get(`/trips?${params.toString()}`);
      setTrips(response.data);
    } catch (error) {
      console.error("Error loading trips:", error);
    }
  };

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    loadTrips(query);
  };

  return (
    <BaseLayout>
      <div className="space-y-4">
        <div className="flex justify-between items-center">
          <h1 className="text-2xl font-bold">My Trips</h1>
          <Button onClick={() => navigate("/trips/new")}>Create New Trip</Button>
        </div>

        <div className="w-full max-w-sm">
          <Input
            type="search"
            placeholder="Search trips..."
            value={searchQuery}
            onChange={(e) => handleSearch(e.target.value)}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {trips.map((trip) => (
            <Card key={trip.id} className="cursor-pointer hover:shadow-lg transition-shadow"
                  onClick={() => navigate(`/trips/${trip.id}`)}>
              <CardHeader>
                <CardTitle>{trip.name}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {trip.description && (
                    <p className="text-sm text-muted-foreground">{trip.description}</p>
                  )}
                  {trip.startDate && trip.endDate && (
                    <p className="text-sm">
                      {new Date(trip.startDate).toLocaleDateString()} - {new Date(trip.endDate).toLocaleDateString()}
                    </p>
                  )}
                  {trip.budget && (
                    <p className="text-sm font-medium">
                      Budget: {formatCurrency(trip.budget)}
                    </p>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </BaseLayout>
  );
};