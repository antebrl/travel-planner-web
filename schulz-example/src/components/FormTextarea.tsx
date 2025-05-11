import {  TextareaHTMLAttributes } from "react";
import {
  Control,
  FieldPath,
  FieldValues,
  useFormContext,
} from "react-hook-form";
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "./ui/form";
import { Textarea } from "@/components/ui/textarea.tsx";

interface FormTextareaProps<T extends FieldValues>
  extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  name: FieldPath<T>;
  label: string;
  placeholder?: string;
  control?: Control<T>;
}

export const FormTextarea = <T extends FieldValues>({
  name,
  label,
  placeholder,
  control,
  ...props
}: FormTextareaProps<T>) => {
  const formContext = useFormContext<T>();
  const formControl = control || formContext?.control;

  if (!formControl) {
    throw new Error(
      "FormTextarea must be used within a Form component or be passed a control prop",
    );
  }

  return (
    <FormField
      control={formControl}
      name={name}
      render={({ field }) => (
        <FormItem>
          <FormLabel>{label}</FormLabel>
          <FormControl>
            <Textarea placeholder={placeholder} {...field} {...props} />
          </FormControl>
          <FormMessage />
        </FormItem>
      )}
    />
  );
};
