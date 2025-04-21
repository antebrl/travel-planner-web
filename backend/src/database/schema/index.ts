import * as destination from './destination.schema';
import * as trip from './trip.schema';
import * as tripToDestination from './trip-to-destination.schema';
import * as tripParticipant from './trip-participant.schema';

export const databaseSchema = {
  ...destination,
  ...trip,
  ...tripToDestination,
  ...tripParticipant,
};