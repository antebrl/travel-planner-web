import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useTrip } from "@/context/trip-context";
import { Calendar, Plus, Search, X } from "lucide-react";
import { Link } from "react-router-dom";
import { useState } from "react";
import { format } from "date-fns";

const Trips = () => {
  const { trips, destinations, getDestinationsForTrip } = useTrip();
  const [searchQuery, setSearchQuery] = useState("");
  const [showSearch, setShowSearch] = useState(false);

  const filteredTrips = searchQuery
    ? trips.filter(
        (trip) =>
          trip.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          trip.description.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : trips;

  return (
    <div className="container py-8 animate-fade-in">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold">Your Trips</h1>
          <p className="text-muted-foreground mt-1">
            Plan and manage your travel adventures
          </p>
        </div>
        <div className="flex gap-2 w-full sm:w-auto">
          {showSearch ? (
            <div className="relative w-full sm:w-64">
              <Input
                placeholder="Search trips..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full"
              />
              <Button
                variant="ghost"
                size="icon"
                className="absolute right-0 top-0"
                onClick={() => {
                  setSearchQuery("");
                  setShowSearch(false);
                }}
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
          ) : (
            <Button
              variant="outline"
              size="icon"
              onClick={() => setShowSearch(true)}
            >
              <Search className="h-4 w-4" />
            </Button>
          )}
          <Button asChild>
            <Link to="/trips/new">
              <Plus className="h-4 w-4 mr-2" />
              New Trip
            </Link>
          </Button>
        </div>
      </div>

      {filteredTrips.length === 0 ? (
        <div className="text-center py-16">
          {searchQuery ? (
            <>
              <p className="text-xl font-medium mb-2">No trips found</p>
              <p className="text-muted-foreground mb-4">
                Try adjusting your search criteria
              </p>
              <Button
                variant="outline"
                onClick={() => {
                  setSearchQuery("");
                  setShowSearch(false);
                }}
              >
                Clear Search
              </Button>
            </>
          ) : (
            <>
              <p className="text-xl font-medium mb-2">No trips planned yet</p>
              <p className="text-muted-foreground mb-4">
                Start by creating your first trip
              </p>
              <Button asChild>
                <Link to="/trips/new">
                  <Plus className="h-4 w-4 mr-2" />
                  New Trip
                </Link>
              </Button>
            </>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTrips.map((trip) => {
            const tripDestinations = getDestinationsForTrip(trip.id);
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
                        {format(startDate, "MMM d")} - {format(endDate, "MMM d, yyyy")}
                      </span>
                    </div>
                    
                    {tripDestinations.length > 0 && (
                      <div className="mt-3">
                        <p className="text-xs font-medium mb-1">Destinations:</p>
                        <div className="flex flex-wrap gap-1">
                          {tripDestinations.slice(0, 3).map((destination) => (
                            <div
                              key={destination.id}
                              className="text-xs bg-muted px-2 py-1 rounded-full"
                            >
                              {destination.name}
                            </div>
                          ))}
                          {tripDestinations.length > 3 && (
                            <div className="text-xs bg-muted px-2 py-1 rounded-full">
                              +{tripDestinations.length - 3} more
                            </div>
                          )}
                        </div>
                      </div>
                    )}
                    
                    <div className="flex justify-between items-center mt-3">
                      <div className="text-sm">
                        {trip.participants.length} {trip.participants.length === 1 ? "traveler" : "travelers"}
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

export default Trips;