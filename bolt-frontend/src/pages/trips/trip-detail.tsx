import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { useTrip } from "@/context/trip-context";
import { format } from "date-fns";
import { ArrowLeft, Calendar, Edit, Globe, MapPin, Trash, Users } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const TripDetail = () => {
  const { id } = useParams<{ id: string }>();
  const { getTrip, getDestinationsForTrip, deleteTrip, destinations, addDestinationToTrip, removeDestinationFromTrip } = useTrip();
  const [trip, setTrip] = useState(id ? getTrip(id) : undefined);
  const [tripDestinations, setTripDestinations] = useState(id ? getDestinationsForTrip(id) : []);
  const [otherDestinations, setOtherDestinations] = useState<any[]>([]);
  const navigate = useNavigate();
  const { toast } = useToast();

  useEffect(() => {
    if (id) {
      const currentTrip = getTrip(id);
      if (currentTrip) {
        setTrip(currentTrip);
        setTripDestinations(getDestinationsForTrip(id));
        
        // Get destinations that are not part of this trip
        const destInTrip = new Set(currentTrip.destinationIds);
        setOtherDestinations(
          destinations.filter((dest) => !destInTrip.has(dest.id))
        );
      } else {
        toast({
          title: "Error",
          description: "Trip not found",
          variant: "destructive",
        });
        navigate("/trips");
      }
    }
  }, [id, getTrip, getDestinationsForTrip, destinations, navigate, toast]);

  if (!trip) {
    return null;
  }

  const handleDelete = () => {
    deleteTrip(trip.id);
    navigate("/trips");
  };

  const handleAddDestination = (destinationId: string) => {
    if (id) {
      addDestinationToTrip(id, destinationId);
      
      // Update local state
      const updatedTrip = getTrip(id);
      const updatedDestinations = getDestinationsForTrip(id);
      
      if (updatedTrip) {
        setTrip(updatedTrip);
        setTripDestinations(updatedDestinations);
        
        // Update other destinations
        const destInTrip = new Set(updatedTrip.destinationIds);
        setOtherDestinations(
          destinations.filter((dest) => !destInTrip.has(dest.id))
        );
      }
    }
  };

  const handleRemoveDestination = (destinationId: string) => {
    if (id) {
      removeDestinationFromTrip(id, destinationId);
      
      // Update local state
      const updatedTrip = getTrip(id);
      const updatedDestinations = getDestinationsForTrip(id);
      
      if (updatedTrip) {
        setTrip(updatedTrip);
        setTripDestinations(updatedDestinations);
        
        // Update other destinations
        const destInTrip = new Set(updatedTrip.destinationIds);
        setOtherDestinations(
          destinations.filter((dest) => !destInTrip.has(dest.id))
        );
      }
    }
  };

  const startDate = new Date(trip.dateRange.startDate);
  const endDate = new Date(trip.dateRange.endDate);
  const duration = Math.ceil((endDate.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24));
  const isPast = endDate < new Date();
  const isUpcoming = startDate > new Date() && !isPast;
  const isOngoing = startDate <= new Date() && endDate >= new Date();

  return (
    <div className="animate-fade-in">
      {/* Hero section with image */}
      <div 
        className="h-[30vh] md:h-[40vh] lg:h-[50vh] relative bg-cover bg-center"
        style={{ backgroundImage: `url(${trip.image})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 to-transparent"></div>
        <div className="container relative h-full flex flex-col justify-end pb-8">
          <Link 
            to="/trips" 
            className="absolute top-4 left-4 text-white bg-black/30 p-2 rounded-full hover:bg-black/50 transition-colors"
          >
            <ArrowLeft className="h-5 w-5" />
          </Link>
          <div className="flex flex-col-reverse sm:flex-row sm:items-end sm:justify-between gap-4">
            <div>
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white drop-shadow-md">
                {trip.name}
              </h1>
              <div className="flex flex-wrap gap-2 mt-2">
                {isPast && (
                  <Badge variant="secondary" className="bg-white/80 text-black">Completed</Badge>
                )}
                {isUpcoming && (
                  <Badge variant="secondary" className="bg-primary/80 text-white">Upcoming</Badge>
                )}
                {isOngoing && (
                  <Badge variant="secondary" className="bg-accent/80 text-accent-foreground">Ongoing</Badge>
                )}
              </div>
            </div>
            <div className="flex gap-2">
              <Button asChild variant="outline" className="bg-white/80 hover:bg-white">
                <Link to={`/trips/${trip.id}/edit`}>
                  <Edit className="h-4 w-4 mr-2" />
                  Edit
                </Link>
              </Button>
              <AlertDialog>
                <AlertDialogTrigger asChild>
                  <Button variant="destructive" className="bg-destructive/80 hover:bg-destructive">
                    <Trash className="h-4 w-4 mr-2" />
                    Delete
                  </Button>
                </AlertDialogTrigger>
                <AlertDialogContent>
                  <AlertDialogHeader>
                    <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                    <AlertDialogDescription>
                      This will permanently delete this trip and remove all associated data.
                    </AlertDialogDescription>
                  </AlertDialogHeader>
                  <AlertDialogFooter>
                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                    <AlertDialogAction onClick={handleDelete}>Delete</AlertDialogAction>
                  </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>
            </div>
          </div>
        </div>
      </div>

      <div className="container py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Trip Details */}
          <div className="lg:col-span-2 space-y-8">
            <Card>
              <CardHeader>
                <CardTitle>Trip Details</CardTitle>
                <CardDescription>Information about your journey</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <h3 className="font-medium mb-2">Description</h3>
                  <p className="text-muted-foreground">{trip.description}</p>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="bg-muted rounded-lg p-4">
                    <div className="flex items-center gap-2 mb-2 text-sm font-medium">
                      <Calendar className="h-4 w-4 text-primary" />
                      Trip Duration
                    </div>
                    <p className="text-2xl font-bold">{duration} days</p>
                    <p className="text-sm text-muted-foreground mt-1">
                      {format(startDate, "MMM d")} - {format(endDate, "MMM d, yyyy")}
                    </p>
                  </div>
                  
                  <div className="bg-muted rounded-lg p-4">
                    <div className="flex items-center gap-2 mb-2 text-sm font-medium">
                      <Users className="h-4 w-4 text-primary" />
                      Travelers
                    </div>
                    <p className="text-2xl font-bold">{trip.participants.length}</p>
                    <p className="text-sm text-muted-foreground mt-1">
                      {trip.participants.join(", ")}
                    </p>
                  </div>
                  
                  <div className="bg-muted rounded-lg p-4">
                    <div className="flex items-center gap-2 mb-2 text-sm font-medium">
                      <Globe className="h-4 w-4 text-primary" />
                      Budget
                    </div>
                    <p className="text-2xl font-bold">${trip.budget.toLocaleString()}</p>
                    <p className="text-sm text-muted-foreground mt-1">
                      ${Math.round(trip.budget / duration)} per day
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Tabs defaultValue="destinations">
              <TabsList className="grid grid-cols-2 mb-4">
                <TabsTrigger value="destinations">
                  <MapPin className="h-4 w-4 mr-2" />
                  Destinations
                </TabsTrigger>
                <TabsTrigger value="add">
                  <Globe className="h-4 w-4 mr-2" />
                  Add Destinations
                </TabsTrigger>
              </TabsList>
              
              <TabsContent value="destinations">
                {tripDestinations.length === 0 ? (
                  <Card>
                    <CardContent className="flex flex-col items-center justify-center py-12">
                      <MapPin className="h-12 w-12 text-muted-foreground mb-4" />
                      <p className="text-xl font-medium mb-2">No destinations yet</p>
                      <p className="text-muted-foreground mb-4 text-center max-w-md">
                        Add destinations to your trip to plan your itinerary
                      </p>
                    </CardContent>
                  </Card>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {tripDestinations.map((destination) => (
                      <Card key={destination.id} className="overflow-hidden">
                        <div className="h-40 relative">
                          <img
                            src={destination.images[0]}
                            alt={destination.name}
                            className="w-full h-full object-cover"
                          />
                          <Button
                            variant="destructive"
                            size="icon"
                            className="absolute top-2 right-2 h-8 w-8"
                            onClick={() => handleRemoveDestination(destination.id)}
                          >
                            <Trash className="h-4 w-4" />
                          </Button>
                        </div>
                        <CardHeader className="py-3">
                          <CardTitle className="text-lg">{destination.name}</CardTitle>
                        </CardHeader>
                        <CardContent className="py-0">
                          <p className="text-sm text-muted-foreground line-clamp-2">
                            {destination.description}
                          </p>
                          {destination.activities.length > 0 && (
                            <div className="mt-3">
                              <p className="text-xs font-medium mb-1">Activities:</p>
                              <div className="flex flex-wrap gap-1">
                                {destination.activities.slice(0, 3).map((activity, index) => (
                                  <div
                                    key={index}
                                    className="text-xs bg-muted px-2 py-1 rounded-full"
                                  >
                                    {activity}
                                  </div>
                                ))}
                                {destination.activities.length > 3 && (
                                  <div className="text-xs bg-muted px-2 py-1 rounded-full">
                                    +{destination.activities.length - 3} more
                                  </div>
                                )}
                              </div>
                            </div>
                          )}
                        </CardContent>
                        <CardFooter className="pt-3 pb-4">
                          <Button variant="outline" className="w-full" asChild>
                            <Link to={`/destinations/${destination.id}`}>
                              View Details
                            </Link>
                          </Button>
                        </CardFooter>
                      </Card>
                    ))}
                  </div>
                )}
              </TabsContent>
              
              <TabsContent value="add">
                {otherDestinations.length === 0 ? (
                  <Card>
                    <CardContent className="flex flex-col items-center justify-center py-12">
                      <Globe className="h-12 w-12 text-muted-foreground mb-4" />
                      <p className="text-xl font-medium mb-2">All destinations added</p>
                      <p className="text-muted-foreground mb-4 text-center max-w-md">
                        You've added all available destinations to this trip
                      </p>
                      <Button asChild>
                        <Link to="/destinations/new">
                          Create New Destination
                        </Link>
                      </Button>
                    </CardContent>
                  </Card>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {otherDestinations.map((destination) => (
                      <Card key={destination.id} className="overflow-hidden">
                        <div className="h-40 relative">
                          <img
                            src={destination.images[0]}
                            alt={destination.name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <CardHeader className="py-3">
                          <CardTitle className="text-lg">{destination.name}</CardTitle>
                        </CardHeader>
                        <CardContent className="py-0">
                          <p className="text-sm text-muted-foreground line-clamp-2">
                            {destination.description}
                          </p>
                        </CardContent>
                        <CardFooter className="pt-3 pb-4">
                          <Button className="w-full" onClick={() => handleAddDestination(destination.id)}>
                            Add to Trip
                          </Button>
                        </CardFooter>
                      </Card>
                    ))}
                  </div>
                )}
              </TabsContent>
            </Tabs>
          </div>

          {/* Trip Sidebar */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Trip Timeline</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex gap-3">
                    <div className="flex flex-col items-center">
                      <div className="h-6 w-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm">
                        1
                      </div>
                      <div className="w-0.5 h-full bg-border"></div>
                    </div>
                    <div>
                      <p className="font-medium">Departure</p>
                      <p className="text-sm text-muted-foreground">
                        {format(startDate, "EEEE, MMMM d, yyyy")}
                      </p>
                    </div>
                  </div>
                  
                  {tripDestinations.map((destination, index) => (
                    <div className="flex gap-3" key={destination.id}>
                      <div className="flex flex-col items-center">
                        <div className="h-6 w-6 rounded-full bg-secondary text-secondary-foreground flex items-center justify-center text-sm">
                          {index + 2}
                        </div>
                        <div className="w-0.5 h-full bg-border"></div>
                      </div>
                      <div>
                        <p className="font-medium">{destination.name}</p>
                        <p className="text-sm text-muted-foreground">
                          {format(new Date(destination.dateRange.startDate), "MMM d")} - {format(new Date(destination.dateRange.endDate), "MMM d")}
                        </p>
                      </div>
                    </div>
                  ))}
                  
                  <div className="flex gap-3">
                    <div className="flex flex-col items-center">
                      <div className="h-6 w-6 rounded-full bg-accent text-accent-foreground flex items-center justify-center text-sm">
                        {tripDestinations.length + 2}
                      </div>
                    </div>
                    <div>
                      <p className="font-medium">Return</p>
                      <p className="text-sm text-muted-foreground">
                        {format(endDate, "EEEE, MMMM d, yyyy")}
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader>
                <CardTitle>Travelers</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {trip.participants.map((participant, index) => (
                    <div key={index} className="flex items-center gap-3">
                      <div className="h-8 w-8 rounded-full bg-muted flex items-center justify-center">
                        {participant.charAt(0).toUpperCase()}
                      </div>
                      <span>{participant}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader>
                <CardTitle>Budget Overview</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Total Budget</span>
                    <span className="font-medium">${trip.budget.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Per Day</span>
                    <span className="font-medium">${Math.round(trip.budget / duration).toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Per Person</span>
                    <span className="font-medium">
                      ${Math.round(trip.budget / (trip.participants.length || 1)).toLocaleString()}
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TripDetail;