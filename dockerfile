#docker build -t nodewithdocker .
#docker run -p 9001:9001 nodewithdocker

# Base image
FROM node:18

# Set working directory
WORKDIR /

# Copy package.json and install dependencies
COPY package*.json ./
RUN npm install

# Copy application code
COPY . .

# Expose port
EXPOSE 9001

# Command to run the app
CMD ["npm", "start"]
