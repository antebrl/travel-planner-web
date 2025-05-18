# Stage 1: Build the React application
FROM node:20.15.0 AS build

WORKDIR /app

ARG VITE_BASE_PATH

# Copy package.json and yarn.lock files
COPY package.json package-lock.json* ./

# Install dependencies
RUN npm ci

# Copy the rest of the frontend code
COPY . .

ENV VITE_BASE_PATH=$VITE_BASE_PATH

# Build the application
RUN npm run build

# Stage 2: Serve the app with Nginx
FROM nginx:1.25-alpine

# Copy the built app from the build stage
COPY --from=build /app/dist /usr/share/nginx/html

# Copy the custom nginx config
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Expose port 80
EXPOSE 80

# Start Nginx server
CMD ["nginx", "-g", "daemon off;"] 