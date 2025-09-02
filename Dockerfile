FROM node:18 as build
WORKDIR /app
COPY fe/package*.json ./fe/
RUN cd fe && npm install
COPY fe ./fe
RUN cd fe && npm run build
COPY -- from=build /app/fe/build ./public

FROM node:18
WORKDIR npm install
COPY . .

EXPOSE 8080
CMD ["npm","start"]
