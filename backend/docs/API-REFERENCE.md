## API Reference

The base path for all endpoints is `/api`.

### Health

#### Get Health Status

```http
  GET /health
```

Returns the current server date and time.

### Destinations

#### Get All Destinations

```http
  GET /destinations
```

| Parameter | Type     | Description                            |
| :-------- | :------- | :------------------------------------- |
| `search`  | `string` | Optional. Filter destinations by name. |

#### Create Destination

```http
  POST /destinations
```

**Body:**

```json
{
  "name": "string",
  "description": "string (optional)",
  "images": ["string (url, optional)"],
  "activities": [{ "name": "string", "address": "string (optional)" }]
}
```

#### Get Destination by ID

```http
  GET /destinations/:destinationId
```

| Parameter       | Type     | Description                            |
| :-------------- | :------- | :------------------------------------- |
| `destinationId` | `string` | **Required**. UUID of the destination. |

#### Update Destination

```http
  PUT /destinations/:destinationId
```

| Parameter       | Type     | Description                            |
| :-------------- | :------- | :------------------------------------- |
| `destinationId` | `string` | **Required**. UUID of the destination. |

**Body:** (Partial `Create Destination` object)

```json
{
  "name": "string (optional)",
  "description": "string (optional)",
  "images": ["string (url, optional)"],
  "activities": [{ "name": "string", "address": "string (optional)" }]
}
```

#### Delete Destination

```http
  DELETE /destinations/:destinationId
```

| Parameter       | Type     | Description                            |
| :-------------- | :------- | :------------------------------------- |
| `destinationId` | `string` | **Required**. UUID of the destination. |

### Trips

#### Get All Trips

```http
  GET /trips
```

| Parameter       | Type      | Description                                                                            |
| :-------------- | :-------- | :------------------------------------------------------------------------------------- |
| `search`        | `string`  | Optional. Filter trips by name.                                                        |
| `destinationId` | `string`  | Optional. Filter trips containing this destination UUID.                               |
| `withRelations` | `boolean` | Optional (default: true). Include related data (destinations, participants, expenses). |
| `startDate`     | `string`  | Optional. Filter trips starting on or after this date (YYYY-MM-DD).                    |
| `endDate`       | `string`  | Optional. Filter trips ending on or before this date (YYYY-MM-DD).                     |

#### Create Trip

```http
  POST /trips
```

**Body:**

```json
{
  "name": "string",
  "description": "string (optional)",
  "startDate": "string (YYYY-MM-DD, optional)",
  "endDate": "string (YYYY-MM-DD, optional)",
  "imageUrl": "string (url, optional)",
  "budget": "number (integer, cents, optional)",
  "participants": [{ "name": "string" }] // Optional
}
```

#### Get Trip by ID

```http
  GET /trips/:tripId
```

| Parameter       | Type      | Description                                     |
| :-------------- | :-------- | :---------------------------------------------- |
| `tripId`        | `string`  | **Required**. UUID of the trip.                 |
| `withRelations` | `boolean` | Optional (default: true). Include related data. |

#### Update Trip

```http
  PUT /trips/:tripId
```

| Parameter | Type     | Description                     |
| :-------- | :------- | :------------------------------ |
| `tripId`  | `string` | **Required**. UUID of the trip. |

**Body:** (Partial `Create Trip` object, excluding participants)

```json
{
  "name": "string (optional)",
  "description": "string (optional)",
  "startDate": "string (YYYY-MM-DD, optional)",
  "endDate": "string (YYYY-MM-DD, optional)",
  "imageUrl": "string (url, optional)",
  "budget": "number (integer, cents, optional)"
}
```

#### Delete Trip

```http
  DELETE /trips/:tripId
```

| Parameter | Type     | Description                     |
| :-------- | :------- | :------------------------------ |
| `tripId`  | `string` | **Required**. UUID of the trip. |

### Trip Participants

#### Add Participant to Trip

```http
  POST /trips/:tripId/participants
```

| Parameter | Type     | Description                     |
| :-------- | :------- | :------------------------------ |
| `tripId`  | `string` | **Required**. UUID of the trip. |

**Body:**

```json
{
  "name": "string"
}
```

#### Remove Participant from Trip

```http
  DELETE /trips/:tripId/participants/:participantId
```

| Parameter       | Type     | Description                            |
| :-------------- | :------- | :------------------------------------- |
| `tripId`        | `string` | **Required**. UUID of the trip.        |
| `participantId` | `string` | **Required**. UUID of the participant. |

### Trip Destinations

#### Add Destination to Trip

