import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import axios from 'axios';
import { Head } from '@inertiajs/react';
import { useEffect, useState } from 'react';

import MapView from './MapView';

export default function Dashboard() {
    const [fromLocation, setFromLocation] = useState('');
    const [toLocation, setToLocation] = useState('');
    const [routes, setRoutes] = useState([]);
    useEffect(()=> {axios.get('/routes').then(response => setRoutes(response.data))},[])

    const handleSubmit = async (e) => {
        e.preventDefault();
        try 
        {
            const response = await axios.post('/routes', {
                from_location: fromLocation,
                to_location: toLocation,
        });
        alert('Route added successfully!');
        setFromLocation('');
        setToLocation('');
        // Optionally: update your routes list here
        } catch (error) {
            if (error.response && error.response.data && error.response.data.errors) {
                alert('Validation error: ' + JSON.stringify(error.response.data.errors));
            } else {
                alert('An error occurred while adding the route.');
            }
        }
    };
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
                />
                <input
                    type="text"
                    placeholder="To Location"
                    value={toLocation}
                    onChange={(e) => setToLocation(e.target.value)}
                    className="input input-bordered w-full max-w-xs"
                    required
                />
                    <button
                        type="submit"
                        className="btn btn-primary"
                    >
                    Add Route
                    </button>
                </form>
            </div>
            <div className="flex justify-center my-8">

             <MapView />       
            {/* Component for the map view */}

            </div>
            <div className="flex justify-center my-8">
                <table>
                    <thead>
                        <tr>
                        <th>From</th>
                        <th>To</th>
                        </tr>
                    </thead>
                    <tbody>
                        {routes.map(route => (
                        <tr key={route.id}>
                            <td>{route.from_location}</td>
                            <td>{route.to_location}</td>
                        </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </AuthenticatedLayout>
        

        
    );
}


