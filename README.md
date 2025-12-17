# Graph API Gateway

A TypeScript-based API gateway service that provides authentication and access to Microsoft Graph API, with microservice proxying capabilities.

## Features

- 🔐 **Microsoft Azure AD Authentication** - Secure authentication using MSAL (Microsoft Authentication Library)
- 📧 **Microsoft Graph API Integration** - Access to user profile, mail, and OneDrive files
- 🔑 **JWT-based Authentication** - Token-based authentication for protected endpoints
- 🔄 **Microservice Proxy** - Proxy requests to payment microservice
- 🗄️ **PostgreSQL Database** - User management with Prisma ORM
- 📊 **Dashboard** - User dashboard interface
- 🏥 **Health Check** - Application health monitoring endpoint

## Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js 5.x
- **Language**: TypeScript
- **Database**: PostgreSQL
- **ORM**: Prisma
- **Authentication**: 
  - Microsoft MSAL (@azure/msal-node)
  - JWT (jsonwebtoken)
- **API Client**: @microsoft/microsoft-graph-client
- **Proxy**: http-proxy-middleware

## Prerequisites

- Node.js 20+ 
- PostgreSQL database
- Azure AD App Registration with appropriate permissions

## Installation

1. Clone the repository
```bash
git clone <repository-url>
cd graph
```

2. Install dependencies
```bash
npm install
```

3. Set up environment variables
Create a `.env` file in the root directory with the following variables:

```env
# Server
PORT=3000

# Database
DATABASE_URL="postgresql://user:password@localhost:5432/graph_db?schema=public"

# JWT
JWT_SECRET=your-secret-key-here

# Azure AD / MSAL Configuration
AZURE_CLIENT_ID=your-azure-client-id
AZURE_CLIENT_SECRET=your-azure-client-secret
AZURE_TENANT_ID=your-azure-tenant-id
AZURE_REDIRECT_URI=http://localhost:3000/auth/redirect

# Payment Microservice (optional)
PAYMENT_MICROSERVICE_URL=http://localhost:4000
```

4. Set up the database
```bash
# Generate Prisma client
npm run prisma:generate

# Push schema to database
npm run prisma:push

# Or run migrations
npm run prisma:migrate
```

## Running the Project

### Development Mode
```bash
npm run dev
```

The server will start on `http://localhost:3000` (or the PORT specified in your `.env` file).

### Production Mode
```bash
# Build the project
npm run build

# Start the server
npm start
```

## Available Scripts

- `npm run dev` - Start development server with hot reload
- `npm run build` - Build TypeScript to JavaScript
- `npm start` - Start production server
- `npm run prisma:generate` - Generate Prisma client
- `npm run prisma:migrate` - Run database migrations
- `npm run prisma:push` - Push schema changes to database
- `npm run prisma:studio` - Open Prisma Studio (database GUI)
- `npm run db:setup` - Generate Prisma client and push schema

## Project Structure

```
src/
├── app.ts                 # Express app configuration
├── index.ts               # Application entry point
├── config/                # Configuration files
│   ├── database.ts        # Prisma client
│   ├── jwt.ts             # JWT configuration
│   └── msal.ts            # MSAL configuration
├── constants/             # Application constants
├── controllers/           # Route controllers
│   ├── authController.ts
│   └── testController.ts
├── interfaces/            # TypeScript interfaces
├── middleware/            # Express middleware
│   └── authMiddleware.ts  # JWT authentication middleware
├── proxy/                 # Microservice proxies
│   └── microservicePaymentProxy.ts
├── repositories/          # Data access layer
│   └── userRepository.ts
├── routes/                # API routes
│   ├── authRoutes.ts
│   ├── testRoutes.ts
│   └── index.ts
├── services/              # Business logic
│   ├── authService.ts
│   └── graphService.ts
└── types/                 # TypeScript type definitions
```

## API Endpoints

### Public Endpoints

- `GET /health` - Health check endpoint
- `GET /login` - Initiate Microsoft Azure AD login
- `GET /auth/redirect` - OAuth redirect handler

### Protected Endpoints

- `GET /` - Dashboard
- `GET /test` - Test protected endpoint
- `POST /paymentMicroservice/*` - Proxy requests to payment microservice

### Microsoft Graph API Access

The service provides access to Microsoft Graph API resources:
- User profile (`/me`)
- Mail messages (`/me/messages`)
- OneDrive files (`/me/drive/root/children`)

## Authentication Flow

1. User visits `/login` endpoint
2. Redirected to Microsoft Azure AD login page
3. After authentication, redirected to `/auth/redirect`
4. Service exchanges authorization code for access token
5. JWT token is issued and stored in HTTP-only cookie
6. Subsequent requests use JWT for authentication

## Database Schema

The application uses a `User` model with the following fields:
- `id` - UUID primary key
- `sub` - Microsoft unique identifier (oid)
- `tenantId` - Microsoft tenant ID
- `email` - User email (unique)
- `displayName` - User display name
- `accessToken` - Microsoft Graph API access token
- `refreshToken` - Token refresh token
- `tokenExpiry` - Token expiration timestamp
- `roles` - User roles array
- `createdAt` - Account creation timestamp
- `updatedAt` - Last update timestamp
- `lastLoginAt` - Last login timestamp

## Configuration

### Azure AD Setup

1. Register an application in Azure Portal
2. Configure redirect URI: `http://localhost:3000/auth/redirect`
3. Grant API permissions:
   - `User.Read.All`
   - `Mail.Read`
   - `Files.Read.All`
4. Create a client secret
5. Update `.env` with your Azure AD credentials

### Payment Microservice Proxy

Configure the payment microservice URL in `.env`:
```env
PAYMENT_MICROSERVICE_URL=http://localhost:4000
```

Requests to `/paymentMicroservice/*` will be proxied to the configured payment service.

## License

ISC
