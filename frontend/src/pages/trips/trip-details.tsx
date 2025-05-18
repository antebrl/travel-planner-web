import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { useToast } from '@/hooks/use-toast';
import {
  Link,
  useNavigate,
  useParams,
  useSearchParams,
} from 'react-router-dom';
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

import { useState } from 'react';
import { useTripById, useDeleteTrip } from '@/adapter/api/useTrips';
import {
  useAddParticipant,
  useRemoveParticipant,
} from '@/adapter/api/useParticipants';
import { useRemoveDestinationFromTrip } from '@/adapter/api/useTripDestinations';
import { useQueryClient } from '@tanstack/react-query';
import { ArrowLeft, Edit, Globe, Plus, Trash, Users, X } from 'lucide-react';

import { DestinationCard } from './components/destination-card';

import { Badge } from '@/components/ui/badge';
import TripDestinationDialog from '@/pages/trips/components/trip-destination-dialog';
import { TripDestination } from '@/adapter/api/__generated';

const TripDetails = () => {
  const { id } = useParams<{ id: string }>();
  const { data: trip, error } = useTripById(id || '');
  const { mutateAsync: deleteTripMutation } = useDeleteTrip();
  const queryClient = useQueryClient();
  // Trip destination mutation hooks
  const removeDestination = useRemoveDestinationFromTrip(id || '');
  const [newParticipantName, setNewParticipantName] = useState('');
  const [isAddParticipantDialogOpen, setIsAddParticipantDialogOpen] =
    useState(false);
  const [isAddDestinationDialogOpen, setIsAddDestinationDialogOpen] =
    useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [dialogData, setDialogData] = useState<{
    destinationId?: string;
    startDate?: string;
    endDate?: string;
  }>({});
  const navigate = useNavigate();
  const { toast } = useToast();
  const [searchParams] = useSearchParams();

  // Participant mutation hooks
  const addParticipant = useAddParticipant(id || '');
  const removeParticipant = useRemoveParticipant(id || ''); // No need to fetch and filter destinations here anymore,
  // this is handled by the TripDestinationDialog component

  if (isDeleting) return null;

  if (error || !trip) {
    navigate('/not-found', {
      replace: true,
      state: { message: 'Trip not found' },
    });
    return null;
  }

  const handleDelete = async () => {
    if (!trip?.id) return;

    try {
      setIsDeleting(true);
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

  // The destination management functionality has been moved to the TripDestinationDialog component
  const handleRemoveDestination = async (destinationId: string) => {
    if (!id) return;

    try {
      await removeDestination.mutateAsync(destinationId);

      // Refetch trip data to refresh the UI
      queryClient.invalidateQueries({ queryKey: ['trip', id] });

      toast({
        title: 'Success',
        description: 'Destination removed from trip!',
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

  const startDate = trip.startDate ? new Date(trip.startDate) : new Date();
  const endDate = trip.endDate ? new Date(trip.endDate) : new Date();
  const duration = Math.ceil(
    (endDate.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24),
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
        <div className="flex items-center gap-4">
          {' '}
          <Button variant="ghost" size="icon" asChild>
            {searchParams.has('back') ? (
              <Link
                to={decodeURIComponent(searchParams.get('back') || '/trips')}
              >
                <ArrowLeft className="h-5 w-5" />
              </Link>
            ) : (
              <Link to="/trips">
                <ArrowLeft className="h-5 w-5" />
              </Link>
            )}
          </Button>
          <h1 className="text-3xl font-bold">{trip.name}</h1>
        </div>
        <div className="flex gap-2">
          <Button
            variant="outline"
            onClick={() => navigate(`/trips/${trip.id}/edit`)}
          >
            <Edit className="h-4 w-4 mr-2" />
            Edit Trip
          </Button>
          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button variant="destructive">
                <Trash className="h-4 w-4 mr-2" />
                Delete Trip
              </Button>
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
            {trip.startDate && trip.endDate && (
              <>
                <div>
                  <p className="font-semibold">Date Range:</p>
                  <p>
                    {startDate.toLocaleDateString()} to{' '}
                    {endDate.toLocaleDateString()} ({duration} days)
                  </p>
                </div>
                <div>
                  <p className="font-semibold">Status:</p>
                  <div className="flex gap-2">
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
                  </div>
                </div>
              </>
            )}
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
              <p>${(totalBudget / 100).toFixed(2)}</p>
            </div>
            <div>
              <p className="font-semibold">Total Expenses:</p>
              <p>${(totalExpenses / 100).toFixed(2)}</p>
            </div>
            <div>
              <p className="font-semibold">Remaining Budget:</p>
              <p
                className={
                  remainingBudget < 0 ? 'text-red-500' : 'text-green-500'
                }
              >
                ${(remainingBudget / 100).toFixed(2)}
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
          {' '}
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Destinations</CardTitle>{' '}
            <Button
              variant="outline"
              onClick={() => {
                // Explicitly set destinationId to undefined for "add" mode
                setDialogData({
                  destinationId: undefined,
                  startDate: undefined,
                  endDate: undefined,
                });
                setIsAddDestinationDialogOpen(true);
              }}
            >
              <Plus className="h-4 w-4 mr-2" />
              Add Destination
            </Button>
          </CardHeader>
          <CardContent>
            {' '}
            <TripDestinationDialog
              key={dialogData.destinationId || 'new'} // Force remount when destination changes
              open={isAddDestinationDialogOpen}
              onOpenChange={setIsAddDestinationDialogOpen}
              tripId={id || ''}
              initialSelectedDestination={dialogData.destinationId}
              initialDates={{
                startDate: dialogData.startDate,
                endDate: dialogData.endDate,
              }}
              onSuccess={() => {
                // Refetch trip data to show updated destinations
                queryClient.invalidateQueries({ queryKey: ['trip', id] });
              }}
            />{' '}
            {trip.destinations && trip.destinations.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {' '}
                {trip.destinations.map((tripDest: TripDestination) => {
                  return (
                    <DestinationCard
                      key={tripDest.destination.id}
                      tripDestination={tripDest}
                      tripId={id || ''}
                      onUpdateDates={(destinationId) => {
                        setDialogData({
                          destinationId: destinationId,
                          startDate: tripDest.startDate || '',
                          endDate: tripDest.endDate || '',
                        });
                        setIsAddDestinationDialogOpen(true);
                      }}
                      onRemoveDestination={handleRemoveDestination}
                    />
                  );
                })}
              </div>
            ) : (
              <div className="text-center py-8">
                <Globe className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <p className="text-lg font-medium mb-2">No destinations yet</p>
                <p className="text-muted-foreground mb-4">
                  Start adding destinations to plan your trip
                </p>{' '}
                <Button
                  variant="outline"
                  onClick={() => {
                    // Explicitly set destinationId to undefined for "add" mode
                    setDialogData({
                      destinationId: undefined,
                      startDate: undefined,
                      endDate: undefined,
                    });
                    setIsAddDestinationDialogOpen(true);
                  }}
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Add Your First Destination
                </Button>
              </div>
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
              <div className="text-center py-8">
                <Users className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <p className="text-lg font-medium mb-2">No participants yet</p>
                <p className="text-muted-foreground mb-4">
                  Add people to your trip
                </p>
                <Button
                  variant="outline"
                  onClick={() => setIsAddParticipantDialogOpen(true)}
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Add Your First Participant
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default TripDetails;
