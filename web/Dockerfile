FROM node:24-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
ARG VITE_BASE_PATH=/
ARG VITE_API_URL=/api
ARG VITE_DEMO_VOTING=false
ARG VITE_APP_ENV=staging
ARG VITE_RELEASE=local
ARG APP_REVISION=local
ARG VITE_SENTRY_DSN
ARG VITE_GOOGLE_ANALYTICS_ID
ARG VITE_OTEL_EXPORTER_OTLP_ENDPOINT
ARG VITE_OTEL_SERVICE_NAME=skip-the-trip-web
ENV VITE_BASE_PATH=$VITE_BASE_PATH
ENV VITE_API_URL=$VITE_API_URL
ENV VITE_DEMO_VOTING=$VITE_DEMO_VOTING
ENV VITE_APP_ENV=$VITE_APP_ENV
ENV VITE_RELEASE=$VITE_RELEASE
ENV VITE_SENTRY_DSN=$VITE_SENTRY_DSN
ENV VITE_GOOGLE_ANALYTICS_ID=$VITE_GOOGLE_ANALYTICS_ID
ENV VITE_OTEL_EXPORTER_OTLP_ENDPOINT=$VITE_OTEL_EXPORTER_OTLP_ENDPOINT
ENV VITE_OTEL_SERVICE_NAME=$VITE_OTEL_SERVICE_NAME
RUN npm run build
RUN printf '%s\n' "$APP_REVISION" | grep -Eq '^([0-9a-f]{40}|local)$' \
  && printf '{"revision":"%s"}\n' "$APP_REVISION" > dist/release.json

FROM nginx:1.27-alpine AS production
ARG APP_REVISION=local
ARG API_HOST=server
ARG VITE_BASE_PATH=/
LABEL org.opencontainers.image.revision=$APP_REVISION
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY nginx.preview-path.conf /etc/nginx/preview-path.conf
RUN sed -i "s/server server:3333 resolve;/server ${API_HOST}:3333 resolve;/" /etc/nginx/conf.d/default.conf \
  && if [ "$VITE_BASE_PATH" != /teste2_0/ ] || [ "$API_HOST" != skip-the-trip-v2-api ]; then \
     printf '%s\n' 'location = /teste2_0 { return 404; }' 'location /teste2_0/ { return 404; }' > /etc/nginx/preview-path.conf; \
  fi
COPY --from=builder /app/dist /usr/share/nginx/html
EXPOSE 80
HEALTHCHECK --interval=10s --timeout=3s --retries=5 \
  CMD wget -qO- http://127.0.0.1/health/live || exit 1
