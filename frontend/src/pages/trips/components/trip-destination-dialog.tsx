import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Destination, TripDestination } from '@/adapter/api/__generated';
import { useState, useEffect, useMemo } from 'react';
import { useToast } from '@/hooks/use-toast';
import {
  useAddDestinationToTrip,
  useUpdateTripDestination,
  useTripDestinations,
} from '@/adapter/api/useTripDestinations';
import { useDestinations } from '@/adapter/api/useDestinations';
import { useNavigate } from 'react-router-dom';

interface TripDestinationDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  tripId: string;
  initialSelectedDestination?: string;
  initialDates?: {
    startDate?: string;
    endDate?: string;
  };
  onSuccess?: () => void;
}

const TripDestinationDialog = ({
  open,
  onOpenChange,
  tripId,
  initialSelectedDestination = '',
  initialDates = { startDate: '', endDate: '' },
  onSuccess,
}: TripDestinationDialogProps) => {
  const navigate = useNavigate();

  // Fetch all destinations
  const { data: allDestinations = [], error } = useDestinations();

  // Fetch trip destinations
  const { data: tripData } = useTripDestinations(tripId);

  if (open && (error || !allDestinations?.length)) {
    navigate('/destinations', { replace: true });
  }

  // Filter to get only destinations not in the trip
  const availableDestinations = useMemo(() => {
    if (!allDestinations || !tripData) return [];

    // Extract destination IDs that are already in the trip
    const tripDestIds = new Set(
      tripData.map((dest: TripDestination) => dest.destination.id),
    );

    // Return destinations not in the trip
    return allDestinations.filter(
      (dest: Destination) => !tripDestIds.has(dest.id),
    );
  }, [allDestinations, tripData]);
  const [selectedDestination, setSelectedDestination] = useState(
    initialSelectedDestination,
  );
  const [destinationDates, setDestinationDates] = useState({
    startDate: initialDates.startDate || '',
    endDate: initialDates.endDate || '',
  });
  // Update state when props change
  useEffect(() => {
    if (open) {
      setSelectedDestination(initialSelectedDestination || '');
      setDestinationDates({
        startDate: initialDates?.startDate || '',
        endDate: initialDates?.endDate || '',
      });
    }
  }, [
    open,
    initialSelectedDestination,
    initialDates?.startDate,
    initialDates?.endDate,
  ]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast(); // React Query hooks
  const addDestination = useAddDestinationToTrip(tripId);
  const updateDestination = useUpdateTripDestination(
    tripId,
    initialSelectedDestination || '',
  );
  // Determine if this is an add or update operation
  const mode =
    initialSelectedDestination && initialSelectedDestination.length > 0
      ? 'update'
      : 'add'; // Reset form when dialog opens with new props
  const handleOpenChange = (open: boolean) => {
    if (open) {
      // Initialize with props when opening
      setSelectedDestination(initialSelectedDestination || '');
      setDestinationDates({
        startDate: initialDates?.startDate || '',
        endDate: initialDates?.endDate || '',
      });
    } else {
      // Reset state when dialog closes
      setSelectedDestination('');
      setDestinationDates({ startDate: '', endDate: '' });
    }
    onOpenChange(open);
  };

  const handleSubmit = async () => {
    if (!tripId) return;
    if (mode === 'add' && !selectedDestination) {
      toast({
        title: 'Error',
        description: 'Please select a destination',
        variant: 'destructive',
      });
      return;
    }

    if (
      destinationDates.startDate &&
      destinationDates.endDate &&
      new Date(destinationDates.endDate) < new Date(destinationDates.startDate)
    ) {
      toast({
        title: 'Error',
        description: 'End date must be after start date',
        variant: 'destructive',
      });
      return;
    }

    setIsSubmitting(true);

    try {
      const payload = {
        destinationId: selectedDestination,
        startDate: destinationDates.startDate || undefined,
        endDate: destinationDates.endDate || undefined,
      };

      if (mode === 'add') {
        await addDestination.mutateAsync(payload);
        toast({
          title: 'Success',
          description: 'Destination added to trip!',
        });
      } else {
        await updateDestination.mutateAsync({
          startDate: destinationDates.startDate || undefined,
          endDate: destinationDates.endDate || undefined,
        });
        toast({
          title: 'Success',
          description: 'Destination dates updated!',
        });
      }

      // Reset form and close dialog
      setSelectedDestination('');
      setDestinationDates({ startDate: '', endDate: '' });
      onOpenChange(false);

      // Call onSuccess callback if provided
      if (onSuccess) {
        onSuccess();
      }
    } catch (error) {
      const message =
        error instanceof Error ? error.message : 'An unexpected error occurred';
      toast({
        title: 'Error',
        description: message,
        variant: 'destructive',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>
            {mode === 'add'
              ? 'Add Destination to Trip'
              : 'Update Destination Dates'}
          </DialogTitle>
          <DialogDescription>
            {mode === 'add'
              ? 'Select a destination and optionally set visit dates.'
              : 'Update the visit dates for this destination.'}
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          {mode === 'add' && (
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="destination" className="text-right">
                Destination
              </Label>
              <select
                id="destination"
                value={selectedDestination}
                onChange={(e) => setSelectedDestination(e.target.value)}
                className="col-span-3 flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <option value="">Select a destination</option>{' '}
                {availableDestinations.map((dest: Destination) => (
                  <option key={dest.id} value={dest.id}>
                    {dest.name}
                  </option>
                ))}
              </select>
            </div>
          )}
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="startDate" className="text-right">
              Start Date
            </Label>
            <Input
              id="startDate"
              type="date"
              value={destinationDates.startDate}
              onChange={(e) =>
                setDestinationDates({
                  ...destinationDates,
                  startDate: e.target.value,
                })
              }
              className="col-span-3"
            />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="endDate" className="text-right">
              End Date
            </Label>
            <Input
              id="endDate"
              type="date"
              value={destinationDates.endDate}
              onChange={(e) =>
                setDestinationDates({
                  ...destinationDates,
                  endDate: e.target.value,
                })
              }
              className="col-span-3"
            />
          </div>
        </div>
        <DialogFooter>
          <Button onClick={handleSubmit} disabled={isSubmitting}>
            {isSubmitting
              ? 'Saving...'
              : mode === 'add'
                ? 'Add Destination'
                : 'Update Dates'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default TripDestinationDialog;
