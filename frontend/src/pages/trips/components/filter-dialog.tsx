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
import { useDestinations } from '@/adapter/api/useDestinations';
import { Destination } from '@/adapter/api/__generated';
import { Calendar } from 'lucide-react';
import { useEffect, useState } from 'react';

interface FilterDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  filters: {
    destinationId?: string;
    startDate?: string;
    endDate?: string;
  };
  onApplyFilters: (filters: {
    destinationId?: string;
    startDate?: string;
    endDate?: string;
  }) => void;
}

const FilterDialog = ({
  open,
  onOpenChange,
  filters,
  onApplyFilters,
}: FilterDialogProps) => {
  const { data: allDestinations = [] } = useDestinations();
  const [localFilters, setLocalFilters] = useState({ ...filters });

  // Reset local filters when dialog opens
  useEffect(() => {
    if (open) {
      setLocalFilters({ ...filters });
    }
  }, [open, filters]);

  const handleApply = () => {
    onApplyFilters(localFilters);
    onOpenChange(false);
  };

  const handleClear = () => {
    const clearedFilters = {
      destinationId: undefined,
      startDate: undefined,
      endDate: undefined,
    };
    setLocalFilters(clearedFilters);
    onApplyFilters(clearedFilters);
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Filter Trips</DialogTitle>
          <DialogDescription>
            Filter your trips by destination and date range.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="destination" className="text-left">
              Destination
            </Label>
            <select
              id="destination"
              value={localFilters.destinationId || ''}
              onChange={(e) =>
                setLocalFilters({
                  ...localFilters,
                  destinationId: e.target.value || undefined,
                })
              }
              className="col-span-3 flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <option value="">All destinations</option>
              {allDestinations.map((dest: Destination) => (
                <option key={dest.id} value={dest.id}>
                  {dest.name}
                </option>
              ))}
            </select>
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="startDate" className="text-left">
              Start Date
            </Label>
            <div className="col-span-3 flex">
              <Calendar className="h-4 w-4 mr-2 mt-3 text-muted-foreground" />
              <Input
                id="startDate"
                type="date"
                value={localFilters.startDate || ''}
                onChange={(e) =>
                  setLocalFilters({
                    ...localFilters,
                    startDate: e.target.value || undefined,
                  })
                }
                className="flex-1"
              />
            </div>
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="endDate" className="text-left">
              End Date
            </Label>
            <div className="col-span-3 flex">
              <Calendar className="h-4 w-4 mr-2 mt-3 text-muted-foreground" />
              <Input
                id="endDate"
                type="date"
                value={localFilters.endDate || ''}
                onChange={(e) =>
                  setLocalFilters({
                    ...localFilters,
                    endDate: e.target.value || undefined,
                  })
                }
                className="flex-1"
              />
            </div>
          </div>
        </div>
        <DialogFooter className="flex justify-between">
          <Button variant="outline" onClick={handleClear}>
            Clear Filters
          </Button>
          <Button onClick={handleApply}>Apply Filters</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default FilterDialog;
