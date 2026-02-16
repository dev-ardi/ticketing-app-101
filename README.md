# 🎟 Ticket App (Laravel + React + Inertia)

A modern event management & ticketing admin panel built with Laravel, Inertia, React, and TailwindCSS.

---

## 🚀 Tech Stack

### Backend

- **Laravel 12**
    - https://laravel.com
- **Laravel Breeze (React + Inertia stack)**
    - https://laravel.com/docs/12.x/starter-kits
- **PHP 8.1+**
    - https://www.php.net
- **PostgreSQL**
    - https://www.postgresql.org/download

### Frontend

- **React Js**
    - https://react.dev
- **Inertia.js**
    - https://inertiajs.com
- **Vite**
    - https://vitejs.dev
- **TailwindCSS**
    - https://tailwindcss.com
- **shadcn(UI Components)**
    - https://ui.shadcn.com/docs/installation
    - https://www.shadcn.io/ui

### Utility Libraries

---

# 📦 Installation Guide

Follow this carefully to avoid dependency conflicts.

2️⃣ **Install PHP Dependencies**

```bash
composer install
```

2️⃣ **Environment Setup**

⚠️ IMPORTANT: Always use the same Node version across team members.

Recommended:

Node.js v25+ (LTS)

Install dependencies:

```bash
npm install
```

If dependency issues occur:

```bash
rm -rf node_modules package-lock.json
nvm install --lts
nvm use <version_number>
npm install
```

Copy environment file:

```bash
cp .env.example .env
```

Generate app key:

```bash
php artisan key:generate
```

Configure database in .env: its necessary cause we using **PostgreSQL**

```bash
DB_DATABASE=your_database
DB_USERNAME=(required in your pgsql configuration)
DB_PASSWORD=(required in your pgsql configuration)
```

Run Migration & Seed

```bash
php artisan migrate --seed
```

or

```bash
php artisan migrate:fresh --seed
```

Admin Account (Seeder)

```bash
Email: superadmin@example.com
Password: super123

```

3️⃣ **Running Development Server**

```bash
composer run dev
```

This will run:
php artisan serve && npm run dev

## 4️⃣ Clone Repository

```bash
git clone https://github.com/dev-ardi/ticketing-app-101
cd ticket-app-101
```

📂 **_Project Structure (Important Parts)_**
Sejauh ini masih seperti ini

```markdown
ticketing-app-101/
├─ app/
│ ├─ Http/
│ │ ├─ Controllers/
│ │ │ └─ Admin/
│ │ │ └─ Auth/
│ │ │ └─ AdminAuthenticatedSessionController.php
│ │ └─ Middleware/
│ │ └─ SetAdminInertiaRootView.php
│ └─ Services/
│ └─ Admin/
│ └─ AdminAuthService.php
│
├─ bootstrap/
│ └─ app.php (alias middleware: admin.inertia, dll)
│
├─ config/
│ └─ auth.php (guard: admin)
│
├─ database/
│ └─ seeders/
│ ├─ AdminUserSeeder.php
│ └─ DatabaseSeeder.php
│
├─ resources/
│ ├─ views/
│ │ ├─ app.blade.php (user breeze)
│ │ └─ admin.blade.php (admin root view + @viteReactRefresh)
│ │
│ ├─ js/ (user side dari Breeze + shadcn ui)
│ │ ├─ app.jsx (user inertia entry)
│ │ ├─ bootstrap.js
│ │ ├─ components/
│ │ │ └─ ui/ (shadcn components hasil add)
│ │ │ ├─ button._
│ │ │ ├─ card._
│ │ │ ├─ input._
│ │ │ ├─ label._
│ │ │ ├─ checkbox._
│ │ │ ├─ alert._
│ │ │ ├─ sidebar._ (shadcn sidebar)
│ │ │ └─ ... (komponen shadcn lain yang kamu add)
│ │ └─ lib/
│ │ └─ utils._ (cn, dll — jika ada dari shadcn)
│ │
│ └─ admin/ (admin side terpisah)
│ ├─ app.jsx (admin inertia entry)
│ ├─ pages/
│ │ ├─ auth/
│ │ │ └─ login.jsx
│ │ └─ cms/
│ │ └─ dashboard.jsx
│ ├─ layouts/
│ │ └─ AdminLayout.jsx
│ └─ components/
│ └─ admin/
│ ├─ AppSidebar.jsx
│ ├─ AdminHeader.jsx
│ └─ AdminFooter.jsx
│
├─ routes/
│ ├─ web.php (user routes + require admin.php)
│ ├─ auth.php (breeze user auth routes)
│ └─ admin.php (admin auth + cms routes)
│
├─ jsconfig.json (paths: @/_ dan @admin/_)
├─ vite.config.js (input admin/app.jsx + alias)
└─ ...
```
