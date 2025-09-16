"use client";

import { useEffect, useRef, useState } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import * as turf from "@turf/turf";

const ESRI_SATELLITE = 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}';

interface LeafletMapComponentProps {
  onAreaCalculated?: (area: number) => void;
}

export default function LeafletMapComponent({ onAreaCalculated }: LeafletMapComponentProps) {
  const mapRef = useRef<HTMLDivElement>(null);
  const [area, setArea] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [points, setPoints] = useState<Array<[number, number]>>([]);
  const [mapObj, setMapObj] = useState<L.Map | null>(null);
  const [polygonLayer, setPolygonLayer] = useState<L.Polygon | null>(null);
  const [markers, setMarkers] = useState<L.Marker[]>([]);
  const [isDrawing, setIsDrawing] = useState<boolean>(false);
  const [showLocationPopup, setShowLocationPopup] = useState<boolean>(true);
  const [locationRequested, setLocationRequested] = useState<boolean>(false);

  useEffect(() => {
    if (!mapRef.current || typeof window === 'undefined') return;
    
    try {
      const map = L.map(mapRef.current, {
        center: [28.61, 77.23],
        zoom: 18,
        zoomControl: true,
        preferCanvas: true,
      });
      setMapObj(map);
      
      // Add satellite tiles
      L.tileLayer(ESRI_SATELLITE, { 
        attribution: '© Esri',
        maxZoom: 22,
      }).addTo(map);

      // Custom icon for corner markers
      const cornerIcon = L.divIcon({
        className: 'corner-marker',
        html: '<div style="background-color: #ff4444; width: 12px; height: 12px; border-radius: 50%; border: 2px solid white; box-shadow: 0 2px 4px rgba(0,0,0,0.3);"></div>',
        iconSize: [16, 16],
        iconAnchor: [8, 8]
      });

      // Enhanced map click handler for polygon
      function handleClick(e: L.LeafletMouseEvent) {
        const latlng: [number, number] = [e.latlng.lat, e.latlng.lng];
        setPoints((prev) => [...prev, latlng]);
        setIsDrawing(true);
        
        // Add visual marker for each click
        const marker = L.marker(latlng, { icon: cornerIcon })
          .addTo(map)
          .bindTooltip(`Corner ${points.length + 1}`, { permanent: true, direction: 'top' });
        
        setMarkers(prev => [...prev, marker]);
        
        // Visual feedback
        L.circle(latlng, {
          radius: 2,
          color: '#ff4444',
          fillColor: '#ff4444',
          fillOpacity: 0.8,
          weight: 2
        }).addTo(map);
      }
      map.on('click', handleClick);

      return () => {
        map.off('click', handleClick);
        map.remove();
      };
    } catch (err) {
      setError("Failed to initialize map. Please refresh the page.");
      console.error("Map initialization error:", err);
    }
  }, []);

  // Draw polygon and calculate area with enhanced visuals
  useEffect(() => {
    if (!mapObj || typeof window === 'undefined') return;
    
    try {
      if (polygonLayer) {
        mapObj.removeLayer(polygonLayer);
      }
      
      if (points.length >= 2) {
        // Draw lines connecting the points
        const polyline = L.polyline(points, { 
          color: '#2563eb', 
          weight: 3,
          opacity: 0.8,
          dashArray: points.length < 3 ? '5, 5' : undefined 
        }).addTo(mapObj);
        
        // If we have 3+ points, create a proper polygon
        if (points.length >= 3) {
          const poly = L.polygon(points, { 
            color: '#2563eb', 
            fillColor: '#3b82f6',
            fillOpacity: 0.2,
            weight: 3
          }).addTo(mapObj);
          setPolygonLayer(poly);
          
          // Calculate area using Turf
          const turfPoly = turf.polygon([[...points.map(([lat, lng]) => [lng, lat]), [points[0][1], points[0][0]]]]);
          const calculatedArea = turf.area(turfPoly);
          setArea(calculatedArea);
          
          if (onAreaCalculated) {
            onAreaCalculated(calculatedArea);
          }
        } else {
          setPolygonLayer(polyline as any); // Store the polyline temporarily
          setArea(null);
          if (onAreaCalculated) {
            onAreaCalculated(0);
          }
        }
      } else {
        setArea(null);
        if (onAreaCalculated) {
          onAreaCalculated(0);
        }
      }
    } catch (err) {
      setError("Error calculating area. Please try again.");
      console.error("Area calculation error:", err);
    }
  }, [points, mapObj]);

  // Function to handle location request
  const handleAllowLocation = () => {
    setShowLocationPopup(false);
    setLocationRequested(true);
    
    if (navigator.geolocation && mapObj) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          mapObj.setView([pos.coords.latitude, pos.coords.longitude], 19);
          const userMarker = L.marker([pos.coords.latitude, pos.coords.longitude])
            .addTo(mapObj)
            .bindPopup("📍 You are here! Start clicking roof corners.")
            .openPopup();
          // Remove user marker after 3 seconds to avoid confusion
          setTimeout(() => {
            if (mapObj.hasLayer(userMarker)) {
              mapObj.removeLayer(userMarker);
            }
          }, 3000);
        },
        () => {
          setError("Geolocation denied or unavailable. You can manually navigate to your location.");
        },
        {
          enableHighAccuracy: true,
          timeout: 10000,
          maximumAge: 60000
        }
      );
    } else {
      setError("Geolocation not supported by your browser. You can manually navigate to your location.");
    }
  };

  // Function to skip location and use manual navigation
  const handleSkipLocation = () => {
    setShowLocationPopup(false);
    setLocationRequested(true);
  };

  // Enhanced reset function
  function handleReset() {
    try {
      setPoints([]);
      setArea(null);
      setIsDrawing(false);
      
      // Remove polygon/polyline
      if (polygonLayer && mapObj) {
        mapObj.removeLayer(polygonLayer);
        setPolygonLayer(null);
      }
      
      // Remove all markers
      markers.forEach(marker => {
        if (mapObj && mapObj.hasLayer(marker)) {
          mapObj.removeLayer(marker);
        }
      });
      setMarkers([]);
      
      // Clear all other layers except base tiles
      if (mapObj) {
        mapObj.eachLayer((layer) => {
          if (layer instanceof L.Circle || layer instanceof L.Polyline) {
            mapObj.removeLayer(layer);
          }
        });
      }
      
      // Reset the area in parent component
      if (onAreaCalculated) {
        onAreaCalculated(0);
      }
    } catch (err) {
      setError("Error resetting polygon. Please refresh the page.");
      console.error("Reset error:", err);
    }
  }

  // Function to complete polygon (connect last point to first)
  function handleComplete() {
    if (points.length >= 3 && mapObj) {
      // The polygon is automatically completed in the drawing effect
      setIsDrawing(false);
    }
  }

  return (
    <div>
      {/* Location Permission Popup */}
      {showLocationPopup && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 max-w-md mx-4 shadow-2xl">
            <div className="text-center">
              <div className="mb-4">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <span className="text-2xl">📍</span>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  Enable Location Access
                </h3>
                <p className="text-gray-600">
                  We'd like to automatically center the map on your location for the best roof measurement experience.
                </p>
              </div>
              
              <div className="space-y-3">
                <button
                  onClick={handleAllowLocation}
                  className="w-full px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
                >
                  📍 Allow Location Access
                </button>
                <button
                  onClick={handleSkipLocation}
                  className="w-full px-4 py-3 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors font-medium"
                >
                  🗺️ Skip & Navigate Manually
                </button>
              </div>
              
              <p className="text-xs text-gray-500 mt-3">
                You can manually zoom and pan to your location if you prefer
              </p>
            </div>
          </div>
        </div>
      )}

      <div className="mb-4 p-4 bg-blue-50 rounded-xl border border-blue-200">
        <h3 className="text-lg font-bold mb-2 text-blue-700">🏠 How to measure your roof area:</h3>
        <ol className="list-decimal list-inside text-blue-900 space-y-2">
          <li><strong>Allow location access</strong> when prompted for best satellite view.</li>
          <li><strong>Zoom in closely</strong> to your roof using the map controls.</li>
          <li><strong>Click precisely on each roof corner</strong> - you'll see red markers appear.</li>
          <li><strong>Need at least 3 corners</strong> to create a roof area polygon.</li>
          <li><strong>Click "Complete Polygon"</strong> when you've marked all corners.</li>
          <li><strong>Use "Reset"</strong> to start over if needed.</li>
        </ol>
        <div className="mt-3 p-2 bg-blue-100 rounded">
          <p className="text-sm text-blue-800">
            💡 <strong>Tip:</strong> For accurate measurements, make sure to click exactly on the roof edges as seen in the satellite image.
          </p>
        </div>
      </div>
      
      <div ref={mapRef} style={{ 
        width: "100%", 
        height: "500px", 
        borderRadius: "1rem", 
        boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
        border: "2px solid #e5e7eb",
        cursor: isDrawing ? "crosshair" : "grab"
      }} />
      
      <div className="mt-4 p-4 bg-gray-50 rounded-xl border">
        {error && (
          <div className="mb-3 p-3 bg-red-50 rounded-lg border border-red-200">
            <p className="text-red-700 font-semibold">⚠️ {error}</p>
          </div>
        )}
        
        {!mapObj && !error && (
          <div className="mb-3 p-3 bg-blue-50 rounded-lg border border-blue-200">
            <p className="text-blue-700 font-semibold">🔄 Initializing satellite map...</p>
          </div>
        )}
        
        <div className="flex flex-wrap gap-2 mb-3">
          <button 
            className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors font-medium"
            onClick={handleReset}
          >
            🔄 Reset Polygon
          </button>
          
          {points.length >= 3 && (
            <button 
              className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-medium"
              onClick={handleComplete}
            >
              ✅ Complete Polygon
            </button>
          )}
          
          {locationRequested && (
            <button 
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
              onClick={handleAllowLocation}
            >
              📍 Go to My Location
            </button>
          )}
        </div>
        
        <div className="space-y-2">
          <div className="flex items-center justify-between p-2 bg-white rounded border">
            <span className="text-gray-700">📍 Corner points marked:</span>
            <span className="font-bold text-blue-600">{points.length}</span>
          </div>
          
          {points.length > 0 && points.length < 3 && (
            <p className="text-amber-700 font-medium">
              🔶 Need {3 - points.length} more corner{3 - points.length !== 1 ? 's' : ''} to create roof area
            </p>
          )}
          
          {area !== null && area > 0 ? (
            <div className="p-3 bg-green-50 rounded-lg border border-green-200">
              <p className="font-bold text-green-800 text-lg">
                ✅ Roof Area: {area.toFixed(2)} m² ({(area * 10.764).toFixed(0)} sq ft)
              </p>
            </div>
          ) : (
            <p className="text-gray-600 italic">
              🖊️ {points.length === 0 ? 'Click on roof corners to start measuring' : 'Keep clicking corners to outline your roof'}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}