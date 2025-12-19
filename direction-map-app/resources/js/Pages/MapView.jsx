import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';

export default function MapView() {
  return (
    <MapContainer center={[14.444546, 120.9938736]} zoom={13} style={{ height: "25rem", width: "80%" }}>
        {/* Default on what location the map will be loaded */}
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <Marker position={[14.444546, 120.9938736]}>
        <Popup>
          Default Marker
        </Popup>
      </Marker>
    </MapContainer>
  );
}