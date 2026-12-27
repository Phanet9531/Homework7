FROM node:22-alpine

WORKDIR /app

# Install production dependencies only
COPY package.json package-lock.json ./
RUN npm ci --omit=dev && npm cache clean --force

# Copy backend source files with non-root ownership
COPY --chown=node:node app.js db.js server.js ./
COPY --chown=node:node routes ./routes
COPY --chown=node:node controlers ./controlers

# Run as non-root user (node = UID/GID 1000)
USER node

EXPOSE 3000

CMD ["node", "app.js"]
