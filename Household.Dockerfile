FROM node:24-bookworm-slim AS build
WORKDIR /srv
ADD household-source.tar.gz ./
COPY twin.mjs pulse.jsx embeddings.mjs ./app/
COPY bundle-household.mjs ./build.mjs
RUN npm ci --no-audit --ignore-scripts && node build.mjs
FROM node:24-bookworm-slim
WORKDIR /srv
ENV NODE_ENV=production PORT=8080
COPY --from=build /srv/node_modules ./node_modules
COPY --from=build /srv/web ./web
COPY --from=build /srv/engine.mjs ./engine.mjs
COPY platform.mjs snapshot.mjs restore.mjs ./
USER node
EXPOSE 8080
CMD ["node","platform.mjs"]
