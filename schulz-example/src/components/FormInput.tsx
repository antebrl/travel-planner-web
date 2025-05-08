import { InputHTMLAttributes } from "react";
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
import { Input } from "./ui/input";

interface FormInputProps<T extends FieldValues>
  extends InputHTMLAttributes<HTMLInputElement> {
  name: FieldPath<T>;
  label: string;
  placeholder?: string;
  control?: Control<T>;
}

export const FormInput = <T extends FieldValues>({
  name,
  label,
  placeholder,
  control,
  ...props
}: FormInputProps<T>) => {
  const formContext = useFormContext<T>();
  const formControl = control || formContext?.control;

  if (!formControl) {
    throw new Error(
      "FormInput must be used within a Form component or be passed a control prop",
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
            <Input placeholder={placeholder} {...field} {...props} />
          </FormControl>
          <FormMessage />
        </FormItem>
      )}
    />
  );
};
