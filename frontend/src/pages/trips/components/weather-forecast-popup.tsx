import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { useTripDestinationWeather } from '@/adapter/api/useTripDestinations';
import { format } from 'date-fns';
import { Loader2 } from 'lucide-react';
import { useEffect } from 'react';
import { useToast } from '@/hooks/use-toast';

interface WeatherForecastPopupProps {
  tripId: string;
  destinationId: string;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export const WeatherForecastPopup = ({
  tripId,
  destinationId,
  open,
  onOpenChange,
}: WeatherForecastPopupProps) => {
  const { toast } = useToast();
  const { data: weatherData, error, isLoading } = useTripDestinationWeather(
    tripId,
    destinationId,
    open,
  );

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

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px] max-h-[90vh] flex flex-col">
        <DialogHeader>
          <DialogTitle>Weather Forecast</DialogTitle>
        </DialogHeader>
        {isLoading ? (
          <div className="flex items-center justify-center py-8">
            <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
          </div>
        ) : (
          <div className="grid gap-4 py-4 overflow-y-auto pr-2">
            {weatherData?.map((day) => (
              <div
                key={day.datetime}
                className="flex items-center justify-between rounded-lg border p-4"
              >
                <div className="flex items-center gap-4">
                  <img
                    src={`https://raw.githubusercontent.com/visualcrossing/WeatherIcons/main/SVG/3rd%20Set%20-%20Color/${day.icon}.svg`}
                    alt={day.conditions || 'Weather condition'}
                    className="h-12 w-12"
                  />
                  <div>
                    <p className="font-medium">
                      {day.datetime &&
                        format(new Date(day.datetime), 'EEEE, MMM d')}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {day.conditions || 'No conditions available'}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-medium">
                    {day.temp !== undefined
                      ? `${Math.round(day.temp)}°C`
                      : 'N/A'}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {day.tempmin !== undefined && day.tempmax !== undefined
                      ? `${Math.round(day.tempmin)}° - ${Math.round(day.tempmax)}°`
                      : 'N/A'}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
};
