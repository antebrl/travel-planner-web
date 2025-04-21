import { and, eq, ilike } from 'drizzle-orm';
import type { Database } from '..';
import { CreateDestination, UpdateDestination } from '../../validation/body.validation';
import { destination } from '../schema/destination.schema';
import { tripsToDestinations } from '../schema/trip-to-destination.schema';

export class DestinationRepository {
  constructor(private readonly database: Database) { }

  async getDestinations(searchTerm?: string) {
    return this.database.query.destination.findMany({
      where: searchTerm ? ilike(destination.name, `%${searchTerm}%`) : undefined
    });
  }

  async getDestinationById(id: string) {
    return this.database.query.destination.findFirst({
      where: eq(destination.id, id),
    });
  }

  async createDestination(data: CreateDestination) {
    const [newDestination] = await this.database
      .insert(destination)
      .values(data)
      .returning();
    return newDestination;
  }

  async updateDestination(id: string, data: UpdateDestination) {
    const [updatedDestination] = await this.database
      .update(destination)
      .set(data)
      .where(eq(destination.id, id))
      .returning();
    return updatedDestination;
  }

  async deleteDestination(id: string) {
    await this.database
      .delete(destination)
      .where(eq(destination.id, id));
  }
}