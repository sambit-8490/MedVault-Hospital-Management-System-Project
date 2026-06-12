FROM node:20-alpine
 
# Set working directory
WORKDIR /app
 
# Install dependencies
COPY package*.json ./
RUN npm install
 
# Copy project files
COPY . .
 
EXPOSE 4000
 
# Start the backend
CMD ["node", "app.js"]
 
