import { Request, Response } from 'express';
import { z } from 'zod';
import { DestinationRepository } from '../database/repository/destination.repository';
import {
  createDestinationSchema,
  updateDestinationSchema,
} from '../validation/body/destination.validation';
import { idParamSchema, searchQuerySchema } from '../validation/request-parameter.validation';

export class DestinationController {
  constructor(private readonly destinationRepository: DestinationRepository) { }

  async getDestinations(req: Request, res: Response): Promise<void> {
    const search = searchQuerySchema.parse(req.query.search);

    const destinations = await this.destinationRepository.getDestinations(search);
    res.send(destinations);
  }

  async getDestinationById(req: Request, res: Response): Promise<void> {
    const id = idParamSchema.parse(req.params.id);

    const destination = await this.destinationRepository.getDestinationById(id);
    if (!destination) {
      res.status(404).json({ errors: [`Destination ${id} not found`] });
      return;
    }

    res.send(destination);
  }

  async createDestination(req: Request, res: Response): Promise<void> {
    const validatedData = createDestinationSchema.parse(req.body);
    const destination = await this.destinationRepository.createDestination(
      validatedData,
    );
    res.status(201).send(destination);
  }

  async updateDestination(req: Request, res: Response): Promise<void> {
    const id = idParamSchema.parse(req.params.id);

    const existingDestination = await this.destinationRepository.getDestinationById(id);
    if (!existingDestination) {
      res.status(404).json({ errors: [`Destination ${id} not found`] });
      return;
    }

    const data = updateDestinationSchema.parse(req.body);

    const updatedDestination = await this.destinationRepository.updateDestination(
      id,
      data,
    );
    res.send(updatedDestination);
  }

  async deleteDestination(req: Request, res: Response): Promise<void> {
    const id = idParamSchema.parse(req.params.id);

    const existingDestination = await this.destinationRepository.getDestinationById(id);
    if (!existingDestination) {
      res.status(404).json({ errors: [`Destination ${id} not found`] });
      return;
    }

    await this.destinationRepository.deleteDestination(id);
    res.status(204).send();
  }
}