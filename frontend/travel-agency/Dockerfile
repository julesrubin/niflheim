# The classic builder used by Cloud Build (gcr.io/cloud-builders/docker) does not
# set BUILDPLATFORM, so default to its native platform. This default also wins
# over BuildKit's automatic value: `just image` passes the local platform.
ARG BUILDPLATFORM=linux/amd64

### STAGE 1: Build ###
# The build stage only emits static files, so it runs on the native platform:
# no slow QEMU emulation, which also crashes Node (libuv io_uring assertion).
FROM --platform=$BUILDPLATFORM node:26-alpine AS build

WORKDIR /app

# Node 25+ no longer bundles corepack, so pnpm is installed explicitly.
RUN npm install -g pnpm@11.9.0

COPY package.json pnpm-lock.yaml ./
RUN pnpm install --frozen-lockfile

COPY . ./
RUN pnpm run build

### STAGE 2: Production ###
FROM nginx:1.29-alpine

RUN rm -rf /usr/share/nginx/html/*

COPY --from=build /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 8080

CMD ["nginx", "-g", "daemon off;"]
