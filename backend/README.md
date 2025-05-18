<h1 align="center">
  <br>
  Backend
  <br>
</h1>

<h4 align="center">This is the backend service for the Travel Planner application, built with Node.js, TypeScript, Express, and PostgreSQL using Drizzle ORM.</h4>

<p align="center">
  <a href="#features">Features</a> •
  <a href="#run-without-docker-compose">Run without docker-compose</a> •
  <a href="#project-structure">Project Structure</a> •
  <a href="#api-reference">Short API Reference</a> •
  <a href="#testing">Testing</a> •
  <a href="#linting-and-formatting">Linting and Formatting</a> •
  <a href="#freestyle-task-1">Freestyle Task #1</a> •
  <a href="#freestyle-task-2">Freestyle Task #2</a>
</p>

## Features

- CRUD operations for trips and destinations
- Search functionality for trips by name or date (`GET /api/trips` with query parameters)
- Ability to add/remove destinations to/from trips (CRUD)
- View all trips containing a specific destination (`GET /api/trips` with `destinationId` query parameter)
- View all destinations of a specific trip (`GET /api/trips/:tripId/destinations`)
- Add/remove participants to/from trips
- CRUD operations for trip expenses
- Weather API integration for trip destinations
---
- Comprehensive test coverage
- Input validation and error handling

## Run without docker-compose

> **Note**: It is preferred to run the project using the [docker-compose](../docker-compose.yml) file, which will set up the database and run the application (frontend + backend) in a containerized environment.
>
> This section will cover running the application locally without Docker.

### Prerequisites

- Node.js and pnpm
- Docker

