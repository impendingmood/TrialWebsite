# 🗺️ Web-Based Direction Map Application

A full-stack web application that allows users to search for locations, calculate routes, and save their travel history. Built with **Laravel 12** and **React**, utilizing **OpenStreetMap** for mapping data.

NOTE: the latest branch during the writing of this READ ME is WITH_UI_BUTTONS
---

## 🚀 Tech Stack

### Backend
* **Framework:** Laravel 12
* **Database:** MySQL
* **Authentication:** Laravel Breeze
* **AI Assistance:** Developed with GitHub Copilot & Claude

### Frontend
* **Framework:** React (via Laravel + Vite)
* **Map Rendering:** Leaflet.js
* **Map Data:** OpenStreetMap
* **Geocoding/Routing:** Nominatim API

---

## ✨ Key Features

* **User Authentication:** Secure login and registration.
* **Interactive Maps:** Visual route planning using Leaflet.js.
* **Geocoding:** Convert addresses to coordinates using Nominatim.
* **Route Calculation:** Calculate distance (km) and estimated travel duration.
* **History Log:** Save and manage past search queries and routes.

---

## 🛠️ Database Structure

The application uses a specific schema for storing route history.

<details>
<summary><strong>Click here to view the 'routes' Migration Code</strong></summary>

```php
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
