import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { format } from 'date-fns';
import {
  ArrowLeft,
  Calendar,
  Edit,
  Globe,
  MapPin,
  Trash,
  LayoutList,
} from 'lucide-react';
import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import {
  useDestinationById,
  useDeleteDestination,
} from '@/adapter/api/useDestinations';
import { useTrips } from '@/adapter/api/useTrips';

const DestinationDetail = () => {
  const { id } = useParams<{ id: string }>();
  const { data: destination } = useDestinationById(id || '');
  const { data: allTrips = [] } = useTrips();
  const { mutateAsync: deleteDestinationMutation } = useDeleteDestination();
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const navigate = useNavigate();
  const { toast } = useToast();

  // Filter trips that include this destination
  const trips = allTrips.filter((trip) =>
    trip.destinations?.some((dest) => dest.id === id)
  );

  if (!destination) {
    return null;
  }

  const handleDelete = async () => {
    try {
      await deleteDestinationMutation(destination.id);
      navigate('/destinations');
      toast({
        title: 'Success',
        description: 'Destination deleted successfully!',
      });
    } catch (error) {
      const message =
        error instanceof Error ? error.message : 'An unexpected error occurred';
      toast({
        title: 'Error',
        description: message,
        variant: 'destructive',
      });
    }
  };

  // Check if the destination has images array and it's not empty
  const hasImages = destination.images && destination.images.length > 0;
  const currentImage = hasImages ? destination.images?.[currentImageIndex] : null;

  return (
    <div className="animate-fade-in">
      {/* Image Gallery / Hero Section */}
      <div
        className="relative h-[50vh] bg-cover bg-center mb-6"
        style={{
          backgroundImage: currentImage ? `url(${currentImage})` : 'none',
          backgroundColor: !currentImage ? '#f0f0f0' : undefined,
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 to-transparent"></div>

        <div className="absolute top-4 left-4 z-10">
          <Link
            to="/destinations"
            className="text-white bg-black/30 p-2 rounded-full hover:bg-black/50 transition-colors"
          >
            <ArrowLeft className="h-5 w-5" />
          </Link>
        </div>

        {hasImages && (
          <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-2">
            {destination.images?.map((_, index) => (
              <button
                key={index}
                className={`w-2 h-2 rounded-full ${
                  index === currentImageIndex ? 'bg-white' : 'bg-white/50'
                }`}
                onClick={() => setCurrentImageIndex(index)}
              />
            ))}
          </div>
        )}

        <div className="container relative h-full flex flex-col justify-end pb-8">
          <div className="flex flex-col-reverse sm:flex-row sm:items-end sm:justify-between gap-4">
            <div>
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white drop-shadow-md">
                {destination.name}
              </h1>
              <div className="flex flex-wrap gap-2 mt-2">
                {trips.length > 0 && (
                  <Badge variant="secondary" className="bg-white/80 text-black">
                    {trips.length} {trips.length === 1 ? 'Trip' : 'Trips'}
                  </Badge>
                )}
              </div>
            </div>
            <div className="flex gap-2">
              <Button
                asChild
                variant="outline"
                className="bg-white/80 hover:bg-white"
              >
                <Link to={`/destinations/${destination.id}/edit`}>
                  <Edit className="h-4 w-4 mr-2" />
                  Edit
                </Link>
              </Button>
              <AlertDialog>
                <AlertDialogTrigger asChild>
                  <Button
                    variant="destructive"
                    className="bg-destructive/80 hover:bg-destructive"
                  >
                    <Trash className="h-4 w-4 mr-2" />
                    Delete
                  </Button>
                </AlertDialogTrigger>
                <AlertDialogContent>
                  <AlertDialogHeader>
                    <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                    <AlertDialogDescription>
                      This will permanently delete this destination and remove
                      all associated data.
                    </AlertDialogDescription>
                  </AlertDialogHeader>
                  <AlertDialogFooter>
                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                    <AlertDialogAction onClick={handleDelete}>
                      Delete
                    </AlertDialogAction>
                  </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>
            </div>
          </div>
        </div>
      </div>

      <div className="container pb-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Destination Details */}
          <div className="lg:col-span-2 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>About {destination.name}</CardTitle>
                <CardDescription>
                  Information about this destination
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <p className="text-muted-foreground">
                    {destination.description || 'No description available.'}
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <LayoutList className="h-5 w-5" />
                  Activities
                </CardTitle>
                <CardDescription>
                  Things to do in {destination.name}
                </CardDescription>
              </CardHeader>
              <CardContent>
                {destination.activities && destination.activities.length > 0 ? (
                  <ul className="space-y-2">
                    {destination.activities.map((activity, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <div className="h-6 w-6 rounded-full bg-muted flex items-center justify-center text-sm flex-shrink-0 mt-0.5">
                          {index + 1}
                        </div>
                        <span>{typeof activity === 'object' ? activity.name : activity}</span>
                        {activity.address && (
                          <span className="text-sm text-muted-foreground ml-2">
                            - {activity.address}
                          </span>
                        )}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-muted-foreground">
                    No activities listed for this destination.
                  </p>
                )}
              </CardContent>
            </Card>

            <Tabs defaultValue="trips">
              <TabsList className="w-full">
                <TabsTrigger value="trips" className="flex-1">
                  Trips Featuring This Destination
                </TabsTrigger>
                {hasImages && (
                  <TabsTrigger value="images" className="flex-1">
                    Photo Gallery
                  </TabsTrigger>
                )}
              </TabsList>

              <TabsContent value="trips">
                {trips.length === 0 ? (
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
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
                    {trips.map((trip) => {
                      // Find the specific TripDestination object for this destination in this trip
                      const tripDestination = trip.destinations?.find(
                        (dest) => dest.id === id
                      );

                      return (
                        <Link key={trip.id} to={`/trips/${trip.id}`}>
                          <Card className="overflow-hidden hover:shadow-md transition-shadow">
                            <div className="h-32 overflow-hidden">
                              <img
                                src={trip.imageUrl || '/placeholder-trip.jpg'}
                                alt={trip.name}
                                className="w-full h-full object-cover"
                              />
                            </div>
                            <CardContent className="p-4">
                              <h3 className="font-medium">{trip.name}</h3>
                              {tripDestination &&
                              tripDestination.startDate &&
                              tripDestination.endDate ? (
                                <p className="text-sm text-muted-foreground mt-1">
                                  Visiting:{' '}
                                  {format(
                                    new Date(tripDestination.startDate),
                                    'MMM d'
                                  )}{' '}
                                  -{' '}
                                  {format(
                                    new Date(tripDestination.endDate),
                                    'MMM d, yyyy'
                                  )}
                                </p>
                              ) : trip.startDate && trip.endDate ? (
                                <p className="text-sm text-muted-foreground mt-1">
                                  Trip dates:{' '}
                                  {format(new Date(trip.startDate), 'MMM d')} -{' '}
                                  {format(
                                    new Date(trip.endDate),
                                    'MMM d, yyyy'
                                  )}
                                </p>
                              ) : (
                                <p className="text-sm text-muted-foreground mt-1">
                                  Dates not specified
                                </p>
                              )}
                            </CardContent>
                          </Card>
                        </Link>
                      );
                    })}
                  </div>
                )}

                {trips.length > 0 && (
                  <div className="flex justify-center mt-4">
                    <Button variant="outline" asChild>
                      <Link to={`/destinations/${destination.id}/trips`}>
                        View All Trips
                      </Link>
                    </Button>
                  </div>
                )}
              </TabsContent>

              {hasImages && (
                <TabsContent value="images">
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 mt-4">
                    {destination.images?.map((image, index) => (
                      <div
                        key={index}
                        className="aspect-square overflow-hidden rounded-md cursor-pointer"
                        onClick={() => setCurrentImageIndex(index)}
                      >
                        <img
                          src={image}
                          alt={`${destination.name} ${index + 1}`}
                          className="w-full h-full object-cover hover:scale-105 transition-transform"
                        />
                      </div>
                    ))}
                  </div>
                </TabsContent>
              )}
            </Tabs>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Trip Information</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="bg-muted rounded-md p-3">
                    <p className="text-sm font-medium">
                      Destination in {trips.length}{' '}
                      {trips.length === 1 ? 'trip' : 'trips'}
                    </p>
                    <div className="flex items-center gap-2 mt-1 text-sm">
                      <Calendar className="h-4 w-4 text-primary" />
                      {trips.length > 0
                        ? 'See trip details for visit dates'
                        : 'Not added to any trips yet'}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <Button className="w-full" asChild>
                  <Link to="/trips/new">Plan a Trip Here</Link>
                </Button>

                <Button variant="outline" className="w-full" asChild>
                  <Link to={`/destinations/${destination.id}/edit`}>
                    Edit Destination
                  </Link>
                </Button>

                {trips.length > 0 && (
                  <Button variant="secondary" className="w-full" asChild>
                    <Link to={`/destinations/${destination.id}/trips`}>
                      View Related Trips
                    </Link>
                  </Button>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DestinationDetail;
