import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog.tsx";
import { Form } from "@/components/ui/form";
import { FormInput } from "@/components/FormInput.tsx";
import { FormTextarea } from "@/components/FormTextarea.tsx";
import { Button } from "@/components/ui/button";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AppDiaryEntry } from "@/adapter/api/useDiaryEntries.ts";
import { DialogDescription } from "@radix-ui/react-dialog";

export type Entry = {
  title: string;
  content: string;
};

export type CreateDiaryEntryModalProps = {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: Entry) => void;
  initialValues: AppDiaryEntry|null;
};

const formSchema = z.object({
  title: z.string().min(1, "Titel ist erforderlich"),
  content: z.string().min(1, "Inhalt ist erforderlich"),
  // tags: z.array(tagSchema),
});

type FormValues = z.infer<typeof formSchema>;

export const CreateDiaryEntryModal = ({
  isOpen,
  onClose,
  onSubmit,
  initialValues
}: CreateDiaryEntryModalProps) => {
  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: initialValues?.title ??"",
      content: initialValues?.content??"",
    },
  });

  const handleSubmit = (values: FormValues) => {
    onSubmit?.({
      title: values.title,
      content: values.content,
    });
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogDescription>Modal that creates diaryEntry</DialogDescription>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>{initialValues?"Tagebucheintrag bearbeiten":"Tagebucheintrag erstellen"}</DialogTitle>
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

            {/*<FormField*/}
            {/*  control={form.control}*/}
            {/*  name="tags"*/}
            {/*  render={({ field }) => (*/}
            {/*    <div className="space-y-2">*/}
            {/*      <FormLabel>Tags</FormLabel>*/}
            {/*      <TagCreateSelect*/}
            {/*        selectedTags={field.value}*/}
            {/*        onTagsChange={field.onChange}*/}
            {/*      />*/}
            {/*    </div>*/}
            {/*  )}*/}
            {/*/>*/}

            <DialogFooter>
              <Button type="submit">{initialValues?"Eintrag bearbeiten":"Eintrag erstellen"}</Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
};
