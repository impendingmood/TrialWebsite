# Project Requirements: Direction Map Web Application

## Objective
Build a web-based Direction Map Application using Laravel 12 and React that allows authenticated users to visualize routes between locations using OpenStreetMap.

This task evaluates your ability to:
- Set up a modern Laravel + React project
- Work with maps and geolocation
- Build CRUD features
- Use AI tools (Copilot, ChatGPT, etc.) effectively
- Write clean, maintainable code

## Tech Stack (Mandatory)
- **Backend:** Laravel 12
- **Frontend:** React (via Laravel + Vite)
- **Authentication:** Laravel Auth (Breeze / Jetstream acceptable)
- **Maps:** OpenStreetMap
- **Map Library:** Leaflet.js (recommended)
- **Routing API:** OpenStreetMap-compatible routing (OSRM / OpenRouteService)
- **Database:** MySQL or SQLite
- **AI Tools:** GitHub Copilot / ChatGPT / other AI tools (allowed & encouraged)

## Functional Requirements
### 1. Project Setup
- Create a new Laravel 12 project
- Configure React as the frontend
- Set up authentication (login & logout)
- Protect routes so only logged-in users can access the dashboard

### 2. Authentication
- User must log in to access the application
- Unauthenticated users should be redirected to the login page
- Registration is optional (bonus if implemented)

### 3. Dashboard
After successful login:
- User is redirected to a Dashboard page
- Dashboard contains:
  - Map View (OpenStreetMap)
  - Form for route input
  - Table listing all saved routes

### 4. Direction Input Form
The dashboard should include a form with:
- From Location (text input)
- To Location (text input)
- Submit button

**Behavior:**
- User can add multiple route entries
- Each submission is saved to the database
- Locations should be geocoded into latitude & longitude

### 5. Map Visualization
- Display OpenStreetMap using Leaflet
- When a route is added:
  - Show markers for From and To
  - Draw the path/route between them
- When multiple routes exist:
  - Display all routes on the map
- On selecting/editing a route:
  - Highlight the selected route on the map

### 6. Routes Table (CRUD)
Below or beside the map, include a table with:
- From Location
- To Location
- Actions:
  - Edit
  - Delete (single)
  - Bulk Delete (multiple selection)

**Table Requirements:**
- Checkbox for selecting multiple routes
- Bulk delete button
- Edit updates both table and map

### 7. Bulk Delete
- Allow selecting multiple routes
- On bulk delete:
  - Remove records from database
  - Remove paths from map

## Non-Functional Requirements
- Clean UI & responsive layout
- Proper validation for inputs
- Meaningful commit messages
- Code should be readable and well-structured
- Use environment variables for API keys if needed

## Bonus Features (Optional)
- Route distance & duration display
- Map zoom-to-fit route
- Loading indicators
- Dark mode
- User-specific routes (each user sees only their data)

## AI Usage Policy
You may use:
- GitHub Copilot
- ChatGPT
- Any AI coding assistant

You must understand the code you submit
- Be ready to explain how your code works

## Deliverables
GitHub repository with:
- Complete source code
- .env.example
- README.md including:
  - Project setup steps
  - Tech stack used
  - AI tools used
  - Screenshots of the application
- Database migration files
- Demo data (optional)
