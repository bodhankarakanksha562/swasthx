import React, { useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, Polyline, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { cn } from '../../utils/cn';

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
});

const createIcon = (color, emoji) =>
  L.divIcon({
    className: 'custom-marker',
    html: `<div style="background:${color};width:36px;height:36px;border-radius:50%;display:flex;align-items:center;justify-content:center;border:3px solid white;box-shadow:0 2px 8px rgba(0,0,0,0.3);font-size:16px">${emoji}</div>`,
    iconSize: [36, 36],
    iconAnchor: [18, 18],
  });

const icons = {
  patient: createIcon('#DC2626', '🆘'),
  ambulance: createIcon('#2563EB', '🚑'),
  hospital: createIcon('#16A34A', '🏥'),
};

const MapController = ({ center, zoom }) => {
  const map = useMap();
  useEffect(() => {
    if (center) map.setView(center, zoom || map.getZoom());
  }, [center, zoom, map]);
  return null;
};

const EmergencyMap = ({
  center = [28.6139, 77.209],
  zoom = 14,
  patientLocation,
  ambulanceLocation,
  hospitalLocation,
  route = [],
  darkMode = false,
  className,
  height = '100%',
  interactive = true,
}) => {
  const tileUrl = darkMode
    ? 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png'
    : 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png';

  const routeCoords = route.length > 0 ? route : (
    patientLocation && ambulanceLocation
      ? [ambulanceLocation, patientLocation]
      : []
  );

  return (
    <div className={cn('relative overflow-hidden rounded-2xl', className)} style={{ height }}>
      <MapContainer
        center={center}
        zoom={zoom}
        style={{ height: '100%', width: '100%' }}
        zoomControl={interactive}
        dragging={interactive}
        scrollWheelZoom={interactive}
      >
        <TileLayer attribution='&copy; OpenStreetMap' url={tileUrl} />
        <MapController center={center} zoom={zoom} />

        {patientLocation && (
          <Marker position={patientLocation} icon={icons.patient}>
            <Popup>Patient Location</Popup>
          </Marker>
        )}
        {ambulanceLocation && (
          <Marker position={ambulanceLocation} icon={icons.ambulance}>
            <Popup>Ambulance</Popup>
          </Marker>
        )}
        {hospitalLocation && (
          <Marker position={hospitalLocation} icon={icons.hospital}>
            <Popup>Hospital</Popup>
          </Marker>
        )}
        {routeCoords.length >= 2 && (
          <Polyline positions={routeCoords} color="#2563EB" weight={4} opacity={0.8} dashArray="10, 10" />
        )}
      </MapContainer>
    </div>
  );
};

export default EmergencyMap;
