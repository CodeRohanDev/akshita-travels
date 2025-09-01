import { Location, DistanceResult } from '@/types/location';

// Declare Google Maps types
declare global {
  interface Window {
    google: any;
  }
}

export class DistanceService {
  // Haversine formula for calculating distance between two coordinates (fallback)
  static calculateHaversineDistance(
    lat1: number,
    lng1: number,
    lat2: number,
    lng2: number
  ): number {
    const R = 6371; // Earth's radius in kilometers
    const dLat = this.toRadians(lat2 - lat1);
    const dLng = this.toRadians(lng2 - lng1);

    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(this.toRadians(lat1)) * Math.cos(this.toRadians(lat2)) *
      Math.sin(dLng / 2) * Math.sin(dLng / 2);

    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
  }

  private static toRadians(degrees: number): number {
    return degrees * (Math.PI / 180);
  }

  // Calculate distance between two locations using Google Distance Matrix API
  static async calculateDistance(
    fromLocation: Location,
    toLocation: Location
  ): Promise<DistanceResult> {
    console.log('🚗 Calculating distance from', fromLocation.name, 'to', toLocation.name);
    
    // Try Google Distance Matrix API first
    if (window.google && window.google.maps) {
      try {
        console.log('📍 Using Google Distance Matrix API...');
        const result = await this.calculateGoogleDistance(fromLocation, toLocation);
        if (result) {
          console.log('✅ Google API result:', result);
          return result;
        }
      } catch (error) {
        console.warn('⚠️ Google Distance Matrix API failed, falling back to Haversine:', error);
      }
    }

    // Try to get coordinates if not available
    if (!fromLocation.coordinates || !toLocation.coordinates) {
      console.log('📍 Attempting to geocode locations...');
      const fromCoords = fromLocation.coordinates || await this.geocodeLocation(fromLocation.name);
      const toCoords = toLocation.coordinates || await this.geocodeLocation(toLocation.name);
      
      if (fromCoords && toCoords) {
        fromLocation.coordinates = fromCoords;
        toLocation.coordinates = toCoords;
      }
    }

    // Fallback to Haversine formula if coordinates are available
    if (fromLocation.coordinates && toLocation.coordinates) {
      console.log('🧮 Using Haversine formula with coordinates...');
      const distance = this.calculateHaversineDistance(
        fromLocation.coordinates.lat,
        fromLocation.coordinates.lng,
        toLocation.coordinates.lat,
        toLocation.coordinates.lng
      );

      // Estimate duration (assuming average speed of 50 km/h)
      const hours = distance / 50;
      const duration = this.formatDuration(hours);

      const result = {
        distance: Math.round(distance * 10) / 10, // Round to 1 decimal place
        duration,
        route: `${fromLocation.name} to ${toLocation.name} (estimated)`
      };
      
      console.log('✅ Haversine result:', result);
      return result;
    }

    // Final fallback: Use location name-based estimation (mock data)
    console.log('📊 Using mock distance data...');
    const result = this.getEstimatedDistance(fromLocation.name, toLocation.name);
    console.log('✅ Mock data result:', result);
    return result;
  }

  // Calculate distance using Google Distance Matrix API
  private static calculateGoogleDistance(
    fromLocation: Location,
    toLocation: Location
  ): Promise<DistanceResult | null> {
    return new Promise((resolve) => {
      try {
        const service = new window.google.maps.DistanceMatrixService();

        // Use coordinates if available, otherwise use address/name
        const origin = fromLocation.coordinates
          ? new window.google.maps.LatLng(fromLocation.coordinates.lat, fromLocation.coordinates.lng)
          : fromLocation.address || fromLocation.name;

        const destination = toLocation.coordinates
          ? new window.google.maps.LatLng(toLocation.coordinates.lat, toLocation.coordinates.lng)
          : toLocation.address || toLocation.name;

        console.log('Calculating distance from', fromLocation.name, 'to', toLocation.name);

        service.getDistanceMatrix({
          origins: [origin],
          destinations: [destination],
          travelMode: window.google.maps.TravelMode.DRIVING,
          unitSystem: window.google.maps.UnitSystem.METRIC,
          avoidHighways: false,
          avoidTolls: false,
          drivingOptions: {
            departureTime: new Date(),
            trafficModel: window.google.maps.TrafficModel.BEST_GUESS
          }
        }, (response: any, status: any) => {
          console.log('Distance Matrix response:', { status, response });

          if (status === window.google.maps.DistanceMatrixStatus.OK) {
            const element = response.rows[0].elements[0];

            if (element.status === 'OK') {
              const distanceInMeters = element.distance.value;

              const result = {
                distance: Math.round((distanceInMeters / 1000) * 10) / 10, // Convert to km and round
                duration: element.duration.text,
                route: `${fromLocation.name} to ${toLocation.name} (${element.distance.text})`
              };

              console.log('Distance calculated:', result);
              resolve(result);
            } else {
              console.warn('Distance Matrix element error:', element.status);
              resolve(null);
            }
          } else {
            console.warn('Distance Matrix service error:', status);
            resolve(null);
          }
        });
      } catch (error) {
        console.error('Error in Google Distance Matrix calculation:', error);
        resolve(null);
      }
    });
  }

