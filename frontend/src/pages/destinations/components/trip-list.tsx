import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Globe } from "lucide-react";
import { Link } from "react-router-dom";
import { DestinationTrip } from "@/adapter/api/__generated/api";
import { TripCard } from "./trip-card";

interface TripListProps {
  trips: DestinationTrip[];
  destinationId: string;
}

export const TripList = ({ trips, destinationId }: TripListProps) => {
  // If there are no trips, show a message
  if (!trips || trips.length === 0) {
    return (
      <Card>
        <CardContent className="flex flex-col items-center justify-center py-12">
          <Globe className="h-12 w-12 text-muted-foreground mb-4" />
          <p className="text-xl font-medium mb-2">No trips yet</p>
          <p className="text-muted-foreground mb-4 text-center max-w-md">
            This destination hasn't been added to any trips yet
          </p>
          <Button asChild>
            <Link to="/trips/new">Create New Trip</Link>
          </Button>
        </CardContent>
      </Card>
    );
  }
  return (
    <>
      {" "}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
        {trips.map((destinationTrip) => (
          <TripCard
            key={destinationTrip.trip?.id}
            destinationTrip={destinationTrip}
          />
        ))}
      </div>
      <div className="flex justify-center mt-4">
        <Button variant="outline" asChild>
          <Link to={`/destinations/${destinationId}/trips`}>
            View All Trips
          </Link>
        </Button>
      </div>
    </>
  );
};
