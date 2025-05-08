import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useTrip } from "@/context/trip-context";
import { MapPin, Plus, Search, X } from "lucide-react";
import { Link } from "react-router-dom";
import { useState } from "react";

const Destinations = () => {
  const { destinations, getTripsForDestination } = useTrip();
  const [searchQuery, setSearchQuery] = useState("");
  const [showSearch, setShowSearch] = useState(false);

  const filteredDestinations = searchQuery
    ? destinations.filter(
        (destination) =>
          destination.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          destination.description.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : destinations;

  return (
    <div className="container py-8 animate-fade-in">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold">Destinations</h1>
          <p className="text-muted-foreground mt-1">
            Explore places to visit on your journeys
          </p>
        </div>
        <div className="flex gap-2 w-full sm:w-auto">
          {showSearch ? (
            <div className="relative w-full sm:w-64">
              <Input
                placeholder="Search destinations..."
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
            <Link to="/destinations/new">
              <Plus className="h-4 w-4 mr-2" />
              New Destination
            </Link>
          </Button>
        </div>
      </div>

      {filteredDestinations.length === 0 ? (
        <div className="text-center py-16">
          {searchQuery ? (
            <>
              <p className="text-xl font-medium mb-2">No destinations found</p>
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
              <p className="text-xl font-medium mb-2">No destinations added yet</p>
              <p className="text-muted-foreground mb-4">
                Start by adding your first destination
              </p>
              <Button asChild>
                <Link to="/destinations/new">
                  <Plus className="h-4 w-4 mr-2" />
                  New Destination
                </Link>
              </Button>
            </>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredDestinations.map((destination) => {
            const tripsWithDestination = getTripsForDestination(destination.id);

            return (
              <Link
                to={`/destinations/${destination.id}`}
                key={destination.id}
                className="block group"
              >
                <Card className="overflow-hidden h-full trip-card-hover">
                  <div className="h-48 overflow-hidden relative">
                    <img
                      src={destination.images[0]}
                      alt={destination.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <CardContent className="p-4">
                    <h2 className="text-xl font-semibold flex items-center gap-2">
                      <MapPin className="h-4 w-4 text-primary" />
                      {destination.name}
                    </h2>
                    <p className="text-muted-foreground text-sm line-clamp-2 mt-1 h-10">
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
                    
                    <div className="mt-3 flex justify-between items-center">
                      <span className="text-sm text-muted-foreground">
                        {tripsWithDestination.length} {tripsWithDestination.length === 1 ? "trip" : "trips"}
                      </span>
                      
                      <Button variant="ghost" size="sm" className="text-primary hover:text-primary hover:bg-primary/10">
                        View Details
                      </Button>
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

export default Destinations;