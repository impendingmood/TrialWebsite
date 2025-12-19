# Copilot Session Notes

## Date: December 18, 2025

### Key Actions and Decisions

- Confirmed `.github/copilot-instructions.md` exists and is up to date, with a focus on readable and efficient code.
- Added your full project requirements as `PROJECT-REQUIREMENTS.md` at the repo root.
- Linked the requirements file in the Copilot instructions for persistent reference.
- Agreed to always keep both Copilot instructions and project requirements in mind for all development.
- Provided the most detailed, step-by-step setup instructions for starting the project from scratch (environment, Laravel, React, Breeze, DB, etc.).
- Clarified that this chat session will be lost if you close/restart the app, and recommended saving important info to a file.

### Next Steps (after restart)
- Continue with project setup or feature implementation as needed.
- Reference `PROJECT-REQUIREMENTS.md` and `.github/copilot-instructions.md` for all coding and review.
- Ask for any step-by-step help or code generation as you proceed.

---

Let me know what you want to do next after your restart!

## Detailed Step-by-Step Project Setup Instructions

**Note:** Throughout our development, every command will be accompanied by a brief description explaining what it does and why we're running it. This is to help you learn and understand each step as a beginner.

### 1. Environment Preparation

1. **Install PHP (>=8.2), Composer, Node.js (>=18), and npm**
	- Download and install PHP: https://windows.php.net/download/
	- Download and install Composer: https://getcomposer.org/download/
	- Download and install Node.js (includes npm): https://nodejs.org/

2. **Install MySQL or SQLite**
	- MySQL: https://dev.mysql.com/downloads/installer/
	- SQLite: https://www.sqlite.org/download.html

3. **(Optional) Install Git for version control**
	- https://git-scm.com/downloads

### 2. Create the Laravel Project

1. **Open a terminal in your project directory.**
2. **Create a new Laravel 12 project:**
	```powershell
	composer create-project laravel/laravel direction-map-app
	```
	(If you already have the Laravel project, skip this step.)

3. **Navigate into your project folder:**
	```powershell
	cd direction-map-app
	```

### 3. Set Up Version Control (Git)

1. **Initialize git (if not already):**
	```powershell
	git init
	git add .
	git commit -m "Initial Laravel project setup"
	```

### 4. Configure Environment

1. **Copy `.env.example` to `.env`:**
	```powershell
	copy .env.example .env
	```

2. **Generate application key:**
	```powershell
	php artisan key:generate
	```

3. **Edit `.env` to set up your database (MySQL or SQLite):**
	- For MySQL, set `DB_DATABASE`, `DB_USERNAME`, `DB_PASSWORD`.
	- For SQLite, set `DB_CONNECTION=sqlite` and create a `database/database.sqlite` file.

### 5. Install Laravel Breeze (for Auth + React)

1. **Install Breeze:**
	```powershell
	composer require laravel/breeze --dev
	```

2. **Install Breeze with React scaffolding:**
	```powershell
	php artisan breeze:install react
	```

3. **Install frontend dependencies:**
	```powershell
	npm install
	```

4. **Build frontend assets:**
	```powershell
	npm run dev
	```

### 6. Run Database Migrations

1. **Create the database (if using MySQL):**
	- Use MySQL Workbench or CLI to create the database specified in `.env`.

2. **Run migrations:**
	```powershell
	php artisan migrate
	```

### 7. Start the Development Servers

1. **Start Laravel backend:**
	```powershell
	php artisan serve
	```

2. **Start React frontend (in a new terminal):**
	```powershell
	npm run dev
	```

### 8. Test Authentication

1. **Visit `http://localhost:8000` in your browser.**
2. **Register a new user and log in.**
3. **Confirm you see the default dashboard.**

### 9. Set Up GitHub Repository (Optional but recommended)

1. **Create a new repo on GitHub.**
2. **Add the remote and push:**
	```powershell
	git remote add origin https://github.com/your-username/direction-map-app.git
	git branch -M main
	git push -u origin main
	```

### 10. Next Steps

- Begin implementing the map, route form, and CRUD features as described in your requirements.
- Use the `PROJECT-REQUIREMENTS.md` and `.github/copilot-instructions.md` as your reference for all coding and feature work.
