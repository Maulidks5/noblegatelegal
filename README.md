# Noblegate Legal

Clean Laravel + React + Inertia website for Noblegate Legal, configured for a MySQL database.

## Stack

- Laravel 13
- React 19
- Inertia.js
- Tailwind CSS 4
- MySQL

## Setup

```bash
composer install
npm install
cp .env.example .env
php artisan key:generate
php artisan migrate
```

Update `.env` with your local MySQL credentials before running migrations:

```env
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=noblegate_legal
DB_USERNAME=root
DB_PASSWORD=
```

## Development

Run Laravel and Vite in separate terminals:

```bash
php artisan serve
npm run dev
```

Or run both together:

```bash
composer run dev
```

## Production Build

```bash
npm run build
php artisan optimize
```

## Production checklist

1. Set `APP_ENV=production`, `APP_DEBUG=false`, the final HTTPS `APP_URL`, `APP_TIMEZONE=Africa/Dar_es_Salaam`, and `SESSION_SECURE_COOKIE=true`.
2. Create a dedicated least-privilege MySQL user; do not use the database root account in production.
3. Configure real SMTP credentials, `QUEUE_CONNECTION=database`, and the correct notification/from email addresses.
4. Set a unique `ADMIN_EMAIL` and strong `ADMIN_PASSWORD` before the first seed. Never commit those values.
5. Run `php artisan migrate --force`, `php artisan db:seed --force`, `php artisan storage:link`, `npm run build`, and `php artisan optimize`.
6. Keep `php artisan queue:work --tries=3 --timeout=90` running under Supervisor/systemd and restart workers after each deployment.
7. Confirm HTTPS redirects, secure cookies, writable `storage`/`bootstrap/cache`, and the real WhatsApp number in Admin Settings.
8. Schedule daily encrypted backups of MySQL, private uploads and public CMS uploads, and test restoring them before launch.
9. Run `php artisan tinker --execute="require base_path('scripts/preproduction_workflow_check.php');"` for a rollback-safe Legal Insights workflow test.

The admin login intentionally has no source-code fallback. If the database is unavailable, admin access remains closed.

## Key Files

- `routes/web.php` - Inertia routes and contact enquiry endpoint
- `resources/js/Pages/Home.tsx` - Main website page
- `resources/js/Pages/PracticeArea.tsx` - Practice area detail page
- `resources/js/Data/practiceAreas.tsx` - Practice area content
- `database/migrations/2026_07_10_000000_create_contact_enquiries_table.php` - Contact enquiry table
