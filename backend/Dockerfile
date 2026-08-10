# Stage 1: Build TypeScript to JavaScript
FROM node:20-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

# Stage 2: Runtime Environment
FROM node:20-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install --omit=dev

# Copy compiled files from builder stage
COPY --from=builder /app/dist/src ./src
COPY --from=builder /app/dist/scripts ./scripts
COPY --from=builder /app/dist/seeds ./seeds

# Copy database migrations and the startup entrypoint script
COPY migrations ./migrations
COPY entrypoint.sh ./

# Set execute permissions
RUN chmod +x entrypoint.sh

EXPOSE 4000
ENTRYPOINT ["./entrypoint.sh"]
