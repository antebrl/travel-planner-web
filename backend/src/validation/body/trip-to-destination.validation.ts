import { z } from "zod";
import { createDestinationSchema } from "./destination.validation";

const destinationIdSchema = z.string().uuid();

//Either add a existing destination or a new one
export const addDestinationToTripSchema = z.union([
  z.object({
    destinationId: destinationIdSchema,
  }),
  createDestinationSchema,
])

export const removeDestinationFromTripSchema = z.object({
  destinationId: destinationIdSchema
});

export type AddDestinationToTrip = z.infer<typeof addDestinationToTripSchema>;