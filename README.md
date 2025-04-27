<h1 align="center">
  <br>
  Markdownify
  <br>
</h1>

<h4 align="center">A minimal Markdown Editor desktop app built on top of.</h4>

<p align="center">
  <a href="https://badge.fury.io/js/electron-markdownify">
    <img src="https://badge.fury.io/js/electron-markdownify.svg"
         alt="Gitter">
  </a>
  <a href="https://gitter.im/amitmerchant1990/electron-markdownify"><img src="https://badges.gitter.im/amitmerchant1990/electron-markdownify.svg"></a>
  <a href="https://saythanks.io/to/bullredeyes@gmail.com">
      <img src="https://img.shields.io/badge/SayThanks.io-%E2%98%BC-1EAEDB.svg">
  </a>
  <a href="https://www.paypal.me/AmitMerchant">
    <img src="https://img.shields.io/badge/$-donate-ff69b4.svg?maxAge=2592000&amp;style=flat">
  </a>
</p>

<p align="center">
  <a href="#key-features">Key Features</a> •
  <a href="#how-to-use">How To Use</a> •
  <a href="#download">Download</a> •
  <a href="#credits">Credits</a> •
  <a href="#freestyle-task-1">Freestye Task #1</a> •
  <a href="#freestyle-task-2">Freestye Task #2</a> •
  <a href="#api-reference">API Reference</a> •
  <a href="#testing">Testing</a>
</p>

![screenshot](https://raw.githubusercontent.com/amitmerchant1990/electron-markdownify/master/app/img/markdownify.gif)

## Key Features

- LivePreview - Make changes, See changes
  - Instantly see what your Markdown documents look like in HTML as you create them.
- Sync Scrolling
  - While you type, LivePreview will automatically scroll to the current location you're editing.
- GitHub Flavored Markdown
- Syntax highlighting
- [KaTeX](https://khan.github.io/KaTeX/) Support
- Dark/Light mode
- Toolbar for basic Markdown formatting
- Supports multiple cursors
- Save the Markdown preview as PDF
- Emoji support in preview :tada:
- App will keep alive in tray for quick usage
- Full screen mode
  - Write distraction free.
- Cross platform
  - Windows, macOS and Linux ready.

### Freestye Task #1

### Freestye Task #2

## Prerequisites

Before you begin, ensure you have the following installed:

- [Git](https://git-scm.com)
- [Docker](https://www.docker.com/products/docker-desktop/) (including Docker Compose)

## How To Use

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

## Testing

### Manual Testing
There is a [`Postman Collection`](/backend/docs/FWE-Travel-Homework.postman_collection.json) for better understanding of the API endpoints and their usage. You can import this collection into Postman to test the API manually.

### Automated Testing
This project utilizes a comprehensive suite of service-level (black-box) tests to verify the API's behavior and ensure it meets business requirements. These tests interact with the API endpoints externally, simulating real-world usage.

The tests are organized by feature area:

* **Trip Management:**
    * Core CRUD operations for trips ([`trip.api.spec.ts`](/backend/test/trip.api.spec.ts))
    * Managing trip participants ([`trip-participant.api.spec.ts`](/backend/test/trip-participant.api.spec.ts))
    * Managing expenses within trips ([`expense.api.spec.ts`](/backend/test/expense.api.spec.ts))
    * Associating destinations with trips ([`trip-to-destination.api.spec.ts`](/backend/test/trip-to-destination.api.spec.ts))
    * Weather forecast integration for destinations (using mocked API) ([`destination-weather.api.spec.ts`](/backend/test/destination-weather.api.spec.ts))
* **Destination Management:** Core CRUD operations for destinations ([`destination.api.spec.ts`](/backend/test/destination.api.spec.ts))
* **API Health:** Verifying the health check endpoint ([`health.api.spec.ts`](/backend/test/health.api.spec.ts))

### Test Coverage

We aim for high test coverage to maintain code quality and confidence in changes. Current coverage stands at:

* **Line Coverage:** `94.89%`
* **Branch Coverage:** `89.79%`

*(Coverage reports can be found in the `coverage/` directory after running the coverage command.)*

### Running Tests

**Prerequisites:**
* Node.js installed
* pnpm installed (`npm install -g pnpm`)

**Commands:**
```bash
# Install dependencies
$ pnpm --filter="./backend" install

# Run all tests
$ pnpm --filter="./backend" test

# Run tests with coverage
$ pnpm --filter="./backend" test:coverage
```

## API Reference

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
