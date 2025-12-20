# Production stage
FROM node:18-alpine
WORKDIR /app

# Copy package files
COPY backend/package*.json ./

# Install production dependencies
RUN npm install --production

# Copy application code
COPY backend/ .

# Create data directory and set permissions
RUN mkdir -p /app/data && \
    chown -R node:node /app/data

USER node

EXPOSE 5000
CMD ["node", "src/index.js"]