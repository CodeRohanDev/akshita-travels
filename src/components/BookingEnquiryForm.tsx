'use client';

import { useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import { 
  Calendar, 
  Users, 
  Phone, 
  Mail, 
  User, 
  Clock, 
  MessageSquare,
  Car,
  Luggage,
  Send,
  CheckCircle,
  AlertCircle,
  Loader
} from 'lucide-react';
import { BookingFormData } from '@/types/booking';
import { BookingService } from '@/lib/bookingService';
import { PricingService } from '@/lib/pricingService';
import { DistanceService } from '@/lib/distanceService';
import LocationPicker from './LocationPicker';

interface BookingEnquiryFormProps {
  initialData?: Partial<BookingFormData>;
  onSuccess?: (bookingId: string) => void;
}

export default function BookingEnquiryForm({ initialData, onSuccess }: BookingEnquiryFormProps) {
  const searchParams = useSearchParams();
  const [isClient, setIsClient] = useState(false);
  
  // Prevent hydration issues
  useEffect(() => {
    setIsClient(true);
  }, []);
  
  // Get URL parameters for pre-filling form
  const urlTripType = searchParams?.get('tripType') as 'oneway' | 'roundtrip' | 'rental' || 'oneway';
  const urlVehicleType = searchParams?.get('vehicleType') || '';
  const urlFromLocation = searchParams?.get('from') || '';
  const urlToLocation = searchParams?.get('to') || '';
  const urlDate = searchParams?.get('date') || '';
  const urlDays = searchParams?.get('days') || '1';

  const [formData, setFormData] = useState<BookingFormData>(() => ({
    tripType: urlTripType || 'oneway',
    fromLocation: { name: urlFromLocation || '', address: urlFromLocation || '' },
    toLocation: { name: urlToLocation || '', address: urlToLocation || '' },
    travelDate: urlDate || '',
    returnDate: '',
    rentalDays: parseInt(urlDays) || 1,
    customerName: '',
    customerEmail: '',
    customerPhone: '',
    alternatePhone: '',
    vehicleType: urlVehicleType || '',
    numberOfMembers: 1,
    specialRequirements: '',
    pickupTime: '',
    dropTime: '',
    luggage: 'medium',
    acPreference: true,
    ...initialData
  }));

  const [availableVehicles, setAvailableVehicles] = useState<string[]>([]);
  const [estimatedFare, setEstimatedFare] = useState<number | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errors, setErrors] = useState<string[]>([]);
  const [isCalculatingFare, setIsCalculatingFare] = useState(false);

  // Load available vehicles
  useEffect(() => {
    const loadVehicles = async () => {
      try {
        const vehicles = await PricingService.getAllVehicleTypes();
        setAvailableVehicles(vehicles);
        if (vehicles.length > 0 && !formData.vehicleType) {
          setFormData(prev => ({ ...prev, vehicleType: vehicles[0] }));
        }
      } catch (error) {
        console.error('Error loading vehicles:', error);
      }
    };
    loadVehicles();
  }, []);

  // Calculate estimated fare when relevant fields change
  useEffect(() => {
    const calculateFare = async () => {
      if (
        formData.fromLocation.name && 
        (formData.tripType === 'rental' || formData.toLocation?.name) &&
        formData.vehicleType &&
        formData.travelDate
      ) {
        setIsCalculatingFare(true);
        try {
          if (formData.tripType === 'rental') {
            const result = await PricingService.calculateRentalPricing(
              formData.rentalDays || 1,
              formData.vehicleType
            );
            setEstimatedFare(result.calculatedAmount);
          } else {
            // Calculate distance first
            const distance = await DistanceService.calculateDistance(
              formData.fromLocation,
              formData.toLocation!
            );
            
            const result = await PricingService.calculateTripPricing(
              distance.distance,
              formData.vehicleType,
              undefined,
              undefined,
              true,
              formData.tripType === 'roundtrip'
            );
            setEstimatedFare(result.calculatedAmount);
          }
        } catch (error) {
          console.error('Error calculating fare:', error);
          setEstimatedFare(null);
        } finally {
          setIsCalculatingFare(false);
        }
      }
    };

    const debounceTimer = setTimeout(calculateFare, 1000);
    return () => clearTimeout(debounceTimer);
  }, [
    formData.fromLocation,
    formData.toLocation,
    formData.vehicleType,
    formData.tripType,
    formData.rentalDays,
    formData.travelDate
  ]);

  const handleInputChange = (field: keyof BookingFormData, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    setErrors([]);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate form data
    const validationErrors = BookingService.validateBookingData(formData);
    if (validationErrors.length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsSubmitting(true);
    setErrors([]);

    try {
      // Format phone numbers and clean data
      const formattedData: BookingFormData = {
        ...formData,
        customerPhone: BookingService.formatPhoneNumber(formData.customerPhone),
        // Only include alternatePhone if it has a value
        ...(formData.alternatePhone && formData.alternatePhone.trim() 
          ? { alternatePhone: BookingService.formatPhoneNumber(formData.alternatePhone) }
          : {}),
        // Ensure email is not undefined
        customerEmail: formData.customerEmail || '',
        // Ensure special requirements is not undefined
        specialRequirements: formData.specialRequirements || ''
      };

      const bookingId = await BookingService.createBookingEnquiry(formattedData);
      setIsSubmitted(true);
      onSuccess?.(bookingId);
    } catch (error) {
      console.error('Error submitting booking:', error);
      setErrors(['Failed to submit booking enquiry. Please try again.']);
    } finally {
      setIsSubmitting(false);
    }
  };

  // Show loading during hydration to prevent hydration mismatch
  if (!isClient) {
    return (
      <div className="bg-white rounded-2xl shadow-xl p-6 lg:p-8">
        <div className="animate-pulse">
          <div className="h-6 bg-gray-300 rounded w-1/3 mb-6"></div>
          <div className="space-y-4">
            <div className="h-4 bg-gray-300 rounded w-1/4"></div>
            <div className="h-12 bg-gray-300 rounded"></div>
            <div className="h-4 bg-gray-300 rounded w-1/4"></div>
            <div className="h-12 bg-gray-300 rounded"></div>
          </div>
        </div>
      </div>
    );
  }

  if (isSubmitted) {
    return (
      <div className="bg-white rounded-2xl shadow-xl p-8 text-center">
        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle className="h-8 w-8 text-green-600" />
        </div>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Booking Enquiry Submitted!</h2>
        <p className="text-gray-600 mb-6">
          Thank you for your booking enquiry. We have received your request and will contact you shortly 
          to confirm the details and provide you with the final quote.
        </p>
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
          <h3 className="font-semibold text-blue-900 mb-2">What happens next?</h3>
          <ul className="text-sm text-blue-800 space-y-1">
            <li>• Our team will review your booking request</li>
            <li>• We&apos;ll contact you within 2-4 hours to confirm availability</li>
            <li>• Final pricing and payment details will be shared</li>
            <li>• You&apos;ll receive booking confirmation via email/SMS</li>
          </ul>
        </div>
        <button
          onClick={() => {
            setIsSubmitted(false);
            setFormData({
              tripType: 'oneway',
              fromLocation: { name: '', address: '' },
              toLocation: { name: '', address: '' },
              travelDate: '',
              returnDate: '',
              rentalDays: 1,
              customerName: '',
              customerEmail: '',
              customerPhone: '',
              alternatePhone: '',
              vehicleType: availableVehicles[0] || '',
              numberOfMembers: 1,
              specialRequirements: '',
              pickupTime: '',
              dropTime: '',
              luggage: 'medium',
              acPreference: true
            });
          }}
          className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
        >
          Submit Another Enquiry
        </button>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl shadow-xl p-6 lg:p-8">
      <div className="flex items-center mb-6">
        <Send className="h-6 w-6 text-blue-600 mr-3" />
        <h2 className="text-2xl font-bold text-gray-900">Book Your Trip</h2>
      </div>

      {errors.length > 0 && (
        <div className="mb-6 bg-red-50 border border-red-200 rounded-lg p-4">
          <div className="flex items-start">
            <AlertCircle className="h-5 w-5 text-red-600 mt-0.5 mr-3 flex-shrink-0" />
            <div>
              <h3 className="font-medium text-red-800 mb-2">Please fix the following errors:</h3>
              <ul className="text-sm text-red-700 space-y-1">
                {errors.map((error, index) => (
                  <li key={index}>• {error}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Trip Type Selection */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-3">Trip Type *</label>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {[
              { id: 'oneway', name: 'One Way', icon: '➡️', desc: 'Single journey' },
              { id: 'roundtrip', name: 'Round Trip', icon: '🔄', desc: 'Return journey' },
              { id: 'rental', name: 'Car Rental', icon: '🚗', desc: 'Daily rental' }
            ].map((type) => (
              <button
                key={type.id}
                type="button"
                onClick={() => handleInputChange('tripType', type.id)}
                className={`p-4 border-2 rounded-xl text-left transition-all ${
                  formData.tripType === type.id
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

        {/* Location Inputs */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <LocationPicker
            label="Pickup Location *"
            value={formData.fromLocation}
            onChange={(location) => handleInputChange('fromLocation', location)}
            placeholder="Enter pickup location"
            required
          />
          
          {formData.tripType !== 'rental' && (
            <LocationPicker
              label="Drop Location *"
              value={formData.toLocation || { name: '', address: '' }}
              onChange={(location) => handleInputChange('toLocation', location)}
              placeholder="Enter drop location"
              required
            />
          )}
        </div>

        {/* Date Inputs */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <Calendar className="h-4 w-4 inline mr-1" />
              {formData.tripType === 'rental' ? 'Start Date *' : 'Travel Date *'}
            </label>
            <input
              type="date"
              value={formData.travelDate}
              onChange={(e) => handleInputChange('travelDate', e.target.value)}
              min={new Date().toISOString().split('T')[0]}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              required
            />
          </div>
          
          {formData.tripType === 'roundtrip' && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <Calendar className="h-4 w-4 inline mr-1" />
                Return Date *
              </label>
              <input
                type="date"
                value={formData.returnDate}
                onChange={(e) => handleInputChange('returnDate', e.target.value)}
                min={formData.travelDate || new Date().toISOString().split('T')[0]}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                required
              />
            </div>
          )}

          {formData.tripType === 'rental' && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <Car className="h-4 w-4 inline mr-1" />
                Rental Days *
              </label>
              <select
                value={formData.rentalDays}
                onChange={(e) => handleInputChange('rentalDays', parseInt(e.target.value))}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                required
              >
                {[1, 2, 3, 4, 5, 6, 7, 10, 14, 21, 30].map(days => (
                  <option key={days} value={days}>
                    {days} day{days > 1 ? 's' : ''}
                  </option>
                ))}
              </select>
            </div>
          )}
        </div>

        {/* Customer Details */}
        <div className="border-t border-gray-200 pt-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Customer Details</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <User className="h-4 w-4 inline mr-1" />
                Full Name *
              </label>
              <input
                key="customer-name"
                type="text"
                value={formData.customerName}
                onChange={(e) => handleInputChange('customerName', e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="Enter your full name"
                autoComplete="name"
                suppressHydrationWarning
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <Mail className="h-4 w-4 inline mr-1" />
                Email Address
              </label>
              <input
                key="customer-email"
                type="email"
                value={formData.customerEmail}
                onChange={(e) => handleInputChange('customerEmail', e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="Enter your email (optional)"
                autoComplete="email"
                suppressHydrationWarning
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <Phone className="h-4 w-4 inline mr-1" />
                Phone Number *
              </label>
              <input
                key="customer-phone"
                type="tel"
                value={formData.customerPhone}
                onChange={(e) => handleInputChange('customerPhone', e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="+91 9015700304"
                autoComplete="tel"
                suppressHydrationWarning
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <Phone className="h-4 w-4 inline mr-1" />
                Alternate Phone
              </label>
              <input
                key="alternate-phone"
                type="tel"
                value={formData.alternatePhone || ''}
                onChange={(e) => handleInputChange('alternatePhone', e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="Alternate contact number"
                autoComplete="tel"
                suppressHydrationWarning
              />
            </div>
          </div>
        </div>

        {/* Trip Preferences */}
        <div className="border-t border-gray-200 pt-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Trip Preferences</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <Car className="h-4 w-4 inline mr-1" />
                Preferred Vehicle
              </label>
              <select
                value={formData.vehicleType}
                onChange={(e) => handleInputChange('vehicleType', e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="">Any suitable vehicle</option>
                {availableVehicles.map(vehicle => (
                  <option key={vehicle} value={vehicle}>{vehicle}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <Users className="h-4 w-4 inline mr-1" />
                Number of Members *
              </label>
              <select
                value={formData.numberOfMembers}
                onChange={(e) => handleInputChange('numberOfMembers', parseInt(e.target.value))}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                required
              >
                {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 12, 15, 20, 25, 30].map(count => (
                  <option key={count} value={count}>{count} member{count > 1 ? 's' : ''}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <Clock className="h-4 w-4 inline mr-1" />
                Preferred Pickup Time
              </label>
              <input
                type="time"
                value={formData.pickupTime}
                onChange={(e) => handleInputChange('pickupTime', e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <Luggage className="h-4 w-4 inline mr-1" />
                Luggage
              </label>
              <select
                value={formData.luggage}
                onChange={(e) => handleInputChange('luggage', e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="light">Light (1-2 bags)</option>
                <option value="medium">Medium (3-5 bags)</option>
                <option value="heavy">Heavy (6+ bags)</option>
              </select>
            </div>
          </div>

          <div className="mt-4">
            <div className="flex items-center">
              <input
                type="checkbox"
                id="acPreference"
                checked={formData.acPreference}
                onChange={(e) => handleInputChange('acPreference', e.target.checked)}
                className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
              />
              <label htmlFor="acPreference" className="ml-2 text-sm text-gray-700">
                Air Conditioning preferred
              </label>
            </div>
          </div>
        </div>

        {/* Special Requirements */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            <MessageSquare className="h-4 w-4 inline mr-1" />
            Special Requirements
          </label>
          <textarea
            value={formData.specialRequirements}
            onChange={(e) => handleInputChange('specialRequirements', e.target.value)}
            rows={3}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            placeholder="Any special requirements, stops, or additional information..."
          />
        </div>

        {/* Estimated Fare */}
        {estimatedFare && (
          <div className="bg-green-50 border border-green-200 rounded-lg p-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-semibold text-green-900">Estimated Fare</h3>
                <p className="text-sm text-green-700">
                  This is an approximate cost. Final pricing will be confirmed by our team.
                </p>
              </div>
              <div className="text-2xl font-bold text-green-900">
                {isCalculatingFare ? (
                  <Loader className="h-6 w-6 animate-spin" />
                ) : (
                  `₹${estimatedFare.toLocaleString()}`
                )}
              </div>
            </div>
          </div>
        )}

        {/* Submit Button */}
        <button
          type="submit"
          disabled={isSubmitting || availableVehicles.length === 0}
          className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-4 px-6 rounded-xl font-semibold text-lg hover:from-blue-700 hover:to-purple-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
        >
          {isSubmitting ? (
            <>
              <Loader className="h-5 w-5 animate-spin mr-3" />
              Submitting Enquiry...
            </>
          ) : (
            <>
              <Send className="h-5 w-5 mr-2" />
              Submit Booking Enquiry
            </>
          )}
        </button>

        {availableVehicles.length === 0 && (
          <div className="text-center text-red-600 text-sm">
            No vehicles are currently available. Please try again later or contact us directly.
          </div>
        )}
      </form>
    </div>
  );
}