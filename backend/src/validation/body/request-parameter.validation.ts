/**
 * @openapi
 * components:
 *   parameters:
 *     TripId:
 *       name: tripId
 *       in: path
 *       required: true
 *       description: The UUID of the trip.
 *       schema:
 *         type: string
 *         format: uuid
 *         example: 'c3d4e5f6-a7b8-9012-3456-7890abcdef01'
 *     DestinationId:
 *       name: destinationId
 *       in: path
 *       required: true
 *       description: The UUID of the destination.
 *       schema:
 *         type: string
 *         format: uuid
 *         example: 'a1b2c3d4-e5f6-7890-1234-567890abcdef'
 *     ParticipantId:
 *       name: participantId
 *       in: path
 *       required: true
 *       description: The UUID of the participant.
 *       schema:
 *         type: string
 *         format: uuid
 *         example: 'b2c3d4e5-f6a7-8901-2345-67890abcdef0'
 *     ExpenseId:
 *       name: expenseId
 *       in: path
 *       required: true
 *       description: The UUID of the expense.
 *       schema:
 *         type: string
 *         format: uuid
 *         example: 'd4e5f6a7-b8c9-0123-4567-890abcdef012'
 */ 