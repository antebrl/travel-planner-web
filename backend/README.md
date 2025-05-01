# Travel Planner Backend

This is the backend service for the Travel Planner application, built with Node.js, TypeScript, Express, and PostgreSQL using Drizzle ORM.

## Features

- CRUD operations for trips and destinations
- Search functionality for trips by name or date
- Ability to add/remove destinations to/from trips
- View all trips containing a specific destination
- Comprehensive test coverage
- Input validation and error handling

## Getting Started

> **Note**: It is preferred to run the project using the [docker-compose](../docker-compose.yml) file, which will set up the database and run the application (frontend + backend) in a containerized environment.
>
> This guide will also cover running the application locally without Docker.

### Prerequisites

- Node.js (v18 or higher)
- PostgreSQL (v12 or higher)
- Docker (optional, for running tests)

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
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
   npm run db:migrate
   ```

### Running the Application

Development mode with hot reload:

```bash
pnpm run dev
```

Production mode:

```bash
pnpm run build
pnpm start
```

### Running Tests

```bash
# Run all tests
pnpm test

# Run tests with coverage
pnpm run test:coverage
```

## API Reference
You can explore and test the API using the Swagger UI at: http://localhost:3000/api-docs

To generate the [openapispec.yml](/docs/openapispec.yml) file, run the following command:
```bash
pnpm run generate:api-docs
```
This will create or update the OpenAPI specification based on the source code annotations.

A [Postman Collection](/docs/FWE-Travel-Homework.postman_collection.json) is also available for manual testing or importing into Postman.

### [Destinations](docs/API-REFERENCE.md#destinations)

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

### [Trips](docs/API-REFERENCE.md#trips)

Base URL for all trip-related endpoints

```
/api/trips
```

- `GET` - Get all trips (supported filters: `search`, `destinationId`, `startDate`, `endDate`)
- `POST` - Create a new trip
- `GET /:id` - Get a specific trip by ID (optional: `withRelations`)
- `PUT /:id` - Update a trip by ID
- `DELETE /:id` - Delete a trip by ID

#### [Trip Participants](docs/API-REFERENCE.md#trip-participants)

```
/api/trips/:tripId/participants
```

- `POST` - Add a participant to a trip
- `DELETE /:participantId` - Remove a participant from a trip

#### [Trip Destinations](docs/API-REFERENCE.md#trip-destinations)

```
/api/trips/:tripId/destinations
```

- `POST` - Add a destination to a trip (existing or new)
- `GET /:destinationId` - Get destination details within a trip
- `PUT /:destinationId` - Update dates for a destination in a trip
- `DELETE /:destinationId` - Remove a destination from a trip
- `GET /:destinationId/weather` - Get weather forecast for trip destination

#### [Trip Expenses](docs/API-REFERENCE.md#trip-expenses)

```
/api/trips/:tripId/expenses
```

- `GET` - List all expenses for a trip
- `POST` - Add an expense
- `GET /:expenseId` - Get a specific expense
- `PUT /:expenseId` - Update an expense
- `DELETE /:expenseId` - Delete an expense

## Project Structure

```
src/
├── app.ts                 # Express app setup
├── index.ts              # Application entry point
├── config/               # Configuration files
├── controller/           # Route controllers
├── database/
│   ├── repository/      # Database repositories
│   └── schema/          # Database schema definitions
├── middleware/           # Express middlewares
├── routes/              # Route definitions
├── utils/               # Utility functions
└── validation/          # Input validation schemas
```
