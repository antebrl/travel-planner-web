import { Request, Response } from 'express';
import { z } from 'zod';
import { TripRepository } from '../database/repository/trip.repository';
import { createTripSchema, updateTripSchema } from '../validation/body/trip.validation';
import { getTripsSchema, idParamSchema, TripQuery, withRelationsQuerySchema } from '../validation/request-parameter.validation';
import { DestinationRepository } from '../database/repository/destination.repository';
import { AddDestinationToTrip, addDestinationToTripSchema, AddExistingDestinationToTrip, destinationInTripSchema } from '../validation/body/trip-to-destination.validation';
import { addParticipantSchema } from '../validation/body/participant.validation';

export class TripController {
  constructor(
    private readonly tripRepository: TripRepository,
    private readonly destinationRepository: DestinationRepository
  ) { }

  async getTrips(req: Request, res: Response): Promise<void> {
    const tripQuery: TripQuery = getTripsSchema.parse(req.query);

    const trips = await this.tripRepository.queryTrips(tripQuery);
    res.send(trips);
  }

  async getTripById(req: Request, res: Response): Promise<void> {
    const tripId = req.params.tripId;
    const withRelations = withRelationsQuerySchema.parse(req.query.withRelations);

    const trip = await this.tripRepository.getTripById(tripId, withRelations);
    res.send(trip);
  }

  async createTrip(req: Request, res: Response): Promise<void> {
    const data = createTripSchema.parse(req.body);

    const trip = await this.tripRepository.createTrip(data);

    if(data.participants) {
      for (const participant of data.participants) {
        await this.tripRepository.addParticipant(trip.id, participant);
      }
    }

    const tripWithRelations = await this.tripRepository.getTripById(trip.id, true);
    res.status(201).send(tripWithRelations);
  }

  async updateTrip(req: Request, res: Response): Promise<void> {
    const tripId = req.params.tripId;
    const data = updateTripSchema.parse(req.body);

    const updatedTrip = await this.tripRepository.updateTrip(
      tripId,
      data,
    );
    res.status(200).send(updatedTrip);
  }

  async deleteTrip(req: Request, res: Response): Promise<void> {
    const tripId = req.params.tripId;

    await this.tripRepository.deleteTrip(tripId);
    res.status(204).send();
  }

  async addParticipant(req: Request, res: Response): Promise<void> {
    const tripId = req.params.tripId;
    const participant = addParticipantSchema.parse(req.body);

    const newParticipant = await this.tripRepository.addParticipant(tripId, participant);
    res.status(201).send(newParticipant);
  }

  async removeParticipant(req: Request, res: Response): Promise<void> {
    const tripId = req.params.tripId;
    const participantId = idParamSchema.parse(req.params.participantId);
    
    const existingParticipant = await this.tripRepository.getTripContainsParticipant(tripId, participantId);
    if (!existingParticipant) {
      res.status(404).json({ errors: [`Participant ${participantId} not in trip ${tripId}`] });
      return;
    }

    await this.tripRepository.removeParticipant(tripId, participantId);
    res.status(204).send();
  }

  async addDestinationToTrip(req: Request, res: Response): Promise<void> {
    const tripId = req.params.tripId;
    const addDestination: AddDestinationToTrip = addDestinationToTripSchema.parse(req.body);

    let destinationToTrip: AddExistingDestinationToTrip;
    if('destinationId' in addDestination) {
      // Add existing destination
      const existingDestination = await this.destinationRepository.getDestinationById(addDestination.destinationId);
      if (!existingDestination) {
        res.status(404).json({ errors: [`Destination ${addDestination.destinationId} not found`] });
        return;
      }

      destinationToTrip = addDestination;
    } else {
      // Create new destination
      const newDestination = await this.destinationRepository.createDestination(addDestination);
      destinationToTrip = {
        destinationId: newDestination.id,
        startDate: addDestination.startDate,
        endDate: addDestination.endDate,
      }
    }

    await this.tripRepository.addDestinationToTrip(
      tripId,
      destinationToTrip,
    );
    const updatedTrip = await this.tripRepository.getTripById(tripId);
    res.status(201).send(updatedTrip);
  }

  async updateDestinationInTrip(req: Request, res: Response): Promise<void> {
    const tripId = req.params.tripId;
    const destinationId = req.params.destinationId;
    const destinationInTrip = destinationInTripSchema.parse(req.body);

    const tripContainsDestination = await this.tripRepository.getTripContainsDestination(tripId, destinationId);
    if (!tripContainsDestination) {
      res.status(404).json({ errors: [`Destination ${destinationId} not in trip ${tripId}`] });
      return;
    }
    const updatedDestination = await this.tripRepository.updateDestinationInTrip(
      tripId,
      destinationId,
      destinationInTrip,
    );
    res.status(200).send(updatedDestination);
  }

  async removeDestinationFromTrip(req: Request, res: Response): Promise<void> {
    const tripId = req.params.tripId;
    const destinationId = req.params.destinationId;

    const tripContainsDestination = await this.tripRepository.getTripContainsDestination(tripId, destinationId);
    if (!tripContainsDestination) {
      res.status(404).json({ errors: [`Destination ${destinationId} not in trip ${tripId}`] });
      return;
    }

    await this.tripRepository.removeDestinationFromTrip(
      tripId,
      destinationId,
    );
    res.status(204).send();
  }
}