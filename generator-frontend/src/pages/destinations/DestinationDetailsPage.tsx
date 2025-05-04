import { useDestinationsServiceGetDestinationsByDestinationId } from "@/openapi/queries";
import { BaseLayout } from "@/components/BaseLayout";
import { useParams } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export const DestinationDetailsPage = () => {
  const { destinationId } = useParams<{ destinationId: string }>();
  const { data: destination } = useDestinationsServiceGetDestinationsByDestinationId({
    destinationId: destinationId!,
  });

  if (!destination) return null;

  return (
    <BaseLayout>
      <div className="flex flex-col gap-8">
        <div>
          <h1 className="text-4xl font-bold mb-4">{destination.name}</h1>
          <p className="text-lg">{destination.description}</p>
        </div>

        {destination.images && destination.images.length > 0 && (
          <div>
            <h2 className="text-2xl font-semibold mb-4">Images</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              {destination.images.map((image, index) => (
                <img
                  key={index}
                  src={image}
                  alt={`${destination.name} - Image ${index + 1}`}
                  className="rounded-lg object-cover w-full h-48"
                />
              ))}
            </div>
          </div>
        )}

        <div>
          <h2 className="text-2xl font-semibold mb-4">Activities</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {destination.activities?.map((activity, index) => (
              <Card key={index}>
                <CardHeader>
                  <CardTitle>{activity.name}</CardTitle>
                </CardHeader>
                {activity.address && (
                  <CardContent>
                    <p className="text-sm text-muted-foreground">{activity.address}</p>
                  </CardContent>
                )}
              </Card>
            ))}
          </div>
        </div>

        <div>
          <h2 className="text-2xl font-semibold mb-4">Associated Trips</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {destination.trips?.map((trip) => (
              <Card key={trip.id}>
                <CardHeader>
                  <CardTitle>{trip.name}</CardTitle>
                </CardHeader>
                <CardContent>
                  {trip.startDate && trip.endDate && (
                    <p className="text-sm text-muted-foreground">
                      {new Date(trip.startDate).toLocaleDateString()} -{" "}
                      {new Date(trip.endDate).toLocaleDateString()}
                    </p>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </BaseLayout>
  );
};