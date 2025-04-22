import { NextFunction, Request, Response } from 'express';
import { TripRepository } from '../database/repository/trip.repository';
import { idParamSchema } from '../validation/request-parameter.validation';
import { DestinationRepository } from '../database/repository/destination.repository';

export class IdParamMiddleware {
  constructor(
    private readonly destinationRepository: DestinationRepository, 
    private readonly tripRepository: TripRepository,
  ) {}

  checkTripId = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    // Validate the ID parameter using zod schema
    const tripId = idParamSchema.parse(req.params.tripId);

    // Check if the trip with the given ID exists in the database
    const existingTrip = await this.tripRepository.getTripById(tripId, false);
    if (!existingTrip) {
      res.status(404).json({ errors: [`Trip ${tripId} not found`] });
      return;
    }

    // Attach the trip to the response locals for later use
    //res.locals.trip = existingTrip;

    next();
  };

  checkDestinationId = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    // Validate the ID parameter using zod schema
    const destinationId = idParamSchema.parse(req.params.destinationId);

    // Check if the destination with the given ID exists in the database
    const destination = await this.destinationRepository.getDestinationById(destinationId);
    if (!destination) {
      res.status(404).json({ errors: [`Destination ${destinationId} not found`] });
      return;
    }

    next();
  };
}