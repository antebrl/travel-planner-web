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
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import {
  useDestinationById,
  useUpdateDestination,
} from '@/adapter/api/useDestinations';
import { zodResolver } from '@hookform/resolvers/zod';
import { ArrowLeft, Calendar, MapPin } from 'lucide-react';
import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { z } from 'zod';
import { useToast } from '@/hooks/use-toast';

const destinationSchema = z.object({
  name: z.string().min(3, 'Name must be at least 3 characters'),
  description: z.string().min(10, 'Description must be at least 10 characters'),
  images: z.string().refine((val) => val.trim() !== '', {
    message: 'At least one image URL is required',
  }),
  activities: z.string().refine((val) => val.trim() !== '', {
    message: 'At least one activity is required',
  }),
  startDate: z.string().refine((date) => !isNaN(Date.parse(date)), {
    message: 'Must be a valid date',
  }),
  endDate: z.string().refine((date) => !isNaN(Date.parse(date)), {
    message: 'Must be a valid date',
  }),
  latitude: z.string().refine((val) => !isNaN(Number(val)), {
    message: 'Must be a valid number',
  }),
  longitude: z.string().refine((val) => !isNaN(Number(val)), {
    message: 'Must be a valid number',
  }),
});

type DestinationFormValues = z.infer<typeof destinationSchema>;

const EditDestination = () => {
  const { id } = useParams<{ id: string }>();
  const { data: destination } = useDestinationById(id || '');
  const { mutateAsync: updateDestination } = useUpdateDestination(id || '');
  const navigate = useNavigate();
  const { toast } = useToast();

  const form = useForm<DestinationFormValues>({
    resolver: zodResolver(destinationSchema),
    defaultValues: {
      name: '',
      description: '',
      images: '',
      activities: '',
      startDate: '',
      endDate: '',
      latitude: '',
      longitude: '',
    },
  });

  useEffect(() => {
    if (destination) {
      form.reset({
        name: destination.name,
        description: destination.description,
        images: destination.images?.join(', ') || '',
        activities: destination.activities?.join(', ') || ''
      });
    } else if (id) {
      // Only navigate if we have an ID but no destination data
      // This prevents unnecessary navigation when the data is still loading
    }
  }, [destination, form, navigate, id]);

  const onSubmit = async (data: DestinationFormValues) => {
    if (!id) return;

    try {
      const images = data.images
        .split(',')
        .map((url) => url.trim())
        .filter((url) => url !== '');

      const activities = data.activities
        .split(',')
        .map((activity) => activity.trim())
        .filter((activity) => activity !== '')
        .map((activity) => ({ name: activity }));

      await updateDestination({
        name: data.name,
        description: data.description,
        images,
        activities
      });

      toast({
        title: 'Success',
        description: 'Destination updated successfully',
      });

      navigate(`/destinations/${id}`);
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

  if (!destination) return null;

  return (
    <div className="container py-8 animate-fade-in">
      <div className="flex items-center gap-2 mb-6">
        <Button variant="ghost" size="icon" asChild>
          <Link to={`/destinations/${id}`}>
            <ArrowLeft className="h-5 w-5" />
          </Link>
        </Button>
        <h1 className="text-3xl font-bold">Edit Destination</h1>
      </div>

      <Card className="max-w-3xl mx-auto">
        <CardHeader>
          <CardTitle>Destination Details</CardTitle>
          <CardDescription>
            Update information about {destination.name}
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
                    <FormLabel>Destination Name</FormLabel>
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
                name="images"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Image URLs</FormLabel>
                    <FormControl>
                      <Input {...field} />
                    </FormControl>
                    <FormDescription>
                      Enter URLs for images, separated by commas
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="activities"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Activities</FormLabel>
                    <FormControl>
                      <Input {...field} />
                    </FormControl>
                    <FormDescription>
                      List activities to do, separated by commas
                    </FormDescription>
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
                      <FormLabel>Best Time to Visit (Start)</FormLabel>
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
                      <FormLabel>Best Time to Visit (End)</FormLabel>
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

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="latitude"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Latitude</FormLabel>
                      <FormControl>
                        <div className="flex">
                          <MapPin className="h-4 w-4 mr-2 mt-3 text-muted-foreground" />
                          <Input {...field} />
                        </div>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="longitude"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Longitude</FormLabel>
                      <FormControl>
                        <div className="flex">
                          <MapPin className="h-4 w-4 mr-2 mt-3 text-muted-foreground" />
                          <Input {...field} />
                        </div>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <div className="flex justify-end gap-4 pt-4">
                <Button type="button" variant="outline" asChild>
                  <Link to={`/destinations/${id}`}>Cancel</Link>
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

export default EditDestination;
