'use client';

import { Suspense } from 'react';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import BookingEnquiryForm from '@/components/BookingEnquiryForm';
import { GoogleMapsProvider } from '@/contexts/GoogleMapsContext';
import { ArrowLeft, Calendar, MapPin, Car } from 'lucide-react';
import Link from 'next/link';

export default function EnquiryPage() {
  const handleBookingSuccess = (bookingId: string) => {
    console.log('Booking enquiry submitted successfully:', bookingId);
    // Could redirect to a thank you page or show success message
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />

      {/* Header */}
      <div className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <Link
              href="/"
              className="flex items-center text-gray-600 hover:text-gray-900 transition-colors"
            >
              <ArrowLeft className="h-5 w-5 mr-2" />
              Back to Home
            </Link>
            <div className="text-right">
              <h1 className="text-2xl font-bold text-gray-900">Book Your Trip</h1>
              <p className="text-gray-600">Submit your travel enquiry and get instant quotes</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Booking Form */}
          <div className="lg:col-span-2">
            <GoogleMapsProvider>
              <Suspense fallback={<div className="animate-pulse bg-gray-200 h-96 rounded-2xl"></div>}>
                <BookingEnquiryForm onSuccess={handleBookingSuccess} />
              </Suspense>
            </GoogleMapsProvider>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Trip Types */}
            <div className="bg-white rounded-2xl shadow-sm p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Trip Types Available</h3>
              <div className="space-y-4">
                <div className="flex items-center p-3 bg-blue-50 rounded-lg">
                  <MapPin className="h-5 w-5 text-blue-600 mr-3" />
                  <div>
                    <div className="font-medium text-gray-900">One Way</div>
                    <div className="text-sm text-gray-600">Single journey trips</div>
                  </div>
                </div>
                <div className="flex items-center p-3 bg-green-50 rounded-lg">
                  <Calendar className="h-5 w-5 text-green-600 mr-3" />
                  <div>
                    <div className="font-medium text-gray-900">Round Trip</div>
                    <div className="text-sm text-gray-600">Return journey with discounts</div>
                  </div>
                </div>
                <div className="flex items-center p-3 bg-purple-50 rounded-lg">
                  <Car className="h-5 w-5 text-purple-600 mr-3" />
                  <div>
                    <div className="font-medium text-gray-900">Car Rental</div>
                    <div className="text-sm text-gray-600">Daily rental options</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Why Book With Us */}
            <div className="bg-white rounded-2xl shadow-sm p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Why Book With Us?</h3>
              <div className="space-y-3">
                <div className="flex items-start">
                  <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                  <div className="text-sm text-gray-600">Instant fare estimates with smart pricing</div>
                </div>
                <div className="flex items-start">
                  <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                  <div className="text-sm text-gray-600">24/7 customer support and assistance</div>
                </div>
                <div className="flex items-start">
                  <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                  <div className="text-sm text-gray-600">Verified vehicles and professional drivers</div>
                </div>
                <div className="flex items-start">
                  <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                  <div className="text-sm text-gray-600">Flexible cancellation and rescheduling</div>
                </div>
                <div className="flex items-start">
                  <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                  <div className="text-sm text-gray-600">Best price guarantee</div>
                </div>
              </div>
            </div>

            {/* Contact Info */}
            <div className="bg-gradient-to-br from-blue-600 to-purple-600 text-white rounded-2xl p-6">
              <h3 className="text-lg font-semibold mb-4">Need Help?</h3>
              <div className="space-y-3">
              <div>
                  <div className="text-sm text-blue-100">Shiva Chaudhary</div>
                  <a href="tel:+919899935435" className="text-lg font-semibold hover:text-blue-200">
                    +91 98999 35435
                  </a>
                </div>
                <div>
                  <div className="text-sm text-blue-100">Vinay Chaudhary</div>
                  <a href="tel:+919015700304" className="text-lg font-semibold hover:text-blue-200">
                    +91 90157 00304
                  </a>
                </div>
                <div>
                  <div className="text-sm text-blue-100">Email us</div>
                  <a href="mailto:vinaychaudhary101282@gmail.com" className="text-sm hover:text-blue-200">
                    vinaychaudhary101282@gmail.com
                  </a>
                </div>
                <div className="text-xs text-blue-200 mt-4">
                  Available 24/7 for booking assistance
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}