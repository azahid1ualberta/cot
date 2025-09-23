
import { LatLngExpression } from 'leaflet';
import { ProjectTimeline } from './types';

export const TORONTO_COORDINATES: LatLngExpression = [43.6532, -79.3832];

export const TIMELINE_COLORS: Record<ProjectTimeline, string> = {
  [ProjectTimeline.NEAR]: '#4ade80', // green-400
  [ProjectTimeline.MID]: '#facc15', // yellow-400
  [ProjectTimeline.LONG]: '#f87171', // red-400
};

export const MAP_URL_TEMPLATE = "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png";
export const MAP_ATTRIBUTION = '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors';
