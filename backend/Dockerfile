# Stage 1: Build the application
FROM node:20-alpine AS builder

WORKDIR /app

# Copy package.json and install dependencies
COPY package*.json ./
RUN npm install

# Copy the rest of the application code
COPY . .

# Build the TypeScript code
RUN npm run build

# Stage 2: Create the production image
FROM node:20-alpine

# Install curl for healthcheck
RUN apk add --no-cache curl

WORKDIR /app

# Copy built artifacts and production dependencies from the builder stage
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/node_modules ./node_modules
COPY package*.json ./
# migration files
COPY --from=builder /app/src/config /app/src/config 
COPY --from=builder /app/drizzle /app/drizzle

# Expose the application port (default 3000)
EXPOSE 3000

# Command to run the application
CMD npm run db:migrate && node dist/src/index.js
