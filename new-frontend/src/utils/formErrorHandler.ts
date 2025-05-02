import { UseFormSetError, Path } from "react-hook-form";

export type ValidationErrorDetail = {
  code: string;
  minimum?: number;
  type: string;
  inclusive?: boolean;
  exact?: boolean;
  message: string;
  path: string[];
};

export class ValidationError extends Error {
  public errors: ValidationErrorDetail[];

  constructor(errors: ValidationErrorDetail[]) {
    super("Validation Error");
    this.name = "ValidationError";
    this.errors = errors;
  }
}

export const handleFormError = <T extends object>(
  error: unknown,
  setError: UseFormSetError<T>,
  setErrorMessage: (message: string | null) => void
) => {
  if (error instanceof ValidationError) {
    error.errors.forEach((err) => {
      if (err.path && err.path.length > 0) {
        // Set error for each path segment
        err.path.forEach((segment) => {
          setError(segment as Path<T>, {
            type: "server",
            message: err.message,
          });
        });
      } else {
        setErrorMessage(err.message);
      }
    });
  } else if (error instanceof Error) {
    setErrorMessage(error.message);
  } else {
    setErrorMessage("An unexpected error occurred. Please try again.");
  }
};
