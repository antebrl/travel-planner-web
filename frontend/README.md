<h1 align="center">
  <br>
  Frontend
  <br>
</h1>

<h4 align="center">This is the frontend service for the Travel Planner application, built with TypeScript, React, Vite, Tailwind and Shadcn.</h4>

<p align="center">
  <a href="#run-without-docker-compose">Run without docker-compose</a> •
  <a href="#features-and-routes">Features and Routes</a> •
  <a href="#project-structure">Project Structure</a> •
  <a href="#linting-and-formatting">Linting and Formatting</a> •
  <a href="#future-improvements">Future Improvements</a>
</p>

## Run without docker-compose
> **Note**
>
> It is preferred to run the project using the [docker-compose](../docker-compose.yml) file, which will set up the database and run the application (frontend + backend) in a containerized environment.
>
> This section will cover running the application locally without Docker.

### Prerequisites
 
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

### Database and Backend Setup

1. Run the PostgreSQL database and backend containers using the [docker-compose.yml](../docker-compose.yml) file or using the guide in the [backend README](../backend/README.md).

### Running the Frontend

Development mode with hot reload:

```bash
pnpm run dev
```

Production mode:

```bash
pnpm run build
pnpm start
```

## Features and Routes

**Universal Features**:
- React Query implementation for managing loading states, error handling, and automatic data refetching
- Toast notifications for user-friendly error feedback
- Theme support with light and dark mode options
- Responsive grid layout

### `/` - [Dashboard / Home-Page](./src/pages/dashboard.tsx)
- Overview of upcoming trips and popular destinations
- Statistics: Total trips, total destinations, amount of upcoming trips and average group size
- Quick access buttons for creating new trips and destinations

---
### `/trips` - [Trips Overview](./src/pages/trips/index.tsx)
- Search for trips by name
- Filter trips by date range or specific destination

---
### `/trips/new` - [Create Trip](./src/pages/trips/new-trip.tsx)
- Form with comprehensive validation using Zod
- Required fields:
  - Trip name
- Optional fields:
  - Description
  - Image URL
  - Participants
  - Start date
  - End date
  - budget
- Date validation ensuring end date is after start date and URL validation for image links

> **Note**
>
> Only use URLS of pictures, that have **CORS** headers set.
> You can use these for testing:
> - `https://media.istockphoto.com/id/1185953092/de/foto/die-hauptattraktion-von-paris-und-ganz-europa-ist-der-eiffelturm-in-den-strahlen-der.jpg?s=612x612&w=0&k=20&c=9hyCc5bhPY7LdMHMfKVOwOgZP7gSarYfgv2YQiSnoyc=`
> - `https://media.istockphoto.com/id/1408092216/de/foto/altes-fachwerkrathaus-von-bensheim-an-der-bergstra%C3%9Fe-in-s%C3%BCdhessen.jpg?s=612x612&w=0&k=20&c=azrEj-6i6qZR4BNrGRbgjUCvrDkEkp8moaKgK_rGn8o=`

---
### `/trips/:id` - [Trip Details](./src/pages/trips/trip-details.tsx)
- Detailed trip information display
  - Destinations list (Add and delete destinations from trip)
  - Participant management
  - Budget overview (expenses feature not implemented as not required)
  - Edit and delete functionality

#### [Weather Forecast](./src/pages/trips/components/weather-forecast-popup.tsx)
Weather forecast feature for the destination's date range, displaying predicted weather conditions during the visit period.

To test this, refer to [Get API-Key section](../README.md#prerequisites) in the main README file. You need to provide an API key in the [docker-compose.yml](../docker-compose.yml) as `WEATHER_API_KEY`.

> **Note**
>
> To avoid being rate-limited, please do not select large date ranges for your destinations in trips.
>
> **Important**: Also make sure the name of the destination is matching a real location e.g. a city like "Paris" or "Berlin". The name of the destination is used to fetch the weather data for simplicity.

---
### `/trips/:id/edit` - [Edit Trip](./src/pages/trips/edit-trip.tsx)
- Pre-populated form with existing trip data
- Same validation as new trip form

---
### `/destinations` - [Destination Overview](./src/pages/destinations/index.tsx)
- Search for destinations by name
- Destination cards with images and metadata

---
### `/destinations/new` - [Create Destination](./src/pages/destinations/new-destination.tsx)
- Form with validation
- Required fields:
  - Name
- Optional fields:
  - Description
  - Image URLs
  - Activities (with name and address)
---
### `/destinations/:id` - [Destination Details](./src/pages/destinations/destination-details.tsx)
- View details about a specific destination
  - Associated trips list
  - photo gallery
  - Activities list
  - Edit and delete functionality

---
### `/destinations/:id/edit` - [Edit Destination](./src/pages/destinations/edit-destination.tsx)
- Pre-populated form with existing data
- Same validation as new destination form

---
### `/not-found` - [Not Found](./src/pages/not-found.tsx)
- Custom 404 page
- Navigation back to dashboard

## Project Structure
The project is structured similar to the demo-project of this course. 
```
src/
├── adapter/api/       # API client and custom react-query hooks
│   └── __generated/   # Generated API client
├── components/        # Reusable UI components
│   └── ui/            # Shadcn UI components
├── hooks/             # Custom React hooks
├── layout/            # Layout components
├── lib/               # Utility functions
├── pages/             # Page components
│   ├── trips/         # Trip-related pages
│   │   └─ components/ # Trip-specific components
│   └── destinations/  # Destination-related pages
│       └─ components/ # Destination-specific components
├── providers/         # Context providers
├── types/             # Types often used
└── validations/       # Zod validation schemas
```

## Linting and Formatting
This project uses ESLint and Prettier for code linting and formatting. To ensure consistent code quality, run the following commands:

```bash
# Lint the code
pnpm run lint

# Format the code
pnpm run format:fix
```

## Future Improvements
There is room for improvement. But all of these tasks are not required by the task description. They are just ideas for future improvements.
- Frontend tests
- Implement [Expense Feature](../backend/README.md#freestyle-task-1) (Freestyle Task #1). Hooks for the api calls are already implemented, but the UI is not implemented, as it was not required by the task description (someone asked in the discord) and it would be much extra work.
- Sorting trips and destinations. Let the user select a sorting option (e.g. by date or name) and sort the trips and destinations accordingly.
- Let the user upload images. Would require the integration of a file upload service (e.g. AWS S3).
