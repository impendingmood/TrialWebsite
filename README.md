[2025_12_19_084131_create_routes_table.txt](https://github.com/user-attachments/files/24279653/2025_12_19_084131_create_routes_table.txt)<h2> Web-Based Direction Map Application </h2>
A full-stack web application that allows users to search for locations, calculate routes, and save their travel history. Built with Laravel 12 and React, utilizing OpenStreetMap for mapping data.

<h2> Tech Stack Used:</h2> 
<h2>Backend</h2>

Framework: Laravel 12

Database: MySQL

Authentication: Laravel Breeze / Jetstream

AI Assistance: Developed with GitHub Copilot & Claude

<h2> Frontend </h2>

Framework: React (via Laravel + Vite)

Map Rendering: Leaflet.js

Map Data: OpenStreetMap

Geocoding/Routing: Nominatim API

<h2>Key Features</h2>
User Authentication: Secure login and registration.

Interactive Maps: Visual route planning using Leaflet.js.

Geocoding: Convert addresses to coordinates using Nominatim.

Route Calculation: Calculate distance (km) and estimated travel duration.

History Log: Save and manage past search queries and routes.

<h2>Installation & Setup</h2>
1. Prerequisites
Ensure you have the following installed:

- PHP >= 8.2

- Composer

- Node.js & NPM

- MySQL


2. Clone the Repo

git clone -b WITH_UI_BUTTONS https://github.com/impendingmood/TrialWebsite.git
cd TrialWebsite

NOTE: the latest branch during the writing of this READ ME is WITH_UI_BUTTONS

3. Install Backend Dependencies

composer install

4. Install Frontend Dependencies

npm install

5. Environment Configuration
Copy the .env.example file and configure your database settings.

cp .env.example .env
php artisan key:generate

Then, Update your .env file with your MySQL credentials:

Ini, TOML

DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=your_database_name
DB_USERNAME=root
DB_PASSWORD=

6. Run Migrations
Run the database migrations to create the users and routes tables.


php artisan migrate

Where the migration file is:

----------------------------------------------------------
<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('routes', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained()->onDelete('cascade');
            $table->string('from_location');
            $table->string('to_location');
            $table->decimal('from_latitude', 10, 7);
            $table->decimal('from_longitude', 10, 7);
            $table->decimal('to_latitude', 10, 7);
            $table->decimal('to_longitude', 10, 7);         
            $table->decimal('distance_km', 10, 2)->nullable(); // Distance in kilometers
            $table->integer('duration_seconds')->nullable(); // Duration in seconds
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('routes');
    }
};
--------------------------------------------
P.S. You can also see this in /direction-map-app/database/migrations

6. Run Migrations
Run the database migrations to create the users and routes tables.

Bash

php artisan migrate
7. Start the Development Server
You will need two terminals running simultaneously:

Terminal 1 (Laravel Backend):

Bash

php artisan serve
Terminal 2 (Vite Frontend):

Bash

npm run dev
Access the application at http://localhost:8000.



<h2> How to use this? </h2>
Register/Login: Create an account to access the map features.

Input from and to locations: Enter a "From" and "To" location in the two respective text fields.

Markers: Two markers will appear when viewing a route where the From location is a white flag and the To is a black flag

View Route: The map will display the path polyline, total distance, and time.

Edit previous locations: Press the edit on your chosen previously added locations and change the location of either the From or To location, click save to save this edit.

Single and Bulk Deleting: Click on delete to delete a single entry, or click on the check boxes to select multiple entries and click "Delete selected" to delete these entries.



P.s: I am still adding bonus features and tweaking more code, so please stay tuned for more updates!





