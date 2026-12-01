# Use the official Node.js LTS image as base
FROM node:18-slim

# Install Playwright dependencies
RUN npx playwright install-deps

# Set the working directory inside the container
WORKDIR /app

# Copy package.json and package-lock.json (if exists)
COPY package*.json ./

# Install dependencies
RUN npm install --omit=dev

# Copy the entire project (excluding files in .dockerignore)
COPY . .

# Expose the port your app runs on
EXPOSE 3000

# Command to run the app
CMD ["node", "src/server.js"]