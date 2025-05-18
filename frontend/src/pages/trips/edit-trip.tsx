import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { useTripById, useUpdateTrip } from '@/adapter/api/useTrips';
import { zodResolver } from '@hookform/resolvers/zod';
import { ArrowLeft, Calendar } from 'lucide-react';
import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  UpdateTripFormValues,
  updateTripSchema,
} from '@/validations/trip.validation';

const EditTrip = () => {
  const navigate = useNavigate();
  const { toast } = useToast();

  const { id } = useParams<{ id: string }>();
  const { data: trip, error } = useTripById(id || '');
  const { mutateAsync: updateTripMutation } = useUpdateTrip(id || '');

  const form = useForm<UpdateTripFormValues>({
    resolver: zodResolver(updateTripSchema),
    defaultValues: {
      name: '',
      description: '',
      imageUrl: undefined,
      startDate: undefined,
      endDate: undefined,
      budget: undefined,
    },
  });

  // Redirect to not found page if trip is not found
  useEffect(() => {
    if (error || !trip) {
      navigate('/not-found', {
        replace: true,
        state: { message: 'Trip not found' },
      });
    }
  }, [error, trip, navigate]);

  // Populate form with trip data
  useEffect(() => {
    if (trip) {
      form.reset({
        name: trip.name,
        description: trip.description || '',
        imageUrl: trip.imageUrl || undefined,
        startDate: trip.startDate || undefined,
        endDate: trip.endDate || undefined,
        budget: trip.budget || undefined,
      });
    }
  }, [trip, form]);

  const onSubmit = async (data: UpdateTripFormValues) => {
    if (!id || !trip) return;

    try {
      await updateTripMutation({
        name: data.name,
        description: data.description,
        imageUrl: data.imageUrl,
        startDate: data.startDate,
        endDate: data.endDate,
        budget: data.budget,
      });

      toast({
        title: 'Success',
        description: 'Trip updated successfully!',
      });

      navigate(`/trips/${id}`);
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

  if (error || !trip) return null;

  return (
    <div className="container py-8 animate-fade-in">
      <div className="flex items-center gap-2 mb-6">
        <Button variant="ghost" size="icon" asChild>
          <Link to={`/trips/${id}`}>
            <ArrowLeft className="h-5 w-5" />
          </Link>
        </Button>
        <h1 className="text-3xl font-bold">Edit Trip</h1>
      </div>

      <Card className="max-w-3xl mx-auto">
        <CardHeader>
          <CardTitle>Trip Details</CardTitle>
          <CardDescription>
            Update the information about your trip
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Trip Name</FormLabel>
                    <FormControl>
                      <Input {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="description"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Description</FormLabel>
                    <FormControl>
                      <Textarea className="min-h-[120px]" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="imageUrl"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Cover Image URL</FormLabel>
                    <FormControl>
                      <Input {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="startDate"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Start Date</FormLabel>
                      <FormControl>
                        <div className="flex">
                          <Calendar className="h-4 w-4 mr-2 mt-3 text-muted-foreground" />
                          <Input type="date" {...field} />
                        </div>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="endDate"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>End Date</FormLabel>
                      <FormControl>
                        <div className="flex">
                          <Calendar className="h-4 w-4 mr-2 mt-3 text-muted-foreground" />
                          <Input type="date" {...field} />
                        </div>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <FormField
                control={form.control}
                name="budget"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Budget ($)</FormLabel>
                    <FormControl>
                      <Input
                        type="number"
                        {...field}
                        value={field.value ? field.value / 100 : ''}
                        onChange={(e) => {
                          const value = e.target.value
                            ? Math.round(parseFloat(e.target.value) * 100)
                            : undefined;
                          field.onChange(value);
                        }}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <div className="flex justify-end gap-4 pt-4">
                <Button type="button" variant="outline" asChild>
                  <Link to={`/trips/${id}`}>Cancel</Link>
                </Button>
                <Button type="submit">Save Changes</Button>
              </div>
            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  );
};

export default EditTrip;
