# backend/Dockerfile
FROM node:18-alpine

WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm install --production

# Copy application code
COPY . .  # Changed from COPY backend/ .

# Create data directory and set permissions
RUN mkdir -p data && chown -R node:node /app/data

# Switch to non-root user
USER node

# Expose the application port
EXPOSE 3000

# Start the application
CMD ["node", "server.js"]