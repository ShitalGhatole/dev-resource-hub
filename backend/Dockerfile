FROM node:22-slim
# Install OpenSSL (required by prisma client binary engines)
RUN apt-get update -y && apt-get install -y openssl && rm -rf /var/lib/apt/lists/*

WORKDIR /app
# copy package files first to leverage Docker cache layers
COPY package*.json ./
# Install all dependencies
RUN npm install
# Copy the rest of your backend codebase
COPY . .
# Expose Fastify's default port
EXPOSE 5000
# Run development mode using tsx for seamless hot reloading
CMD ["npx", "tsx", "watch", "src/index.ts"]