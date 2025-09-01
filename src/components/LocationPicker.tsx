'use client';

import { useState, useEffect, useRef } from 'react';
import { Location } from '@/types/location';
import { useGoogleMaps } from '@/contexts/GoogleMapsContext';
import { MapPin, Search, Navigation, X, Loader2 } from 'lucide-react';

interface LocationPickerProps {
  label: string;
  value: Location;
  onChange: (location: Location) => void;
  placeholder?: string;
  required?: boolean;
}

interface GooglePlace {
  place_id: string;
  description: string;
  structured_formatting: {
    main_text: string;
    secondary_text: string;
  };
  types: string[];
}

export default function LocationPicker({ label, value, onChange, placeholder, required = false }: LocationPickerProps) {
  const { isLoaded, isLoading: googleLoading, error, autocompleteService, placesService } = useGoogleMaps();
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [predictions, setPredictions] = useState<GooglePlace[]>([]);
  const [fallbackLocations, setFallbackLocations] = useState<string[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);
  const searchTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Popular Indian cities for fallback
  const popularCities = [
    'Mumbai', 'Delhi', 'Bangalore', 'Hyderabad', 'Ahmedabad', 'Chennai', 'Kolkata', 'Surat',
    'Pune', 'Jaipur', 'Lucknow', 'Kanpur', 'Nagpur', 'Indore', 'Thane', 'Bhopal',
    'Visakhapatnam', 'Pimpri-Chinchwad', 'Patna', 'Vadodara', 'Ghaziabad', 'Ludhiana',
    'Agra', 'Nashik', 'Faridabad', 'Meerut', 'Rajkot', 'Kalyan-Dombivali', 'Vasai-Virar',
    'Varanasi', 'Srinagar', 'Aurangabad', 'Dhanbad', 'Amritsar', 'Navi Mumbai', 'Allahabad',
    'Ranchi', 'Howrah', 'Coimbatore', 'Jabalpur', 'Gwalior', 'Vijayawada', 'Jodhpur',
    'Madurai', 'Raipur', 'Kota', 'Guwahati', 'Chandigarh', 'Solapur', 'Hubli-Dharwad'
  ];

  // Search for places using Google Places API or fallback database
  useEffect(() => {
    if (!searchTerm.trim()) {
      setPredictions([]);
      setFallbackLocations([]);
      setHasSearched(false);
      return;
    }

    setHasSearched(true);

    // Clear previous timeout
    if (searchTimeoutRef.current) {
      clearTimeout(searchTimeoutRef.current);
    }

    // Debounce search
    searchTimeoutRef.current = setTimeout(() => {
      if (isLoaded && autocompleteService) {
        // Use Google Places API
        setIsSearching(true);

        const request = {
          input: searchTerm,
          componentRestrictions: { country: 'in' }, // Restrict to India
          types: ['geocode', 'establishment'], // Include cities, areas, and establishments
        };

        autocompleteService.getPlacePredictions(
          request,
          (predictions: GooglePlace[] | null, status: any) => {
            setIsSearching(false);
            if (status === window.google.maps.places.PlacesServiceStatus.OK && predictions) {
              setPredictions(predictions.slice(0, 10)); // Limit to 10 results
              setFallbackLocations([]);
            } else {
              setPredictions([]);
              // Fallback to local database if Google API fails
              const fallback = popularCities.filter(city =>
                city.toLowerCase().includes(searchTerm.toLowerCase())
              ).slice(0, 10);
              setFallbackLocations(fallback);
            }
          }
        );
      } else {
        // Use fallback database
        setIsSearching(true);
        setTimeout(() => {
          const results = popularCities.filter(city =>
            city.toLowerCase().includes(searchTerm.toLowerCase())
          ).slice(0, 10);
          setFallbackLocations(results);
          setPredictions([]);
          setIsSearching(false);
        }, 200); // Simulate API delay
      }
    }, 300);

    return () => {
      if (searchTimeoutRef.current) {
        clearTimeout(searchTimeoutRef.current);
      }
    };
  }, [searchTerm, isLoaded, autocompleteService]);

  const handleLocationSelect = (place: GooglePlace) => {
    if (!placesService) return;

    setIsSearching(true);

    // Get detailed place information
    placesService.getDetails(
      {
        placeId: place.place_id,
        fields: ['name', 'formatted_address', 'geometry', 'place_id']
      },
      (placeDetails: any, status: any) => {
        setIsSearching(false);

        if (status === window.google.maps.places.PlacesServiceStatus.OK && placeDetails) {
          const location: Location = {
            name: placeDetails.name || place.structured_formatting.main_text,
            address: placeDetails.formatted_address,
            coordinates: placeDetails.geometry?.location ? {
              lat: placeDetails.geometry.location.lat(),
              lng: placeDetails.geometry.location.lng()
            } : undefined
          };

          onChange(location);
        } else {
          // Fallback to basic info from prediction
          onChange({
            name: place.structured_formatting.main_text,
            address: place.description
          });
        }

        setIsOpen(false);
        setSearchTerm('');
        setPredictions([]);
        setHasSearched(false);
      }
    );
  };

  const handleFallbackLocationSelect = (cityName: string) => {
    onChange({
      name: cityName,
      address: cityName
    });
    setIsOpen(false);
    setSearchTerm('');
    setFallbackLocations([]);
    setHasSearched(false);
  };

  const handleCustomLocation = () => {
    if (searchTerm.trim()) {
      onChange({
        name: searchTerm.trim(),
        address: searchTerm.trim()
      });
      setIsOpen(false);
      setSearchTerm('');
      setPredictions([]);
      setFallbackLocations([]);
      setHasSearched(false);
    }
  };

  const clearLocation = () => {
    onChange({ name: '', address: '' });
  };

  return (
    <div className="relative">
      <label className="block text-sm font-medium text-gray-700 mb-2">
        {label} {required && <span className="text-red-500">*</span>}
      </label>

      <div className="relative">
        <div
          onClick={() => setIsOpen(true)}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus-within:ring-2 focus-within:ring-blue-500 focus-within:border-blue-500 bg-white cursor-pointer transition-colors hover:border-gray-400"
        >
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-start flex-1 min-w-0">
              <MapPin className="h-5 w-5 text-gray-400 mr-3 flex-shrink-0 mt-0.5" />
              <div className="flex-1 min-w-0">
                {value.name ? (
                  <div className="space-y-1">
                    <div className="text-sm font-medium text-gray-900 break-words leading-tight">
                      {value.name}
                    </div>
                    {value.address && value.address !== value.name && (
                      <div className="text-xs text-gray-500 break-words leading-tight">
                        {value.address}
                      </div>
                    )}
                    {value.coordinates && (
                      <div className="flex items-center">
                        <Navigation className="h-3 w-3 text-green-500 mr-1 flex-shrink-0" />
                        <span className="text-xs text-green-600">GPS coordinates available</span>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="text-gray-500 py-1">{placeholder || 'Select location'}</div>
                )}
              </div>
            </div>
            {value.name && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  clearLocation();
                }}
                className="p-1 text-gray-400 hover:text-gray-600 rounded flex-shrink-0"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>

        {/* Dropdown */}
        {isOpen && (
          <div className="absolute z-50 w-full mt-1 bg-white border border-gray-300 rounded-lg shadow-lg max-h-80 overflow-hidden">
            {/* Search Input */}
            <div className="p-3 border-b border-gray-200">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Search by city, area, or landmark"
                  className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-gray-900 bg-white placeholder-gray-500 text-sm"
                  autoFocus
                />
              </div>
            </div>

            {/* Location Options */}
            <div className="max-h-60 overflow-y-auto">
              {/* Loading State */}
              {isSearching && (
                <div className="px-4 py-8 text-center text-gray-500">
                  <Loader2 className="h-6 w-6 text-blue-500 mx-auto mb-2 animate-spin" />
                  <p className="text-sm">Searching locations...</p>
                </div>
              )}

              {/* Google Places Results */}
              {!isSearching && predictions.length > 0 && predictions.map((place) => (
                <button
                  key={place.place_id}
                  type="button"
                  onClick={() => handleLocationSelect(place)}
                  className="w-full px-4 py-3 text-left hover:bg-gray-50 border-b border-gray-100 last:border-b-0 flex items-start gap-3"
                >
                  <MapPin className="h-4 w-4 text-gray-400 flex-shrink-0 mt-0.5" />
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-medium text-gray-900 break-words leading-tight">
                      {place.structured_formatting.main_text}
                    </div>
                    <div className="text-xs text-gray-500 break-words leading-tight mt-0.5">
                      {place.structured_formatting.secondary_text}
                    </div>
                  </div>
                  <Navigation className="h-3 w-3 text-green-500 flex-shrink-0 mt-0.5" />
                </button>
              ))}

              {/* Fallback Database Results */}
              {!isSearching && fallbackLocations.length > 0 && fallbackLocations.map((city, index) => (
                <button
                  key={`${city}-${index}`}
                  type="button"
                  onClick={() => handleFallbackLocationSelect(city)}
                  className="w-full px-4 py-3 text-left hover:bg-gray-50 border-b border-gray-100 last:border-b-0 flex items-start gap-3"
                >
                  <MapPin className="h-4 w-4 text-gray-400 flex-shrink-0 mt-0.5" />
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-medium text-gray-900 break-words leading-tight">
                      {city}
                    </div>
                    <div className="text-xs text-gray-500 break-words leading-tight mt-0.5">
                      Major city in India
                    </div>
                  </div>
                </button>
              ))}

              {/* Custom Location Option */}
              {searchTerm && hasSearched && !isSearching && predictions.length === 0 && fallbackLocations.length === 0 && (
                <button
                  type="button"
                  onClick={handleCustomLocation}
                  className="w-full px-4 py-3 text-left hover:bg-gray-50 border-b border-gray-100 flex items-start gap-3"
                >
                  <MapPin className="h-4 w-4 text-blue-500 flex-shrink-0 mt-0.5" />
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-medium text-gray-900 break-words leading-tight">
                      Add &quot;{searchTerm}&quot;
                    </div>
                    <div className="text-xs text-gray-500 break-words leading-tight mt-0.5">
                      Custom location
                    </div>
                  </div>
                </button>
              )}

              {/* No Results */}
              {!isSearching && hasSearched && searchTerm && predictions.length === 0 && fallbackLocations.length === 0 && (
                <div className="px-4 py-8 text-center text-gray-500">
                  <Search className="h-8 w-8 text-gray-300 mx-auto mb-2" />
                  <p className="text-sm">No locations found for &quot;{searchTerm}&quot;</p>
                  <p className="text-xs text-gray-400 mt-1">
                    Try a different search term or add as custom location
                  </p>
                </div>
              )}

              {/* Initial State - No Search Term */}
              {!isSearching && !hasSearched && !searchTerm && predictions.length === 0 && fallbackLocations.length === 0 && (
                <div className="px-4 py-8 text-center text-gray-500">
                  <Search className="h-8 w-8 text-gray-300 mx-auto mb-2" />
                  <p className="text-sm">Start typing to search locations</p>
                  <p className="text-xs text-gray-400 mt-1">
                    {isLoaded ? '🌍 Google Maps API active • Real-time location search' : 'Major Indian cities available'}
                  </p>
                  {error && (
                    <p className="text-xs text-orange-500 mt-2">
                      Using offline database • {error}
                    </p>
                  )}
                </div>
              )}

              {/* API Loading - only show if we haven't searched yet and Google is loading */}
              {googleLoading && !searchTerm && (
                <div className="px-4 py-8 text-center text-gray-500">
                  <Loader2 className="h-6 w-6 text-blue-500 mx-auto mb-2 animate-spin" />
                  <p className="text-sm">Loading Google location services...</p>
                  <p className="text-xs text-gray-400 mt-1">
                    This will enable worldwide location search
                  </p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Overlay to close dropdown */}
        {isOpen && (
          <div
            className="fixed inset-0 z-40"
            onClick={() => {
              setIsOpen(false);
              setSearchTerm('');
              setPredictions([]);
              setFallbackLocations([]);
              setHasSearched(false);
            }}
          />
        )}
      </div>
    </div>
  );
}