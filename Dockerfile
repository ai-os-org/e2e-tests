# The e2e container. The command and output paths come from compose.yaml on workspace main, not from here.
FROM mcr.microsoft.com/playwright:v1.65.1-noble
WORKDIR /e2e
COPY package.json package-lock.json ./
RUN npm ci
COPY playwright.config.ts tsconfig.json ./
COPY tests ./tests
CMD ["npx", "playwright", "test"]
