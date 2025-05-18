import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Calendar, MapPin, Plane, CloudSun } from 'lucide-react';
import { format } from 'date-fns';
import { Link, useLocation } from 'react-router-dom';
import { TripDestination } from '@/adapter/api/__generated/api';
import { useState } from 'react';
import { WeatherForecastPopup } from './weather-forecast-popup';

interface DestinationCardProps {
  tripDestination: TripDestination;
  tripId: string;
  onUpdateDates?: (destinationId: string) => void;
  onRemoveDestination?: (destinationId: string) => void;
}

export const TripDestinationCard = ({
  tripDestination,
  tripId,
  onUpdateDates,
  onRemoveDestination,
}: DestinationCardProps) => {
  const { destination, startDate, endDate } = tripDestination;
  const location = useLocation();

  const [showWeather, setShowWeather] = useState(false);

  if (!destination) return null;

  const handleUpdateDates = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (onUpdateDates) {
      onUpdateDates(destination.id);
    }
  };

  const handleRemove = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (onRemoveDestination) {
      onRemoveDestination(destination.id);
    }
  };

  const handleWeatherClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setShowWeather(true);
  };

  // Create a state parameter to know where we came from
  const backToPath = encodeURIComponent(location.pathname);

  return (
    <>
      <Link
        to={`/destinations/${destination.id}?back=${backToPath}`}
        className="block group"
      >
        <Card className="relative overflow-hidden hover:shadow-md transition-all h-full">
          {onRemoveDestination && (
            <Button
              variant="ghost"
              size="icon"
              className="absolute right-2 top-2 opacity-0 group-hover:opacity-100 transition-opacity z-10"
              onClick={handleRemove}
            >
              <span className="sr-only">Remove</span>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
            </Button>
          )}
          <div className="h-32 overflow-hidden bg-muted">
            {destination.images && destination.images.length > 0 ? (
              <img
                src={destination.images[0]}
                alt={destination.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                onError={(e) => {
                  // Replace with icon instead of fallback image
                  const parent = e.currentTarget.parentNode;
                  if (parent) {
                    const div = document.createElement('div');
                    div.className =
                      'w-full h-full bg-muted flex items-center justify-center';
                    div.innerHTML =
                      '<svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="h-12 w-12 text-muted-foreground/40"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path><path d="M14.05 2a9 9 0 0 1 8 7.94"></path><path d="M14.05 6A5 5 0 0 1 18 10"></path></svg>';
                    parent.replaceChild(div, e.currentTarget);
                  }
                }}
              />
            ) : (
              <div className="w-full h-full bg-muted flex items-center justify-center">
                <Plane className="h-12 w-12 text-muted-foreground/40" />
              </div>
            )}
          </div>
          <CardContent className="p-4">
            <h3 className="font-semibold text-lg flex items-center gap-2">
              <MapPin className="h-4 w-4 text-primary" />
              {destination.name}
            </h3>

            <p className="text-sm text-muted-foreground mt-1">
              {destination.description?.substring(0, 100)}
              {(destination.description?.length || 0) > 100 ? '...' : ''}
            </p>

            <div className="mt-4 space-y-2">
              <div className="flex items-center gap-2 text-sm">
                <Calendar className="h-4 w-4 text-muted-foreground" />
                <div className="flex-1">
                  {startDate && endDate ? (
                    <div className="flex items-center justify-between">
                      <span>
                        {format(new Date(startDate), 'MMM d')} -{' '}
                        {format(new Date(endDate), 'MMM d, yyyy')}
                      </span>
                      <Button
                        variant="outline"
                        size="sm"
                        className="h-8 w-8 p-0"
                        onClick={handleWeatherClick}
                      >
                        <CloudSun className="h-5 w-5 text-muted-foreground hover:text-primary transition-colors" />
                      </Button>
                    </div>
                  ) : (
                    <span className="text-muted-foreground">No dates set</span>
                  )}
                </div>
              </div>

              {onUpdateDates && (
                <Button
                  variant="outline"
                  size="sm"
                  className="w-full mt-2"
                  onClick={handleUpdateDates}
                >
                  Update Dates
                </Button>
              )}
            </div>
          </CardContent>
        </Card>
      </Link>

      {startDate && endDate && (
        <WeatherForecastPopup
          tripId={tripId}
          destinationId={destination.id}
          open={showWeather}
          onOpenChange={setShowWeather}
        />
      )}
    </>
  );
};