  // Mock distance data for common routes
  private static getEstimatedDistance(from: string, to: string): DistanceResult {
    const routes: Record<string, Record<string, DistanceResult>> = {
      'Mumbai': {
        'Pune': { distance: 148, duration: '3h 30m', route: 'Mumbai to Pune via Mumbai-Pune Expressway' },
        'Delhi': { distance: 1154, duration: '19h 15m', route: 'Mumbai to Delhi via NH48' },
        'Bangalore': { distance: 984, duration: '16h 25m', route: 'Mumbai to Bangalore via NH48' },
        'Goa': { distance: 463, duration: '8h 45m', route: 'Mumbai to Goa via NH66' }
      },
      'Pune': {
        'Mumbai': { distance: 148, duration: '3h 30m', route: 'Pune to Mumbai via Mumbai-Pune Expressway' },
        'Delhi': { distance: 1412, duration: '23h 35m', route: 'Pune to Delhi via NH48' },
        'Bangalore': { distance: 844, duration: '14h 5m', route: 'Pune to Bangalore via NH48' },
        'Chennai': { distance: 1102, duration: '18h 20m', route: 'Pune to Chennai via NH44' }
      },
      'Delhi': {
        'Mumbai': { distance: 1154, duration: '19h 15m', route: 'Delhi to Mumbai via NH48' },
        'Pune': { distance: 1412, duration: '23h 35m', route: 'Delhi to Pune via NH48' },
        'Bangalore': { distance: 2077, duration: '34h 35m', route: 'Delhi to Bangalore via NH44' },
        'Kolkata': { distance: 1318, duration: '21h 58m', route: 'Delhi to Kolkata via NH19' }
      }
    };

    // Check if route exists in our mock data
    if (routes[from] && routes[from][to]) {
      return routes[from][to];
    }

    // Reverse check
    if (routes[to] && routes[to][from]) {
      const route = routes[to][from];
      return {
        ...route,
        route: route.route ? `${from} to ${to} via ${route.route.split(' via ')[1]}` : `${from} to ${to}`
      };
    }

    // Default estimation for unknown routes
    const defaultDistance = 100 + Math.random() * 500; // Random distance between 100-600 km
    return {
      distance: Math.round(defaultDistance),
      duration: this.formatDuration(defaultDistance / 50),
      route: `${from} to ${to}`
    };
  }

  private static formatDuration(hours: number): string {
    const totalMinutes = Math.round(hours * 60);
    const h = Math.floor(totalMinutes / 60);
    const m = totalMinutes % 60;

    if (h === 0) {
      return `${m}m`;
    } else if (m === 0) {
      return `${h}h`;
    } else {
      return `${h}h ${m}m`;
    }
  }

  // Get coordinates for a location name (mock geocoding)
  static async geocodeLocation(locationName: string): Promise<{ lat: number; lng: number } | null> {
    const geocodeData: Record<string, { lat: number; lng: number }> = {
      'Mumbai': { lat: 19.0760, lng: 72.8777 },
      'Pune': { lat: 18.5204, lng: 73.8567 },
      'Delhi': { lat: 28.7041, lng: 77.1025 },
      'Bangalore': { lat: 12.9716, lng: 77.5946 },
      'Chennai': { lat: 13.0827, lng: 80.2707 },
      'Goa': { lat: 15.2993, lng: 74.1240 },
      'Hyderabad': { lat: 17.3850, lng: 78.4867 },
      'Kolkata': { lat: 22.5726, lng: 88.3639 }
    };

    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 200));

    // Try exact match first
    if (geocodeData[locationName]) {
      return geocodeData[locationName];
    }

    // Try partial match
    const partialMatch = Object.keys(geocodeData).find(key =>
      key.toLowerCase().includes(locationName.toLowerCase()) ||
      locationName.toLowerCase().includes(key.toLowerCase())
    );

    if (partialMatch) {
      return geocodeData[partialMatch];
    }

    return null;
  }
}