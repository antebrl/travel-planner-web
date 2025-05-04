import { BaseLayout } from "@/components/BaseLayout";
import { useDestinationsServicePostDestinations } from "@/openapi/queries";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Form } from "@/components/ui/form";
import { FormInput } from "@/components/FormInput";
import { FormTextarea } from "@/components/FormTextarea";
import { Button } from "@/components/ui/button";
import { useState } from "react";

const activitySchema = z.object({
  name: z.string().min(1, "Activity name is required"),
  address: z.string().optional(),
});

const schema = z.object({
  name: z.string().min(1, "Name is required"),
  description: z.string().optional(),
  images: z.array(z.string().url()).optional(),
  activities: z.array(activitySchema).min(1, "At least one activity is required"),
});

type FormData = z.infer<typeof schema>;

export const NewDestinationPage = () => {
  const navigate = useNavigate();
  const { mutateAsync: createDestination } = useDestinationsServicePostDestinations();
  const [activities, setActivities] = useState([{ name: "", address: "" }]);

  const form = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      name: "",
      description: "",
      images: [],
      activities: [{ name: "", address: "" }],
    },
  });

  const onSubmit = async (data: FormData) => {
    try {
      const destination = await createDestination({
        requestBody: data,
      });
      navigate(`/destinations/${destination.id}`);
    } catch (error) {
      console.error("Failed to create destination:", error);
    }
  };

  const addActivity = () => {
    setActivities([...activities, { name: "", address: "" }]);
  };

  return (
    <BaseLayout>
      <div className="max-w-2xl mx-auto">
        <h1 className="text-4xl font-bold mb-8">Add New Destination</h1>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <FormInput
              name="name"
              label="Destination Name"
              placeholder="Enter destination name"
            />
            <FormTextarea
              name="description"
              label="Description"
              placeholder="Enter destination description"
            />

            <div className="space-y-4">
              <h2 className="text-lg font-semibold">Activities</h2>
              {activities.map((_, index) => (
                <div key={index} className="space-y-4">
                  <FormInput
                    name={`activities.${index}.name`}
                    label={`Activity ${index + 1} Name`}
                    placeholder="Enter activity name"
                  />
                  <FormInput
                    name={`activities.${index}.address`}
                    label={`Activity ${index + 1} Address`}
                    placeholder="Enter activity address (optional)"
                  />
                </div>
              ))}
              <Button type="button" variant="outline" onClick={addActivity}>
                Add Another Activity
              </Button>
            </div>

            <Button type="submit">Create Destination</Button>
          </form>
        </Form>
      </div>
    </BaseLayout>
  );
};