#!/usr/bin/env bash
# Run on the server after `git pull`. Safe to repeat: it never deletes data or uploaded images.
set -euo pipefail
cd "$(dirname "$0")"

if [ ! -f .env ]; then
  echo "No .env file yet. Copy .env.example to .env, fill it in, then run this again."
  exit 1
fi

echo "1/4 Installing PHP packages..."
# Hostinger disables proc_open, so Composer's own scripts can't run; package:discover runs below instead
rm -f bootstrap/cache/*.php
composer install --no-dev --no-interaction --prefer-dist --optimize-autoloader --no-scripts

echo "2/4 Checking the application key..."
grep -q '^APP_KEY=base64:' .env || php artisan key:generate --force
php artisan package:discover

echo "3/4 Updating database tables (adds only)..."
php artisan migrate --force

echo "4/4 Refreshing caches..."
mkdir -p public/uploads
php artisan optimize

echo "Done."
