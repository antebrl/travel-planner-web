import { Request, Response } from 'express';
import { DestinationRepository } from '../database/repository/destination.repository';
import {
  createDestinationSchema,
  updateDestinationSchema,
} from '../validation/body/destination.validation';
import {
  searchQuerySchema,
  withRelationsQuerySchema,
} from '../validation/request-parameter.validation';

export class DestinationController {
  constructor(private readonly destinationRepository: DestinationRepository) {}

  async getDestinations(req: Request, res: Response): Promise<void> {
    const search = searchQuerySchema.parse(req.query.search);
    const withRelations = withRelationsQuerySchema.parse(
      req.query.withRelations,
    );

    const destinations = await this.destinationRepository.getDestinations(
      search,
      withRelations,
    );
    res.send(destinations);
  }

  async getDestinationById(req: Request, res: Response): Promise<void> {
    const destinationId = req.params.destinationId;
    const withRelations = withRelationsQuerySchema.parse(
      req.query.withRelations,
    );

    const destination = await this.destinationRepository.getDestinationById(
      destinationId,
      withRelations,
    );
    res.send(destination);
  }

  async createDestination(req: Request, res: Response): Promise<void> {
    const validatedData = createDestinationSchema.parse(req.body);
    const destination =
      await this.destinationRepository.createDestination(validatedData);
    res.status(201).send(destination);
  }

  async updateDestination(req: Request, res: Response): Promise<void> {
    const destinationId = req.params.destinationId;
    const data = updateDestinationSchema.parse(req.body);

    const updatedDestination =
      await this.destinationRepository.updateDestination(destinationId, data);
    res.send(updatedDestination);
  }

  async deleteDestination(req: Request, res: Response): Promise<void> {
    const destinationId = req.params.destinationId;

    await this.destinationRepository.deleteDestination(destinationId);
    res.status(204).send();
  }
}
