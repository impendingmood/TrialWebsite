# Step 1 Progress Log: Project Setup

## Date: December 19, 2025

### What We Did (Every Detail)

1. **Installed prerequisites:**
   - PHP 8.5
   - Composer
   - Node.js & npm
   - MySQL Community Server
   - Git (added to PATH)
   - MySQL Workbench for database management

2. **Created Laravel 12 project:**
   - Ran `composer create-project laravel/laravel direction-map-app`
   - Verified project files and structure

3. **Configured environment:**
   - Copied `.env.example` to `.env`
   - Set up MySQL database (`testdb`) and user (root and custom user)
   - Edited `.env` for DB credentials
   - Enabled required PHP extensions (`zip`, `fileinfo`, `pdo_mysql`)

4. **Ran initial migrations:**
   - Ran `php artisan migrate` to create default tables
   - Verified tables in MySQL Workbench

5. **Set up authentication and frontend:**
   - Installed Laravel Breeze (`composer require laravel/breeze --dev`)
   - Ran `php artisan breeze:install react` for React scaffolding
   - Installed frontend dependencies (`npm install`)
   - Built frontend assets (`npm run dev`)

6. **Started development servers:**
   - Ran `php artisan serve` for backend
   - Ran `npm run dev` for frontend
   - Verified both servers running and accessible in browser

7. **Tested authentication:**
   - Registered a new user ("nought") via the app
   - Confirmed login and dashboard access
   - Verified user data in `users` table via Workbench

8. **Set up Git and pushed to GitHub:**
   - Initialized git repo (`git init`)
   - Added remote to existing GitHub repo (`TrialWebsite`)
   - Committed and pushed code (`git add .`, `git commit -m ...`, `git branch -M main`, `git push -u origin main`)

### Learning Patterns Observed
- You prefer step-by-step instructions with brief explanations for each command.
- You ask for clarification on technical terms and want to understand the "why" behind each step.
- You like to verify each action before moving on and want to see results visually (e.g., in Workbench or browser).
- You’re comfortable with both command line and GUI tools, but appreciate graphical alternatives for database management.
- You value persistent documentation and want a clear log of progress for future reference.

---

Let me know if you want to add more details, or if you want a similar log for future steps!
