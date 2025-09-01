'use client';

import { useState, useEffect } from 'react';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { PackageService } from '@/lib/packageService';
import { TourPackage } from '@/types/package';
import { Package, CheckCircle, AlertCircle, RefreshCw } from 'lucide-react';

export default function TestPackagesPage() {
  const [packages, setPackages] = useState<TourPackage[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [testResults, setTestResults] = useState<string[]>([]);

  const addResult = (message: string) => {
    setTestResults(prev => [...prev, message]);
  };

  const testPackageService = async () => {
    setLoading(true);
    setError(null);
    setTestResults([]);

    try {
      addResult('🔍 Testing package service...');

      // Test getAllPackages
      addResult('📦 Fetching all packages...');
      const allPackages = await PackageService.getAllPackages();
      addResult(`✅ Found ${allPackages.length} total packages`);

      // Test getFeaturedPackages
      addResult('⭐ Fetching featured packages...');
      const featuredPackages = await PackageService.getFeaturedPackages(3);
      addResult(`✅ Found ${featuredPackages.length} featured packages`);

      // Test categories
      const categories = ['beach', 'mountain', 'heritage', 'adventure', 'wildlife', 'cultural'];
      for (const category of categories) {
        const categoryPackages = await PackageService.getPackagesByCategory(category);
        addResult(`📂 ${category}: ${categoryPackages.length} packages`);
      }

      // Validate package structure
      if (allPackages.length > 0) {
        const samplePackage = allPackages[0];
        addResult('🔍 Validating package structure...');
        
        const requiredFields = ['id', 'packageName', 'destination', 'pricePerPerson', 'duration', 'maxCapacity'];
        const missingFields = requiredFields.filter(field => !samplePackage[field as keyof TourPackage]);
        
        if (missingFields.length === 0) {
          addResult('✅ Package structure validation passed');
        } else {
          addResult(`❌ Missing fields: ${missingFields.join(', ')}`);
        }

        // Check accommodation and meals logic
        if (samplePackage.roomIncluded) {
          if (samplePackage.accommodationType && samplePackage.accommodationType !== 'none') {
            addResult('✅ Accommodation logic: Correctly configured');
          } else {
            addResult('⚠️ Accommodation logic: Type should be set when included');
          }
        } else {
          if (samplePackage.accommodationType === 'none') {
            addResult('✅ Accommodation logic: Correctly disabled');
          } else {
            addResult('⚠️ Accommodation logic: Should be "none" when disabled');
          }
        }

        if (samplePackage.mealsIncluded) {
          if (samplePackage.mealPlan && samplePackage.mealPlan !== 'none') {
            addResult('✅ Meals logic: Correctly configured');
          } else {
            addResult('⚠️ Meals logic: Plan should be set when included');
          }
        } else {
          if (samplePackage.mealPlan === 'none') {
            addResult('✅ Meals logic: Correctly disabled');
          } else {
            addResult('⚠️ Meals logic: Should be "none" when disabled');
          }
        }

        // Check pickup points
        if (samplePackage.pickupPoints && samplePackage.pickupPoints.length > 0) {
          addResult(`✅ Pickup points: ${samplePackage.pickupPoints.length} configured`);
        } else {
          addResult('ℹ️ Pickup points: None configured');
        }
      }

      setPackages(allPackages);
      addResult('🎉 Package service test completed successfully!');

    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Unknown error';
      setError(errorMessage);
      addResult(`❌ Test failed: ${errorMessage}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-4 flex items-center">
            <Package className="h-8 w-8 mr-3 text-blue-600" />
            Package Service Test
          </h1>
          <p className="text-gray-600">
            Test the package service functionality and data integrity
          </p>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-8">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-semibold text-gray-900">Service Test</h2>
            <button
              onClick={testPackageService}
              disabled={loading}
              className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors flex items-center"
            >
              {loading ? (
                <>
                  <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
                  Testing...
                </>
              ) : (
                <>
                  <Package className="h-4 w-4 mr-2" />
                  Run Test
                </>
              )}
            </button>
          </div>

          {/* Test Results */}
          {testResults.length > 0 && (
            <div className="mb-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Test Results</h3>
              <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 max-h-96 overflow-y-auto">
                <div className="space-y-2">
                  {testResults.map((result, index) => (
                    <div key={index} className="flex items-start text-sm">
                      <span className="font-mono text-gray-500 mr-2 flex-shrink-0">
                        {String(index + 1).padStart(2, '0')}:
                      </span>
                      <span className={
                        result.includes('✅') ? 'text-green-700' :
                        result.includes('❌') ? 'text-red-700' :
                        result.includes('⚠️') ? 'text-yellow-700' :
                        result.includes('🎉') ? 'text-purple-700 font-semibold' :
                        'text-gray-700'
                      }>
                        {result}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Error Display */}
          {error && (
            <div className="mb-6">
              <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                <div className="flex items-start">
                  <AlertCircle className="h-5 w-5 text-red-600 mr-2 mt-0.5 flex-shrink-0" />
                  <div>
                    <h3 className="font-medium text-red-900">Test Error</h3>
                    <p className="text-red-700 mt-1">{error}</p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Package Display Test */}
        {packages.length > 0 && (
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-6">
              Package Display Test ({packages.length} packages)
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {packages.slice(0, 6).map((pkg) => (
                <div key={pkg.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                  <div className="flex items-center justify-between mb-3">
                    <div className="text-4xl">{pkg.image}</div>
                    <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                      pkg.badge === 'Popular' ? 'bg-red-100 text-red-700' :
                      pkg.badge === 'Best Value' ? 'bg-green-100 text-green-700' :
                      pkg.badge === 'Premium' ? 'bg-purple-100 text-purple-700' :
                      pkg.badge === 'Budget' ? 'bg-gray-100 text-gray-700' :
                      'bg-blue-100 text-blue-700'
                    }`}>
                      {pkg.badge}
                    </span>
                  </div>
                  
                  <h3 className="font-semibold text-gray-900 mb-2">{pkg.packageName}</h3>
                  <p className="text-sm text-gray-600 mb-2">📍 {pkg.destination}</p>
                  <p className="text-sm text-gray-600 mb-2">⏱️ {pkg.duration}</p>
                  <p className="text-sm text-gray-600 mb-2">👥 {pkg.maxCapacity} people</p>
                  
                  <div className="flex justify-between items-center mb-3">
                    <span className="text-lg font-bold text-gray-900">₹{pkg.pricePerPerson.toLocaleString()}</span>
                    <span className="text-sm text-gray-500">{pkg.category}</span>
                  </div>

                  <div className="space-y-1 mb-3">
                    <div className="flex items-center text-xs">
                      <CheckCircle className="h-3 w-3 text-green-500 mr-1" />
                      <span className={pkg.roomIncluded ? 'text-green-600' : 'text-gray-500'}>
                        Accommodation: {pkg.roomIncluded ? `${pkg.accommodationType} (${pkg.roomType})` : 'Not included'}
                      </span>
                    </div>
                    <div className="flex items-center text-xs">
                      <CheckCircle className="h-3 w-3 text-green-500 mr-1" />
                      <span className={pkg.mealsIncluded ? 'text-green-600' : 'text-gray-500'}>
                        Meals: {pkg.mealsIncluded ? pkg.mealPlan?.replace('_', ' ') : 'Not included'}
                      </span>
                    </div>
                    <div className="flex items-center text-xs">
                      <CheckCircle className="h-3 w-3 text-green-500 mr-1" />
                      <span className="text-green-600">Transport: {pkg.transportMode}</span>
                    </div>
                  </div>

                  {pkg.pickupPoints && pkg.pickupPoints.length > 0 && (
                    <div className="text-xs text-gray-600">
                      📍 {pkg.pickupPoints.length} pickup point{pkg.pickupPoints.length !== 1 ? 's' : ''}
                    </div>
                  )}
                </div>
              ))}
            </div>

            {packages.length > 6 && (
              <div className="text-center mt-6">
                <p className="text-gray-600">
                  Showing 6 of {packages.length} packages. 
                  <a href="/packages" className="text-blue-600 hover:text-blue-700 ml-1">
                    View all packages →
                  </a>
                </p>
              </div>
            )}
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
}