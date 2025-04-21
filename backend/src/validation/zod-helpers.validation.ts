import { z } from "zod";

// Helper to validate date string
export const dateString = z.string().refine((val) => {
  const date = new Date(val);
  return !isNaN(date.getTime());
}, {
  message: "Invalid date",
});
