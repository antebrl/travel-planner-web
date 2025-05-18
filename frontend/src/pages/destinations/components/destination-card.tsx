import { Card, CardContent } from '@/components/ui/card';
import { MapPin, Compass } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Destination } from '@/adapter/api/__generated/api';

interface DestinationCardProps {
  destination: Destination;
}

export const DestinationCard = ({ destination }: DestinationCardProps) => {
  const tripsCount = destination.trips?.length || 0;

  return (
    <Link
      to={`/destinations/${destination.id}`}
      key={destination.id}
      className="block group"
    >
      <Card className="overflow-hidden h-full trip-card-hover">
        <div className="h-48 overflow-hidden relative">
          {destination.images && destination.images.length > 0 ? (
            <img
              src={destination.images[0]}
              alt={destination.name}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          ) : (
            <div className="w-full h-full bg-muted flex items-center justify-center">
              <Compass className="h-12 w-12 text-muted-foreground/40" />
            </div>
          )}
        </div>
        <CardContent className="p-4">
          <h2 className="text-xl font-semibold flex items-center gap-2">
            <MapPin className="h-4 w-4 text-primary" />
            {destination.name}
          </h2>
          <p className="text-muted-foreground text-sm line-clamp-2 mt-1 h-10">
            {destination.description || 'No description available'}
          </p>

          {destination.activities && destination.activities.length > 0 && (
            <div className="mt-3">
              <p className="text-xs font-medium mb-1">Activities:</p>
              <div className="flex flex-wrap gap-1">
                {destination.activities.slice(0, 3).map((activity, index) => (
                  <div
                    key={index}
                    className="text-xs bg-muted px-2 py-1 rounded-full"
                  >
                    {activity.name}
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
              {tripsCount} {tripsCount === 1 ? 'trip' : 'trips'}
            </span>

            <Button
              variant="ghost"
              size="sm"
              className="text-primary hover:text-primary hover:bg-primary/10"
            >
              View Details
            </Button>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
};
