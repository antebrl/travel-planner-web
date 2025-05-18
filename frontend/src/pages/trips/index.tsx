import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Calendar, Map, Plus, Search, X, Filter } from 'lucide-react';
import { Link, useSearchParams } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { format, parseISO } from 'date-fns';
import { Trip } from '@/adapter/api/__generated/api';
import { Skeleton } from '@/components/ui/skeleton';
import { useToast } from '@/hooks/use-toast';
import { useTrips } from '@/adapter/api/useTrips';
import FilterDialog from './components/filter-dialog';

const Trips = () => {
  const { toast } = useToast();
  const [searchParams, setSearchParams] = useSearchParams();
  const [showSearch, setShowSearch] = useState(false);
  const [showFilter, setShowFilter] = useState(false);
  const [searchQuery, setSearchQuery] = useState(
    searchParams.get('search') || '',
  );

  // Get filter values from URL
  const filters = {
    search: searchParams.get('search') || undefined,
    destinationId: searchParams.get('destinationId') || undefined,
    startDate: searchParams.get('startDate') || undefined,
    endDate: searchParams.get('endDate') || undefined,
  };

  const { data: trips = [], isLoading, error } = useTrips(filters);

  // Show toast on error
  useEffect(() => {
    if (error) {
      toast({
        title: 'Error loading trips',
        description:
          error instanceof Error
            ? error.message
            : 'An unexpected error occurred',
        variant: 'destructive',
      });
    }
  }, [error, toast]);

  // Update URL when search changes
  const updateSearchParams = (
    newParams: Record<string, string | undefined>,
  ) => {
    const params = new URLSearchParams(searchParams);
    Object.entries(newParams).forEach(([key, value]) => {
      if (value) {
        params.set(key, value);
      } else {
        params.delete(key);
      }
    });
    setSearchParams(params);
  };

  const handleSearchChange = (query: string) => {
    setSearchQuery(query);
    updateSearchParams({ search: query || undefined });
  };

  const handleFilterApply = (newFilters: {
    destinationId?: string;
    startDate?: string;
    endDate?: string;
  }) => {
    updateSearchParams({
      ...newFilters,
      search: searchQuery || undefined,
    });
  };

  const clearAllFilters = () => {
    setSearchQuery('');
    setShowSearch(false);
    setSearchParams(new URLSearchParams());
  };

  const hasActiveFilters =
    filters.destinationId || filters.startDate || filters.endDate;

  const renderTripCard = (trip: Trip) => {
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
                  {format(startDate, 'MMM d')} -{' '}
                  {format(endDate, 'MMM d, yyyy')}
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

  const renderSkeletons = () => {
    return Array(6)
      .fill(0)
      .map((_, index) => (
        <Card key={index} className="overflow-hidden h-full">
          <Skeleton className="h-48 w-full" />
          <CardContent className="p-4">
            <Skeleton className="h-6 w-3/4 mb-2" />
            <Skeleton className="h-4 w-full mb-1" />
            <Skeleton className="h-4 w-2/3" />
            <div className="mt-3">
              <Skeleton className="h-4 w-32 mb-2" />
              <div className="flex gap-1">
                <Skeleton className="h-6 w-16" />
                <Skeleton className="h-6 w-16" />
              </div>
            </div>
            <div className="flex justify-between mt-3">
              <Skeleton className="h-4 w-20" />
              <Skeleton className="h-4 w-16" />
            </div>
          </CardContent>
        </Card>
      ));
  };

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
                onChange={(e) => handleSearchChange(e.target.value)}
                className="w-full"
              />
              <Button
                variant="ghost"
                size="icon"
                className="absolute right-0 top-0"
                onClick={() => {
                  handleSearchChange('');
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
          <Button
            variant="outline"
            size="icon"
            onClick={() => setShowFilter(true)}
            className={hasActiveFilters ? 'bg-primary/10' : ''}
          >
            <Filter className="h-4 w-4" />
          </Button>
          <Button asChild>
            <Link to="/trips/new">
              <Plus className="h-4 w-4 mr-2" />
              New Trip
            </Link>
          </Button>
        </div>
      </div>

      <FilterDialog
        open={showFilter}
        onOpenChange={setShowFilter}
        filters={{
          destinationId: filters.destinationId,
          startDate: filters.startDate,
          endDate: filters.endDate,
        }}
        onApplyFilters={handleFilterApply}
      />

      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {renderSkeletons()}
        </div>
      ) : trips.length === 0 ? (
        <div className="text-center py-16">
          {searchQuery || hasActiveFilters ? (
            <>
              <p className="text-xl font-medium mb-2">No trips found</p>
              <p className="text-muted-foreground mb-4">
                Try adjusting your search criteria or filters
              </p>
              <Button variant="outline" onClick={clearAllFilters}>
                Clear All Filters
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
          {trips.map(renderTripCard)}
        </div>
      )}
    </div>
  );
};

export default Trips;
