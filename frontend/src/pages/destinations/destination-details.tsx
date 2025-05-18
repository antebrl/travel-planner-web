import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

import { useToast } from '@/hooks/use-toast';
import { ArrowLeft, Calendar, Edit, Trash, LayoutList } from 'lucide-react';
import { useState } from 'react';
import {
  Link,
  useNavigate,
  useParams,
  useSearchParams,
} from 'react-router-dom';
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
import { TripList } from './components/trip-list';
import { HeroImageGallery, PhotoGallery } from './components/photo-gallery';

const DestinationDetails = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { toast } = useToast();

  const { id } = useParams<{ id: string }>();
  const {
    data: destination,
    error,
    isLoading,
  } = useDestinationById(id || '', true); // Explicitly request relations
  const { mutateAsync: deleteDestinationMutation } = useDeleteDestination();

  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  if (isDeleting || isLoading) return null;

  if (error || !destination) {
    navigate('/not-found', {
      replace: true,
      state: { message: 'Destination not found' },
    });
    return null;
  }

  // Get trips from destination.trips instead of filtering allTrips
  const trips = destination.trips || [];

  // Simple check if there are trips
  const hasTrips = trips.length > 0;

  const handleDelete = async () => {
    try {
      setIsDeleting(true);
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
  }; // Check if the destination has images array and it's not empty
  const hasImages = destination.images && destination.images.length > 0;
  const currentImage = hasImages
    ? destination.images?.[currentImageIndex]
    : null;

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
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 to-transparent"></div>{' '}
        <div className="absolute top-4 left-4 z-10">
          {searchParams.has('back') ? (
            <Link
              to={decodeURIComponent(
                searchParams.get('back') || '/destinations',
              )}
              className="text-white bg-black/30 p-2 rounded-full hover:bg-black/50 transition-colors inline-flex items-center justify-center"
            >
              <ArrowLeft className="h-5 w-5" />
            </Link>
          ) : (
            <Link
              to="/destinations"
              className="text-white bg-black/30 p-2 rounded-full hover:bg-black/50 transition-colors inline-flex items-center justify-center"
            >
              <ArrowLeft className="h-5 w-5" />
            </Link>
          )}
        </div>
        {hasImages && (
          <HeroImageGallery
            images={destination.images || []}
            currentIndex={currentImageIndex}
            onImageChange={setCurrentImageIndex}
          />
        )}{' '}
        <div className="container relative h-full flex flex-col justify-end pb-8">
          <div className="flex flex-col-reverse sm:flex-row sm:items-end sm:justify-between gap-4">
            <div className="pl-4">
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white drop-shadow-md mb-3">
                {destination.name}
              </h1>
              <div className="flex flex-wrap gap-2 mt-2">
                {hasTrips && (
                  <Badge variant="secondary" className="bg-white/80 text-black">
                    {trips.length} {trips.length === 1 ? 'Trip' : 'Trips'}
                  </Badge>
                )}
              </div>
            </div>
            <div className="flex gap-2">
              {' '}
              <Button
                asChild
                variant="outline"
                className="bg-white/80 hover:bg-white text-black"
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
              </TabsList>{' '}
              <TabsContent value="trips">
                {' '}
                <TripList destinationTrips={trips} />
              </TabsContent>{' '}
              {hasImages && (
                <TabsContent value="images">
                  <PhotoGallery
                    images={destination.images || []}
                    altPrefix={destination.name}
                    onImageClick={setCurrentImageIndex}
                  />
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
                    {' '}
                    <p className="text-sm font-medium">
                      Destination in {trips.length}{' '}
                      {trips.length === 1 ? 'trip' : 'trips'}
                    </p>
                    <div className="flex items-center gap-2 mt-1 text-sm">
                      <Calendar className="h-4 w-4 text-primary" />
                      {hasTrips
                        ? 'See trip details for visit dates'
                        : 'Not added to any trips yet'}
                    </div>
                  </div>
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
                        <span>
                          {typeof activity === 'object'
                            ? activity.name
                            : activity}
                        </span>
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
          </div>
        </div>
      </div>
    </div>
  );
};

export default DestinationDetails;
