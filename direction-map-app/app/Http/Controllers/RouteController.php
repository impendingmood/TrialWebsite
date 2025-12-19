<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use App\Models\Route;

class RouteController extends Controller
{
    /**
     * Store a new route submitted from the frontend.
     */
    public function store(Request $request)
    {
        // Validate the incoming data
        $validated = $request->validate([
            'from_location' => 'required|string|max:255',
            'to_location' => 'required|string|max:255',
        ]);

        // Save the route to the database
        $route = Route::create([
            'user_id' => Auth::id(),
            'from_location' => $validated['from_location'],
            'to_location' => $validated['to_location'],
        ]);

        // Return a JSON response for the frontend
        return response()->json([
            'message' => 'Route saved successfully!',
            'route' => $route,
        ]);
    }

    public function index()
    {
        $routes = Route::where('user_id', Auth::id())->get();
        return response()->json($routes);
    }
}
