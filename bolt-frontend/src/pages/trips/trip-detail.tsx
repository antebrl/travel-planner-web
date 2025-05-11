import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { useToast } from '@/hooks/use-toast';
import { useNavigate, useParams } from 'react-router-dom';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useEffect, useState } from 'react';
import { useTripById, useDeleteTrip } from '@/adapter/api/useTrips';
import { useDestinations } from '@/adapter/api/useDestinations';
import {
  useAddParticipant,
  useRemoveParticipant,
} from '@/adapter/api/useParticipants';
import { useApiClient } from '@/adapter/api/useApiClient';
import { useQueryClient } from '@tanstack/react-query';
import {
  ArrowLeft,
  Calendar,
  Edit,
  Globe,
  MapPin,
  Plus,
  Trash,
  Users,
  X,
} from 'lucide-react';
import { Destination } from '@/adapter/api/__generated';

const TripDetail = () => {
  const { id } = useParams<{ id: string }>();
  const { data: trip } = useTripById(id || '');
  const { data: destinations = [] } = useDestinations();
  const { mutateAsync: deleteTripMutation } = useDeleteTrip();
  const apiClient = useApiClient();
  const queryClient = useQueryClient();
  const [tripDestinations, setTripDestinations] = useState<Destination[]>([]);
  const [otherDestinations, setOtherDestinations] = useState<Destination[]>([]);
  const [newParticipantName, setNewParticipantName] = useState('');
  const [isAddParticipantDialogOpen, setIsAddParticipantDialogOpen] =
    useState(false);
  const navigate = useNavigate();
  const { toast } = useToast();

  // Participant mutation hooks
  const addParticipant = useAddParticipant(id || '');
  const removeParticipant = useRemoveParticipant(id || '');

  useEffect(() => {
    if (trip && destinations.length > 0) {
      // Get destinations for this trip
      const destInTrip = new Set(
        trip.destinations?.map((dest) => dest.id) || []
      );
      const currentTripDestinations = destinations.filter((dest) =>
        destInTrip.has(dest.id)
      );
      setTripDestinations(currentTripDestinations);

      // Get destinations that are not part of this trip
      setOtherDestinations(
        destinations.filter((dest) => !destInTrip.has(dest.id))
      );
    }
  }, [trip, destinations]);

  if (!trip) {
    return null;
  }

  const handleDelete = async () => {
    if (!trip?.id) return;

    try {
      await deleteTripMutation(trip.id);
      navigate('/trips');
      toast({
        title: 'Success',
        description: 'Trip deleted successfully!',
      });
    } catch (error) {
      const message =
        error instanceof Error ? error.message : 'An unexpected error occurred';
      toast({
        title: 'Error',
        description: message,
        variant: 'destructive',
      });
    }
  };

  const handleAddParticipant = async () => {
    if (!newParticipantName.trim()) {
      toast({
        title: 'Error',
        description: 'Participant name cannot be empty',
        variant: 'destructive',
      });
      return;
    }

    try {
      await addParticipant.mutateAsync({ name: newParticipantName.trim() });
      setNewParticipantName('');
      setIsAddParticipantDialogOpen(false);
      toast({
        title: 'Success',
        description: 'Participant added successfully!',
      });
    } catch (error) {
      const message =
        error instanceof Error ? error.message : 'An unexpected error occurred';
      toast({
        title: 'Error',
        description: message,
        variant: 'destructive',
      });
    }
  };

  const handleRemoveParticipant = async (participantId: string) => {
    try {
      await removeParticipant.mutateAsync(participantId);
      toast({
        title: 'Success',
        description: 'Participant removed successfully!',
      });
    } catch (error) {
      const message =
        error instanceof Error ? error.message : 'An unexpected error occurred';
      toast({
        title: 'Error',
        description: message,
        variant: 'destructive',
      });
    }
  };

  const handleAddDestination = async (destinationId: string) => {
    if (!id) return;

    try {
      const payload = { destinationId };
      await apiClient.tripDestinations.tripsTripIdDestinationsPost(id, payload);

      // Invalidate relevant queries
      queryClient.invalidateQueries({ queryKey: ['trip', id] });
      queryClient.invalidateQueries({ queryKey: ['tripDestinations', id] });

      toast({
        title: 'Success',
        description: 'Destination added to trip!',
      });

      // Update local state to provide immediate feedback
      if (trip) {
        const destToAdd = destinations.find((d) => d.id === destinationId);
        if (destToAdd) {
          setTripDestinations((prev) => [...prev, destToAdd]);
          setOtherDestinations((prev) =>
            prev.filter((d) => d.id !== destinationId)
          );
        }
      }
    } catch (error) {
      const message =
        error instanceof Error ? error.message : 'An unexpected error occurred';
      toast({
        title: 'Error',
        description: message,
        variant: 'destructive',
      });
    }
  };

  const handleRemoveDestination = async (destinationId: string) => {
    if (!id) return;

    try {
      await apiClient.tripDestinations.tripsTripIdDestinationsDestinationIdDelete(
        id,
        destinationId
      );

      // Invalidate relevant queries
      queryClient.invalidateQueries({ queryKey: ['trip', id] });
      queryClient.invalidateQueries({ queryKey: ['tripDestinations', id] });

      toast({
        title: 'Success',
        description: 'Destination removed from trip!',
      });

      // Update local state to provide immediate feedback
      setTripDestinations((prev) => prev.filter((d) => d.id !== destinationId));
      const destToAdd = destinations.find((d) => d.id === destinationId);
      if (destToAdd) {
        setOtherDestinations((prev) => [...prev, destToAdd]);
      }
    } catch (error) {
      const message =
        error instanceof Error ? error.message : 'An unexpected error occurred';
      toast({
        title: 'Error',
        description: message,
        variant: 'destructive',
      });
    }
  };

  const startDate = trip.startDate ? new Date(trip.startDate) : new Date();
  const endDate = trip.endDate ? new Date(trip.endDate) : new Date();
  const duration = Math.ceil(
    (endDate.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24)
  );
  const isPast = endDate < new Date();
  const isUpcoming = startDate > new Date() && !isPast;
  const isOngoing = startDate <= new Date() && endDate >= new Date();

  // Safe access to trip.participants with fallback to empty array
  const participants = trip.participants || [];
  const totalBudget = trip.budget || 0;
  const totalExpenses =
    trip.expenses?.reduce((sum, expense) => sum + (expense.amount || 0), 0) ||
    0;
  const remainingBudget = totalBudget - totalExpenses;

  return (
    <div className="container mx-auto py-8 space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">{trip.name}</h1>
        <div className="flex gap-2">
          <Button
            variant="outline"
            onClick={() => navigate(`/trips/${trip.id}/edit`)}
          >
            Edit Trip
          </Button>
          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button variant="destructive">Delete Trip</Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                <AlertDialogDescription>
                  This action cannot be undone. This will permanently delete
                  this trip and all associated data.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Cancel</AlertDialogCancel>
                <AlertDialogAction onClick={handleDelete}>
                  Continue
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Trip Details</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <p className="font-semibold">Date Range:</p>
              <p>
                {startDate.toLocaleDateString()} to{' '}
                {endDate.toLocaleDateString()} ({duration} days)
              </p>
            </div>
            <div>
              <p className="font-semibold">Status:</p>
              <p>
                {isPast && (
                  <Badge variant="outline" className="bg-gray-100">
                    Past
                  </Badge>
                )}
                {isUpcoming && (
                  <Badge variant="outline" className="bg-blue-100">
                    Upcoming
                  </Badge>
                )}
                {isOngoing && (
                  <Badge variant="outline" className="bg-green-100">
                    Ongoing
                  </Badge>
                )}
              </p>
            </div>
            <div>
              <p className="font-semibold">Description:</p>
              <p>{trip.description || 'No description provided.'}</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Budget Overview</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <p className="font-semibold">Total Budget:</p>
              <p>${totalBudget.toFixed(2)}</p>
            </div>
            <div>
              <p className="font-semibold">Total Expenses:</p>
              <p>${totalExpenses.toFixed(2)}</p>
            </div>
            <div>
              <p className="font-semibold">Remaining Budget:</p>
              <p
                className={
                  remainingBudget < 0 ? 'text-red-500' : 'text-green-500'
                }
              >
                ${remainingBudget.toFixed(2)}
              </p>
            </div>
            <Progress
              value={totalBudget > 0 ? (totalExpenses / totalBudget) * 100 : 0}
              className={
                remainingBudget < 0
                  ? 'bg-red-100'
                  : remainingBudget < totalBudget * 0.2
                  ? 'bg-yellow-100'
                  : 'bg-green-100'
              }
            />
          </CardContent>
        </Card>

        <Card className="md:col-span-2">
          <CardHeader>
            <CardTitle>Destinations</CardTitle>
          </CardHeader>
          <CardContent>
            {tripDestinations.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {tripDestinations.map((destination) => (
                  <Card key={destination.id}>
                    <CardContent className="p-4">
                      <h3 className="font-semibold text-lg">
                        {destination.name}
                      </h3>
                      <p className="text-sm text-gray-500">
                        {destination.description?.substring(0, 100)}
                        {(destination.description?.length || 0) > 100
                          ? '...'
                          : ''}
                      </p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : (
              <p>No destinations added to this trip yet.</p>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Participants</CardTitle>
            <Dialog
              open={isAddParticipantDialogOpen}
              onOpenChange={setIsAddParticipantDialogOpen}
            >
              <DialogTrigger asChild>
                <Button variant="outline" size="sm">
                  <Plus className="h-4 w-4 mr-1" />
                  Add Participant
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                  <DialogTitle>Add Participant</DialogTitle>
                  <DialogDescription>
                    Enter the name of the person you want to add to this trip.
                  </DialogDescription>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                  <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="name" className="text-right">
                      Name
                    </Label>
                    <Input
                      id="name"
                      value={newParticipantName}
                      onChange={(e) => setNewParticipantName(e.target.value)}
                      className="col-span-3"
                      placeholder="John Doe"
                    />
                  </div>
                </div>
                <DialogFooter>
                  <Button
                    type="submit"
                    onClick={handleAddParticipant}
                    disabled={addParticipant.isPending}
                  >
                    {addParticipant.isPending ? 'Adding...' : 'Add Participant'}
                  </Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </CardHeader>
          <CardContent>
            {participants.length > 0 ? (
              <div className="space-y-2">
                {participants.map((participant) => (
                  <div
                    key={participant.id}
                    className="flex items-center justify-between gap-2 p-2 border rounded-md group"
                  >
                    <div className="flex items-center gap-2">
                      <Avatar className="w-8 h-8">
                        <AvatarFallback>
                          {participant.name
                            ? participant.name.slice(0, 2).toUpperCase()
                            : '??'}
                        </AvatarFallback>
                      </Avatar>
                      <p className="font-medium">{participant.name}</p>
                    </div>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="text-red-500 opacity-0 group-hover:opacity-100 transition-opacity"
                      onClick={() => handleRemoveParticipant(participant.id)}
                      disabled={removeParticipant.isPending}
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  </div>
                ))}
              </div>
            ) : (
              <p>No participants added to this trip yet.</p>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default TripDetail;
