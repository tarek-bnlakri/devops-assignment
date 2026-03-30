FROM node:20-alpine 

LABEL maintainer="tarek_benlakri@gmail.com"
LABEL description="DevOps recruitment exercise"

WORKDIR /app

COPY package*.json ./

RUN npm install --omit=dev

COPY app.js .

USER node

EXPOSE 5000

HEALTHCHECK --interval=30s --timeout=5s --start-period=10s --retries=3 \
    CMD wget -qO- http://localhost:5000/health || exit 1

CMD ["node", "app.js"]

