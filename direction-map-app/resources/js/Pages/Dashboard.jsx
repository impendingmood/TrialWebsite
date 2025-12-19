import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import axios from 'axios';
import { Head } from '@inertiajs/react';
import { useEffect, useState } from 'react';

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

    const [fromLat, setFromLat] = useState(null);
    const [fromLon, setFromLon] = useState(null);
    const [toLat, setToLat] = useState(null);
    const [toLon, setToLon] = useState(null);

    const [lastAddedRoute, setLastAddedRoute] = useState(null);
    const [selectedRoute, setSelectedRoute] = useState(null);

    const [mapLoading, setMapLoading] = useState(false);

    const [showAllRoutes, setShowAllRoutes] = useState(false);



    // --- Geocoding Function ---
    async function geocodeLocation(location) {
        // Build the URL for the Nominatim API
        const url = `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(location)}&format=json&limit=1`;
        // Make a GET request to the API
        const response = await axios.get(url, {
            headers: { 'Accept-Language': 'en' }
        });
        // Check if we got a result
        if (response.data.length === 0) {
            throw new Error(`No results found for "${location}"`);
        }
        // Return the coordinates as numbers
        return {
            lat: parseFloat(response.data[0].lat),
            lon: parseFloat(response.data[0].lon)
        };
    }
    // --- Data Fetching ---
    async function fetchRoutes() {
        const response = await axios.get('/routes');
        setRoutes(response.data);
    }
    useEffect(() => { fetchRoutes(); }, []);

    // --- Handlers ---
    // Add Route
    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            // 1. Geocode the 'from' location
            const fromCoords = await geocodeLocation(fromLocation);
            // 2. Geocode the 'to' location
            const toCoords = await geocodeLocation(toLocation);



            setFromLat(fromCoords.lat);
            setFromLon(fromCoords.lon);
            setToLat(toCoords.lat);
            setToLon(toCoords.lon);

            // 3. Send all data to your backend
            await axios.post('/routes', {
            from_location: fromLocation,
            to_location: toLocation,
            from_latitude: fromCoords.lat,
            from_longitude: fromCoords.lon,
            to_latitude: toCoords.lat,
            to_longitude: toCoords.lon
            });

            setLastAddedRoute({
                from_latitude: fromCoords.lat,
                from_longitude: fromCoords.lon,
                to_latitude: toCoords.lat,
                to_longitude: toCoords.lon
            });
            setSelectedRoute(null);

            alert('Route added successfully!');
            fetchRoutes(); // Refresh the list
            setFromLocation('');
            setToLocation('');
        } catch (error) {
            alert(error.message || 'An error occurred while adding the route.');
        }
    };

    // Edit Route
    function handleEdit(route) {
        setEditingRoute(route);
        setEditFrom(route.from_location);
        setEditTo(route.to_location);
    }

    async function handleEditSubmit(e) {
        e.preventDefault();
        try {
            // Geocode both locations
            const fromCoords = await geocodeLocation(editFrom).catch(() => null);
            const toCoords = await geocodeLocation(editTo).catch(() => null);

            // If either location is not found, show an error and do not update
            if (!fromCoords || !toCoords) {
                alert('One or both locations could not be found. Please check your input.');
                return;
            }

            // Prepare update data
            const updateData = {
                from_location: editFrom,
                to_location: editTo,
                from_latitude: fromCoords.lat,
                from_longitude: fromCoords.lon,
                to_latitude: toCoords.lat,
                to_longitude: toCoords.lon,
            };

            // Update selectedRoute to the new values so the map updates immediately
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
    }
    // Delete Route
    async function handleDelete(id) {
        await axios.delete(`/routes/${id}`);
        fetchRoutes();
    }

    // Bulk Delete
    async function handleBulkDelete() {
        await axios.post('/routes/bulk-delete', { ids: selectedRoutes });
        setSelectedRoutes([]);
        fetchRoutes();
    }

    // Selection
    function handleSelectAll(e) {
        if (e.target.checked) setSelectedRoutes(routes.map(r => r.id));
        else setSelectedRoutes([]);
    }
    function handleSelectOne(id, checked) {
        if (checked) setSelectedRoutes([...selectedRoutes, id]);
        else setSelectedRoutes(selectedRoutes.filter(rid => rid !== id));
    }

    // --- Table Row Renderer ---
    function renderRouteRow(route) {
        const isEditing = editingRoute && editingRoute.id === route.id;
        return (
            <tr key={route.id} className="hover:bg-gray-50 h-12">
                <td className="border px-2 py-1 text-center">
                    <input
                        type="checkbox"
                        checked={selectedRoutes.includes(route.id)}
                        onChange={e => handleSelectOne(route.id, e.target.checked)}
                    />
                </td>
                {isEditing ? (
                    <>
                        <td className="border px-2 py-1 text-center align-middle">
                            <input
                                type="text"
                                value={editFrom}
                                onChange={e => setEditFrom(e.target.value)}
                                className="input input-bordered w-full h-10 text-center"
                                style={{ minWidth: 0 }}
                            />
                        </td>
                        <td className="border px-2 py-1 text-center align-middle">
                            <input
                                type="text"
                                value={editTo}
                                onChange={e => setEditTo(e.target.value)}
                                className="input input-bordered w-full h-10 text-center"
                                style={{ minWidth: 0 }}
                            />
                        </td>
                        <td className="border px-2 py-1 text-center align-middle">
                            <button onClick={handleEditSubmit} className="btn btn-primary btn-sm mr-2" disabled={mapLoading} >Save</button>
                            <button onClick={() => setEditingRoute(null)} className="btn btn-secondary btn-sm" disabled={mapLoading} >Cancel</button>
                        </td>
                    </>
                ) : (
                    <>
                        <td className="border px-2 py-1 w-40 text-center align-middle truncate">{route.from_location}</td>
                        <td className="border px-2 py-1 w-40 text-center align-middle truncate">{route.to_location}</td>
                        <td className="border px-2 py-1 text-center align-middle">
                            <button onClick={() => setSelectedRoute(route)} className="btn btn-info btn-sm mr-2" disabled={mapLoading} >Highlight</button>
                            <button onClick={() => handleEdit(route)} className="btn btn-outline btn-sm mr-2"disabled={mapLoading} >Edit</button>
                            <button onClick={() => handleDelete(route.id)} className="btn btn-error btn-sm" disabled={mapLoading} >Delete</button>
                        </td>
                    </>
                )}
            </tr>
        );
    }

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

            <div className="py-12">
                <div className="mx-auto max-w-7xl sm:px-6 lg:px-8">
                    <div className="overflow-hidden bg-white shadow-sm sm:rounded-lg">
                        <div className="p-6 text-gray-900">
                            You're logged in!
                        </div>
                    </div>
                </div>
            </div>

            <div className="flex justify-center my-8">
                
                <form 
                    onSubmit={handleSubmit}
                    className="flex flex-col md:flex-row gap-4 items-center mb-8  "
                    
                >
                <input
                    type="text"
                    placeholder="From Location"
                    value={fromLocation}
                    onChange={(e) => setFromLocation(e.target.value)}
                    className="input input-bordered w-full max-w-xs"
                    required
                    disabled={mapLoading}
                />
                <input
                    type="text"
                    placeholder="To Location"
                    value={toLocation}
                    onChange={(e) => setToLocation(e.target.value)}
                    className="input input-bordered w-full max-w-xs"
                    required
                    disabled={mapLoading}
                />
                    <button
                        type="submit"
                        className="btn btn-primary"
                        disabled={mapLoading}
                    >
                    Add Route
                    </button>
                </form>
            </div>
            <div className="flex justify-center my-8">

            <MapView
            fromLocation={
                selectedRoute
                ? [selectedRoute.from_latitude, selectedRoute.from_longitude]
                : lastAddedRoute
                    ? [lastAddedRoute.from_latitude, lastAddedRoute.from_longitude]
                    : null
            }
            toLocation={
                selectedRoute
                ? [selectedRoute.to_latitude, selectedRoute.to_longitude]
                : lastAddedRoute
                    ? [lastAddedRoute.to_latitude, lastAddedRoute.to_longitude]
                    : null
            }
            
            setMapLoading={setMapLoading}
            
            />
            {/* Component for the map view */}

            </div>
            <div className="flex justify-center my-4">
                <button
                    onClick={handleBulkDelete}
                    disabled={selectedRoutes.length === 0}
                    className="btn btn-error btn-sm"
                    
                >
                    Bulk Delete
                </button>
                <button
                    className="btn btn-secondary mb-4"
                    onClick={() => setShowAllRoutes(prev => !prev)}
                    >
                    {showAllRoutes ? 'Show Only Selected' : 'Display All Locations'}
                </button>
                
                </div>
            <div className="flex justify-center my-8 overflow-x-auto">
                <table className="table-auto border-collapse border border-gray-300 w-full max-w-3xl min-w-[350px] sm:min-w-[500px] md:min-w-[700px]">
                    <colgroup>
                        <col className="w-12" />
                        <col className="w-40 sm:w-56 md:w-64" />
                        <col className="w-40 sm:w-56 md:w-64" />
                        <col className="w-32 sm:w-40 md:w-48" />
                    </colgroup>
                    <thead className="bg-gray-100">
                        <tr>
                            <th className="border px-2 py-1 text-center">Select</th>
                            <th className="border px-2 py-1 text-center">From</th>
                            <th className="border px-2 py-1 text-center">To</th>
                            <th className="border px-2 py-1 text-center">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {routes.map(renderRouteRow)}
                        {/*goes through all routes then calls renderRouteRow to put all data in the tbody*/} 
                    </tbody>
                </table>
            </div>
        </AuthenticatedLayout>
        

        
    );
}


