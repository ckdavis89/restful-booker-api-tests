# Restful Booker API Tests

[![API Tests](https://github.com/ckdavis89/restful-booker-api-tests/actions/workflows/tests.yml/badge.svg)](https://github.com/ckdavis89/restful-booker-api-tests/actions/workflows/tests.yml)

An API test suite for the [Restful Booker API](https://restful-booker.herokuapp.com) built with [Playwright](https://playwright.dev/) and TypeScript. Covers the full booking lifecycle — authentication, CRUD operations, schema validation, and error handling.

---

## Tech Stack

- [Playwright](https://playwright.dev/) — API request handling and test runner
- [TypeScript](https://www.typescriptlang.org/) — type safety across tests and utilities
- [Zod](https://zod.dev/) — response schema validation
- [GitHub Actions](https://github.com/features/actions) — CI pipeline

---

## Project Structure

```
restful-booker-api-tests/
├── .github/
│   └── workflows/
│       └── tests.yml          # CI pipeline
├── fixtures/
│   └── baseFixtures.ts        # auth token + booking lifecycle fixtures
├── tests/
│   ├── ping.spec.ts           # health check
│   ├── auth.spec.ts           # authentication
│   └── booking.spec.ts        # booking CRUD + error cases
├── utils/
│   ├── bookingData.ts         # booking type definitions + data factory
│   └── schemas.ts             # Zod schemas for response validation
└── playwright.config.ts       # base URL, headers, reporter config
```

---

## Test Coverage

| Area | Tests |
|---|---|
| Health | GET /ping |
| Auth | Valid credentials, invalid password, invalid username |
| Booking - Read | GET all, GET by ID, 404 for missing ID, filter by name |
| Booking - Create | Full payload, minimum required fields |
| Booking - Update | PUT (full update), PATCH (partial update), 403 without auth |
| Booking - Delete | DELETE and verify gone, 403 without auth |

Schema validation is applied to all successful responses using [Zod](https://zod.dev/), asserting the shape and types of the response body in addition to the HTTP status code.

---

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) v18 or higher
- npm

### Installation

```bash
git clone https://github.com/ckdavis89/restful-booker-api-tests.git
cd restful-booker-api-tests
npm install
```

### Running the Tests

Run the full suite:

```bash
npm test
```

Run a specific file:

```bash
npx playwright test tests/booking.spec.ts
```

View the HTML report after a run:

```bash
npm run test:report
```

---

## CI

Tests run automatically on every push and pull request to `main` via GitHub Actions. The HTML report is uploaded as an artifact on every run and can be downloaded from the Actions tab.

---

## About the API

[Restful Booker](https://restful-booker.herokuapp.com/apidoc/index.html) is a practice REST API purpose-built for testing. It supports a full booking management workflow including authentication, CRUD operations, and filtering.
