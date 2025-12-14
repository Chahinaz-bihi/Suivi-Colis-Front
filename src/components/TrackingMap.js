// TrackingMap.jsx - Code complet corrigé
import { useState, useEffect } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";

// Fix pour les icônes Leaflet - Solution alternative avec CDN
const customIcon = L.icon({
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41]
});

// Composant pour recentrer la carte quand la position change
function MapUpdater({ position }) {
  const map = useMap();
  
  useEffect(() => {
    if (position) {
      map.setView([position.latitude, position.longitude], 13);
    }
  }, [position, map]);
  
  return null;
}

export default function TrackingMap({ location, city }) {
  const [pos, setPos] = useState(location);

  // Met à jour la position si elle change
  useEffect(() => {
    if (location && location.latitude && location.longitude) {
      setPos(location);
    }
  }, [location]);

  // Vérification que la position est valide
  if (!pos || pos.latitude === undefined || pos.longitude === undefined) {
    return (
      <div className="h-full w-full flex items-center justify-center bg-gray-100 rounded-lg">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-500">Chargement de la carte...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full w-full rounded-lg overflow-hidden border-2 border-gray-200 shadow-lg">
      <MapContainer
        center={[pos.latitude, pos.longitude]}
        zoom={13}
        scrollWheelZoom={false}
        style={{ height: "100%", width: "100%" }}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <Marker position={[pos.latitude, pos.longitude]} icon={customIcon}>
          <Popup>
            <div className="text-center p-2">
              <strong className="text-lg">{city}</strong>
              <br />
              <small className="text-gray-600">
                📍 {pos.latitude.toFixed(4)}, {pos.longitude.toFixed(4)}
              </small>
            </div>
          </Popup>
        </Marker>
        <MapUpdater position={pos} />
      </MapContainer>
    </div>
  );
}