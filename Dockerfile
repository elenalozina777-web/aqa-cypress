FROM cypress/included:15.20.1

WORKDIR /usr/local/app

COPY . ./
RUN npm ci
EXPOSE 3000


CMD ["npm", "run", "cy:run:firefox"]
