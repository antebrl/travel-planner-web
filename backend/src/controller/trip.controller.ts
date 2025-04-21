import { Request, Response } from 'express';
import { z } from 'zod';
import { TripRepository } from '../database/repository/trip.repository';
import { createTripSchema, updateTripSchema } from '../validation/body/trip.validation';
import { getTripsSchema, idParamSchema, TripQuery, withRelationsQuerySchema } from '../validation/request-parameter.validation';
import { DestinationRepository } from '../database/repository/destination.repository';
import { AddDestinationToTrip, addDestinationToTripSchema } from '../validation/body/trip-to-destination.validation';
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
    const id = idParamSchema.parse(req.params.id);
    const withRelations = withRelationsQuerySchema.parse(req.query.withRelations);

    const trip = await this.tripRepository.getTripById(id, withRelations);
    if (!trip) {
      res.status(404).json({ errors: [`Trip ${id} not found`] });
      return;
    }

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
    const id = idParamSchema.parse(req.params.id);

    const existingTrip = await this.tripRepository.getTripById(id);
    if (!existingTrip) {
      res.status(404).json({ errors: [`Trip ${id} not found`] });
      return;
    }

    const data = updateTripSchema.parse(req.body);

    const updatedTrip = await this.tripRepository.updateTrip(
      id,
      data,
    );
    res.send(updatedTrip);
  }

  async deleteTrip(req: Request, res: Response): Promise<void> {
    const id = idParamSchema.parse(req.params.id);

    const existingTrip = await this.tripRepository.getTripById(id);
    if (!existingTrip) {
      res.status(404).json({ errors: [`Trip ${id} not found`] });
      return;
    }

    await this.tripRepository.deleteTrip(id);
    res.status(204).send();
  }

  async addParticipant(req: Request, res: Response): Promise<void> {
    const id = idParamSchema.parse(req.params.id);

    const existingTrip = await this.tripRepository.getTripById(id);
    if (!existingTrip) {
      res.status(404).json({ errors: [`Trip ${id} not found`] });
      return;
    }

    const participant = addParticipantSchema.parse(req.body);

    const newParticipant = await this.tripRepository.addParticipant(id, participant);
    res.status(201).send(newParticipant);
  }

  async removeParticipant(req: Request, res: Response): Promise<void> {
    const id = idParamSchema.parse(req.params.id);

    const existingTrip = await this.tripRepository.getTripById(id);
    if (!existingTrip) {
      res.status(404).json({ errors: [`Trip ${id} not found`] });
      return;
    }

    const participantId = idParamSchema.parse(req.params.participantId);
    
    const existingParticipant = await this.tripRepository.getTripContainsParticipant(id, participantId);
    if (!existingParticipant) {
      res.status(404).json({ errors: [`Participant ${participantId} not in trip ${id}`] });
      return;
    }

    await this.tripRepository.removeParticipant(id, participantId);
    res.status(204).send();
  }

  async addDestinationToTrip(req: Request, res: Response): Promise<void> {
    const id = idParamSchema.parse(req.params.id);

    const existingTrip = await this.tripRepository.getTripById(id);
    if (!existingTrip) {
      res.status(404).json({ errors: [`Trip ${id} not found`] });
      return;
    }

    const addDestination: AddDestinationToTrip = addDestinationToTripSchema.parse(req.body);

    let destinationId = undefined;
    if('destinationId' in addDestination) {
      destinationId = addDestination.destinationId;

      const existingDestination = await this.destinationRepository.getDestinationById(destinationId);
      if (!existingDestination) {
        res.status(404).json({ errors: [`Destination ${destinationId} not found`] });
        return;
      }
    } else {
      //Create new destination
      const newDestination = await this.destinationRepository.createDestination(addDestination);
      destinationId = newDestination.id;
    }

    await this.tripRepository.addDestinationToTrip(
      id,
      destinationId,
    );
    const updatedTrip = await this.tripRepository.getTripById(id);
    res.status(201).send(updatedTrip);
  }

  async removeDestinationFromTrip(req: Request, res: Response): Promise<void> {
    const id = idParamSchema.parse(req.params.id);

    const existingTrip = await this.tripRepository.getTripById(id);
    if (!existingTrip) {
      res.status(404).json({ errors: [`Trip ${id} not found`] });
      return;
    }

    const destinationId = idParamSchema.parse(req.params.destinationId);

    const existingDestination = await this.destinationRepository.getDestinationById(destinationId);
    if (!existingDestination) {
      res.status(404).json({ errors: [`Destination ${destinationId} not found`] });
      return;
    }

    const tripContainsDestination = await this.tripRepository.getTripContainsDestination(id, destinationId);
    if (!tripContainsDestination) {
      res.status(404).json({ errors: [`Destination ${destinationId} not in trip ${id}`] });
      return;
    }

    await this.tripRepository.removeDestinationFromTrip(
      id,
      destinationId,
    );
    res.status(204).send();
  }
}