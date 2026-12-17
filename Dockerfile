FROM node:24-alpine AS build
WORKDIR /app
ARG SITE_URL=https://thanwa.kitsakorn.com
ENV SITE_URL=$SITE_URL
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
# Public assets copied from the host may be owner-only (e.g. mode 600);
# make everything world-readable so the non-root nginx user can serve it.
RUN npm run build && chmod -R a+rX dist

FROM nginx:alpine AS runtime
COPY nginx.conf /etc/nginx/nginx.conf
COPY --from=build /app/dist /usr/share/nginx/html
USER nginx
EXPOSE 8080
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s \
  CMD wget -q --spider http://127.0.0.1:8080/ || exit 1
ENTRYPOINT ["nginx"]
CMD ["-g", "daemon off;"]
