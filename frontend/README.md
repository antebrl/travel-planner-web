<h1 align="center">
  <br>
  Frontend
  <br>
</h1>

<h4 align="center">This is the frontend service for the Travel Planner application, built with React, TypeScript, Tailwind and Shadcn.</h4>

<p align="center">
  <a href="#run">Run without docker</a> •
  <a href="#features-and-routes">Features and Routes</a> •
  <a href="#project-structure">Project Structure</a> •
  <a href="#linting-and-formatting">Linting and Formatting</a> •
  <a href="#future-improvements">Future Improvements</a>
</p>

## Run
> **Note**: It is preferred to run the project using the [docker-compose](../docker-compose.yml) file, which will set up the database and run the application (frontend + backend) in a containerized environment.
>
> This section will cover running the application locally without Docker.

### Prerequisites
 
- Docker

**Get a API Key** <br>
If you want to test the [Freestyle Task #2](#freestyle-task-2) weather api integration, you need to provide an api-key in the [docker-compose.yml](/docker-compose.yml) as `WEATHER_API_KEY`.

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

### `/` - [Dashboard / Home-Page](./src/pages/dashboard.tsx)
- Overview of upcomming trips and popular destinations
- Statistics: Total trips, total destinations, amount of upcomming trips and average group size

### `/trips` - [Trips Overview](./src/pages/trips/index.tsx)
- Search for trips
- Filter trips by date range or specific destination

### `/trips/new` - [Create Trip](./src/pages/trips/new-trip.tsx)

### `/trips/:id` - [Trip Details](./src/pages/trips/trip-details.tsx)

#### [Weather Forecast](./src/pages/trips/components/weather-forecast-popup.tsx)

### `/trips/:id/edit` - [Edit Trip](./src/pages/trips/edit-trip.tsx)

### `/destinations` - [Destination Overview](./src/pages/destinations/index.tsx)
- Search for destinations

### `/destinations/new` - [Create Destination](./src/pages/destinations/new-destination.tsx)

### `/destinations/:id` - [Destination Details](./src/pages/destinations/destination-details.tsx)
- View details about a specific destination

### `/destinations/:id/edit` - [Edit Destination](./src/pages/destinations/edit-destination.tsx)


## Project Structure
The project is structured similar to the demo-project of this course. 
with graph:
```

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


