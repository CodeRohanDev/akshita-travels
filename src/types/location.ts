export interface Location {
  name: string;
  address?: string;
  coordinates?: {
    lat: number;
    lng: number;
  };
}

export interface DistanceResult {
  distance: number; // in kilometers
  duration: string; // estimated duration
  route?: string; // route description
}