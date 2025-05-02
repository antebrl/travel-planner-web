import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { BaseLayout } from "@/components/BaseLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { apiClient } from "@/adapter/api/apiClient";

interface Activity {
  name: string;
  address?: string;
}

interface Destination {
  id: string;
  name: string;
  description?: string;
  images?: string[];
  activities: Activity[];
}

export const DestinationsPage = () => {
  const navigate = useNavigate();
  const [destinations, setDestinations] = useState<Destination[]>([]);
  const [searchQuery, setSearchQuery] = useState("");

  const loadDestinations = async (search?: string) => {
    try {
      const params = new URLSearchParams();
      if (search) {
        params.append("search", search);
      }
      const response = await apiClient.get(`/destinations?${params.toString()}`);
      setDestinations(response.data);
    } catch (error) {
      console.error("Error loading destinations:", error);
    }
  };

  useEffect(() => {
    loadDestinations();
  }, []);

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    loadDestinations(query);
  };

  return (
    <BaseLayout>
      <div className="space-y-4">
        <div className="flex justify-between items-center">
          <h1 className="text-2xl font-bold">Destinations</h1>
          <Button onClick={() => navigate("/destinations/new")}>
            Add New Destination
          </Button>
        </div>

        <div className="w-full max-w-sm">
          <Input
            type="search"
            placeholder="Search destinations..."
            value={searchQuery}
            onChange={(e) => handleSearch(e.target.value)}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {destinations.map((destination) => (
            <Card
              key={destination.id}
              className="cursor-pointer hover:shadow-lg transition-shadow"
              onClick={() => navigate(`/destinations/${destination.id}`)}
            >
              {destination.images?.[0] && (
                <img
                  src={destination.images[0]}
                  alt={destination.name}
                  className="w-full h-48 object-cover rounded-t-lg"
                />
              )}
              <CardHeader>
                <CardTitle>{destination.name}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {destination.description && (
                    <p className="text-sm text-muted-foreground">
                      {destination.description}
                    </p>
                  )}
                  <div>
                    <p className="text-sm font-medium">Activities:</p>
                    <ul className="list-disc list-inside text-sm">
                      {destination.activities.slice(0, 3).map((activity, index) => (
                        <li key={index}>{activity.name}</li>
                      ))}
                      {destination.activities.length > 3 && (
                        <li>+ {destination.activities.length - 3} more...</li>
                      )}
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </BaseLayout>
  );
};