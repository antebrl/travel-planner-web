import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useAuth } from "../../providers/AuthProvider";
import { Button } from "../../components/ui/button";
import { BaseLayout } from "@/components/BaseLayout";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardFooter,
} from "@/components/ui/card";
import { useState } from "react";
import { handleFormError } from "@/utils/formErrorHandler";
import { FormInput } from "@/components/FormInput";
import { Form } from "@/components/ui/form";

const registerSchema = z.object({
  vorname: z.string().min(2, "Mindestens 2 Zeichen"),
  nachname: z.string().min(1, "Nachname ist erforderlich"),
  email: z.string().email("Ungültige E-Mail-Adresse"),
  password: z.string().min(1, "Passwort ist erforderlich"),
});

type RegisterFormValues = z.infer<typeof registerSchema>;

export const RegisterPage = () => {
  const navigate = useNavigate();
  const {
    actions: { register },
  } = useAuth();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const form = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      vorname: "",
      nachname: "",
      email: "",
      password: "",
    },
  });

  const onSubmit = async (values: RegisterFormValues) => {
    setIsSubmitting(true);
    setErrorMessage(null);

    try {
      await register(values);
      navigate("/home");
    } catch (error) {
      handleFormError(error, form.setError, setErrorMessage);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <BaseLayout>
      <div className="flex justify-center items-center min-h-[calc(100vh-4rem)]">
        <Card className="w-full max-w-md">
          <CardHeader>
            <CardTitle className="text-center">Registrieren</CardTitle>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  form.handleSubmit(onSubmit)(e);
                }}
                className="space-y-6"
              >
                <div className="space-y-4">
                  <FormInput
                    name="vorname"
                    label="Vorname"
                    placeholder="Vorname eingeben"
                  />
                  <FormInput
                    name="nachname"
                    label="Nachname"
                    placeholder="Nachname eingeben"
                  />
                  <FormInput
                    name="email"
                    label="E-Mail"
                    type="email"
                    placeholder="E-Mail eingeben"
                  />
                  <FormInput
                    name="password"
                    label="Passwort"
                    type="password"
                    placeholder="Passwort eingeben"
                  />
                </div>

                {errorMessage && (
                  <div className="text-destructive text-sm text-center">
                    {errorMessage}
                  </div>
                )}

                <Button
                  type="submit"
                  className="w-full"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? "Registrieren..." : "Registrieren"}
                </Button>
              </form>
            </Form>
          </CardContent>
          <CardFooter className="flex justify-center">
            <Link
              to="/auth/login"
              className="font-medium text-primary hover:text-primary/90"
            >
              Bereits ein Konto? Anmelden
            </Link>
          </CardFooter>
        </Card>
      </div>
    </BaseLayout>
  );
};
