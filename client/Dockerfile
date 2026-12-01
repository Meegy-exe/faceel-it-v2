# syntax=docker/dockerfile:1

# ============================================================ ÉTAPE DE BUILD
FROM node:22-alpine AS build
WORKDIR /build

# URL canonique injectée au build : le SSG l'écrit en dur dans le HTML pré-rendu
# (canonique, Open Graph, sitemap).
ENV VITE_SITE_URL=https://faceel-it.fr

# npm ci exige package-lock.json : builds reproductibles, pas de dérive de version.
COPY package.json package-lock.json ./
RUN npm ci

COPY . .
RUN npm run build

# ============================================================ ÉTAPE RUNTIME
FROM nginx:1.27-alpine AS runtime

# Seul dist/ est copié : ni sources, ni node_modules dans l'image finale.
COPY --from=build /build/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/nginx.conf
COPY security-headers.conf /etc/nginx/conf.d/security-headers.conf

# Le pid, les temporaires et le cache doivent être inscriptibles par l'utilisateur
# non-root (uid 101, "nginx", fourni par l'image officielle).
RUN mkdir -p /var/cache/nginx /var/run /tmp \
    && chown -R nginx:nginx /var/cache/nginx /var/run /tmp /usr/share/nginx/html \
    && chmod -R u+rwX /var/cache/nginx /var/run

USER nginx

# Port interne uniquement : jamais publié sur l'hôte (voir docker-compose.yml).
EXPOSE 8080

HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
    CMD wget -qO- http://127.0.0.1:8080/ >/dev/null || exit 1

CMD ["nginx", "-g", "daemon off;"]
