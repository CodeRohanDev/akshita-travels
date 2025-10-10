'use client';

import { useState, useEffect } from 'react';
import { Calculator, MapPin, Calendar, Car, ArrowRight, Zap, IndianRupee, Clock, Navigation } from 'lucide-react';
import { Location, DistanceResult } from '@/types/location';
import { DistanceService } from '@/lib/distanceService';
import { PricingService, PricingResult } from '@/lib/pricingService';
import { FareEnquiryService } from '@/lib/fareEnquiryService';
import LocationPicker from './LocationPicker';

interface FareEstimate {
  vehicleType: string;
  estimatedFare: number;
  estimatedDistance?: number;
  confidence: 'high' | 'medium' | 'low';
  breakdown?: any;
}

export default function SmartFareCalculator() {
  const [tripType, setTripType] = useState<'oneway' | 'roundtrip' | 'rental'>('oneway');
  const [rentalType, setRentalType] = useState<'hourly' | 'daily'>('hourly');
  const [fromLocation, setFromLocation] = useState<Location>({ name: '', address: '' });
  const [toLocation, setToLocation] = useState<Location>({ name: '', address: '' });
  const [travelDate, setTravelDate] = useState('');
  const [returnDate, setReturnDate] = useState('');
  const [rentalDays, setRentalDays] = useState(1);
  const [selectedHours, setSelectedHours] = useState(4);
  const [mobileNumber, setMobileNumber] = useState('');

  // Calculate KM based on hours (hardcoded mapping)
  const getKmForHours = (hours: number) => {
    return hours * 10; // 2h=20km, 4h=40km, 6h=60km, etc.
  };
  const [isNightTime, setIsNightTime] = useState(false);
  const [pickupTime, setPickupTime] = useState('');
  const [dropTime, setDropTime] = useState('');
  const [isCalculating, setIsCalculating] = useState(false);
  const [fareEstimates, setFareEstimates] = useState<FareEstimate[]>([]);
  const [showResults, setShowResults] = useState(false);
  const [distance, setDistance] = useState<DistanceResult | null>(null);
  const [isCalculatingDistance, setIsCalculatingDistance] = useState(false);

  // Calculate distance when locations change
  useEffect(() => {
    if (fromLocation.name && toLocation.name && (tripType === 'oneway' || tripType === 'roundtrip')) {
      calculateDistance();
    }
  }, [fromLocation, toLocation, tripType]); // eslint-disable-line react-hooks/exhaustive-deps

  const calculateDistance = async () => {
    if (!fromLocation.name || !toLocation.name) return;

    setIsCalculatingDistance(true);
    try {
      const result = await DistanceService.calculateDistance(fromLocation, toLocation);
      setDistance(result);
    } catch (error) {
      console.error('Error calculating distance:', error);
    } finally {
      setIsCalculatingDistance(false);
    }
  };

  // Smart fare calculation using real distance and pricing service
  const calculateFares = async () => {
    if (!fromLocation.name || (tripType !== 'rental' && !toLocation.name)) return;

    setIsCalculating(true);
    setShowResults(false);

    try {
      // Get all vehicle types
      const vehicleTypes = await PricingService.getAllVehicleTypes();

      // Check if no vehicles are available
      if (vehicleTypes.length === 0) {
        setFareEstimates([]);
        setIsCalculating(false);
        setShowResults(true);
        return;
      }

      const estimates: FareEstimate[] = [];

      for (const vehicleType of vehicleTypes) {
        try {
          let pricingResult: PricingResult;

          if (tripType === 'rental') {
            if (rentalType === 'hourly') {
              const selectedKm = getKmForHours(selectedHours);
              pricingResult = await PricingService.calculateTimeKmPackagePricing(
                selectedHours,
                selectedKm,
                vehicleType,
                isNightTime
              );
            } else {
              pricingResult = await PricingService.calculateRentalPricing(
                rentalDays,
                vehicleType,
                undefined, // Use default daily rate
                0 // No expected KM for public calculator
              );
            }
          } else {
            const tripDistance = distance?.distance || 100; // Default to 100km if no distance
            pricingResult = await PricingService.calculateTripPricing(
              tripDistance,
              vehicleType,
              undefined, // Use default per km rate
              tripType === 'roundtrip'
            );
          }

          estimates.push({
            vehicleType,
            estimatedFare: pricingResult.calculatedAmount,
            estimatedDistance: distance?.distance,
            confidence: pricingResult.confidence,
            breakdown: pricingResult.breakdown
          });
        } catch (error) {
          console.warn(`Error calculating pricing for ${vehicleType}:`, error);
          // Skip this vehicle if pricing calculation fails
        }
      }

      // Sort by price (ascending)
      estimates.sort((a, b) => a.estimatedFare - b.estimatedFare);

      setFareEstimates(estimates);

      // Save fare enquiry to Firebase (non-blocking)
      const selectedKm = rentalType === 'hourly' ? getKmForHours(selectedHours) : undefined;

      FareEnquiryService.saveFareEnquiry({
        mobileNumber,
        tripType,
        rentalType: tripType === 'rental' ? rentalType : undefined,
        fromLocation: { ...fromLocation, address: fromLocation.address || '' },
        toLocation: (tripType === 'oneway' || tripType === 'roundtrip') ? { ...toLocation, address: toLocation.address || '' } : undefined,
        travelDate,
        returnDate: tripType === 'roundtrip' ? returnDate : undefined,
        rentalDays: tripType === 'rental' && rentalType === 'daily' ? rentalDays : undefined,
        selectedHours: tripType === 'rental' && rentalType === 'hourly' ? selectedHours : undefined,
        selectedKm: tripType === 'rental' && rentalType === 'hourly' ? selectedKm : undefined,
        isNightTime: tripType === 'rental' && rentalType === 'hourly' ? isNightTime : undefined,
        estimatedDistance: distance?.distance,
        fareEstimates: estimates.map(est => ({
          vehicleType: est.vehicleType,
          estimatedFare: est.estimatedFare,
          confidence: est.confidence
        })),
        source: 'smart_calculator',
        status: 'enquiry'
      }).then((result) => {
        if (result !== 'save-failed' && result !== 'firebase-not-initialized') {
          console.log('✅ Fare enquiry saved successfully:', result);
        }
      }).catch((error) => {
        console.warn('⚠️ Failed to save fare enquiry (non-blocking):', error);
      });
    } catch (error) {
      console.error('Error calculating fares:', error);
      setFareEstimates([]);
    } finally {
      setIsCalculating(false);
      setShowResults(true);
    }
  };

  const formatCurrency = (amount: number) => {
    return PricingService.formatCurrency(amount);
  };

  const getVehicleIcon = (vehicleType: string) => {
    return PricingService.getVehicleIcon(vehicleType);
  };

  const getVehicleDisplayName = (vehicleType: string) => {
    const displayNames: Record<string, string> = {
      sedan: 'Sedan',
      suv: 'SUV',
      suv_premium: 'SUV Premium',
      tempo_traveller: 'Tempo Traveller'
    };
    return displayNames[vehicleType] || vehicleType;
  };

  const getCapacityInfo = (vehicleType: string) => {
    const capacityInfo: Record<string, string> = {
      sedan: '4-5 seats • Comfortable for city travel',
      suv: '6-7 seats • Spacious for family trips',
      suv_premium: '6-7 seats • Premium luxury experience',
      tempo_traveller: '12-15 seats • Perfect for large groups'
    };
    return capacityInfo[vehicleType] || 'Standard vehicle';
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl p-6 lg:p-8">
      <div className="flex items-center mb-6">
        <Calculator className="h-6 w-6 text-blue-600 mr-3" />
        <h2 className="text-2xl font-bold text-gray-900">🚀 Smart Fare Calculator</h2>
      </div>

      <div className="space-y-6">
        {/* Trip Type Selection */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-3">Trip Type</label>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {[
              { id: 'oneway', name: 'One Way', icon: '➡️', desc: 'Single journey' },
              { id: 'roundtrip', name: 'Round Trip', icon: '🔄', desc: 'Return journey' },
              { id: 'rental', name: 'Rental', icon: '🚗', desc: 'Hourly or daily rental' }
            ].map((type) => (
              <button
                key={type.id}
                onClick={() => setTripType(type.id as any)}
                className={`p-4 border-2 rounded-xl text-left transition-all ${tripType === type.id
                  ? 'border-blue-500 bg-blue-50 shadow-md'
                  : 'border-gray-200 hover:border-blue-300 hover:bg-gray-50'
                  }`}
              >
                <div className="text-2xl mb-2">{type.icon}</div>
                <div className="font-semibold text-gray-900">{type.name}</div>
                <div className="text-sm text-gray-600">{type.desc}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Location Inputs with Google Maps */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <LocationPicker
            label="From Location"
            value={fromLocation}
            onChange={setFromLocation}
            placeholder="Search pickup location"
            required
          />

          {(tripType === 'oneway' || tripType === 'roundtrip') && (
            <LocationPicker
              label="To Location"
              value={toLocation}
              onChange={setToLocation}
              placeholder="Search drop location"
              required
            />
          )}
        </div>

        {/* Rental Configuration */}
        {tripType === 'rental' && (
          <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
            <h3 className="text-lg font-semibold text-amber-900 mb-4">🚗 Rental Configuration</h3>

            {/* Rental Type Selection */}
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">Rental Type</label>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setRentalType('hourly')}
                  className={`p-3 border-2 rounded-lg text-left transition-all ${rentalType === 'hourly'
                    ? 'border-amber-500 bg-amber-100'
                    : 'border-gray-200 hover:border-amber-300'
                    }`}
                >
                  <div className="font-semibold text-gray-900">⏰ Hourly Rental</div>
                  <div className="text-sm text-gray-600">Hour-based with KM limit</div>
                </button>
                <button
                  type="button"
                  onClick={() => setRentalType('daily')}
                  className={`p-3 border-2 rounded-lg text-left transition-all ${rentalType === 'daily'
                    ? 'border-amber-500 bg-amber-100'
                    : 'border-gray-200 hover:border-amber-300'
                    }`}
                >
                  <div className="font-semibold text-gray-900">📅 Daily Rental</div>
                  <div className="text-sm text-gray-600">Full day rental</div>
                </button>
              </div>
            </div>

            {/* Hourly Rental Options */}
            {rentalType === 'hourly' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Hours & KM Package</label>
                  <select
                    value={selectedHours}
                    onChange={(e) => setSelectedHours(parseInt(e.target.value))}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  >
                    <option value={2}>2 Hours - 20 KM</option>
                    <option value={4}>4 Hours - 40 KM</option>
                    <option value={6}>6 Hours - 60 KM</option>
                    <option value={8}>8 Hours - 80 KM</option>
                    <option value={10}>10 Hours - 100 KM</option>
                    <option value={12}>12 Hours - 120 KM</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Time Period</label>
                  <select
                    value={isNightTime ? 'night' : 'day'}
                    onChange={(e) => setIsNightTime(e.target.value === 'night')}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  >
                    <option value="day">Day Time (6 AM - 10 PM)</option>
                    <option value="night">Night Time (10 PM - 6 AM)</option>
                  </select>
                </div>
              </div>
            )}

            {/* Daily Rental Options */}
            {rentalType === 'daily' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Rental Days</label>
                  <select
                    value={rentalDays}
                    onChange={(e) => setRentalDays(parseInt(e.target.value))}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  >
                    {[1, 2, 3, 4, 5, 6, 7, 10, 14, 21, 30].map(days => (
                      <option key={days} value={days}>
                        {days} day{days > 1 ? 's' : ''}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            )}

            {/* Timing for Rentals */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  🕐 Pickup Time *
                </label>
                <input
                  type="time"
                  value={pickupTime}
                  onChange={(e) => setPickupTime(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  🕐 Drop Time *
                </label>
                <input
                  type="time"
                  value={dropTime}
                  onChange={(e) => setDropTime(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  required
                />
              </div>
            </div>

            <div className="mt-3 text-sm text-amber-700">
              {rentalType === 'hourly' ? (
                <>💡 Perfect for local sightseeing, airport transfers, or business meetings. Extra charges apply if you exceed the KM limit or time.</>
              ) : (
                <>💡 Ideal for full-day trips, outstation travel, or extended use. Includes driver and fuel.</>
              )}
            </div>
          </div>
        )}

        {/* Distance Information */}
        {(tripType === 'oneway' || tripType === 'roundtrip') && fromLocation.name && toLocation.name && (
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <Navigation className="h-4 w-4 text-blue-600 mr-2" />
                <span className="text-sm font-medium text-blue-900">
                  🚗 Smart Distance Calculation
                </span>
              </div>
              {isCalculatingDistance && (
                <div className="flex items-center text-xs text-blue-600">
                  <div className="animate-spin rounded-full h-3 w-3 border-b-2 border-blue-600 mr-1"></div>
                  Calculating...
                </div>
              )}
            </div>

            {distance ? (
              <div className="mt-3">
                <div className="grid grid-cols-2 gap-4 mb-2">
                  <div>
                    <div className="text-lg font-semibold text-blue-900">
                      {distance.distance} km
                    </div>
                    <div className="text-xs text-blue-700">
                      {tripType === 'roundtrip' ? 'One way distance' : 'Total distance'}
                    </div>
                  </div>
                  <div>
                    <div className="flex items-center text-lg font-semibold text-blue-900">
                      <Clock className="h-4 w-4 mr-1" />
                      {distance.duration}
                    </div>
                    <div className="text-xs text-blue-700">Estimated travel time</div>
                  </div>
                </div>
                {tripType === 'roundtrip' && (
                  <div className="text-xs text-blue-600 bg-blue-100 rounded px-2 py-1">
                    💡 Round trip pricing: {distance.distance * 2} km total distance
                  </div>
                )}
                <div className="text-xs text-green-600 mt-1">
                  ✅ Real-time data from Google Maps API
                </div>
              </div>
            ) : (
              <div className="mt-2 text-sm text-blue-700">
                {fromLocation.name && toLocation.name
                  ? '🔄 Calculating real-time distance and duration...'
                  : '📍 Select pickup and drop locations for automatic distance calculation'
                }
              </div>
            )}
          </div>
        )}

        {/* Date Inputs */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <Calendar className="h-4 w-4 inline mr-1" />
              {tripType === 'rental' ? 'Start Date' : 'Travel Date'}
            </label>
            <input
              type="date"
              value={travelDate}
              onChange={(e) => setTravelDate(e.target.value)}
              min={new Date().toISOString().split('T')[0]}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>

          {tripType === 'roundtrip' && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <Calendar className="h-4 w-4 inline mr-1" />
                Return Date
              </label>
              <input
                type="date"
                value={returnDate}
                onChange={(e) => setReturnDate(e.target.value)}
                min={travelDate || new Date().toISOString().split('T')[0]}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
          )}


        </div>

        {/* Mobile Number - Mandatory */}
        <div className="bg-red-50 border border-red-200 rounded-lg p-4">
          <label className="block text-sm font-medium text-red-700 mb-2">
            📱 Mobile Number *
          </label>
          <input
            type="tel"
            value={mobileNumber}
            onChange={(e) => setMobileNumber(e.target.value)}
            placeholder="Enter your mobile number"
            className="w-full px-4 py-3 border border-red-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 text-gray-900 bg-white"
            required
            pattern="[0-9]{10}"
            maxLength={10}
          />
          <p className="text-xs text-red-600 mt-1">Required to get fare estimates and booking updates</p>
        </div>

        {/* Calculate Button */}
        <button
          onClick={calculateFares}
          disabled={isCalculating || !fromLocation.name || !mobileNumber || mobileNumber.length !== 10 || ((tripType === 'oneway' || tripType === 'roundtrip') && !toLocation.name) || (tripType === 'rental' && (!pickupTime || !dropTime))}
          className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-4 px-6 rounded-xl font-semibold text-lg hover:from-blue-700 hover:to-purple-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
        >
          {isCalculating ? (
            <>
              <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-3"></div>
              Calculating Smart Fares...
            </>
          ) : (
            <>
              <Zap className="h-5 w-5 mr-2" />
              Get Instant Fare Estimates
              <ArrowRight className="h-5 w-5 ml-2" />
            </>
          )}
        </button>

        {/* Results */}
        {showResults && (
          <div className="mt-8 space-y-4">
            {fareEstimates.length > 0 ? (
              <>
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold text-gray-900">💰 Estimated Fares</h3>
                  <div className="text-sm text-gray-600">
                    {tripType === 'rental' ? (
                      rentalType === 'hourly'
                        ? `${selectedHours}h / ${getKmForHours(selectedHours)}km ${isNightTime ? '(Night)' : '(Day)'}`
                        : `${rentalDays} day${rentalDays > 1 ? 's' : ''} rental`
                    ) : tripType === 'roundtrip' ? 'Round trip' : 'One way'} • {fromLocation.name}
                    {(tripType === 'oneway' || tripType === 'roundtrip') && ` → ${toLocation.name}`}
                    {distance && ` • ${distance.distance} km`}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {fareEstimates.map((estimate, index) => (
                    <div
                      key={estimate.vehicleType}
                      className={`border-2 rounded-xl p-4 transition-all hover:shadow-lg ${index === 0 ? 'border-green-400 bg-green-50' : 'border-gray-200 hover:border-blue-300'
                        }`}
                    >
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center">
                          <span className="text-2xl mr-3">{getVehicleIcon(estimate.vehicleType)}</span>
                          <div>
                            <div className="font-semibold text-gray-900">{getVehicleDisplayName(estimate.vehicleType)}</div>
                            <div className="text-xs text-gray-600">{getCapacityInfo(estimate.vehicleType)}</div>
                          </div>
                        </div>
                        {index === 0 && (
                          <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full">
                            💰 Best Value
                          </span>
                        )}
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="text-2xl font-bold text-gray-900">
                          {formatCurrency(estimate.estimatedFare)}
                        </div>
                        <div className="text-right">
                          <div className={`text-xs px-2 py-1 rounded-full ${estimate.confidence === 'high' ? 'bg-green-100 text-green-800' :
                            estimate.confidence === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                              'bg-red-100 text-red-800'
                            }`}>
                            {estimate.confidence} confidence
                          </div>
                        </div>
                      </div>

                      <div className="mt-3 text-xs text-gray-600">
                        {tripType === 'rental' && rentalType === 'hourly' && estimate.breakdown?.extraInfo ? (
                          <div className="space-y-1">
                            <div>
                              {estimate.breakdown.extraInfo.isPackage
                                ? `Package: ${estimate.breakdown.extraInfo.packageHours}h / ${estimate.breakdown.extraInfo.packageKm}km`
                                : `Hourly rate: ${selectedHours}h / ${getKmForHours(selectedHours)}km`
                              }
                            </div>
                            <div className="text-amber-600">
                              Extra KM: ₹{estimate.breakdown.extraInfo.extraKmRate}/km
                              {estimate.breakdown.extraInfo.isNightTime && ' (Night charges)'}
                            </div>
                          </div>
                        ) : (
                          'Simple transparent pricing • No hidden charges'
                        )}
                      </div>

                      <a
                        href={`/enquiry?tripType=${tripType}&vehicleType=${encodeURIComponent(estimate.vehicleType)}&from=${encodeURIComponent(fromLocation.name)}&to=${encodeURIComponent(toLocation?.name || '')}&date=${travelDate}&rentalType=${rentalType}&days=${rentalDays}&hours=${selectedHours}&km=${getKmForHours(selectedHours)}&nightTime=${isNightTime}`}
                        className="w-full mt-4 bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors block text-center"
                      >
                        Book {getVehicleDisplayName(estimate.vehicleType)}
                      </a>
                    </div>
                  ))}
                </div>

                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <div className="flex items-start">
                    <IndianRupee className="h-5 w-5 text-blue-600 mt-0.5 mr-3 flex-shrink-0" />
                    <div className="text-sm text-blue-800">
                      <strong>🚀 Smart Pricing Features:</strong>
                      <ul className="mt-2 ml-4 list-disc text-xs">
                        <li>Real-time distance calculation with Google Maps API</li>
                        <li>Time + KM packages with day/night pricing</li>
                        <li>Transparent pricing with detailed breakdown</li>
                        <li>No base fare - pay only for time and distance</li>
                        <li>No hidden charges or additional fees</li>
                        <li>GPS-based location selection for accuracy</li>
                        <li>Traffic-aware travel time estimation</li>
                        <li>24/7 customer support and trip assistance</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </>
            ) : (
              /* No Vehicles Available */
              <div className="text-center py-12">
                <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Car className="h-10 w-10 text-gray-400" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">No Vehicles Available</h3>
                <p className="text-gray-600 mb-6 max-w-md mx-auto">
                  We currently don&apos;t have any vehicles available for booking. Our fleet is being updated or all vehicles are currently in use.
                </p>
                <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 max-w-md mx-auto">
                  <div className="flex items-start">
                    <div className="text-amber-600 mr-3 mt-0.5">⚠️</div>
                    <div className="text-sm text-amber-800">
                      <strong>What you can do:</strong>
                      <ul className="mt-2 ml-4 list-disc text-xs">
                        <li>Try again later as our fleet availability changes frequently</li>
                        <li>Contact us directly for special arrangements</li>
                        <li>Check back tomorrow for updated vehicle availability</li>
                        <li>Consider flexible travel dates for better availability</li>
                      </ul>
                    </div>
                  </div>
                </div>
                <div className="mt-6 space-y-3">
                  <button
                    onClick={calculateFares}
                    className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    🔄 Check Again
                  </button>
                  <div className="text-sm text-gray-500">
                    Last checked: {new Date().toLocaleTimeString()}
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}