# WhatsApp API Backend

A NestJS-based backend API for managing WhatsApp messaging through WAHA (WhatsApp HTTP API). This application provides multi-tenant support, user authentication, and message management capabilities.

## 📋 Prerequisites

Before you begin, ensure you have the following installed on your system:

- **Docker Desktop** (v20.10 or higher) - [Download here](https://www.docker.com/products/docker-desktop)
- **Docker Compose** (v2.0 or higher) - Usually included with Docker Desktop
- **Node.js** (v20.x) - Only required for local development without Docker
- **npm** (v9.x or higher) - Comes with Node.js

### System Requirements
- **OS**: Windows, macOS, or Linux
- **RAM**: Minimum 4GB (8GB recommended)
- **Disk Space**: At least 2GB free space

---

## 🚀 Quick Start (5-10 minutes)

### Step 1: Clone and Navigate to the Project

```bash
cd api
```

### Step 2: Configure Environment Variables

Create a `.env` file in the `api` directory (or copy from `.env.example`):

```bash
# Optional: Copy the example file
cp .env.example .env
```

**Note**: The docker-compose.yml file has sensible defaults, so you can skip this step for development. However, for production, you should set secure values.

#### Required Environment Variables

| Variable | Description | Default Value | Required |
|----------|-------------|---------------|----------|
| `NODE_ENV` | Application environment | `development` | No |
| `PORT` | API server port | `4000` | No |
| `DATABASE_URL` | PostgreSQL connection string | Auto-configured in Docker | No |
| `JWT_ACCESS_SECRET` | Secret for access tokens | `changeme-accessbdvbbfdsbfsfdvbevsd` | Yes (Prod) |
| `JWT_REFRESH_SECRET` | Secret for refresh tokens | `changeme-refreshaccessbdvbbfdsbfsfdvbevsd` | Yes (Prod) |
| `JWT_ACCESS_TTL` | Access token expiry | `15m` | No |
| `JWT_REFRESH_TTL` | Refresh token expiry | `7d` | No |
| `WAHA_BASE_URL` | WAHA service URL | `http://waha:3000` | Yes |
| `WAHA_API_KEY` | WAHA API key | `wi8xAElZo1XVMPYZgiHuToK5oXFHHdPr` | Yes |
| `WEBHOOK_SECRET` | Secret for webhook validation | `changeme-webhook` | Yes (Prod) |
| `ALLOWED_ORIGINS` | CORS allowed origins | `http://localhost:5173,http://localhost:3000` | No |

**Database Variables** (optional, defaults provided):
- `DB_USER`: PostgreSQL username (default: `postgres`)
- `DB_PASSWORD`: PostgreSQL password (default: `postgres`)
- `DB_NAME`: Database name (default: `postgres`)

### Step 3: Start the Stack

Run the following command to bring up all services (PostgreSQL, WAHA, and API):

```bash
docker-compose up -d
```

This will:
1. Pull the required Docker images (PostgreSQL, WAHA)
2. Build the API Docker image
3. Start all three services
4. Create the database and run migrations
5. Seed the database with a demo tenant and admin user

**Wait for services to be ready** (~30-60 seconds). You can check the logs:

```bash
docker-compose logs -f
```

Press `Ctrl+C` to exit the logs view.

### Step 4: Verify the Stack is Running

Check that all services are healthy:

```bash
docker-compose ps
```

You should see three services running:
- `api-db-1` (PostgreSQL) - Port 5432
- `api-waha-1` (WAHA) - Port 3000
- `api-api-1` (NestJS API) - Port 4000

Test the API health endpoint:

```bash
curl http://localhost:4000/health
```

Expected response:
```json
{
  "status": "ok",
  "statusCode": 200,
  "timestamp": "2025-10-01T12:46:53.123Z",
  "uptime": 42.5
}
```

---

## 📱 Setting Up WhatsApp (WAHA QR Code Scanning)

### Step 1: Access WAHA Dashboard

Open your browser and navigate to:

```
http://localhost:3000
```

### Step 2: Create a WhatsApp Session

1. Click on **"Sessions"** in the WAHA dashboard
2. Click **"Add Session"** or **"Create New Session"**
3. Enter a session name (e.g., `default` or `demo-session`)
4. Click **"Start Session"**

### Step 3: Scan the QR Code

1. A QR code will appear on the screen
2. Open **WhatsApp** on your phone
3. Go to **Settings** → **Linked Devices** (or **WhatsApp Web**)
4. Tap **"Link a Device"**
5. Scan the QR code displayed in the WAHA dashboard

### Step 4: Verify Connection

Once scanned successfully:
- The WAHA dashboard will show the session as **"WORKING"** or **"CONNECTED"**
- You'll see your WhatsApp account information
- The session is now ready to send/receive messages

**Important Notes**:
- Keep the WAHA service running to maintain the WhatsApp connection
- The session data is persisted in a Docker volume (`waha_sessions`)
- If you restart the containers, you won't need to scan the QR code again

---

## 💬 Sending Your First Message

### Step 1: Get an Access Token

First, authenticate with the API using the seeded demo credentials:

**Default Credentials**:
- **Email**: `admin@demo.local`
- **Password**: `Admin!234`
- **Tenant ID**: Will be auto-generated (check logs or database)

#### Login Request

```bash
curl -X POST http://localhost:4000/auth/login \
  -H "Content-Type: application/json" \
  -H "x-tenant-id: <TENANT_ID>" \
  -d '{
    "email": "admin@demo.local",
    "password": "Admin!234"
  }'
```

**Finding Your Tenant ID**:

Option 1 - Check the database:
```bash
docker-compose exec db psql -U postgres -d postgres -c "SELECT id, name FROM tenants;"
```

Option 2 - Check the API logs:
```bash
docker-compose logs api | grep "tenant"
```

#### Response

```json
{
  "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

Copy the `accessToken` for the next step.

### Step 2: Send a WhatsApp Message

Use the access token to send a message:

```bash
curl -X POST http://localhost:4000/messages/send \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <YOUR_ACCESS_TOKEN>" \
  -H "x-tenant-id: <TENANT_ID>" \
  -d '{
    "sessionId": "default",
    "to": "1234567890@c.us",
    "text": "Hello from the API! 🚀"
  }'