```http
  POST /trips/:tripId/destinations
```

| Parameter | Type     | Description                     |
| :-------- | :------- | :------------------------------ |
| `tripId`  | `string` | **Required**. UUID of the trip. |

**Body (Option 1: Add existing destination):**

```json
{
  "destinationId": "string (UUID)",
  "startDate": "string (YYYY-MM-DD, optional)",
  "endDate": "string (YYYY-MM-DD, optional)"
}
```

**Body (Option 2: Create and add new destination):**

```json
{
  "name": "string",
  "description": "string (optional)",
  "images": ["string (url, optional)"],
  "activities": [{ "name": "string", "address": "string (optional)" }],
  "startDate": "string (YYYY-MM-DD, optional)",
  "endDate": "string (YYYY-MM-DD, optional)"
}
```

#### Get Destination in Trip

```http
  GET /trips/:tripId/destinations/:destinationId
```

| Parameter       | Type     | Description                            |
| :-------------- | :------- | :------------------------------------- |
| `tripId`        | `string` | **Required**. UUID of the trip.        |
| `destinationId` | `string` | **Required**. UUID of the destination. |

#### Update Destination in Trip

```http
  PUT /trips/:tripId/destinations/:destinationId
```

| Parameter       | Type     | Description                            |
| :-------------- | :------- | :------------------------------------- |
| `tripId`        | `string` | **Required**. UUID of the trip.        |
| `destinationId` | `string` | **Required**. UUID of the destination. |

**Body:**

```json
{
  "startDate": "string (YYYY-MM-DD, optional)",
  "endDate": "string (YYYY-MM-DD, optional)"
}
```

#### Remove Destination from Trip

```http
  DELETE /trips/:tripId/destinations/:destinationId
```

| Parameter       | Type     | Description                            |
| :-------------- | :------- | :------------------------------------- |
| `tripId`        | `string` | **Required**. UUID of the trip.        |
| `destinationId` | `string` | **Required**. UUID of the destination. |

#### Get Weather for Destination in Trip

```http
  GET /trips/:tripId/destinations/:destinationId/weather
```

| Parameter       | Type     | Description                            |
| :-------------- | :------- | :------------------------------------- |
| `tripId`        | `string` | **Required**. UUID of the trip.        |
| `destinationId` | `string` | **Required**. UUID of the destination. |

Returns weather forecast data for the destination during the trip's specified start and end dates for that destination. Requires `startDate` and `endDate` to be set for the destination within the trip.

### Trip Expenses

#### Get Expenses for Trip

```http
  GET /trips/:tripId/expenses
```

| Parameter | Type     | Description                     |
| :-------- | :------- | :------------------------------ |
| `tripId`  | `string` | **Required**. UUID of the trip. |

#### Create Expense for Trip

```http
  POST /trips/:tripId/expenses
```

| Parameter | Type     | Description                     |
| :-------- | :------- | :------------------------------ |
| `tripId`  | `string` | **Required**. UUID of the trip. |

**Body:**

```json
{
  "name": "string",
  "amount": "number (integer, cents)",
  "category": "string (Enum: 'transportation', 'accommodation', 'food', 'activities', 'other')",
  "date": "string (YYYY-MM-DD, optional)",
  "paidById": "string (UUID, optional, must be a participant in the trip)"
}
```

#### Get Expense by ID

```http
  GET /trips/:tripId/expenses/:expenseId
```

| Parameter   | Type     | Description                        |
| :---------- | :------- | :--------------------------------- |
| `tripId`    | `string` | **Required**. UUID of the trip.    |
| `expenseId` | `string` | **Required**. UUID of the expense. |

#### Update Expense

```http
  PUT /trips/:tripId/expenses/:expenseId
```

| Parameter   | Type     | Description                        |
| :---------- | :------- | :--------------------------------- |
| `tripId`    | `string` | **Required**. UUID of the trip.    |
| `expenseId` | `string` | **Required**. UUID of the expense. |

**Body:** (Partial `Create Expense` object)

```json
{
  "name": "string (optional)",
  "amount": "number (integer, cents, optional)",
  "category": "string (Enum, optional)",
  "date": "string (YYYY-MM-DD, optional)",
  "paidById": "string (UUID, optional)"
}
```

#### Delete Expense

```http
  DELETE /trips/:tripId/expenses/:expenseId
```

| Parameter   | Type     | Description                        |
| :---------- | :------- | :--------------------------------- |
| `tripId`    | `string` | **Required**. UUID of the trip.    |
| `expenseId` | `string` | **Required**. UUID of the expense. |