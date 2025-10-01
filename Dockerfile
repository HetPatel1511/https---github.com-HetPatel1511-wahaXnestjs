# Development stage
FROM node:20-alpine AS development
WORKDIR /app

# Install dependencies
COPY package*.json ./
RUN npm install --legacy-peer-deps

# Copy source
COPY . .

# Build and run in development
CMD ["npm", "run", "start:dev"]

# Production build stage
FROM node:20-alpine AS builder
WORKDIR /app

# Install dependencies
COPY package*.json ./
RUN npm install --legacy-peer-deps

# Copy and build
COPY . .
RUN npm run build

# Production runtime
FROM node:20-alpine AS production
WORKDIR /app

ENV NODE_ENV=production

# Install production dependencies only
COPY package*.json ./
RUN npm install --legacy-peer-deps

# Copy built app
COPY --from=builder /app/dist ./dist

# Expose port
EXPOSE 4000

# Start the application
# TypeORM will auto-sync in dev or use migrations in prod
CMD ["node", "dist/main.js"]


