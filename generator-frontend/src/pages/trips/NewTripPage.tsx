import { BaseLayout } from "@/components/BaseLayout";
import { useTripsServicePostTrips } from "@/openapi/queries";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Form } from "@/components/ui/form";
import { FormInput } from "@/components/FormInput";
import { FormTextarea } from "@/components/FormTextarea";
import { Button } from "@/components/ui/button";

const schema = z.object({
  name: z.string().min(1, "Name is required"),
  description: z.string().optional(),
  startDate: z.string().optional(),
  endDate: z.string().optional(),
  budget: z.number().optional(),
});

type FormData = z.infer<typeof schema>;

export const NewTripPage = () => {
  const navigate = useNavigate();
  const { mutateAsync: createTrip } = useTripsServicePostTrips();

  const form = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      name: "",
      description: "",
      startDate: "",
      endDate: "",
    },
  });

  const onSubmit = async (data: FormData) => {
    try {
      const trip = await createTrip({
        requestBody: {
          ...data,
          budget: data.budget ? data.budget * 100 : undefined,
        },
      });
      navigate(`/trips/${trip.id}`);
    } catch (error) {
      console.error("Failed to create trip:", error);
    }
  };

  return (
    <BaseLayout>
      <div className="max-w-2xl mx-auto">
        <h1 className="text-4xl font-bold mb-8">Create New Trip</h1>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <FormInput name="name" label="Trip Name" placeholder="Enter trip name" />
            <FormTextarea
              name="description"
              label="Description"
              placeholder="Enter trip description"
            />
            <div className="grid grid-cols-2 gap-4">
              <FormInput
                name="startDate"
                label="Start Date"
                type="date"
                placeholder="Select start date"
              />
              <FormInput
                name="endDate"
                label="End Date"
                type="date"
                placeholder="Select end date"
              />
            </div>
            <FormInput
              name="budget"
              label="Budget ($)"
              type="number"
              placeholder="Enter budget"
            />
            <Button type="submit">Create Trip</Button>
          </form>
        </Form>
      </div>
    </BaseLayout>
  );
};