# syntax=docker/dockerfile:1
# A shorter version of the recipe in docker/sbx-kits-contrib (playwright/legacy).
FROM docker.io/sbx/shell:1.1.0 AS build
USER root
ENV NPM_CONFIG_PREFIX=/usr/local/share/npm-global
ENV PLAYWRIGHT_BROWSERS_PATH=/opt/ms-playwright
ARG PLAYWRIGHT_VERSION=1.61.1
RUN apt-get update && apt-get install -y --no-install-recommends nodejs-24 npm
RUN npm install -g "playwright@${PLAYWRIGHT_VERSION}" "@playwright/test@${PLAYWRIGHT_VERSION}"
RUN "$(npm prefix -g)/bin/playwright" install --with-deps chromium && chmod -R 777 /opt/ms-playwright

# Collect only the files the kit adds.
RUN set -eux; \
    prefix="$(npm prefix -g)"; root="$(npm root -g)"; \
    mkdir -p "/out${root}" "/out${prefix}/bin" /out/opt /out/usr/local/bin /out/etc/profile.d; \
    cp -a "$root/playwright" "$root/@playwright" "/out${root}/"; \
    cp -a "$prefix/bin/playwright" "/out${prefix}/bin/"; \
    chown 1000:1000 "/out${prefix}"; \
    ln -sf "$prefix/bin/playwright" /out/usr/local/bin/playwright; \
    cp -a /opt/ms-playwright /out/opt/; \
    printf 'export NODE_PATH=%s\nexport PLAYWRIGHT_BROWSERS_PATH=/opt/ms-playwright\n' "$root" \
      > /out/etc/profile.d/my-playwright.sh
COPY take-screenshot /out/usr/share/my-playwright/take-screenshot

FROM scratch
COPY --from=build /out /
