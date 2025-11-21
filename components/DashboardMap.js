'use client';

import { useEffect, useState, useRef } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// Create custom pole icon using canvas
function createPoleIcon(isOn) {
  const canvas = document.createElement('canvas');
  canvas.width = 40;
  canvas.height = 60;
  const ctx = canvas.getContext('2d');

  // Pole color based on status
  const poleColor = '#4a5568'; // Gray pole
  const lightColor = isOn ? '#22c55e' : '#ef4444'; // Green if ON, Red if OFF
  const glowColor = isOn ? 'rgba(34, 197, 94, 0.4)' : 'rgba(239, 68, 68, 0.4)';

  // Draw pole (vertical rectangle)
  ctx.fillStyle = poleColor;
  ctx.fillRect(16, 20, 8, 35);

  // Draw pole base (wider bottom)
  ctx.fillRect(14, 53, 12, 5);

  // Draw light fixture (top circle)
  ctx.beginPath();
  ctx.arc(20, 18, 10, 0, Math.PI * 2);
  ctx.fillStyle = lightColor;
  ctx.fill();

  // Add glow effect if ON
  if (isOn) {
    ctx.beginPath();
    ctx.arc(20, 18, 14, 0, Math.PI * 2);
    ctx.fillStyle = glowColor;
    ctx.fill();
  }

  // Add light shine effect
  ctx.beginPath();
  ctx.arc(18, 15, 3, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(255, 255, 255, 0.6)';
  ctx.fill();

  return canvas.toDataURL();
}

// Custom icons for status
const onIcon = L.icon({
  iconUrl: typeof window !== 'undefined' ? createPoleIcon(true) : '',
  iconSize: [40, 60],
  iconAnchor: [20, 60],
  popupAnchor: [0, -60],
});

const offIcon = L.icon({
  iconUrl: typeof window !== 'undefined' ? createPoleIcon(false) : '',
  iconSize: [40, 60],
  iconAnchor: [20, 60],
  popupAnchor: [0, -60],
});

// Component to fit bounds
function FitBounds({ devices }) {
  const map = useMap();
  
  useEffect(() => {
    if (devices.length > 0) {
      const bounds = L.latLngBounds(
        devices.map(d => [
          parseFloat(d["Pillar Latitude"]), 
          parseFloat(d["Pillar Longitude"])
        ])
      );
      map.fitBounds(bounds, { padding: [50, 50] });
    }
  }, [devices, map]);
  
  return null;
}

export default function DashboardMap({ data }) {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  // Filter devices with valid lat/long AND within India's boundaries
  // India's approximate boundaries: Lat 8°N to 37°N, Long 68°E to 97°E
  const validDevices = data.filter(d => {
    const lat = parseFloat(d["Pillar Latitude"]);
    const lng = parseFloat(d["Pillar Longitude"]);
    
    // Skip if coordinates are missing, empty, or invalid
    if (!d["Pillar Latitude"] || !d["Pillar Longitude"] || isNaN(lat) || isNaN(lng)) {
      return false;
    }
    
    // Skip if coordinates are 0,0 (invalid placeholder)
    if (lat === 0 && lng === 0) {
      return false;
    }
    
    // Only include coordinates within India's boundaries
    return lat >= 8 && lat <= 37 && lng >= 68 && lng <= 97;
  });

  if (!isMounted) {
    return <div className="h-[400px] w-full bg-gray-100 rounded-lg animate-pulse flex items-center justify-center text-gray-400">Loading Map...</div>;
  }

  if (validDevices.length === 0) {
    return (
      <div className="h-[400px] w-full bg-gray-50 rounded-lg border border-gray-200 flex items-center justify-center text-gray-500">
        No location data available for devices.
      </div>
    );
  }

  // Calculate center based on device locations
  const latSum = validDevices.reduce((acc, d) => acc + parseFloat(d["Pillar Latitude"]), 0);
  const lngSum = validDevices.reduce((acc, d) => acc + parseFloat(d["Pillar Longitude"]), 0);
  const center = [latSum / validDevices.length, lngSum / validDevices.length];

  return (
    <div className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm">
      <h3 className="text-lg font-medium text-gray-900 mb-4">
        Device Locations ({validDevices.length} devices)
      </h3>
      <div className="h-[500px] w-full rounded-lg overflow-hidden z-0">
        <MapContainer 
          center={center} 
          zoom={13} 
          style={{ height: '100%', width: '100%' }}
          scrollWheelZoom={true}
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          <FitBounds devices={validDevices} />
          {validDevices.map((device) => (
            <Marker 
              key={device.id || device["Pillar Id"]} 
              position={[parseFloat(device["Pillar Latitude"]), parseFloat(device["Pillar Longitude"])]}
              icon={device.Relay_R === 'ON' ? onIcon : offIcon}
            >
              <Popup>
                <div className="p-2 min-w-[200px]">
                  <h4 className="font-bold text-gray-900 mb-1">{device["Pillar Id"]}</h4>
                  <p className="text-sm text-gray-600 mb-2">{String(device["Location"] || 'N/A')}</p>
                  <div className="flex items-center gap-2 mb-2">
                    <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                      device.Relay_R === 'ON' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                    }`}>
                      {device.Relay_R === 'ON' ? 'ON' : 'OFF'}
                    </span>
                  </div>
                  {device.Alerts && device.Alerts !== "No Alert" && device.Alerts !== "" && (
                    <div className="mb-2">
                      <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                        device.Alerts.includes('High') ? 'bg-red-100 text-red-800' : 'bg-orange-100 text-orange-800'
                      }`}>
                        ⚠️ {device.Alerts}
                      </span>
                    </div>
                  )}
                  <div className="text-xs text-gray-500 mt-2 pt-2 border-t border-gray-100 space-y-1">
                    <div><span className="font-medium">Load:</span> {device["Total Load"] || 0} kW</div>
                    <div><span className="font-medium">Energy:</span> {device["Total Energy Consumed (kWh)"] || 0} kWh</div>
                  </div>
                </div>
              </Popup>
            </Marker>
          ))}
        </MapContainer>
      </div>
      {data.length > validDevices.length && (
        <div className="mt-3 text-sm text-gray-500 flex items-center gap-2">
          <svg className="w-4 h-4 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
          </svg>
          <span>
            {data.length - validDevices.length} device{data.length - validDevices.length !== 1 ? 's' : ''} with invalid or missing coordinates not shown
          </span>
        </div>
      )}
    </div>
  );
}
