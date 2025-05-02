import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { FormField, FormLabel, Form } from "@/components/ui/form";
import { TagCreateSelect } from "./TagCreateSelect";
import { FormInput } from "@/components/FormInput";
import { FormTextarea } from "@/components/FormTextarea";

// Type definitions
type Entry = {
  title: string;
  content: string;
  tags: { id?: string; name: string }[];
};

const tagSchema = z.object({
  id: z.string().optional(),
  label: z.string(),
  value: z.string(),
});

const formSchema = z.object({
  title: z.string().min(1, "Titel ist erforderlich"),
  content: z.string().min(1, "Inhalt ist erforderlich"),
  tags: z.array(tagSchema),
});

type FormValues = z.infer<typeof formSchema>;

interface CreateDiaryEntryModalProps {
  initialValues: Entry | null;
  isOpen: boolean;
  onClose: () => void;
  onSubmit?: (data: Entry) => void;
}

export const CreateDiaryEntryModal = ({
  initialValues,
  isOpen,
  onClose,
  onSubmit,
}: CreateDiaryEntryModalProps) => {
  // Initialize form with default values
  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: initialValues?.title ?? "",
      content: initialValues?.content ?? "",
      tags:
        initialValues?.tags?.map((tag) => ({
          id: tag.id,
          label: tag.name,
          value: tag.name,
        })) ?? [],
    },
  });

  // Submit handler that maps form values back to Entry type
  const handleSubmit = (values: FormValues) => {
    onSubmit?.({
      title: values.title,
      content: values.content,
      tags: values.tags.map((tag) => ({
        id: tag.id,
        name: tag.value,
      })),
    });
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>
            {initialValues
              ? "Tagebucheintrag bearbeiten"
              : "Tagebucheintrag erstellen"}
          </DialogTitle>
        </DialogHeader>

        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(handleSubmit)}
            className="space-y-4"
          >
            <FormInput
              name="title"
              label="Titel"
              placeholder="Titel eingeben"
            />

            <FormTextarea
              name="content"
              label="Inhalt"
              placeholder="Inhalt eingeben"
              rows={4}
            />

            <FormField
              control={form.control}
              name="tags"
              render={({ field }) => (
                <div className="space-y-2">
                  <FormLabel>Tags</FormLabel>
                  <TagCreateSelect
                    selectedTags={field.value}
                    onTagsChange={field.onChange}
                  />
                </div>
              )}
            />

            <DialogFooter>
              <Button type="submit">
                {initialValues ? "Eintrag bearbeiten" : "Eintrag erstellen"}
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
};