```

**Parameters**:
- `sessionId`: The WAHA session name you created (e.g., `default`)
- `to`: WhatsApp ID in format `<phone_number>@c.us` (e.g., `919876543210@c.us` for India)
- `text`: Your message content

**Phone Number Format**:
- Include country code without `+` or `00`
- No spaces or special characters
- Append `@c.us` at the end
- Example: `919876543210@c.us` (India), `14155552671@c.us` (USA)

### Step 3: Verify Message Delivery

Check your WhatsApp to confirm the message was delivered!

You can also list all messages:

```bash
curl -X GET http://localhost:4000/messages \
  -H "Authorization: Bearer <YOUR_ACCESS_TOKEN>" \
  -H "x-tenant-id: <TENANT_ID>"
```

---

## 📚 API Documentation

Once the stack is running, access the interactive Swagger API documentation:

```
http://localhost:4000/api
```

This provides:
- Complete API endpoint documentation
- Interactive request/response testing
- Schema definitions
- Authentication examples

---

## 🛠️ Development Commands

### Docker Commands

```bash
# Start all services
docker-compose up -d

# Stop all services
docker-compose down

# View logs
docker-compose logs -f

# View logs for specific service
docker-compose logs -f api
docker-compose logs -f waha
docker-compose logs -f db

# Rebuild the API service
docker-compose up -d --build api

# Restart a specific service
docker-compose restart api

# Stop and remove all containers, networks, and volumes
docker-compose down -v
```

### Local Development (Without Docker)

If you prefer to run the API locally:

```bash
# Install dependencies
npm install --legacy-peer-deps

