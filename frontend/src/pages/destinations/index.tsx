import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Plus, Search, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { Skeleton } from '@/components/ui/skeleton';
import { useToast } from '@/hooks/use-toast';
import { useDestinations } from '@/adapter/api/useDestinations';
import { DestinationCard } from './components/destination-card';

const Destinations = () => {
  const { toast } = useToast();

  const { data: destinations = [], isLoading, error } = useDestinations();

  const [searchQuery, setSearchQuery] = useState('');
  const [showSearch, setShowSearch] = useState(false);

  // Show toast on error
  useEffect(() => {
    if (error) {
      toast({
        title: 'Error loading destinations',
        description:
          error instanceof Error
            ? error.message
            : 'An unexpected error occurred',
        variant: 'destructive',
      });
    }
  }, [error, toast]);

  // Filter destinations based on search query
  const filteredDestinations =
    searchQuery && destinations
      ? destinations.filter(
          (destination) =>
            destination.name
              .toLowerCase()
              .includes(searchQuery.toLowerCase()) ||
            destination.description
              ?.toLowerCase()
              .includes(searchQuery.toLowerCase()),
        )
      : destinations;

  const renderSkeletons = () => {
    return Array(6)
      .fill(0)
      .map((_, index) => (
        <Card key={index} className="overflow-hidden h-full">
          <Skeleton className="h-48 w-full" />
          <CardContent className="p-4">
            <div className="flex items-center gap-2 mb-2">
              <Skeleton className="h-4 w-4 rounded-full" />
              <Skeleton className="h-6 w-3/4" />
            </div>
            <Skeleton className="h-4 w-full mb-1" />
            <Skeleton className="h-4 w-2/3" />
            <div className="mt-3">
              <Skeleton className="h-4 w-24 mb-2" />
              <div className="flex gap-1">
                <Skeleton className="h-6 w-16" />
                <Skeleton className="h-6 w-16" />
                <Skeleton className="h-6 w-16" />
              </div>
            </div>
            <div className="flex justify-between mt-3">
              <Skeleton className="h-4 w-20" />
              <Skeleton className="h-8 w-24" />
            </div>
          </CardContent>
        </Card>
      ));
  };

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
                  setSearchQuery('');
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

      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {renderSkeletons()}
        </div>
      ) : filteredDestinations.length === 0 ? (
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
                  setSearchQuery('');
                  setShowSearch(false);
                }}
              >
                Clear Search
              </Button>
            </>
          ) : (
            <>
              <p className="text-xl font-medium mb-2">
                No destinations added yet
              </p>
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
          {filteredDestinations.map((destination) => (
            <DestinationCard key={destination.id} destination={destination} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Destinations;
