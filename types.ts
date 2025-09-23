import { LatLngExpression } from 'leaflet';
import { Feature, Geometry } from 'geojson';

export enum ProjectTimeline {
  NEAR = 'Near Term (1-2 years)',
  MID = 'Mid Term (3-5 years)',
  LONG = 'Long Term (5+ years)',
}

export interface Project {
  id: string;
  name: string;
  timeline: ProjectTimeline;
  description: string;
  feature: Feature<Geometry>;
}

export interface Landmark {
  id: string;
  name: string;
  position: LatLngExpression;
}

export type ModalState = 
  | { type: 'project.new'; feature: Feature<Geometry> }
  | { type: 'project.edit'; project: Project }
  | { type: 'landmark'; latlng: LatLngExpression }
  | null;