import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Plus, Search, X, Filter } from 'lucide-react';
import { Link, useSearchParams } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { Skeleton } from '@/components/ui/skeleton';
import { useToast } from '@/hooks/use-toast';
import { useTrips } from '@/adapter/api/useTrips';
import FilterDialog from './components/filter-dialog';
import { TripCard } from './components/trip-card';

const Trips = () => {
  const { toast } = useToast();
  const [searchParams, setSearchParams] = useSearchParams();

  const [showSearch, setShowSearch] = useState(false);
  const [showFilter, setShowFilter] = useState(false);
  const [searchQuery, setSearchQuery] = useState(
    searchParams.get('search') || '',
  );

  // Get filter values from URL query parameters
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
          {trips.map((trip) => (
            <TripCard key={trip.id} trip={trip} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Trips;
