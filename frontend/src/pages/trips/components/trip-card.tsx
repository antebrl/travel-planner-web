import { Card, CardContent } from '@/components/ui/card';
import { Calendar, Map } from 'lucide-react';
import { Link } from 'react-router-dom';
import { format, parseISO } from 'date-fns';
import { Trip } from '@/adapter/api/__generated/api';

interface TripCardProps {
  trip: Trip;
}

export const TripCard = ({ trip }: TripCardProps) => {
  const startDate = trip.startDate ? parseISO(trip.startDate) : null;
  const endDate = trip.endDate ? parseISO(trip.endDate) : null;
  const isPast = endDate && endDate < new Date();
  const destinations = trip.destinations || [];

  return (
    <Link to={`/trips/${trip.id}`} key={trip.id} className="block group">
      <Card className="overflow-hidden h-full trip-card-hover">
        <div className="h-48 overflow-hidden relative">
          {trip.imageUrl ? (
            <img
              src={trip.imageUrl}
              alt={trip.name}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          ) : (
            <div className="w-full h-full bg-muted flex items-center justify-center">
              <Map className="h-12 w-12 text-muted-foreground/40" />
            </div>
          )}
          {isPast && (
            <div className="absolute top-2 right-2 bg-background/80 backdrop-blur-sm text-foreground px-2 py-1 rounded text-xs font-medium">
              Completed
            </div>
          )}
        </div>
        <CardContent className="p-4">
          <h2 className="text-xl font-semibold line-clamp-1">{trip.name}</h2>
          <p className="text-muted-foreground text-sm line-clamp-2 mt-1">
            {trip.description || 'No description'}
          </p>

          {startDate && endDate && (
            <div className="flex items-center gap-1 mt-3 text-sm text-muted-foreground">
              <Calendar className="h-4 w-4 flex-shrink-0" />
              <span>
                {format(startDate, 'MMM d')} - {format(endDate, 'MMM d, yyyy')}
              </span>
            </div>
          )}

          <div className="flex justify-between items-center mt-3">
            <div className="text-sm">
              {trip.participants?.length || 0}{' '}
              {trip.participants?.length === 1 ? 'traveler' : 'travelers'}
            </div>
            {trip.budget !== undefined && (
              <div className="text-sm font-medium">
                ${(trip.budget / 100).toFixed(2)}
              </div>
            )}
          </div>

          {destinations.length > 0 && (
            <div className="mt-3">
              <p className="text-xs font-medium mb-1">Destinations:</p>
              <div className="flex flex-wrap gap-1">
                {destinations.slice(0, 3).map((destination, index) => (
                  <div
                    key={index}
                    className="text-xs bg-muted px-2 py-1 rounded-full"
                  >
                    {destination.destination.name}
                  </div>
                ))}
                {destinations.length > 3 && (
                  <div className="text-xs bg-muted px-2 py-1 rounded-full">
                    +{destinations.length - 3} more
                  </div>
                )}
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </Link>
  );
};
