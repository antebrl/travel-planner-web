import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { BaseLayout } from "@/components/BaseLayout";
import { Button } from "@/components/ui/button";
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

interface Trip {
  id: string;
  name: string;
  startDate?: string;
  endDate?: string;
}

export const DestinationDetailsPage = () => {
  const { destinationId } = useParams();
  const navigate = useNavigate();
  const [destination, setDestination] = useState<Destination | null>(null);
  const [relatedTrips, setRelatedTrips] = useState<Trip[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadDestination = async () => {
      try {
        const response = await apiClient.get(`/destinations/${destinationId}`);
        setDestination(response.data);

        // Load related trips
        const tripsResponse = await apiClient.get(
          `/trips?destinationId=${destinationId}`
        );
        setRelatedTrips(tripsResponse.data);
      } catch (error) {
        console.error("Error loading destination:", error);
      } finally {
        setLoading(false);
      }
    };

    loadDestination();
  }, [destinationId]);

  if (loading) {
    return <div>Loading...</div>;
  }

  if (!destination) {
    return <div>Destination not found</div>;
  }

  return (
    <BaseLayout>
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <h1 className="text-3xl font-bold">{destination.name}</h1>
          <div className="space-x-2">
            <Button
              variant="outline"
              onClick={() => navigate("/destinations")}
            >
              Back to Destinations
            </Button>
            <Button
              onClick={() => navigate(`/destinations/${destinationId}/edit`)}
            >
              Edit Destination
            </Button>
          </div>
        </div>

        {destination.description && (
          <p className="text-lg text-muted-foreground">
            {destination.description}
          </p>
        )}

        {destination.images && destination.images.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {destination.images.map((image, index) => (
              <img
                key={index}
                src={image}
                alt={`${destination.name} - Image ${index + 1}`}
                className="w-full h-64 object-cover rounded-lg"
              />
            ))}
          </div>
        )}

        <Card>
          <CardHeader>
            <CardTitle>Activities</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {destination.activities.map((activity, index) => (
                <div
                  key={index}
                  className="p-4 bg-accent rounded-lg space-y-2"
                >
                  <h3 className="font-medium">{activity.name}</h3>
                  {activity.address && (
                    <p className="text-sm text-muted-foreground">
                      {activity.address}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Related Trips</CardTitle>
          </CardHeader>
          <CardContent>
            {relatedTrips.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {relatedTrips.map((trip) => (
                  <Card
                    key={trip.id}
                    className="cursor-pointer hover:shadow-lg transition-shadow"
                    onClick={() => navigate(`/trips/${trip.id}`)}
                  >
                    <CardHeader>
                      <CardTitle>{trip.name}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      {trip.startDate && trip.endDate && (
                        <p className="text-sm">
                          {new Date(trip.startDate).toLocaleDateString()} -{" "}
                          {new Date(trip.endDate).toLocaleDateString()}
                        </p>
                      )}
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : (
              <p className="text-center text-muted-foreground">
                No trips found for this destination
              </p>
            )}
          </CardContent>
        </Card>
      </div>
    </BaseLayout>
  );
};