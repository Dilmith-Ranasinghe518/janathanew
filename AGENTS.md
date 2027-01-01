# Janatha Motors website

Laravel 13 + MySQL, with React pages built by Vite. See README.md for the layout and deployment.

- The server runs PHP 8.3 with `proc_open` disabled and no Node.js. Don't use newer PHP features, and commit `public/build` and `resources/prerendered` after `npm run build`.
- Record IDs are 24-character strings carried over from MongoDB, and public links use them. Keep them.
- Migrations must only add to the live database; never drop or rewrite data.
- Some image columns hold embedded `data:` images. Lists must use `withoutImageData()`, and the API exposes them as `/media/...` URLs.
- Read settings through `config()`, not `env()`: the live site caches its config.
- Run `php artisan test` before finishing.
