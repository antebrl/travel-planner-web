import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Globe } from 'lucide-react';
import { Link } from 'react-router-dom';
import { DestinationTrip } from '@/adapter/api/__generated/api';
import { DestinationTripCard } from './destination-trip-card';

interface TripListProps {
  destinationTrips: DestinationTrip[];
}

export const TripList = ({ destinationTrips }: TripListProps) => {
  // If there are no trips, show a message
  if (!destinationTrips || destinationTrips.length === 0) {
    return (
      <Card>
        <CardContent className="flex flex-col items-center justify-center py-12">
          <Globe className="h-12 w-12 text-muted-foreground mb-4" />
          <p className="text-xl font-medium mb-2">No trips yet</p>
          <p className="text-muted-foreground mb-4 text-center max-w-md">
            This destination hasn't been added to any trips yet
          </p>
          <Button asChild>
            <Link to="/trips">Goto trips</Link>
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
      {destinationTrips.map((destinationTrip) => (
        <DestinationTripCard
          key={destinationTrip.trip?.id}
          destinationTrip={destinationTrip}
        />
      ))}
    </div>
  );
};