**Get a API Key** <br>
If you want to test the [Freestyle Task #2](#freestyle-task-2) weather api integration, you need to provide an api-key in the [docker-compose.yml](./docker-compose.yml) as `WEATHER_API_KEY`.

Please sign up for a free api-key at [VisualCrossing API Sign-Up](https://www.visualcrossing.com/sign-up/). You can copy your api-key if you are signed in at [VisualCrossing API account page](https://www.visualcrossing.com/account/).

> **Note**
>
> The free api-key will be limited. To avoid being rate-limited, please do not select large date ranges for your destinations in trips.

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   pnpm install
   ```
3. Copy `.env.example` to `.env` and update the values:
   ```bash
   cp .env.example .env
   ```

### Database Setup

1. Run the PostgreSQL database container of the docker-compose file
2. Update the `DATABASE_URL` in your `.env` file
3. Run migrations:
   ```bash
   pnpm run db:migrate
   ```

### Running the Application

```bash
pnpm run dev
```

## Project Structure
The project is orgonazied similar to the demo-project of this course. I adjusted some parts to have a more maintainable structure:
- [id-param.middleware.ts](./src/middleware/id-param.middleware.ts): Middleware to validate the id-params of the request. This avoids redundant code in the controller.
- [request-parameter.validation.ts](./src/validation/request-parameter.validation.ts): Validation utilities for query parameters that can be reused across controllers.
- split up `/validation` into subdirectories to better organize validation logic and improve code reusability.
- split up `/routes` into subdirectories to better organize validation logic and improve code reusability.
- implemented swagger annotations directly in the code.

```
src/
├── config/               # Application configuration files
│                         # Contains environment and database configurations
│
├── controller/           # API endpoint controllers
│                         # Handles HTTP requests and orchestrates business logic
│
├── database/             # Database related code
│   ├── repository/       # Data access layer with database operations
│   │                     # Includes repositories for trips, destinations, expenses, and weather API
│   │
│   └── schema/           # Database schema definitions using Drizzle ORM
│                         # Defines tables, relationships, and data structures
│
├── middleware/           # Express middleware functions
│                         # Contains middleware for validation of ids to avoid redundant code
│
├── routes/               # API route definitions
│   ├── destinations/     # Destination-related routes
│   ├── health/           # Health check endpoint routes
│   └── trips/            # Trip management routes, including nested resources
│                         # (participants, expenses, destinations)
│
├── utils/                # Utility and helper functions
│                         # Contains error handling and common helper functions
│
└── validation/           # Request validation schemas and logic
    └── body/             # Input payload validation schemas
                          # Ensures proper data format and constraints
```

## API Reference

### Destinations

Base URL for all destination-related endpoints

```
/api/destinations
```

- `GET` - Get all destinations (supported filters: `search`)
- `POST` - Create a new destination
- `GET /:id` - Get a specific destination by ID
- `PUT /:id` - Update a destination by ID
- `DELETE /:id` - Delete a destination by ID

---

### Trips

Base URL for all trip-related endpoints

```
/api/trips
```

- `GET` - Get all trips (supported filters: `search`, `destinationId`, `startDate`, `endDate`)
- `POST` - Create a new trip
- `GET /:id` - Get a specific trip by ID (optional: `withRelations`)
- `PUT /:id` - Update a trip by ID
- `DELETE /:id` - Delete a trip by ID

#### Trip Participants

```
/api/trips/:tripId/participants
```

- `POST` - Add a participant to a trip
- `DELETE /:participantId` - Remove a participant from a trip

#### Trip Destinations

```
/api/trips/:tripId/destinations
```

- `POST` - Add a destination to a trip (existing or new)
- `GET` - Get all destinations of a trip
- `GET /:destinationId` - Get destination details within a trip
- `PUT /:destinationId` - Update dates for a destination in a trip
- `DELETE /:destinationId` - Remove a destination from a trip
- `GET /:destinationId/weather` - Get weather forecast for trip destination

#### Trip Expenses

```
/api/trips/:tripId/expenses
```

- `GET` - List all expenses for a trip
- `POST` - Add an expense
- `GET /:expenseId` - Get a specific expense
- `PUT /:expenseId` - Update an expense
- `DELETE /:expenseId` - Delete an expense


## Testing

### Manual Testing

You can explore and test the API using the Swagger UI at: http://localhost:3000/api-docs

A [Postman Collection](./docs/FWE-Travel-Homework.postman_collection.json) is also available for manual testing the API.

### Automated Testing

This project utilizes a comprehensive suite of service-level (black-box) tests to verify the API's behavior and ensure it meets business requirements. These tests interact with the API endpoints externally, simulating real-world usage.

The tests are organized by feature area:

- **Trip Management:**
  - Core CRUD operations for trips ([`trip.api.spec.ts`](./test/trip.api.spec.ts))
  - Managing trip participants ([`trip-participant.api.spec.ts`](./test/trip-participant.api.spec.ts))
  - Managing expenses within trips ([`expense.api.spec.ts`](./test/expense.api.spec.ts))
  - Associating destinations with trips ([`trip-to-destination.api.spec.ts`](./test/trip-to-destination.api.spec.ts))
  - Weather forecast integration for destinations (using mocked API) ([`destination-weather.api.spec.ts`](./test/destination-weather.api.spec.ts))
- **Destination Management:** Core CRUD operations for destinations ([`destination.api.spec.ts`](./test/destination.api.spec.ts))
- **API Health:** Verifying the health check endpoint ([`health.api.spec.ts`](./test/health.api.spec.ts))

### Test Coverage

We aim for high test coverage to maintain code quality and confidence in changes. Current coverage stands at:

- **Line Coverage:** `~94%`
- **Branch Coverage:** `~89%`

_(Coverage reports can be found in the `coverage/` directory after running the coverage command.)_

### Running Tests

Make sure to copy the `.env.example` file to `.env` and update the values before running the tests! Otherwise, the tests will fail.

```bash
# Install dependencies
pnpm install

# Run all tests
pnpm test

# Run tests with coverage
pnpm run test:coverage
```

## Linting and Formatting
This project uses ESLint and Prettier for code linting and formatting. To ensure consistent code quality, run the following commands:

```bash
# Lint the code
pnpm run lint

# Format the code
pnpm run format:fix
```

## Freestyle Task #1

The trip management system was extended with expense management functionality. This allows users to track expenses associated with their trips, including the ability to add, update, and delete expenses.

### Integration

A new schema ([expense.schema.ts](./src/database/schema/expense.schema.ts)) was created for the expense management functionality. This schema defines the structure of the expense data:

```
- tripId: string (UUID, required, must be a trip)
- name: string (required)
- amount: number (integer, cents, required)
- category: string (Enum: 'transportation', 'accommodation', 'food', 'activities', 'other', required)
- date: string (YYYY-MM-DD, optional)
- paidById: string (UUID, optional, must be a participant in the trip)
```

A new repository ([expense.repository.ts](./src/database/repository/expense.repository.ts)) was created for the expense management functionality. This repository handles all database operations related to expenses, including creating, updating, deleting, and retrieving expenses.
The repository is used in the expense controller ([expense.controller.ts](./src/controller/expense.controller.ts)) to handle incoming requests and interact with the database.

### API Endpoints

#### Get Expenses for Trip

```http
  GET /api/trips/:tripId/expenses
```

| Parameter | Type     | Description                     |
| :-------- | :------- | :------------------------------ |
| `tripId`  | `string` | **Required**. UUID of the trip. |

#### Create Expense for Trip

```http
  POST /api/trips/:tripId/expenses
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
  GET /api/trips/:tripId/expenses/:expenseId
```

| Parameter   | Type     | Description                        |
| :---------- | :------- | :--------------------------------- |
| `tripId`    | `string` | **Required**. UUID of the trip.    |
| `expenseId` | `string` | **Required**. UUID of the expense. |

#### Update Expense

```http
  PUT /api/trips/:tripId/expenses/:expenseId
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
  DELETE /api/trips/:tripId/expenses/:expenseId
```

| Parameter   | Type     | Description                        |
| :---------- | :------- | :--------------------------------- |
| `tripId`    | `string` | **Required**. UUID of the trip.    |
| `expenseId` | `string` | **Required**. UUID of the expense. |

## Freestyle Task #2

- **Weather API**: Integrated a weather API to fetch and display weather information for trip destinations. The API of choice is [VisualCrossing](https://www.visualcrossing.com/) for following reasons:
  - Long-term weather forecasts (historic stats and forecast) with date selection. Most API providers do not support this.
  - Free tier includes 1000 tokens a day.
  - Easy to use and well-documented API.

To test this, refer to [Get API-Key section](../README.md#prerequisites) in the main README file. You need to provide an API key in the [docker-compose.yml](../docker-compose.yml) as `WEATHER_API_KEY`.

> **Note**
>
> To avoid being rate-limited, please do not select large date ranges for your destinations in trips.
>
> **Important**: Also make sure the name of the destination is matching a real location e.g. a city like "Paris" or "Berlin". The name of the destination is used to fetch the weather data for simplicity.

### Integration

A new repository ([weather.repository.ts](./src/database/repository/weather.repository.ts)) was created for the weather API integration to handle fetching the weather api with `(location, startDate, endDate)` parameters. The repository is used in the trip controller ([trip.controller.ts](./src/controller/trip.controller.ts)) to fetch the weather data. The trip controller therefore

1. validates the request
2. retrieves the start- and end-date and the location (for simplicity, the location is the destination name) of the destination
3. calls the weather repository to get the weather data
4. catches potential errors with the weather API and returns the weather data to the client.

### API Endpoints

The weather API is integrated into the trip management system, allowing users to fetch weather data for their trip destinations.

```http
  GET /api/trips/:tripId/destinations/:destinationId/weather
```

| Parameter       | Type     | Description                            |
| :-------------- | :------- | :------------------------------------- |
| `tripId`        | `string` | **Required**. UUID of the trip.        |
| `destinationId` | `string` | **Required**. UUID of the destination. |

Returns weather forecast data for the destination during the trip's specified start and end dates for that destination. Requires `startDate` and `endDate` to be set for the destination within the trip.
