# Step 2 Progress Log: Authentication

## Date: December 19, 2025

### What We Did (Every Detail)

1. **Verified authentication setup:**
   - Confirmed Laravel Breeze was installed and React scaffolding applied.
   - Ran `php artisan migrate` to ensure all authentication tables were created.

2. **Tested authentication in browser:**
   - Opened `http://127.0.0.1:8000` in browser.
   - Registered a new user ("nought") using the registration form.
   - Logged in with the new user and confirmed access to the dashboard.
   - Verified user data was stored in the `users` table in the `testdb` database (checked via MySQL Workbench).

3. **Confirmed route protection:**
   - Verified that unauthenticated users are redirected to the login page when trying to access protected routes.
   - Confirmed that only logged-in users can access the dashboard and other protected pages.

4. **Explored user management:**
   - Used MySQL Workbench to view and confirm registered users in the database.
   - Learned the difference between MySQL database users (for connecting to MySQL) and Laravel app users (stored in the `users` table).

### Learning Patterns Observed
- You like to test features visually in the browser and confirm results in the database.
- You ask for clarification on how authentication works and where user data is stored.
- You value persistent documentation and want a clear log of progress for each step.
- You’re comfortable switching between command line, browser, and GUI tools for verification.


Let me know if you want to add more details, or if you want a similar log for future steps!
---

# Step 3: Dashboard Implementation – Step-by-Step Plan

## 1. Backend: Set Up Dashboard Route and Controller
- Create a new route in `routes/web.php` for the dashboard (e.g., `/dashboard`).
- Protect the route with `auth` middleware to ensure only logged-in users can access it.
- Create a controller method (e.g., `DashboardController@index`) to return the dashboard view.
- Ensure the dashboard view loads the React frontend (via Vite).

## 2. Frontend: Create Dashboard React Component
- In the `resources/js` directory, create a new React component for the dashboard (e.g., `Dashboard.jsx`).
- Set up the component structure: header, map area, route input form, and routes table.
- Use TailwindCSS for styling (if not already set up).

## 3. Integrate OpenStreetMap with Leaflet.js
- Install Leaflet.js and its React bindings (`react-leaflet`).
- Import and configure the map in the dashboard component.
- Set the map to display a default location and zoom level.

## 4. Add Route Input Form
- Add a form with fields for `from_location` and `to_location`.
- Add validation to ensure both fields are filled before submission.
- On submit, send the data to the backend (via API route) to save the route.

## 5. Display Saved Routes in Table
- Fetch saved routes from the backend (API endpoint).
- Display the routes in a table below or beside the map.
- Include columns for `from_location`, `to_location`, and actions (edit/delete).

## 6. Map Visualization of Routes
- When a route is added or selected, display markers for both locations on the map.
- Draw the path/route between the two points using Leaflet polyline.
- When multiple routes exist, display all on the map.

## 7. Next Steps
- Implement edit and delete actions for routes.
- Add bulk delete functionality.
- Add user feedback and error handling.

---
