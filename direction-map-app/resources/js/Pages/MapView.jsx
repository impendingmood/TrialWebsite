import { MapContainer, TileLayer, Marker, Popup, Polyline, useMap } from 'react-leaflet';
import { useState, useEffect } from 'react';

export default function MapView({ fromLocation, toLocation }) {
    const [routePath, setRoutePath] = useState([]);
    const PHILIPPINES_CENTER = [14.5995, 120.9842]; // Manila

    const mapCenter =
        fromLocation &&
        typeof fromLocation[0] === 'number' &&
        typeof fromLocation[1] === 'number'
        ? fromLocation
        : PHILIPPINES_CENTER;

    useEffect(() => {
      let isMounted = true;
      setRoutePath([]); // Clear polyline immediately on change

      async function fetchRoutePath(fromLat, fromLon, toLat, toLon) {
        try {
          const url = `https://router.project-osrm.org/route/v1/driving/${fromLon},${fromLat};${toLon},${toLat}?overview=full&geometries=geojson`;
          const response = await fetch(url);
          const data = await response.json();
          if (isMounted && data.routes && data.routes.length > 0) {
            setRoutePath(data.routes[0].geometry.coordinates.map(coord => [coord[1], coord[0]]));
          }
        } catch (err) {
          if (isMounted) setRoutePath([]);
        }
      }

      if (fromLocation && toLocation) {
        fetchRoutePath(fromLocation[0], fromLocation[1], toLocation[0], toLocation[1]);
      }

      return () => { isMounted = false; }; // Prevent setting state after unmount
    }, [fromLocation, toLocation]);


  function isValidLatLng(arr) {
  return (
    Array.isArray(arr) &&
    arr.length === 2 &&
    typeof arr[0] === 'number' &&
    typeof arr[1] === 'number' &&
    !isNaN(arr[0]) &&
    !isNaN(arr[1])
  );
}

  return (
    <MapContainer center={mapCenter} zoom={13} style={{ height: "25rem", width: "80%" }}>
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      {fromLocation && <Marker position={fromLocation}><Popup>From Location</Popup></Marker>}
      {toLocation && <Marker position={toLocation}><Popup>To Location</Popup></Marker>}
      {fromLocation && toLocation && routePath.length > 1 && (
        <Polyline positions={routePath} color="red" weight={6} />
      )}
      <FitBoundsHelper fromLocation={fromLocation} toLocation={toLocation} routePath={routePath} />
    {/* ...loading/error UI... */}
    </MapContainer>
  );
}

function FitBoundsHelper({ fromLocation, toLocation, routePath }) {
  const map = useMap();
  useEffect(() => {
    const bounds = [];
    if (fromLocation && Array.isArray(fromLocation) && fromLocation.length === 2) bounds.push(fromLocation);
    if (toLocation && Array.isArray(toLocation) && toLocation.length === 2) bounds.push(toLocation);
    if (routePath && routePath.length > 0) bounds.push(...routePath);
    if (bounds.length > 0) {
      map.fitBounds(bounds, { padding: [20, 40] });
    }
  }, [fromLocation, toLocation, routePath, map]);
  return null;
}