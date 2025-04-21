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
    const id = idParamSchema.parse(req.params.id);

    // Check if the trip with the given ID exists in the database
    const existingTrip = await this.tripRepository.getTripById(id);
    if (!existingTrip) {
      res.status(404).json({ errors: [`Trip ${id} not found`] });
      return;
    }

    // Attach the trip to the response locals for later use
    //res.locals.trip = existingTrip;

    next();
  };

  checkDestinationId = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    // Validate the ID parameter using zod schema
    const id = idParamSchema.parse(req.params.id);

    // Check if the destination with the given ID exists in the database
    const destination = await this.destinationRepository.getDestinationById(id);
    if (!destination) {
      res.status(404).json({ errors: [`Destination ${id} not found`] });
      return;
    }

    next();
  };
}