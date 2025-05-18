<h1 align="center">
  <br>
  Travel Planner
  <br>
</h1>

<h4 align="center">A comprehensive web application for planning and managing trips, complete with expense tracking and weather forecasting.</h4>

<p align="center">
  <a href="#key-features">Key Features</a> •
  <a href="#how-to-run">How To Run</a> •
  <a href="#architecture">Architecture</a> •
  <a href="#backend">Backend</a> •
  <a href="#frontend">Frontend</a> •
</p>

<p align="center">
  <img src="./assets/app-preview.png" width="600" alt="App Preview">
</p>

## Key Features

- **Trip Planning**: Create, manage and search trips with destinations, participants and date ranges
- **Destination Management**: Store and search destinations with descriptions, images and activities
- **Expense Tracking**: Track trip expenses by category with participant payment attribution (only backend)
- **Weather Forecasting**: Get destination weather forecasts for planned travel dates

## How To Run

### Prerequisites

Before you begin, ensure you have the following installed:

- [Git](https://git-scm.com)
- [Docker](https://www.docker.com/products/docker-desktop/) (including Docker Compose)

**Get a API Key** <br>
If you want to test the [Freestyle Task #2](./backend/README.md#freestyle-task-2) weather api integration, you need to provide an api-key in the [docker-compose.yml](./docker-compose.yml) as `WEATHER_API_KEY`.

Please sign up for a free api-key at [VisualCrossing API Sign-Up](https://www.visualcrossing.com/sign-up/). You can copy your api-key if you are signed in at [VisualCrossing API account page](https://www.visualcrossing.com/account/).

> **Note**
>
> The free api-key will be limited. To avoid being rate-limited, please do not select large date ranges for your destinations in trips.


### Run with docker

Clone the repository and run the application using Docker Compose:

```bash
# Build and run the application using Docker Compose
docker-compose up --build
```

## Architecture
The application consists of:

- **Frontend**: React application served with Nginx
- **Backend**: Node.js API server
- **Database**: PostgreSQL

The backend defines a OpenAPI specification for the API through annotations in the source code. I wrote a [script](./backend/docs/generate-docs.ts) to generate a [openapispec.yml](./openapispec.yml):
```bash
pnpm --filter="./backend" run generate:api-docs
```

The frontend uses the OpenAPI specification to generate TypeScript types for the API responses and requests. This can be done with the following command:
```bash
pnpm --filter="./frontend" run generate:api
```

You can also directly use the OpenAPI spec in the Swagger UI at http://localhost:3000/api-docs to explore and test the API.

## Backend
For explicit documentation of the backend, please refer to the [backend README](./backend/README.md).

Once deployed, you can access the backend at:
- backend: http://localhost:3000/api
- backend swagger: http://localhost:3000/api-docs

## Frontend
For explicit documentation of the frontend, please refer to the [frontend README](./frontend/README.md).

Access the frontend at: http://localhost/
