<h1 align="center">
  <br>
  Travel App Homework
  <br>
</h1>

<h4 align="center">A comprehensive web application for planning and managing trips, complete with expense tracking and weather forecasting.</h4>

<p align="center">
  <a href="#key-features">Key Features</a> •
  <a href="#how-to-run">How To Run</a> •
  <a href="#freestyle-task-1">Freestye Task #1</a> •
  <a href="#freestyle-task-2">Freestye Task #2</a> •
  <a href="#testing">Testing</a> •
  <a href="#api-reference">Full API Reference</a>
</p>

![screenshot](https://raw.githubusercontent.com/amitmerchant1990/electron-markdownify/master/app/img/markdownify.gif)

## Key Features

- **Trip Planning**: Create, manage and search trips with destinations, participants and date ranges
- **Destination Management**: Store and search destinations with descriptions, images and activities
- **Expense Tracking**: Track trip expenses by category with participant payment attribution
- **Weather Forecasting**: Get destination weather forecasts for planned travel dates

## How To Run

### Prerequisites

Before you begin, ensure you have the following installed:

- [Git](https://git-scm.com)
- [Docker](https://www.docker.com/products/docker-desktop/) (including Docker Compose)

### Run with docker

From your command line:

```bash
# Clone this repository (replace with the actual repository URL if different)
$ git clone <your-repository-url>

# Go into the repository
$ cd travel-app-homework

# Build and run the application using Docker Compose
$ docker-compose up --build
```

The application backend will be accessible at `http://localhost:3000` and the frontend (once developed) will likely be on another port (e.g., `http://localhost:5173` if using Vite default).

> **Note**
>
> The `WEATHER_API_KEY` environment variable in [`docker-compose.yml`](docker-compose.yml) is pre-configured with a valid key for testing purposes. This api-key is limited, you should replace this with your actual API key for real-world usage.

## Freestyle Task #1

The trip management system was extended with expense management functionality. This allows users to track expenses associated with their trips, including the ability to add, update, and delete expenses.

### Integration

A new schema ([expense.schema.ts](/backend/src/database/schema/expense.schema.ts)) was created for the expense management functionality. This schema defines the structure of the expense data:

```
- tripId: string (UUID, required, must be a trip)
- name: string (required)
- amount: number (integer, cents, required)
- category: string (Enum: 'transportation', 'accommodation', 'food', 'activities', 'other', required)
- date: string (YYYY-MM-DD, optional)
- paidById: string (UUID, optional, must be a participant in the trip)
```

A new repository ([expense.repository.ts](/backend/src/database/repository/expense.repository.ts)) was created for the expense management functionality. This repository handles all database operations related to expenses, including creating, updating, deleting, and retrieving expenses.
The repository is used in the expense controller ([expense.controller.ts](backend/src/controller/expense.controller.ts)) to handle incoming requests and interact with the database.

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

> **Note**
>
> A limited API key is provided in the `docker-compose.yml` file. To avoid exceeding the free tier limit, please do not select large date ranges for your trips.

### Integration

A new repository ([weather.repository.ts](/backend/src/database/repository/weather.repository.ts)) was created for the weather API integration to handle fetching the weather api with `(location, startDate, endDate)` parameters. The repository is used in the trip controller ([trip.controller.ts](backend/src/controller/trip.controller.ts)) to fetch the weather data. The trip controller therefore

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

## Testing

### Manual Testing

There is a [`Postman Collection`](/backend/docs/FWE-Travel-Homework.postman_collection.json) for better understanding of the API endpoints and their usage. You can import this collection into Postman to test the API manually.

### Automated Testing

This project utilizes a comprehensive suite of service-level (black-box) tests to verify the API's behavior and ensure it meets business requirements. These tests interact with the API endpoints externally, simulating real-world usage.

The tests are organized by feature area:

- **Trip Management:**
  - Core CRUD operations for trips ([`trip.api.spec.ts`](/backend/test/trip.api.spec.ts))
  - Managing trip participants ([`trip-participant.api.spec.ts`](/backend/test/trip-participant.api.spec.ts))
  - Managing expenses within trips ([`expense.api.spec.ts`](/backend/test/expense.api.spec.ts))
  - Associating destinations with trips ([`trip-to-destination.api.spec.ts`](/backend/test/trip-to-destination.api.spec.ts))
  - Weather forecast integration for destinations (using mocked API) ([`destination-weather.api.spec.ts`](/backend/test/destination-weather.api.spec.ts))
- **Destination Management:** Core CRUD operations for destinations ([`destination.api.spec.ts`](/backend/test/destination.api.spec.ts))
- **API Health:** Verifying the health check endpoint ([`health.api.spec.ts`](/backend/test/health.api.spec.ts))

### Test Coverage

We aim for high test coverage to maintain code quality and confidence in changes. Current coverage stands at:

- **Line Coverage:** `~94%`
- **Branch Coverage:** `~89%`

_(Coverage reports can be found in the `coverage/` directory after running the coverage command.)_

### Running Tests

**Prerequisites:**

- Node.js installed
- pnpm installed (`npm install -g pnpm`)

**Commands:**

```bash
# Install dependencies
$ pnpm --filter="./backend" install

# Run all tests
$ pnpm --filter="./backend" test

# Run tests with coverage
$ pnpm --filter="./backend" run test:coverage
```

## Architecture
The application consists of:

- **Frontend**: React application served with Nginx
- **Backend**: Node.js API server
- **Database**: PostgreSQL

## API Reference
You can explore and test the API using the Swagger UI at: http://localhost:3000/api-docs

To generate the [openapispec.yml](/backend/docs/openapispec.yml) file, run the following command:
```bash
pnpm --filter="./backend" run generate:api-docs
```
This will create or update the OpenAPI specification based on the source code annotations.

A [Postman Collection](/backend/docs/FWE-Travel-Homework.postman_collection.json) is also available for manual testing or importing into Postman.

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

## Download

You can [download](https://github.com/amitmerchant1990/electron-markdownify/releases/tag/v1.2.0) the latest installable version of Markdownify for Windows, macOS and Linux.

## Emailware

Markdownify is an [emailware](https://en.wiktionary.org/wiki/emailware). Meaning, if you liked using this app or it has helped you in any way, I'd like you send me an email at <bullredeyes@gmail.com> about anything you'd want to say about this software. I'd really appreciate it!

## Credits

This software uses the following open source packages:

- [Electron](http://electron.atom.io/)
- [Node.js](https://nodejs.org/)
- [Marked - a markdown parser](https://github.com/chjj/marked)
- [showdown](http://showdownjs.github.io/showdown/)
- [CodeMirror](http://codemirror.net/)
- Emojis are taken from [here](https://github.com/arvida/emoji-cheat-sheet.com)
- [highlight.js](https://highlightjs.org/)

## Related

[Try Web version of Markdownify](https://notepad.js.org/markdown-editor/)

## Support

<a href="https://buymeacoffee.com/amitmerchant" target="_blank"><img src="https://www.buymeacoffee.com/assets/img/custom_images/purple_img.png" alt="Buy Me A Coffee" style="height: 41px !important;width: 174px !important;box-shadow: 0px 3px 2px 0px rgba(190, 190, 190, 0.5) !important;-webkit-box-shadow: 0px 3px 2px 0px rgba(190, 190, 190, 0.5) !important;" ></a>

<p>Or</p>

<a href="https://www.patreon.com/amitmerchant">
	<img src="https://c5.patreon.com/external/logo/become_a_patron_button@2x.png" width="160">
</a>

## You may also like...

- [Pomolectron](https://github.com/amitmerchant1990/pomolectron) - A pomodoro app
- [Correo](https://github.com/amitmerchant1990/correo) - A menubar/taskbar Gmail App for Windows and macOS

## License

MIT

---

> [amitmerchant.com](https://www.amitmerchant.com) &nbsp;&middot;&nbsp;
> GitHub [@amitmerchant1990](https://github.com/amitmerchant1990) &nbsp;&middot;&nbsp;
> Twitter [@amit_merchant](https://twitter.com/amit_merchant)
