FROM node:22-bookworm-slim

RUN apt-get update && apt-get install -y --no-install-recommends python3 python3-pip python3-venv \
  && rm -rf /var/lib/apt/lists/*

WORKDIR /app

COPY package.json package-lock.json* ./
RUN npm install

COPY marketlab/requirements.txt ./marketlab/requirements.txt
RUN pip3 install --no-cache-dir --break-system-packages -r marketlab/requirements.txt

COPY . .
RUN npm run build

ENV NODE_ENV=production
ENV STOXNEWS_DATA_DIR=/tmp/stoxnews-data
ENV MARKETLAB_PORT=8810

EXPOSE 3000
CMD ["node", "server/server.mjs"]
