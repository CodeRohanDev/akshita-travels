'use client';

import { createContext, useContext, useEffect, useState, ReactNode } from 'react';

interface GoogleMapsContextType {
  isLoaded: boolean;
  isLoading: boolean;
  error: string | null;
  autocompleteService: any;
  placesService: any;
}

const GoogleMapsContext = createContext<GoogleMapsContextType>({
  isLoaded: false,
  isLoading: false,
  error: null,
  autocompleteService: null,
  placesService: null
});

export const useGoogleMaps = () => useContext(GoogleMapsContext);

// Declare Google Maps types
declare global {
  interface Window {
    google: any;
    initGoogleMaps: () => void;
  }
}

interface GoogleMapsProviderProps {
  children: ReactNode;
}

export function GoogleMapsProvider({ children }: GoogleMapsProviderProps) {
  const [isLoaded, setIsLoaded] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [autocompleteService, setAutocompleteService] = useState<any>(null);
  const [placesService, setPlacesService] = useState<any>(null);

  useEffect(() => {
    const loadGoogleMaps = () => {
      // Check if API key is available
      if (!process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY) {
        console.warn('Google Maps API key not configured');
        setError('Google Maps API key not configured');
        return;
      }

      // Check if already loaded
      if (window.google && window.google.maps && window.google.maps.places) {
        console.log('Google Maps already loaded, initializing services');
        initializeServices();
        return;
      }

      // Check if already loading
      if (isLoading) {
        console.log('Google Maps already loading...');
        return;
      }

      // Check if script already exists
      const existingScript = document.querySelector('script[src*="maps.googleapis.com"]');
      if (existingScript) {
        console.log('Google Maps script already exists, waiting for load');
        setIsLoading(true);
        return;
      }

      console.log('Loading Google Maps API...');
      setIsLoading(true);
      setError(null);

      const script = document.createElement('script');
      script.src = `https://maps.googleapis.com/maps/api/js?key=${process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY}&libraries=places&callback=initGoogleMaps`;
      script.async = true;
      script.defer = true;

      script.onerror = (error) => {
        console.error('Failed to load Google Maps API:', error);
        setError('Failed to load Google Maps API');
        setIsLoading(false);
      };

      // Set a timeout to handle cases where callback doesn't fire
      const timeoutId = setTimeout(() => {
        if (!isLoaded) {
          console.warn('Google Maps API callback timeout');
          setError('Google Maps API loading timeout');
          setIsLoading(false);
        }
      }, 15000); // 15 second timeout

      window.initGoogleMaps = () => {
        clearTimeout(timeoutId);
        console.log('Google Maps callback fired, initializing services');
        initializeServices();
      };

      document.head.appendChild(script);
    };

    const initializeServices = () => {
      try {
        if (window.google && window.google.maps && window.google.maps.places) {
          console.log('Initializing Google Places services');
          
          const autoService = new window.google.maps.places.AutocompleteService();
          const placesServiceDiv = document.createElement('div');
          const placeService = new window.google.maps.places.PlacesService(placesServiceDiv);
          
          setAutocompleteService(autoService);
          setPlacesService(placeService);
          setIsLoaded(true);
          setIsLoading(false);
          setError(null);
          
          console.log('Google Places services initialized successfully');
        } else {
          throw new Error('Google Maps or Places API not available');
        }
      } catch (error) {
        console.error('Error initializing Google services:', error);
        setError('Error initializing Google services');
        setIsLoading(false);
      }
    };

    loadGoogleMaps();
  }, [isLoading, isLoaded]);

  const value = {
    isLoaded,
    isLoading,
    error,
    autocompleteService,
    placesService
  };

  return (
    <GoogleMapsContext.Provider value={value}>
      {children}
    </GoogleMapsContext.Provider>
  );
}