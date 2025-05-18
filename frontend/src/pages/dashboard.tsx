import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { format } from 'date-fns';
import { Calendar, Globe, MapPin, Users, Map, Compass } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useTrips } from '@/adapter/api/useTrips';
import { useDestinations } from '@/adapter/api/useDestinations';
import { Trip } from '@/adapter/api/__generated';
import { useEffect } from 'react';
import { useToast } from '@/hooks/use-toast';

const Dashboard = () => {
  const { toast } = useToast();
  const { data: trips = [], error: tripsError } = useTrips();
  const { data: destinations = [], error: destinationsError } =
    useDestinations();

  // Show toast on error
  useEffect(() => {
    if (tripsError) {
      toast({
        title: 'Error loading trips',
        description:
          tripsError instanceof Error
            ? tripsError.message
            : 'An unexpected error occurred',
        variant: 'destructive',
      });
    }
    if (destinationsError) {
      toast({
        title: 'Error loading destinations',
        description:
          destinationsError instanceof Error
            ? destinationsError.message
            : 'An unexpected error occurred',
        variant: 'destructive',
      });
    }
  }, [tripsError, destinationsError, toast]);

  // Get upcoming trips (sorted by start date)
  const upcomingTrips = [...trips]
    .filter(
      (trip: Trip) => trip.startDate && new Date(trip.startDate) > new Date(),
    )
    .sort(
      (a, b) =>
        new Date(a.startDate || '').getTime() -
        new Date(b.startDate || '').getTime(),
    )
    .slice(0, 3);

  // Get popular destinations (those with most trips)
  const popularDestinations = [...destinations]
    .map((destination) => ({
      ...destination,
      tripCount: destination.trips?.length || 0,
    }))
    .sort((a, b) => b.tripCount - a.tripCount)
    .slice(0, 3);

  return (
    <div className="container py-8 animate-fade-in">
      <div className="flex flex-col md:flex-row items-center justify-between mb-8 gap-4">
        <div>
          <h1 className="text-4xl font-bold tracking-tight">
            Travel Dashboard
          </h1>
          <p className="text-muted-foreground mt-2">
            Plan, organize, and explore your next adventure
          </p>
        </div>
        <div className="flex gap-4">
          <Button asChild>
            <Link to="/trips/new">Plan New Trip</Link>
          </Button>
          <Button variant="outline" asChild>
            <Link to="/destinations/new">Add Destination</Link>
          </Button>
        </div>
      </div>

      {/* Overview Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-2">
              <Globe className="h-5 w-5 text-primary" />
              <p className="text-sm font-medium">Total Trips</p>
            </div>
            <p className="text-3xl font-bold mt-2">{trips.length}</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-2">
              <MapPin className="h-5 w-5 text-primary" />
              <p className="text-sm font-medium">Destinations</p>
            </div>
            <p className="text-3xl font-bold mt-2">{destinations.length}</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-2">
              <Calendar className="h-5 w-5 text-primary" />
              <p className="text-sm font-medium">Upcoming Trips</p>
            </div>
            <p className="text-3xl font-bold mt-2">
              {
                trips.filter(
                  (trip) =>
                    trip.startDate && new Date(trip.startDate) > new Date(),
                ).length
              }
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-2">
              <Users className="h-5 w-5 text-primary" />
              <p className="text-sm font-medium">Average Group Size</p>
            </div>
            <p className="text-3xl font-bold mt-2">
              {trips.length > 0
                ? Math.round(
                    trips.reduce(
                      (acc, trip) => acc + (trip.participants?.length || 0),
                      0,
                    ) / trips.length,
                  )
                : 0}
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Upcoming Trips */}
      <Card className="mb-8">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calendar className="h-5 w-5" />
            Upcoming Trips
          </CardTitle>
          <CardDescription>
            Your next adventures, sorted by departure date
          </CardDescription>
        </CardHeader>
        <CardContent>
          {upcomingTrips.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {upcomingTrips.map((trip) => (
                <Link key={trip.id} to={`/trips/${trip.id}`} className="block">
                  <Card className="overflow-hidden trip-card-hover border-0 shadow-md">
                    <div className="h-40 overflow-hidden">
                      {trip.imageUrl ? (
                        <img
                          src={trip.imageUrl}
                          alt={trip.name}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full bg-muted flex items-center justify-center">
                          <Map className="h-12 w-12 text-muted-foreground/40" />
                        </div>
                      )}
                    </div>
                    <CardContent className="p-4">
                      <h3 className="font-semibold text-lg line-clamp-1">
                        {trip.name}
                      </h3>
                      <div className="flex items-center mt-2 text-sm text-muted-foreground">
                        <Calendar className="h-4 w-4 mr-1" />
                        {trip.startDate &&
                          format(new Date(trip.startDate), 'MMM d, yyyy')}
                      </div>
                      <div className="flex items-center justify-between mt-2">
                        <Badge variant="outline" className="text-xs">
                          {trip.destinations?.length || 0}{' '}
                          {(trip.destinations?.length || 0) === 1
                            ? 'destination'
                            : 'destinations'}
                        </Badge>
                        <div className="text-sm text-muted-foreground">
                          {trip.participants?.length || 0}{' '}
                          {(trip.participants?.length || 0) === 1
                            ? 'traveler'
                            : 'travelers'}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          ) : (
            <div className="text-center py-8">
              <p className="text-muted-foreground mb-4">
                No upcoming trips planned yet
              </p>
              <Button asChild>
                <Link to="/trips/new">Plan Your First Trip</Link>
              </Button>
            </div>
          )}

          {upcomingTrips.length > 0 && (
            <div className="flex justify-center mt-6">
              <Button variant="outline" asChild>
                <Link to="/trips">View All Trips</Link>
              </Button>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Popular Destinations */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <MapPin className="h-5 w-5" />
            Popular Destinations
          </CardTitle>
          <CardDescription>
            Most frequently visited destinations in your trips
          </CardDescription>
        </CardHeader>
        <CardContent>
          {popularDestinations.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {popularDestinations.map((destination) => (
                <Link
                  key={destination.id}
                  to={`/destinations/${destination.id}`}
                  className="block"
                >
                  <Card className="overflow-hidden trip-card-hover border-0 shadow-md">
                    <div className="h-40 overflow-hidden">
                      {destination.images && destination.images.length > 0 ? (
                        <img
                          src={destination.images[0]}
                          alt={destination.name}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full bg-muted flex items-center justify-center">
                          <Compass className="h-12 w-12 text-muted-foreground/40" />
                        </div>
                      )}
                    </div>
                    <CardContent className="p-4">
                      <h3 className="font-semibold text-lg">
                        {destination.name}
                      </h3>
                      <p className="text-sm text-muted-foreground line-clamp-2 mt-1">
                        {destination.description}
                      </p>
                      <div className="mt-2">
                        <Badge variant="secondary" className="text-xs">
                          {destination.tripCount}{' '}
                          {destination.tripCount === 1 ? 'trip' : 'trips'}
                        </Badge>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          ) : (
            <div className="text-center py-8">
              <p className="text-muted-foreground mb-4">
                No destinations added yet
              </p>
              <Button asChild>
                <Link to="/destinations/new">Add Your First Destination</Link>
              </Button>
            </div>
          )}

          {popularDestinations.length > 0 && (
            <div className="flex justify-center mt-6">
              <Button variant="outline" asChild>
                <Link to="/destinations">View All Destinations</Link>
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default Dashboard;
