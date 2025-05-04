import { TextareaHTMLAttributes } from "react";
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

interface FormTextareaProps<T extends FieldValues>
  extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  name: FieldPath<T>;
  label: string;
  placeholder?: string;
  rows?: number;
  control?: Control<T>;
}

export const FormTextarea = <T extends FieldValues>({
  name,
  label,
  placeholder,
  rows = 4,
  control,
  ...props
}: FormTextareaProps<T>) => {
  const formContext = useFormContext<T>();
  const formControl = control || formContext?.control;

  if (!formControl) {
    throw new Error(
      "FormTextarea must be used within a Form component or be passed a control prop"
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
            <textarea
              className="w-full p-2 border rounded"
              placeholder={placeholder}
              rows={rows}
              {...field}
              {...props}
            />
          </FormControl>
          <FormMessage />
        </FormItem>
      )}
    />
  );
};
