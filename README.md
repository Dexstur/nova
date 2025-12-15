# Novacrust Wallet API

A simple, lightweight digital wallet system built with NestJS that provides wallet management, external funding, peer-to-peer transfers, and comprehensive transaction tracking.

## Assumptions

- Considered as a microservice or third-party so no user or authentication is used/implemented
- Funding happens externally to put money within the system, but money cannot leave the system and can only be moved from one wallet to another
- As an added touch I added a fee for all p2p transactions borne completely by the sender with a fixed amount for simplicity

## Features

- **Wallet Management** - Create wallets with auto-generated sequential addresses
- **External Funding** - Add money to wallets from external sources
- **P2P Transfers** - Transfer funds between wallets with automatic $3 fee deduction
- **Transaction History** - Query transactions with filtering and pagination
- **Audit Logging** - Complete balance change tracking for compliance
- **API Documentation** - Auto-generated Swagger/OpenAPI documentation

## Tech Stack

- **Framework:** NestJS (TypeScript)
- **Database:** SQLite with Prisma ORM
- **Validation:** class-validator & class-transformer
- **Documentation:** Swagger/OpenAPI

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- Yarn or npm package manager

### Installation

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd nova
   ```

2. **Install dependencies**

   ```bash
   yarn install
   # or
   npm install
   ```

3. **Create environment file**

   Copy the `env_example` file to `.env`:

   ```bash
   cp env_example .env
   ```

   The `.env` file should contain:

   ```
   PORT="3232"
   DATABASE_URL="file:./db.sqlite"
   ```

4. **Generate Prisma Client and run migrations**

   ```bash
   yarn db:generate
   yarn db:migrate dev --name init
   ```

5. **Start the development server**
   ```bash
   yarn start:dev
   ```

The API will be running at `http://localhost:3232`

## API Documentation

Once the server is running, access the interactive Swagger documentation at:

```
http://localhost:3232/swagger
```

## API Endpoints

### Wallet Endpoints

- `POST /api/wallet` - Create a new wallet
- `GET /api/wallet` - List all wallets
- `GET /api/wallet/:address` - Get wallet by address

### Transaction Endpoints

- `POST /api/transaction/fund` - Fund a wallet externally
- `POST /api/transaction/transfer` - Transfer between wallets (includes $3 fee)
- `GET /api/transaction/history/:address` - Get transaction history with filters
- `GET /api/transaction/logs/:address` - Get balance change logs

## Postman Collection

Import the `novacrust-wallet.postman_collection.json` file into Postman to test all endpoints with pre-configured examples.

## Database

The project uses SQLite for simplicity. The database file (`db.sqlite`) is created automatically in the `root directory` on first migration.

### Reset Database

```bash
yarn db:migrate reset
```

## Available Scripts

- `yarn start:dev` - Start development server with hot reload
- `yarn start:prod` - Start production server
- `yarn build` - Build the project
- `yarn db:generate` - Generate Prisma Client
- `yarn db:migrate dev` - Run database migrations
- `yarn lint` - Run ESLint
- `yarn format` - Format code with Prettier
- `yarn test` - Run unit tests
- `yarn test:e2e` - Run end-to-end tests

## Project Structure

```
src/
├── infrastructure/     # Database service & configuration
├── repository/         # Data access layer (Prisma queries)
├── wallet/            # Wallet module
├── transaction/       # Transaction module
├── dto/               # Data transfer objects
├── swagger/           # API documentation entities
├── types/             # Enums and type definitions
└── utils/             # Helper utilities
```

## Key Concepts

### Wallet Addresses

Wallets are assigned sequential addresses starting from `1100001000`. Addresses are auto-generated based on the last created wallet.

### Amount Storage

All monetary amounts are stored as **cents** (multiplied by 100) using BigInt for precision, then converted to decimal format in API responses.

### Transaction Types

- **CREDIT** - Money added to wallet (funding, receiving transfers)
- **DEBIT** - Money removed from wallet (transfers)
- **FEE** - Service charge ($3 per transfer)

### Transaction Status

- **PENDING** - Transaction created but not yet processed
- **SUCCESS** - Transaction completed successfully
- **FAILED** - Transaction failed (e.g., insufficient balance)

## License

UNLICENSED

# unit tests

$ yarn run test

# e2e tests

$ yarn run test:e2e

# test coverage

$ yarn run test:cov

```

## Support

Nest is an MIT-licensed open source project. It can grow thanks to the sponsors and support by the amazing backers. If you'd like to join them, please [read more here](https://docs.nestjs.com/support).

## Stay in touch

- Author - [Kamil Myśliwiec](https://kamilmysliwiec.com)
- Website - [https://nestjs.com](https://nestjs.com/)
- Twitter - [@nestframework](https://twitter.com/nestframework)

## License

Nest is [MIT licensed](LICENSE).
```
