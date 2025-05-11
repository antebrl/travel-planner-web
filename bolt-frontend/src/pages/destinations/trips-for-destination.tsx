import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { format } from 'date-fns';
import { ArrowLeft, Calendar, Users } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useDestinationById } from '@/adapter/api/useDestinations';
import { useTrips } from '@/adapter/api/useTrips';

const TripsForDestination = () => {
  const { id } = useParams<{ id: string }>();
  const { data: destination } = useDestinationById(id || '');
  const { data: allTrips = [] } = useTrips();
  const [trips, setTrips] = useState<any[]>([]);

  useEffect(() => {
    if (destination && allTrips.length > 0) {
      // Filter trips that contain this destination
      const tripsWithDestination = allTrips.filter((trip) =>
        trip.destinations?.some(dest => dest.id === destination.id)
      );
      setTrips(tripsWithDestination);
    }
  }, [destination, allTrips]);

  if (!destination) {
    return (
      <div className="container py-8 text-center">
        <p>Destination not found</p>
        <Button asChild className="mt-4">
          <Link to="/destinations">Back to Destinations</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="container py-8 animate-fade-in">
      <div className="flex items-center gap-2 mb-6">
        <Button variant="ghost" size="icon" asChild>
          <Link to={`/destinations/${id}`}>
            <ArrowLeft className="h-5 w-5" />
          </Link>
        </Button>
        <div>
          <h1 className="text-3xl font-bold">Trips to {destination.name}</h1>
          <p className="text-muted-foreground mt-1">
            All planned visits to this destination
          </p>
        </div>
      </div>

      {trips.length === 0 ? (
        <div className="text-center py-16">
          <p className="text-xl font-medium mb-2">No trips planned yet</p>
          <p className="text-muted-foreground mb-4">
            This destination hasn't been added to any trips
          </p>
          <Button asChild>
            <Link to="/trips/new">Plan a Trip Here</Link>
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {trips.map((trip) => {
            const startDate = new Date(trip.dateRange.startDate);
            const endDate = new Date(trip.dateRange.endDate);
            const isPast = endDate < new Date();

            return (
              <Link
                to={`/trips/${trip.id}`}
                key={trip.id}
                className="block group"
              >
                <Card className="overflow-hidden h-full trip-card-hover">
                  <div className="h-48 overflow-hidden relative">
                    <img
                      src={trip.image}
                      alt={trip.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    {isPast && (
                      <div className="absolute top-2 right-2 bg-background/80 backdrop-blur-sm text-foreground px-2 py-1 rounded text-xs font-medium">
                        Completed
                      </div>
                    )}
                  </div>
                  <CardContent className="p-4">
                    <h2 className="text-xl font-semibold line-clamp-1">
                      {trip.name}
                    </h2>
                    <p className="text-muted-foreground text-sm line-clamp-2 mt-1 h-10">
                      {trip.description}
                    </p>

                    <div className="flex items-center gap-1 mt-3 text-sm text-muted-foreground">
                      <Calendar className="h-4 w-4 flex-shrink-0" />
                      <span>
                        {format(startDate, 'MMM d')} -{' '}
                        {format(endDate, 'MMM d, yyyy')}
                      </span>
                    </div>

                    <div className="flex justify-between items-center mt-3">
                      <div className="flex items-center text-sm">
                        <Users className="h-4 w-4 mr-1" />
                        {trip.participants.length}{' '}
                        {trip.participants.length === 1
                          ? 'traveler'
                          : 'travelers'}
                      </div>
                      <div className="text-sm font-medium">
                        ${trip.budget.toLocaleString()}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default TripsForDestination;
