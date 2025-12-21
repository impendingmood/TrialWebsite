import React, { useEffect, useState, useMemo, useCallback } from 'react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import axios from 'axios';
import { Head } from '@inertiajs/react';
import MapView from './MapView';

export default function Dashboard() {
    // --- State ---
    const [selectedRoutes, setSelectedRoutes] = useState([]);
    const [fromLocation, setFromLocation] = useState('');
    const [toLocation, setToLocation] = useState('');
    const [routes, setRoutes] = useState([]);
    const [editingRoute, setEditingRoute] = useState(null);
    const [editFrom, setEditFrom] = useState('');
    const [editTo, setEditTo] = useState('');
    const [lastAddedRoute, setLastAddedRoute] = useState(null);
    const [selectedRoute, setSelectedRoute] = useState(null);
    const [highlightedRouteId, setHighlightedRouteId] = useState(null);
    const [isAddingRoute, setIsAddingRoute] = useState(false);
    const [currentRouteData, setCurrentRouteData] = useState(null); // Store route distance/duration

    // --- Geocoding Function (Memoized) ---
    const geocodeLocation = useCallback(async (location) => {
        const url = `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(location)}&format=json&limit=1`;
        const response = await axios.get(url, {
            headers: { 'Accept-Language': 'en' }
        });
        if (response.data.length === 0) {
            throw new Error(`No results found for "${location}"`);
        }
        return {
            lat: parseFloat(response.data[0].lat),
            lon: parseFloat(response.data[0].lon)
        };
    }, []);

    // --- Fetch Route Data from OSRM ---
    const fetchRouteData = useCallback(async (fromLat, fromLon, toLat, toLon) => {
        try {
            const url = `https://router.project-osrm.org/route/v1/driving/${fromLon},${fromLat};${toLon},${toLat}?overview=false`;
            const response = await axios.get(url);
            
            if (response.data.routes && response.data.routes.length > 0) {
                const route = response.data.routes[0];
                return {
                    distance_km: (route.distance / 1000).toFixed(2),
                    duration_seconds: Math.round(route.duration)
                };
            }
        } catch (error) {
            console.error('Error fetching route data:', error);
        }
        return null;
    }, []);

    // --- Data Fetching (Memoized) ---
    const fetchRoutes = useCallback(async () => {
        const response = await axios.get('/routes');
        setRoutes(response.data);
    }, []);

    useEffect(() => { 
        fetchRoutes(); 
    }, [fetchRoutes]);

    // --- Memoized Map Coordinates ---
    const mapFromLocation = useMemo(() => {
        const route = selectedRoute || lastAddedRoute;
        return route ? [route.from_latitude, route.from_longitude] : null;
    }, [selectedRoute, lastAddedRoute]);

    const mapToLocation = useMemo(() => {
        const route = selectedRoute || lastAddedRoute;
        return route ? [route.to_latitude, route.to_longitude] : null;
    }, [selectedRoute, lastAddedRoute]);

    // --- Handler for route data updates from MapView ---
    const handleRouteDataUpdate = useCallback((data) => {
        setCurrentRouteData(data);
    }, []);

    // --- Handlers (Memoized with useCallback) ---
    const handleSubmit = useCallback(async (e) => {
        e.preventDefault();
        setIsAddingRoute(true);
        
        try {
            const fromCoords = await geocodeLocation(fromLocation);
            const toCoords = await geocodeLocation(toLocation);

            // Fetch distance and duration
            const routeData = await fetchRouteData(
                fromCoords.lat, fromCoords.lon, 
                toCoords.lat, toCoords.lon
            );

            const response = await axios.post('/routes', {
                from_location: fromLocation,
                to_location: toLocation,
                from_latitude: fromCoords.lat,
                from_longitude: fromCoords.lon,
                to_latitude: toCoords.lat,
                to_longitude: toCoords.lon,
                distance_km: routeData?.distance_km || null,
                duration_seconds: routeData?.duration_seconds || null
            });

            setLastAddedRoute({
                from_latitude: fromCoords.lat,
                from_longitude: fromCoords.lon,
                to_latitude: toCoords.lat,
                to_longitude: toCoords.lon
            });
            setSelectedRoute(null);

            alert('Route added successfully!');
            
            const updatedRoutes = await axios.get('/routes');
            setRoutes(updatedRoutes.data);
            
            if (response.data && response.data.route && response.data.route.id) {
                setHighlightedRouteId(response.data.route.id);
            } else if (updatedRoutes.data.length > 0) {
                const lastRoute = updatedRoutes.data[updatedRoutes.data.length - 1];
                setHighlightedRouteId(lastRoute.id);
            }
            
            setFromLocation('');
            setToLocation('');
        } catch (error) {
            alert(error.message || 'An error occurred while adding the route.');
        } finally {
            setIsAddingRoute(false);
        }
    }, [fromLocation, toLocation, geocodeLocation, fetchRouteData]);

    const handleEdit = useCallback((route) => {
        setEditingRoute(route);
        setEditFrom(route.from_location);
        setEditTo(route.to_location);
    }, []);

    const handleEditSubmit = useCallback(async (e) => {
        e.preventDefault();
        try {
            const fromCoords = await geocodeLocation(editFrom).catch(() => null);
            const toCoords = await geocodeLocation(editTo).catch(() => null);

            if (!fromCoords || !toCoords) {
                alert('One or both locations could not be found. Please check your input.');
                return;
            }

            // Fetch updated distance and duration
            const routeData = await fetchRouteData(
                fromCoords.lat, fromCoords.lon,
                toCoords.lat, toCoords.lon
            );

            const updateData = {
                from_location: editFrom,
                to_location: editTo,
                from_latitude: fromCoords.lat,
                from_longitude: fromCoords.lon,
                to_latitude: toCoords.lat,
                to_longitude: toCoords.lon,
                distance_km: routeData?.distance_km || null,
                duration_seconds: routeData?.duration_seconds || null
            };

            setSelectedRoute({
                ...editingRoute,
                ...updateData,
            });

            await axios.put(`/routes/${editingRoute.id}`, updateData);

            setEditingRoute(null);
            setEditFrom('');
            setEditTo('');
            fetchRoutes();
        } catch (error) {
            alert(error.message || 'An error occurred while updating the route.');
        }
    }, [editFrom, editTo, editingRoute, geocodeLocation, fetchRouteData, fetchRoutes]);

    const handleDelete = useCallback(async (id) => {
        if (!confirm('Are you sure you want to delete this route?')) return;
        await axios.delete(`/routes/${id}`);
        
        if (highlightedRouteId === id) {
            setHighlightedRouteId(null);
        }
        
        fetchRoutes();
    }, [fetchRoutes, highlightedRouteId]);

    const handleBulkDelete = useCallback(async () => {
        if (!confirm(`Delete ${selectedRoutes.length} route(s)?`)) return;
        await axios.post('/routes/bulk-delete', { ids: selectedRoutes });
        
        if (selectedRoutes.includes(highlightedRouteId)) {
            setHighlightedRouteId(null);
        }
        
        setSelectedRoutes([]);
        fetchRoutes();
    }, [selectedRoutes, fetchRoutes, highlightedRouteId]);

    const handleSelectAll = useCallback((e) => {
        setSelectedRoutes(e.target.checked ? routes.map(r => r.id) : []);
    }, [routes]);

    const handleSelectOne = useCallback((id, checked) => {
        setSelectedRoutes(prev => 
            checked ? [...prev, id] : prev.filter(rid => rid !== id)
        );
    }, []);

    const handleCancelEdit = useCallback(() => {
        setEditingRoute(null);
    }, []);

    const handleHighlight = useCallback((route) => {
        setSelectedRoute(route);
        setHighlightedRouteId(route.id);
    }, []);

    // --- Render ---
    return (
        <AuthenticatedLayout
            header={
                <h2 className="text-xl font-semibold leading-tight text-gray-800">
                    Dashboard
                </h2>
            }
        >
            <Head title="Dashboard" />

            {/* Welcome Message */}
            <div className="py-12">
                <div className="mx-auto max-w-7xl sm:px-6 lg:px-8">
                    <div className="overflow-hidden bg-white shadow-sm sm:rounded-lg">
                        <div className="p-6 text-gray-900">
                            You're logged in!
                        </div>
                    </div>
                </div>
            </div>

            {/* Add Route Form */}
            <div className="mx-auto max-w-7xl sm:px-6 lg:px-8 mb-8">
                <div className="bg-white shadow-sm sm:rounded-lg p-6">
                    <h3 className="text-lg font-semibold mb-4 text-gray-800">Add New Route</h3>
                    <form 
                        onSubmit={handleSubmit}
                        className="flex flex-col md:flex-row gap-4 items-end"
                    >
                        <div className="flex-1">
                            <label className="block text-sm font-medium text-gray-700 mb-1 ">
                                From Location
                            </label>
                            <input
                                type="text"
                                placeholder="e.g., Manila"
                                value={fromLocation}
                                onChange={(e) => setFromLocation(e.target.value)}
                                className="input input-bordered w-full sm:rounded-lg"
                                required
                            />
                        </div>
                        <div className="flex-1">
                            <label className="block text-sm font-medium text-gray-700 mb-1 ">
                                To Location
                            </label>
                            <input
                                type="text"
                                placeholder="e.g., Quezon City"
                                value={toLocation}
                                onChange={(e) => setToLocation(e.target.value)}
                                className="input input-bordered w-full sm:rounded-lg"
                                required
                            />
                        </div>
                        <button
                            type="submit"
                            className="btn w-full md:w-auto bg-orange-500 hover:bg-orange-600 text-white border-none rounded-lg p-2.5"
                            disabled={isAddingRoute}
                        >
                            {isAddingRoute ? (
                                <>
                                    <span className="loading loading-spinner loading-sm"></span>
                                    Adding...
                                </>
                            ) : (
                                'Add Route'
                            )}
                        </button>
                    </form>
                </div>
            </div>

            {/* Two Column Layout: Map (Left) | Table (Right) */}
            <div className="mx-auto max-w-7xl sm:px-6 lg:px-8 mb-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    
                    {/* LEFT COLUMN - Map */}
                    <div className="bg-white shadow-sm sm:rounded-lg p-6">
                        <h3 className="text-lg font-semibold mb-4 text-gray-800">Route Map</h3>
                        <div className="flex justify-center">
                            <MapView
                                fromLocation={mapFromLocation}
                                toLocation={mapToLocation}
                                onRouteDataUpdate={handleRouteDataUpdate}
                            />
                        </div>
                    </div>

                    {/* RIGHT COLUMN - Table and Controls */}
                    <div className="bg-white shadow-sm sm:rounded-lg p-6">
                        <div className="flex justify-between items-center mb-4">
                            <h3 className="text-lg font-semibold text-gray-800">Saved Routes</h3>
                            {selectedRoutes.length > 0 && (
                                <button
                                    onClick={handleBulkDelete}
                                    className="btn btn-sm bg-orange-600 hover:bg-orange-700 text-white border-none rounded-lg p-1.5"
                                >
                                    Delete Selected ({selectedRoutes.length})
                                </button>
                            )}
                        </div>

                        {/* Table */}
                        <div className="overflow-x-auto max-h-[560px] overflow-y-auto">
                            <table className="table-auto border-collapse border border-gray-300 w-full [&_checkbox]:rounded-sm [&_th]:bg-[#ff8d0a] [&_th]:border-2 [&_th]:border-[#ffd772]  [&_td]:border-[#ffd772] [&_td]:border-2">
                                <thead className="bg-gray-100 sticky top-[-0.7px] z-10 ">
                                    <tr>
                                        <th className="border px-2 py-2 text-center w-12 bg-gray-100 ">
                                            <input
                                                type="checkbox"
                                                className='rounded-sm'
                                                checked={selectedRoutes.length === routes.length && routes.length > 0}
                                                onChange={handleSelectAll}
                                            />
                                        </th>
                                        <th className="border px-2 py-2 text-center bg-gray-100">From</th>
                                        <th className="border px-2 py-2 text-center bg-gray-100">To</th>
                                        <th className="border px-2 py-2 text-center bg-gray-100">Distance</th>
                                        <th className="border px-2 py-2 text-center bg-gray-100">Duration</th>
                                        <th className="border px-2 py-2 text-center bg-gray-100">Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {routes.length === 0 ? (
                                        <tr>
                                            <td colSpan="6" className="border px-4 py-8 text-center text-gray-500">
                                                No routes yet. Add one above to get started!
                                            </td>
                                        </tr>
                                    ) : (
                                        routes.map(route => (
                                            <RouteRow
                                                key={route.id}
                                                route={route}
                                                isEditing={editingRoute?.id === route.id}
                                                isSelected={selectedRoutes.includes(route.id)}
                                                isHighlighted={highlightedRouteId === route.id}
                                                editFrom={editFrom}
                                                editTo={editTo}
                                                onSelectOne={handleSelectOne}
                                                onEditFromChange={setEditFrom}
                                                onEditToChange={setEditTo}
                                                onEditSubmit={handleEditSubmit}
                                                onCancelEdit={handleCancelEdit}
                                                onHighlight={handleHighlight}
                                                onEdit={handleEdit}
                                                onDelete={handleDelete}
                                            />
                                        ))
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}

// Extracted and memoized RouteRow component for better performance
const RouteRow = React.memo(({
    route,
    isEditing,
    isSelected,
    isHighlighted,
    editFrom,
    editTo,
    onSelectOne,
    onEditFromChange,
    onEditToChange,
    onEditSubmit,
    onCancelEdit,
    onHighlight,
    onEdit,
    onDelete
}) => {
    // Format duration for display
    const formatDuration = (seconds) => {
        if (!seconds) return 'N/A';
        const hours = Math.floor(seconds / 3600);
        const minutes = Math.round((seconds % 3600) / 60);
        return hours > 0 ? `${hours}h ${minutes}m` : `${minutes}m`;
    };

    return (
        <tr className={`${isHighlighted ? 'bg-[#ffd770] [&_td]:border-2  [&_td]:border-[#ff8d0a] [&_td]:border-b-[#ffd770] ' : 'hover:bg-gray-50'}`}>
            <td className="border px-2 py-1 text-center">
                <input
                    type="checkbox"
                    className='rounded-sm'
                    checked={isSelected}
                    onChange={(e) => onSelectOne(route.id, e.target.checked)}
                />
            </td>
            {isEditing ? (
                <>
                    <td className="border px-2 py-1 text-center align-middle">
                        <input
                            type="text"
                            value={editFrom}
                            onChange={(e) => onEditFromChange(e.target.value)}
                            className="input input-bordered w-full h-10 text-center"
                            style={{ minWidth: 0 }}
                        />
                    </td>
                    <td className="border px-2 py-1 text-center align-middle">
                        <input
                            type="text"
                            value={editTo}
                            onChange={(e) => onEditToChange(e.target.value)}
                            className="input input-bordered w-full h-10 text-center"
                            style={{ minWidth: 0 }}
                        />
                    </td>
                    <td className="border px-2 py-1 text-center align-middle text-sm">-</td>
                    <td className="border px-2 py-1 text-center align-middle text-sm">-</td>
                    <td className="border px-2 py-2 text-center align-middle">
                        <div className="flex flex-col gap-1 items-center">
                            <button 
                                onClick={onEditSubmit} 
                                className="btn btn-xs bg-orange-400 hover:bg-orange-500 text-white border-none w-24 rounded-lg"
                                title="Save changes"
                            >
                                Save
                            </button>
                            <button 
                                onClick={onCancelEdit} 
                                className="btn btn-xs bg-amber-400 hover:bg-amber-500 text-white border-none w-24 rounded-lg"
                                title="Cancel editing"
                            >
                                Cancel
                            </button>
                        </div>
                    </td>
                </>
            ) : (
                <>
                    <td className="border px-2 py-1 w-32 text-center align-middle truncate text-sm">
                        {route.from_location}
                    </td>
                    <td className="border px-2 py-1 w-32 text-center align-middle truncate text-sm">
                        {route.to_location}
                    </td>
                    <td className="border px-2 py-1 text-center align-middle text-sm">
                        {route.distance_km ? `${route.distance_km} km` : 'N/A'}
                    </td>
                    <td className="border px-2 py-1 text-center align-middle text-sm">
                        {formatDuration(route.duration_seconds)}
                    </td>
                    <td className="border px-2 py-2 text-center align-middle">
                        <div className="flex flex-col gap-1 items-center">
                            <button 
                                onClick={() => onHighlight(route)} 
                                className="btn btn-xs bg-orange-400 hover:bg-orange-500 text-white border-none w-24 rounded-lg"
                                title="View on map"
                            >
                                View
                            </button>
                            <button 
                                onClick={() => onEdit(route)} 
                                className="btn btn-xs bg-amber-400 hover:bg-amber-500 text-white border-none w-24 rounded-lg"
                                title="Edit route"
                            >
                                Edit
                            </button>
                            <button 
                                onClick={() => onDelete(route.id)} 
                                className="btn btn-xs bg-yellow-500 hover:bg-yellow-600 text-white border-none w-24 rounded-lg"
                                title="Delete route"
                            >
                                Delete
                            </button>
                        </div>
                    </td>
                </>
            )}
        </tr>
    );
});