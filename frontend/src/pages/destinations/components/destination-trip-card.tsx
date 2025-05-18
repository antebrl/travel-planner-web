import { Card, CardContent } from '@/components/ui/card';
import { Calendar, Map } from 'lucide-react';
import { format } from 'date-fns';
import { Link, useLocation } from 'react-router-dom';
import { DestinationTrip } from '@/adapter/api/__generated/api';

interface TripDestinationCardProps {
  destinationTrip: DestinationTrip;
}

export const DestinationTripCard = ({
  destinationTrip,
}: TripDestinationCardProps) => {
  const location = useLocation();

  // Use trip object from destinationTrip
  const trip = destinationTrip.trip;

  // If trip is undefined, return null - this shouldn't happen in practice
  if (!trip) return null;

  const tripId = trip.id;

  // Create a state parameter to know where we came from
  const backToPath = encodeURIComponent(location.pathname);

  return (
    <Link to={`/trips/${tripId}?back=${backToPath}`} className="block group">
      <Card className="overflow-hidden hover:shadow-md transition-all relative h-full">
        {' '}
        <div className="h-32 overflow-hidden bg-muted">
          {trip.imageUrl ? (
            <img
              src={trip.imageUrl}
              alt={trip.name}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform"
              onError={(e) => {
                // Replace with icon instead of fallback image
                const parent = e.currentTarget.parentNode;
                if (parent) {
                  const div = document.createElement('div');
                  div.className =
                    'w-full h-full bg-muted flex items-center justify-center';
                  div.innerHTML =
                    '<svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="h-12 w-12 text-muted-foreground/40"><path d="M3 7h18"></path><path d="M17 3v4"></path><path d="M7 21 5 11l-2-4h18l-2 4-2 10"></path><path d="m12 7 1.5 8.5L18 19"></path><path d="m12 7-1.5 8.5L6 19"></path><path d="M9.5 4a2.5 2.5 0 0 0-5 0"></path></svg>';
                  parent.replaceChild(div, e.currentTarget);
                }
              }}
            />
          ) : (
            <div className="w-full h-full bg-muted flex items-center justify-center">
              <Map className="h-12 w-12 text-muted-foreground/40" />
            </div>
          )}
        </div>
        <CardContent className="p-4">
          <h3 className="font-medium text-lg">{trip.name}</h3>
          {trip.description && (
            <p className="text-sm text-muted-foreground line-clamp-2 mt-1">
              {trip.description}
            </p>
          )}{' '}
          <div className="mt-4">
            <div className="flex items-center gap-2 text-sm">
              <Calendar className="h-4 w-4 text-muted-foreground" />
              <div>
                {destinationTrip.startDate && destinationTrip.endDate ? (
                  <>
                    {format(new Date(destinationTrip.startDate), 'MMM d')} -{' '}
                    {format(new Date(destinationTrip.endDate), 'MMM d, yyyy')}
                  </>
                ) : trip.startDate && trip.endDate ? (
                  <>
                    {format(new Date(trip.startDate), 'MMM d')} -{' '}
                    {format(new Date(trip.endDate), 'MMM d, yyyy')}
                  </>
                ) : (
                  <span className="text-muted-foreground">No dates set</span>
                )}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
};
