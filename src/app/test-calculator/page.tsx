import PublicFareCalculator from '@/components/PublicFareCalculator';
import { GoogleMapsProvider } from '@/contexts/GoogleMapsContext';

export default function TestCalculatorPage() {
  return (
    <GoogleMapsProvider>
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-4xl mx-auto px-4">
          <div className="mb-8 text-center">
            <h1 className="text-3xl font-bold text-gray-900 mb-4">
              🚀 Smart Fare Calculator Test
            </h1>
            <p className="text-gray-600">
              Test the Google Maps integration for location selection and automatic fare calculation
            </p>
          </div>
          
          <PublicFareCalculator />
          
          <div className="mt-8 bg-white rounded-lg p-6 shadow-sm">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Google Maps Integration Features</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div>
              <h3 className="font-medium text-gray-800 mb-2">Location Selection:</h3>
              <ul className="text-gray-600 space-y-1">
                <li>• Real-time location search with Google Places API</li>
                <li>• GPS coordinates extraction for accuracy</li>
                <li>• Fallback to offline database if API fails</li>
                <li>• Support for cities, landmarks, and addresses</li>
              </ul>
            </div>
            <div>
              <h3 className="font-medium text-gray-800 mb-2">Distance Calculation:</h3>
              <ul className="text-gray-600 space-y-1">
                <li>• Google Distance Matrix API for real distances</li>
                <li>• Traffic-aware travel time estimation</li>
                <li>• Automatic round trip calculations</li>
                <li>• Fallback to Haversine formula if needed</li>
              </ul>
            </div>
          </div>
          
          <div className="mt-4 p-3 bg-blue-50 border border-blue-200 rounded-lg">
            <div className="text-sm text-blue-800">
              <strong>API Status:</strong>
              <div className="mt-1">
                API Key: {process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY ? '✅ Configured' : '❌ Missing'}
              </div>
            </div>
          </div>
          </div>
        </div>
      </div>
    </GoogleMapsProvider>
  );
}