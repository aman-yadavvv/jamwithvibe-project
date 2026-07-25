# Use Node.js LTS image as base
FROM node:18-alpine

# Set working directory
WORKDIR /app

# Copy package files from backend
COPY backend/package*.json ./backend/

# Install dependencies (only production)
RUN cd backend && npm ci --only=production

# Copy source directories (backend and frontend)
COPY backend/ ./backend/
COPY frontend/ ./frontend/

# Expose server port
EXPOSE 3000

# Set environment to production
ENV NODE_ENV=production

# Start application
CMD ["node", "backend/server.js"]
