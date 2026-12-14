# syntax=docker/dockerfile:1.7
FROM node:22.13.1-alpine3.21

RUN addgroup -g 10001 -S appgroup && \
    adduser -u 10001 -S appuser -G appgroup

WORKDIR /app
COPY --chown=appuser:appgroup package.json server.mjs ./

USER 10001:10001
ENV NODE_ENV=production \
    PORT=3000

EXPOSE 3000
CMD ["node", "server.mjs"]
