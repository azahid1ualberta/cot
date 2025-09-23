import React, { forwardRef, useMemo } from 'react';
import { MapContainer as LeafletMapContainer, TileLayer, FeatureGroup, GeoJSON, Marker, Popup, useMapEvents } from 'react-leaflet';
import { EditControl } from 'react-leaflet-draw';
import L, { LatLngExpression } from 'leaflet';
import { Feature, Geometry } from 'geojson';
import { Project, Landmark } from '../types';
import { TORONTO_COORDINATES, TIMELINE_COLORS, MAP_URL_TEMPLATE, MAP_ATTRIBUTION } from '../constants';
import { LandmarkIcon } from './Icons';

interface MapContainerProps {
  projects: Project[];
  landmarks: Landmark[];
  onShapeDrawn: (feature: Feature<Geometry>) => void;
  isAddingLandmark: boolean;
  onMapClick: (latlng: LatLngExpression) => void;
}

const landmarkLeafletIcon = L.divIcon({
  html: `<div class="p-1">${LandmarkIcon}</div>`,
  className: 'bg-transparent border-0',
  iconSize: [24, 24],
  iconAnchor: [12, 24],
});

function MapEvents({ isAddingLandmark, onMapClick }: { isAddingLandmark: boolean, onMapClick: (latlng: LatLngExpression) => void }) {
  const map = useMapEvents({
    click(e) {
      if (isAddingLandmark) {
        onMapClick(e.latlng);
      }
    },
  });

  // Use a class for the cursor for cleaner CSS management
  const container = map.getContainer();
  if (isAddingLandmark) {
    container.classList.add('crosshair-cursor-enabled');
  } else {
    container.classList.remove('crosshair-cursor-enabled');
  }

  return null;
}


export const MapContainer = forwardRef<HTMLDivElement, MapContainerProps>(
  ({ projects, landmarks, onShapeDrawn, isAddingLandmark, onMapClick }, ref) => {

    const handleCreated = (e: any) => {
        const layer = e.layer;
        const feature = layer.toGeoJSON() as Feature<Geometry>;
        
        // This is the fix: By removing the layer leaflet-draw creates, we ensure
        // that the only shape on the map is the one rendered by React from the
        // projects state. This prevents duplicate layers and ensures deletion works.
        layer.remove();

        onShapeDrawn(feature);
    };
    
    const landmarkMarkers = useMemo(() => {
        return landmarks.map((landmark) => (
            <Marker key={landmark.id} position={landmark.position} icon={landmarkLeafletIcon}>
                <Popup>
                    <div className="font-sans font-bold text-base">{landmark.name}</div>
                </Popup>
            </Marker>
        ));
    }, [landmarks]);

    return (
      <div ref={ref} className="h-full w-full">
        <LeafletMapContainer center={TORONTO_COORDINATES} zoom={12} scrollWheelZoom={true}>
          <TileLayer url={MAP_URL_TEMPLATE} attribution={MAP_ATTRIBUTION} />
          <FeatureGroup>
            <EditControl
              position="topright"
              onCreated={handleCreated}
              draw={{
                polygon: true,
                polyline: true,
                marker: true,
                rectangle: false,
                circle: false,
                circlemarker: false,
              }}
              edit={{
                edit: false,
                remove: false,
              }}
            />
          </FeatureGroup>
          
          {projects.map((project) => (
            <GeoJSON
              key={project.id}
              data={project.feature}
              style={() => ({
                color: TIMELINE_COLORS[project.timeline],
                weight: 3,
                opacity: 0.8,
                fillOpacity: 0.4,
              })}
            >
              <Popup>
                <div className="font-sans">
                  <h3 className="font-bold text-lg mb-1">{project.name}</h3>
                  <p className="font-semibold text-sm text-gray-600">{project.timeline}</p>
                  <p className="mt-2 text-gray-800">{project.description}</p>
                </div>
              </Popup>
            </GeoJSON>
          ))}

          {landmarkMarkers}
          <MapEvents isAddingLandmark={isAddingLandmark} onMapClick={onMapClick} />
        </LeafletMapContainer>
      </div>
    );
  }
);
