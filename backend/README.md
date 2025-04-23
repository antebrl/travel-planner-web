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

1. Create a PostgreSQL database
2. Update the `DATABASE_URL` in your `.env` file
3. Run migrations:
   ```bash
   npm run db:migrate
   ```

### Running the Application

Development mode with hot reload:
```bash
npm run dev
```

Production mode:
```bash
npm run build
npm start
```

### Running Tests

```bash
# Run all tests
npm test

# Run tests with coverage
npm run test:coverage

# Run tests in watch mode
npm run test:watch
```

## API Documentation

Checkout the [API Reference](docs/API-REFERENCE.md) for detailed information on all available endpoints.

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

## Testing

The project includes both unit and integration tests:

- Integration tests use TestContainers to spin up a temporary PostgreSQL instance
- Repository tests cover all database operations
- Controller tests ensure proper request handling and response formatting

## Error Handling

The application includes comprehensive error handling:

- Input validation using Zod
- HTTP error responses with appropriate status codes
- Structured error messages for client feedback

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## License

This project is licensed under the ISC License.