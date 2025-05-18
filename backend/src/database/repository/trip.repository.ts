import { and, desc, eq, gte, ilike, inArray, lte, SQL } from 'drizzle-orm';
import type { Database } from '..';
import { CreateTrip, UpdateTrip } from '../../validation/body/trip.validation';
import { trip } from '../schema/trip.schema';
import { tripsToDestinations } from '../schema/trip-to-destination.schema';
import { TripQuery } from '../../validation/request-parameter.validation';
import { AddParticipant } from '../../validation/body/participant.validation';
import { tripParticipant } from '../schema/trip-participant.schema';
import {
  AddExistingDestinationToTrip,
  DestinationInTrip,
} from '../../validation/body/trip-to-destination.validation';

export class TripRepository {
  constructor(private readonly database: Database) {}

  async queryTrips(options: TripQuery) {
    const whereConditions: SQL[] = [];

    // --- Filter by name (searchTerm) ---
    if (options.search) {
      whereConditions.push(ilike(trip.name, `%${options.search}%`));
    }

    // --- Filter by destination ID ---
    if (options.destinationId) {
      const subquery = this.database
        .select({ tripId: tripsToDestinations.tripId })
        .from(tripsToDestinations)
        .where(eq(tripsToDestinations.destinationId, options.destinationId));
      whereConditions.push(inArray(trip.id, subquery));
    }

    // --- Filter by date range ---
    // Condition: trip.startDate >= searchStartDate AND trip.endDate <= searchEndDate
    if (options.startDate) {
      whereConditions.push(gte(trip.startDate, options.startDate));
    }
    if (options.endDate) {
      whereConditions.push(lte(trip.endDate, options.endDate));
    }

    return this.database.query.trip.findMany({
      where: whereConditions.length > 0 ? and(...whereConditions) : undefined,
      with: options.withRelations
        ? {
            destinations: {
              columns: {
                //Ignore duplicate fields
                tripId: false,
                destinationId: false,
              },
              with: {
                destination: true,
              },
            },
            participants: {
              columns: {
                //Ignore duplicate fields
                tripId: false,
              },
            },
          }
        : undefined,
      orderBy: [desc(trip.startDate)],
    });
  }

  async getTripById(id: string, includeRelations: boolean = true) {
    return this.database.query.trip.findFirst({
      where: eq(trip.id, id),
      with: includeRelations
        ? {
            destinations: {
              columns: {
                //Ignore duplicate fields
                tripId: false,
                destinationId: false,
              },
              with: {
                destination: true,
              },
            },
            participants: {
              columns: {
                //Ignore duplicate fields
                tripId: false,
              },
            },
          }
        : undefined,
    });
  }

  async createTrip(data: CreateTrip) {
    const [newTrip] = await this.database.insert(trip).values(data).returning();
    return newTrip;
  }

  async updateTrip(id: string, data: UpdateTrip) {
    const [updatedTrip] = await this.database
      .update(trip)
      .set(data)
      .where(eq(trip.id, id))
      .returning();
    return updatedTrip;
  }

  async deleteTrip(id: string) {
    await this.database.delete(trip).where(eq(trip.id, id));
  }

  async addParticipant(tripId: string, participant: AddParticipant) {
    const [newParticipant] = await this.database
      .insert(tripParticipant)
      .values({
        ...participant,
        tripId: tripId,
      })
      .returning();
    return newParticipant;
  }

  async containsParticipant(
    tripId: string,
    participantId: string,
  ): Promise<boolean> {
    const result = await this.database.query.tripParticipant.findFirst({
      where: and(
        eq(tripParticipant.tripId, tripId),
        eq(tripParticipant.id, participantId),
      ),
    });

    return result !== undefined;
  }

  async removeParticipant(tripId: string, participantId: string) {
    await this.database
      .delete(tripParticipant)
      .where(
        and(
          eq(tripParticipant.tripId, tripId),
          eq(tripParticipant.id, participantId),
        ),
      );
  }

  async addDestinationToTrip(
    tripId: string,
    destinationToTrip: AddExistingDestinationToTrip,
  ) {
    await this.database
      .insert(tripsToDestinations)
      .values({ ...destinationToTrip, tripId })
      .onConflictDoNothing();
  }

  async getDestinationInTripById(tripId: string, destinationId: string) {
    return this.database.query.tripsToDestinations.findFirst({
      where: and(
        eq(tripsToDestinations.tripId, tripId),
        eq(tripsToDestinations.destinationId, destinationId),
      ),
      with: {
        destination: true,
        trip: true,
      },
    });
  }

  async updateDestinationInTrip(
    tripId: string,
    destinationId: string,
    destinationInTrip: DestinationInTrip,
  ) {
    // Check if there are any properties to update
    if (Object.keys(destinationInTrip).length === 0) {
      const [current] = await this.database
        .select()
        .from(tripsToDestinations)
        .where(
          and(
            eq(tripsToDestinations.tripId, tripId),
            eq(tripsToDestinations.destinationId, destinationId),
          ),
        );
      return current;
    }

    const [updatedDestination] = await this.database
      .update(tripsToDestinations)
      .set(destinationInTrip)
      .where(
        and(
          eq(tripsToDestinations.tripId, tripId),
          eq(tripsToDestinations.destinationId, destinationId),
        ),
      )
      .returning();
    return updatedDestination;
  }

  async removeDestinationFromTrip(tripId: string, destinationId: string) {
    await this.database
      .delete(tripsToDestinations)
      .where(
        and(
          eq(tripsToDestinations.tripId, tripId),
          eq(tripsToDestinations.destinationId, destinationId),
        ),
      );
  }

  async getDestinationsInTrip(tripId: string) {
    return this.database.query.tripsToDestinations.findMany({
      where: eq(tripsToDestinations.tripId, tripId),
      with: {
        destination: true,
      },
    });
  }
}
