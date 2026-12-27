FROM mysql:8.4

# Bake schema and Cambodia administrative places initialization scripts
COPY --chmod=0644 corrected.sql /docker-entrypoint-initdb.d/01-schema.sql
COPY --chmod=0644 kh-places-insert.sql /docker-entrypoint-initdb.d/02-places.sql
