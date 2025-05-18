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
import { ArrowLeft } from 'lucide-react';
import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useToast } from '@/hooks/use-toast';
import { ImageList, ActivityList } from '@/components/item-lists';
import {
  UpdateDestinationFormValues,
  updateDestinationSchema,
} from '@/validations/destination.validation';

const EditDestination = () => {
  const { id } = useParams<{ id: string }>();
  const { data: destination, error } = useDestinationById(id || '');
  const { mutateAsync: updateDestination } = useUpdateDestination(id || '');
  const navigate = useNavigate();
  const { toast } = useToast();

  if (error || !destination) {
    navigate('/not-found', {
      replace: true,
      state: { message: 'Destination not found' },
    });
    return null;
  }

  const form = useForm<UpdateDestinationFormValues>({
    resolver: zodResolver(updateDestinationSchema),
    defaultValues: {
      name: '',
      description: '',
      images: [],
      activities: [],
    },
  });
  useEffect(() => {
    if (destination) {
      form.reset({
        name: destination.name,
        description: destination.description,
        images: destination.images || [],
        activities: destination.activities || [],
      });
    } else if (id) {
      // Only navigate if we have an ID but no destination data
      // This prevents unnecessary navigation when the data is still loading
    }
  }, [destination, form, navigate, id]);
  const onSubmit = async (data: UpdateDestinationFormValues) => {
    if (!id) return;

    try {
      await updateDestination({
        name: data.name,
        description: data.description,
        images: data.images || [],
        activities: data.activities || [],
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
              />{' '}
              <FormField
                control={form.control}
                name="images"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Image URLs</FormLabel>
                    <FormControl>
                      <ImageList
                        value={field.value || []}
                        onChange={field.onChange}
                      />
                    </FormControl>
                    <FormDescription>
                      Add image URLs for this destination
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />{' '}
              <FormField
                control={form.control}
                name="activities"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Activities</FormLabel>
                    <FormControl>
                      <ActivityList
                        value={field.value || []}
                        onChange={field.onChange}
                      />
                    </FormControl>
                    <FormDescription>
                      Add activities to do at this destination
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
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
