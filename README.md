# Janatha Motors website

Laravel 13 + MySQL backend, with React pages built by Vite. The built files are committed, so the server needs PHP 8.3+ and Composer but not Node.js.

## Where things are

| Path | What it holds |
| --- | --- |
| `routes/web.php`, `routes/api.php` | Every page and API address |
| `app/Http/Controllers` | Pages, feeds (sitemap, robots, llms.txt) and the API |
| `app/Support/Seo.php` | Titles, descriptions and structured data |
| `resources/js` | React pages and components |
| `public/uploads` | Product and vehicle images |

The admin portal is at `/jms-inter-portal`. Its login comes from `ADMIN_USERNAME` and `ADMIN_PASSWORD` in `.env`.

## Run locally

```bash
composer install && npm install
php artisan migrate        # needs the MySQL database named in .env
php artisan serve          # and, in a second terminal: npm run dev
```

Run `php artisan test` before committing. After changing anything in `resources/js` or `resources/css`, run `npm run build` and commit `public/build` and `resources/prerendered`.

## First deployment on Hostinger

1. hPanel → Databases: create a **new** MySQL database for this website. Do not reuse the CRM's.
2. hPanel → PHP Configuration: PHP 8.3 or newer.
3. In `public_html`: `git pull`, then `cp .env.example .env` and fill it in.
4. `bash deploy.sh`
5. Copy the old data across (below).

## Later deployments

```bash
git pull && bash deploy.sh
```

Images uploaded in the admin portal stay on the server. They are not in git, so include `public/uploads` in backups.

## Invoice links from the CRM

The CRM sends customers invoice links like `https://www.janathamotors.com/b/7KX3M9QHTA`.
This site fetches the PDF from the CRM behind the scenes, so the CRM's address is never shown.
Set `CRM_BILL_URL` and `CRM_BILL_PROXY_KEY` in `.env` (the key must match `BILL_LINK_PROXY_KEY`
in the CRM's `.env`), then run `php artisan optimize`. Until then `/b/...` shows "not available".

## Copying the MongoDB data

```bash
npm run export:mongo                                   # on your computer; only reads MongoDB
scp -P 65002 storage/app/private/mongo-export.json USER@HOST:domains/janathamotors.com/public_html/storage/app/private/
php artisan janatha:import                             # on the server
```

The import only adds missing records. It never changes or deletes existing ones, checks every record it adds, and undoes everything if one doesn't match. The export contains customer details: never commit it, and delete it from the server afterwards.
