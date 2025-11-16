// src/components/LocationPicker.jsx
import React, { useState } from "react";
import { Marker, useMapEvents } from "react-leaflet"; // ✅ FIXED: must import here
import L from "leaflet";

// Optional custom marker icon (Leaflet doesn’t show default in some setups)
const markerIcon = new L.Icon({
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});

const LocationPicker = ({ onSelect }) => {
  const [position, setPosition] = useState(null);

  // ✅ Hook from react-leaflet to listen for map clicks
  useMapEvents({
    click(e) {
      const { lat, lng } = e.latlng;
      setPosition({ lat, lng });
      onSelect(lat, lng);
    },
  });

  return position ? <Marker position={position} icon={markerIcon} /> : null;
};

export default LocationPicker;
