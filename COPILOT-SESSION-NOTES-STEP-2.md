Step 2: Authentication — Detailed Instructions
1. Confirm Breeze and React are installed
In your project folder (direction-map-app), check that you’ve run:
These commands set up authentication scaffolding and React frontend.
2. Run database migrations
Make sure your database is set up and .env is configured.
Run:
This creates the necessary tables for authentication (users, password resets, etc.).
3. Start development servers
In one terminal, run:

Starts Laravel backend at http://127.0.0.1:8000.

In another terminal, run:

Starts React frontend at http://localhost:5173/.

4. Test authentication in the browser
Open http://127.0.0.1:8000 (or http://localhost:5173/) in your browser.
Click “Register” and create a new user (e.g., username: nought).
Log in with the new user.
You should be redirected to the dashboard.
5. Verify route protection
Try accessing dashboard or other protected pages without logging in.
You should be redirected to the login page.
Log in and confirm you can access protected routes.
6. Check user data in the database
Open MySQL Workbench.
Connect to your MySQL server and select your project database (e.g., testdb).
Find the users table and view its contents.
Confirm your registered user appears in the table.
7. (Optional) Test registration and login edge cases
Try registering with an invalid email or weak password.
Try logging in with wrong credentials.
Confirm error messages and validation work as expected.
8. (Optional) Create a new MySQL user for Laravel
In MySQL Workbench or command line, create a new user and grant privileges to your database.
Update .env with the new username and password.
Restart servers and confirm authentication still works.
9. Document your progress
Log each action and result in your STEP-2-PROGRESS-LOG.md file.
Note any issues, fixes, or learning points.
