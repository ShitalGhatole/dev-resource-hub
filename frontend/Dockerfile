FROM node:22-slim

WORKDIR /app

#copy package files first to leverage docker cache layers
COPY package*.json ./

#install dependencies
RUN npm install

#copy the rest of the frontend codebase

COPY . .

#expose Nextjs default port
EXPOSE 3000

#run nextjs development server
CMD ["npm", "run", "dev"]