import { MapContainer, TileLayer, Marker, Popup, Polyline, useMap } from 'react-leaflet';
import { useState, useEffect } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

// Create custom emoji marker icons
const createEmojiIcon = (emoji) => {
  return L.divIcon({
    html: `<div style="font-size: 32px; line-height: 1; text-align: center; text-shadow: 0 2px 4px rgba(0,0,0,0.3);">${emoji}</div>`,
    className: 'custom-emoji-marker',
    iconSize: [32, 32],
    iconAnchor: [16, 32],
    popupAnchor: [0, -32],
  });
};

const startIcon = createEmojiIcon('📍');
const endIcon = createEmojiIcon('📌');

export default function MapView({ fromLocation, toLocation }) {
    const [routePath, setRoutePath] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const PHILIPPINES_CENTER = [14.5995, 120.9842]; // Manila

    const mapCenter =
        fromLocation &&
        typeof fromLocation[0] === 'number' &&
        typeof fromLocation[1] === 'number'
        ? fromLocation
        : PHILIPPINES_CENTER;

    useEffect(() => {
      let isMounted = true;
      
      async function fetchRoutePath(fromLat, fromLon, toLat, toLon) {
        setIsLoading(true);
        //sets Isloading to true when fetching starts
        try {
          const url = `https://router.project-osrm.org/route/v1/driving/${fromLon},${fromLat};${toLon},${toLat}?overview=full&geometries=geojson`;
          const response = await fetch(url);
          const data = await response.json();
          if (isMounted && data.routes && data.routes.length > 0) {
            setRoutePath(data.routes[0].geometry.coordinates.map(coord => [coord[1], coord[0]]));
          }
        } catch (err) {
          if (isMounted) setRoutePath([]);
        } finally {
          if (isMounted) setIsLoading(false);
        }
      }

      if (fromLocation && toLocation) {
        fetchRoutePath(fromLocation[0], fromLocation[1], toLocation[0], toLocation[1]);
      } else {
        setIsLoading(false);
      }

      return () => { isMounted = false; };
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
      <div style={{ position: 'relative', height: '110%', width: '80%' }}>
        <MapContainer center={mapCenter} zoom={13} style={{ height: "30rem", width: "100%" }}>
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
            url="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png"
          />

          {fromLocation && <Marker position={fromLocation}><Popup>From Location</Popup></Marker>}
          {toLocation && <Marker position={toLocation}><Popup>To Location</Popup></Marker>}
          {fromLocation && toLocation && routePath.length > 1 && (
            <Polyline positions={routePath} color="#ff4d0060" weight={6} />
          )}
          <FitBoundsHelper fromLocation={fromLocation} toLocation={toLocation} routePath={routePath} />
        </MapContainer>

        {/* Loading Overlay */}
        {isLoading && (
          <div style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            height: '100%',
            backgroundColor: 'rgba(0, 0, 0, 0.3)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 1000,
            borderRadius: '0.5rem'
          }}>

            <div style={{
              backgroundColor: '#f18509',
              padding: '1.5rem',
              borderRadius: '0.5rem',
              boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '0.75rem'
            }}>

              <div style={{
                width: '40px',
                height: '40px',
                border: '4px solid #fac02e',
                borderTop: '4px solid #fff8d6',
                borderRadius: '50%',
                animation: 'spin 1s linear infinite'
              }}></div>
              <span style={{ color: '#fff6b7', fontWeight: '500' }}>Loading route...</span>
            </div>
          </div>
        )}

        <style>{`
          @keyframes spin {
            
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
        `}
        </style>
      </div>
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
      map.fitBounds(bounds, { padding: [10,10] });
    }
  }, [fromLocation, toLocation, routePath, map]);
  return null;
}