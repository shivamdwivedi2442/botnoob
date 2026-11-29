FROM node:22-bookworm-slim

ENV PYTHONUNBUFFERED=1 \
    PIP_NO_CACHE_DIR=1 \
    NODE_ENV=production

RUN apt-get update && apt-get install -y --no-install-recommends \
      git \
      python3 \
      python3-pip \
      python3-dev \
      build-essential \
      libffi-dev \
      libssl-dev \
      zlib1g-dev \
      libjpeg-dev \
    && rm -rf /var/lib/apt/lists/*

WORKDIR /app
COPY services/shared/package*.json ./services/shared/
RUN cd services/shared && npm install
COPY services/shared ./services/shared

COPY services/bots/package*.json ./services/bots/
WORKDIR /app/services/bots
RUN npm install --omit=dev \
    && npm install --omit=dev --no-save \
      node-telegram-bot-api telegraf grammy discord.js axios dotenv node-cron uuid qrcode

RUN pip3 install --break-system-packages --no-cache-dir \
      pyTelegramBotAPI python-telegram-bot aiogram pyrogram telethon \
      discord.py python-dotenv requests aiohttp aiosqlite qrcode pillow

COPY services/bots .
EXPOSE 4002
CMD ["node", "src/index.js"]
