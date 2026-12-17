FROM node:22-slim AS ui
WORKDIR /web
COPY package.json ./
RUN npm install --omit=dev --no-audit --no-fund
COPY app.jsx ai.jsx core.mjs models.json build.mjs logo.svg app.webmanifest sw.js style.css index.html ./
RUN node build.mjs
FROM python:3.12-slim
WORKDIR /app
RUN pip install --no-cache-dir fastapi==0.141.1 uvicorn==0.52.1 && useradd -u 10001 -m demo && mkdir /data && chown demo /data
ENV TOKRI_DB=/data/store.db
COPY --from=ui /web/public ./public
COPY --from=ui /web/catalog.json ./
COPY server.py models.json ./
COPY inference.py ./
COPY public/ ./public/
USER demo
EXPOSE 8000
CMD ["uvicorn","server:api","--host","0.0.0.0","--port","8000"]