# Start PostgreSQL and WAHA with Docker
docker-compose up -d db waha

# Set environment variables (create .env file)
# Update DATABASE_URL to: postgresql://postgres:postgres@localhost:5432/postgres
# Update WAHA_BASE_URL to: http://localhost:3000

# Run in development mode
npm run start:dev

# Run in debug mode
npm run start:debug

# Build for production
npm run build

# Run production build
npm run start:prod
```

### Testing

```bash
# Run unit tests
npm run test

# Run tests in watch mode
npm run test:watch

# Run e2e tests
npm run test:e2e

# Generate test coverage
npm run test:cov
```

### Code Quality

```bash
# Lint code
npm run lint

# Format code
npm run format
```

---

## 🏗️ Architecture Overview

### Services

1. **PostgreSQL Database** (`db`)
   - Port: 5432
   - Stores tenants, users, messages, and sessions
   - Data persisted in `db_data` volume

2. **WAHA (WhatsApp HTTP API)** (`waha`)
   - Port: 3000
   - Manages WhatsApp connections and messaging
   - Session data persisted in `waha_sessions` volume

3. **NestJS API** (`api`)
   - Port: 4000
   - RESTful API with JWT authentication
   - Multi-tenant architecture
   - Role-based access control (RBAC)

### Key Features

- **Multi-Tenant Support**: Isolated data per tenant
- **JWT Authentication**: Access and refresh tokens
- **Role-Based Access Control**: TENANT_ADMIN, MANAGER, AGENT, AUDITOR
- **WhatsApp Integration**: Send/receive messages via WAHA
- **Webhook Support**: Receive incoming WhatsApp messages
- **Database Seeding**: Auto-creates demo tenant and admin user
- **Health Checks**: Monitor service status
- **API Documentation**: Auto-generated Swagger docs

---

## 🔒 Security Best Practices

For production deployments:

1. **Change all default secrets** in `.env`:
   - `JWT_ACCESS_SECRET`
   - `JWT_REFRESH_SECRET`
   - `WEBHOOK_SECRET`
   - `WAHA_API_KEY`
   - Database passwords

2. **Use strong passwords** for database and admin users

3. **Enable HTTPS** with a reverse proxy (nginx, Traefik)

4. **Restrict CORS origins** in `ALLOWED_ORIGINS`

5. **Use environment-specific configurations**

6. **Regularly update dependencies** and Docker images

7. **Enable rate limiting** (already configured with `@nestjs/throttler`)

8. **Monitor logs** for suspicious activity

---

## 🐛 Troubleshooting

### Services won't start

```bash
# Check if ports are already in use
netstat -ano | findstr "3000 4000 5432"

# Stop and remove all containers
docker-compose down -v

# Rebuild and start fresh
docker-compose up -d --build
```

### Cannot connect to database

```bash
# Check database logs
docker-compose logs db

# Verify database is healthy
docker-compose exec db pg_isready -U postgres
```

### WAHA QR code not appearing

```bash
# Check WAHA logs
docker-compose logs waha

# Restart WAHA service
docker-compose restart waha

# Access WAHA directly
curl http://localhost:3000/health
```

### API returns 401 Unauthorized

- Verify your access token is valid and not expired
- Check that you're including the `x-tenant-id` header
- Ensure the `Authorization: Bearer <token>` header is correct

### Message not sending

- Verify WAHA session is connected (check dashboard)
- Confirm phone number format: `<country_code><number>@c.us`
- Check WAHA logs for errors: `docker-compose logs waha`
- Ensure the session ID matches your WAHA session name

---

## 📞 Support

For issues or questions:
1. Check the logs: `docker-compose logs -f`
2. Review the API documentation: `http://localhost:4000/api`
3. Verify all environment variables are set correctly
4. Ensure Docker Desktop is running and has sufficient resources

---

## 📝 License

UNLICENSED - Private project

---

**Happy Messaging! 🚀📱**
