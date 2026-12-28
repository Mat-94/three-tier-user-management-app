# Use an official Node.js image
FROM node:22-alpine

# Set the working directory inside the container
WORKDIR /app

# Copy package files first
COPY package*.json ./

# Install production dependencies
RUN npm ci --omit=dev

# Copy the backend application files
COPY . .

# Document the port used by the application
EXPOSE 3000

# Start the Node.js application
CMD ["node", "server.js"]
