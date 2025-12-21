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
            'from_latitude' => 'required|numeric',
            'from_longitude' => 'required|numeric',
            'to_latitude' => 'required|numeric',
            'to_longitude' => 'required|numeric',
            'distance_km' => 'nullable|numeric',
            'duration_seconds' => 'nullable|integer',
        ]);

        // Save the route to the database
        $route = Route::create([
            'user_id' => Auth::id(),
            'from_location' => $validated['from_location'],
            'to_location' => $validated['to_location'],
            'from_latitude' => $validated['from_latitude'],
            'from_longitude' => $validated['from_longitude'],
            'to_latitude' => $validated['to_latitude'],
            'to_longitude' => $validated['to_longitude'],
            'distance_km' => $validated['distance_km'] ?? null,
            'duration_seconds' => $validated['duration_seconds'] ?? null,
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

    /**
     * Update a specific route for the authenticated user.
     */
    public function update(Request $request, $id)
    {
        $validated = $request->validate([
            'from_location' => 'required|string|max:255',
            'to_location' => 'required|string|max:255',
            'from_latitude' => 'required|numeric',
            'from_longitude' => 'required|numeric',
            'to_latitude' => 'required|numeric',
            'to_longitude' => 'required|numeric',
            'distance_km' => 'nullable|numeric',
            'duration_seconds' => 'nullable|integer',
        ]);
        
        $route = Route::where('user_id', $request->user()->id)->findOrFail($id);
        $route->update($validated);
        return response()->json(['message' => 'Route updated successfully', 'route' => $route]);
    }

    /**
     * Delete a specific route for the authenticated user.
     */
    public function destroy(Request $request, $id)
    {
        $route = Route::where('user_id', $request->user()->id)->findOrFail($id);
        $route->delete();
        return response()->json(['message' => 'Route deleted successfully']);
    }

    /**
     * Bulk delete routes for the authenticated user.
     */
    public function bulkDestroy(Request $request)
    {
        $ids = $request->input('ids', []);
        Route::where('user_id', $request->user()->id)->whereIn('id', $ids)->delete();
        return response()->json(['message' => 'Selected routes deleted successfully']);
    }
}