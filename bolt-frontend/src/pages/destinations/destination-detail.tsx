import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { useTrip } from "@/context/trip-context";
import { format } from "date-fns";
import { ArrowLeft, Calendar, Edit, Globe, MapPin, Trash, LayoutList } from "lucide-react";
import { useState, useEffect } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";

const DestinationDetail = () => {
  const { id } = useParams<{ id: string }>();
  const { getDestination, getTripsForDestination, deleteDestination } = useTrip();
  const [destination, setDestination] = useState(id ? getDestination(id) : undefined);
  const [trips, setTrips] = useState<any[]>([]);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const navigate = useNavigate();
  const { toast } = useToast();

  useEffect(() => {
    if (id) {
      const currentDestination = getDestination(id);
      if (currentDestination) {
        setDestination(currentDestination);
        setTrips(getTripsForDestination(id));
      } else {
        toast({
          title: "Error",
          description: "Destination not found",
          variant: "destructive",
        });
        navigate("/destinations");
      }
    }
  }, [id, getDestination, getTripsForDestination, navigate, toast]);

  if (!destination) {
    return null;
  }

  const handleDelete = () => {
    deleteDestination(destination.id);
    navigate("/destinations");
  };

  const startDate = new Date(destination.dateRange.startDate);
  const endDate = new Date(destination.dateRange.endDate);
  const isPast = endDate < new Date();
  const isUpcoming = startDate > new Date() && !isPast;
  const isOngoing = startDate <= new Date() && endDate >= new Date();

  return (
    <div className="animate-fade-in">
      {/* Image Gallery / Hero Section */}
      <div className="relative h-[50vh] bg-cover bg-center mb-6" style={{ backgroundImage: `url(${destination.images[currentImageIndex]})` }}>
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 to-transparent"></div>
        
        <div className="absolute top-4 left-4 z-10">
          <Link 
            to="/destinations" 
            className="text-white bg-black/30 p-2 rounded-full hover:bg-black/50 transition-colors"
          >
            <ArrowLeft className="h-5 w-5" />
          </Link>
        </div>
        
        <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-2">
          {destination.images.map((_, index) => (
            <button
              key={index}
              className={`w-2 h-2 rounded-full ${
                index === currentImageIndex ? "bg-white" : "bg-white/50"
              }`}
              onClick={() => setCurrentImageIndex(index)}
            />
          ))}
        </div>
        
        <div className="container relative h-full flex flex-col justify-end pb-8">
          <div className="flex flex-col-reverse sm:flex-row sm:items-end sm:justify-between gap-4">
            <div>
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white drop-shadow-md">
                {destination.name}
              </h1>
              <div className="flex flex-wrap gap-2 mt-2">
                {isPast && (
                  <Badge variant="secondary" className="bg-white/80 text-black">Visited</Badge>
                )}
                {isUpcoming && (
                  <Badge variant="secondary" className="bg-primary/80 text-white">Upcoming</Badge>
                )}
                {isOngoing && (
                  <Badge variant="secondary" className="bg-accent/80 text-accent-foreground">Currently Visiting</Badge>
                )}
              </div>
            </div>
            <div className="flex gap-2">
              <Button asChild variant="outline" className="bg-white/80 hover:bg-white">
                <Link to={`/destinations/${destination.id}/edit`}>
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
                      This will permanently delete this destination and remove all associated data.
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

      <div className="container pb-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Destination Details */}
          <div className="lg:col-span-2 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>About {destination.name}</CardTitle>
                <CardDescription>Information about this destination</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <p className="text-muted-foreground">{destination.description}</p>
                </div>
                
                <div className="flex flex-wrap gap-4">
                  <div className="bg-muted rounded-lg p-4 flex-1">
                    <div className="flex items-center gap-2 mb-2 text-sm font-medium">
                      <Calendar className="h-4 w-4 text-primary" />
                      Suggested Visit Period
                    </div>
                    <p className="text-sm">
                      {format(startDate, "MMMM d")} - {format(endDate, "MMMM d, yyyy")}
                    </p>
                  </div>
                  
                  <div className="bg-muted rounded-lg p-4 flex-1">
                    <div className="flex items-center gap-2 mb-2 text-sm font-medium">
                      <Globe className="h-4 w-4 text-primary" />
                      Location
                    </div>
                    <p className="text-sm">
                      {destination.location.latitude.toFixed(4)}, {destination.location.longitude.toFixed(4)}
                    </p>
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
                <ul className="space-y-2">
                  {destination.activities.map((activity, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <div className="h-6 w-6 rounded-full bg-muted flex items-center justify-center text-sm flex-shrink-0 mt-0.5">
                        {index + 1}
                      </div>
                      <span>{activity}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            <Tabs defaultValue="trips">
              <TabsList className="w-full">
                <TabsTrigger value="trips" className="flex-1">
                  Trips Featuring This Destination
                </TabsTrigger>
                <TabsTrigger value="images" className="flex-1">
                  Photo Gallery
                </TabsTrigger>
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
                        <Link to="/trips/new">
                          Create New Trip
                        </Link>
                      </Button>
                    </CardContent>
                  </Card>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
                    {trips.map((trip) => (
                      <Link key={trip.id} to={`/trips/${trip.id}`}>
                        <Card className="overflow-hidden hover:shadow-md transition-shadow">
                          <div className="h-32 overflow-hidden">
                            <img
                              src={trip.image}
                              alt={trip.name}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <CardContent className="p-4">
                            <h3 className="font-medium">{trip.name}</h3>
                            <p className="text-sm text-muted-foreground mt-1">
                              {format(new Date(trip.dateRange.startDate), "MMM d")} - {format(new Date(trip.dateRange.endDate), "MMM d, yyyy")}
                            </p>
                          </CardContent>
                        </Card>
                      </Link>
                    ))}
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
              
              <TabsContent value="images">
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 mt-4">
                  {destination.images.map((image, index) => (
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
            </Tabs>
          </div>
          
          {/* Sidebar */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Map</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="aspect-square bg-muted rounded-md relative overflow-hidden">
                  {/* This would ideally be a real map, but for this mock we'll just show a placeholder */}
                  <div className="absolute inset-0 flex items-center justify-center flex-col">
                    <MapPin className="h-12 w-12 text-primary" />
                    <p className="text-sm font-medium">{destination.name}</p>
                    <p className="text-xs text-muted-foreground mt-1">
                      {destination.location.latitude.toFixed(4)}, {destination.location.longitude.toFixed(4)}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader>
                <CardTitle>Best Time to Visit</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="bg-muted rounded-md p-3">
                    <p className="text-sm font-medium">Suggested Period</p>
                    <div className="flex items-center gap-2 mt-1 text-sm">
                      <Calendar className="h-4 w-4 text-primary" />
                      {format(startDate, "MMMM")} - {format(endDate, "MMMM")}
                    </div>
                  </div>
                  
                  <div>
                    <p className="text-sm font-medium mb-1">Season</p>
                    <p className="text-sm text-muted-foreground">
                      {/* Determine season based on month in northern hemisphere */}
                      {[11, 0, 1].includes(startDate.getMonth()) ? "Winter" : 
                       [2, 3, 4].includes(startDate.getMonth()) ? "Spring" :
                       [5, 6, 7].includes(startDate.getMonth()) ? "Summer" : "Fall"}
                    </p>
                  </div>
                  
                  <div>
                    <p className="text-sm font-medium mb-1">Climate</p>
                    <p className="text-sm text-muted-foreground">
                      {/* Simplified climate determination */}
                      {[-90, -45].includes(Math.floor(destination.location.latitude / 45)) ? "Cold" :
                       [-45, 0].includes(Math.floor(destination.location.latitude / 45)) ? "Temperate" :
                       [0, 45].includes(Math.floor(destination.location.latitude / 45)) ? "Warm" : "Hot"}
                    </p>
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
                  <Link to="/trips/new">
                    Plan a Trip Here
                  </Link>
                </Button>
                
                <Button variant="outline" className="w-full" asChild>
                  <Link to={`/destinations/${destination.id}/edit`}>
                    Edit Destination
                  </Link>
                </Button>
                
                <Button variant="secondary" className="w-full" asChild>
                  <Link to={`/destinations/${destination.id}/trips`}>
                    View Related Trips
                  </Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DestinationDetail;