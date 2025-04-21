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

### Trips

#### GET /api/trips
- Get all trips
- Query parameters:
  - `search`: Search trips by name or date
  - `destinationId`: Filter trips by destination

#### GET /api/trips/:id
- Get a specific trip by ID

#### POST /api/trips
- Create a new trip
- Body:
  ```json
  {
    "name": "Summer Vacation",
    "description": "A wonderful summer trip",
    "startDate": "2024-07-01",
    "endDate": "2024-07-15",
    "imageUrl": "https://example.com/image.jpg"
  }
  ```

#### PUT /api/trips/:id
- Update an existing trip
- Body: Same as POST, all fields optional

#### DELETE /api/trips/:id
- Delete a trip

### Destinations

#### GET /api/destinations
- Get all destinations
- Query parameters:
  - `search`: Search destinations by name

#### GET /api/destinations/:id
- Get a specific destination by ID

#### POST /api/destinations
- Create a new destination
- Body:
  ```json
  {
    "name": "Paris",
    "description": "City of Love",
  }
  ```

#### PUT /api/destinations/:id
- Update an existing destination
- Body: Same as POST, all fields optional

#### DELETE /api/destinations/:id
- Delete a destination

### Trip-Destination Relations

#### POST /api/trips/:tripId/destinations/:destinationId
- Add a destination to a trip

#### DELETE /api/trips/:tripId/destinations/:destinationId
- Remove a destination from a trip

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