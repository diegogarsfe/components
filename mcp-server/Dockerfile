FROM node:20-slim AS builder

WORKDIR /app

COPY mcp-server/package.json mcp-server/package-lock.json* ./mcp-server/
WORKDIR /app/mcp-server
RUN npm install

COPY mcp-server/tsconfig.json ./
COPY mcp-server/src ./src
RUN npm run build

FROM node:20-slim

WORKDIR /app

COPY --from=builder /app/mcp-server/package.json /app/mcp-server/package-lock.json* ./mcp-server/
WORKDIR /app/mcp-server
RUN npm install --omit=dev

COPY --from=builder /app/mcp-server/dist ./dist

WORKDIR /app
COPY index.ts ./
COPY bia-accordion ./bia-accordion
COPY bia-add-image ./bia-add-image
COPY bia-alert ./bia-alert
COPY bia-breadcrumbs ./bia-breadcrumbs
COPY bia-button ./bia-button
COPY bia-chip ./bia-chip
COPY bia-date-picker ./bia-date-picker
COPY bia-dropdown ./bia-dropdown
COPY bia-icon ./bia-icon
COPY bia-image ./bia-image
COPY bia-loading ./bia-loading
COPY bia-modal ./bia-modal
COPY bia-snackbar ./bia-snackbar
COPY bia-tag ./bia-tag
COPY bia-text-field ./bia-text-field
COPY bia-textarea ./bia-textarea
COPY bia-time-picker ./bia-time-picker
COPY bia-visualizer ./bia-visualizer

ENV COMPONENTS_DIR=/app
ENV PORT=3000
ENV BASE_PATH=/components

WORKDIR /app/mcp-server
EXPOSE 3000

CMD ["node", "dist/index.js"]
