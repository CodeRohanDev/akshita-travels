'use client';

import { Calendar, Clock, CreditCard, Shield, AlertCircle, CheckCircle } from 'lucide-react';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';

export default function BookingPolicy() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center">
            <h1 className="text-4xl font-bold mb-4">Booking Policy</h1>
            <p className="text-xl text-blue-100">
              Terms and conditions for booking with Akshita Travels
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Quick Overview */}
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Quick Overview</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex items-start">
              <CheckCircle className="h-6 w-6 text-green-600 mr-3 mt-1" />
              <div>
                <h3 className="font-semibold text-gray-900">Easy Booking</h3>
                <p className="text-gray-600 text-sm">Book online or call us directly</p>
              </div>
            </div>
            <div className="flex items-start">
              <CheckCircle className="h-6 w-6 text-green-600 mr-3 mt-1" />
              <div>
                <h3 className="font-semibold text-gray-900">Flexible Payment</h3>
                <p className="text-gray-600 text-sm">Multiple payment options available</p>
              </div>
            </div>
            <div className="flex items-start">
              <CheckCircle className="h-6 w-6 text-green-600 mr-3 mt-1" />
              <div>
                <h3 className="font-semibold text-gray-900">24/7 Support</h3>
                <p className="text-gray-600 text-sm">Round-the-clock customer assistance</p>
              </div>
            </div>
            <div className="flex items-start">
              <CheckCircle className="h-6 w-6 text-green-600 mr-3 mt-1" />
              <div>
                <h3 className="font-semibold text-gray-900">Transparent Pricing</h3>
                <p className="text-gray-600 text-sm">No hidden charges or fees</p>
              </div>
            </div>
          </div>
        </div>

        {/* Booking Process */}
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
          <div className="flex items-center mb-6">
            <Calendar className="h-6 w-6 text-blue-600 mr-3" />
            <h2 className="text-2xl font-bold text-gray-900">Booking Process</h2>
          </div>
          
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">1. Booking Request</h3>
              <ul className="list-disc list-inside text-gray-600 space-y-2 ml-4">
                <li>Submit your booking request through our website or call us directly</li>
                <li>Provide accurate travel details including pickup location, destination, date, and time</li>
                <li>Specify the number of passengers and any special requirements</li>
                <li>Choose your preferred vehicle type from our available options</li>
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">2. Confirmation</h3>
              <ul className="list-disc list-inside text-gray-600 space-y-2 ml-4">
                <li>We will contact you within 2 hours to confirm your booking</li>
                <li>Final pricing will be communicated based on your requirements</li>
                <li>You will receive a booking confirmation with trip details</li>
                <li>Driver and vehicle details will be shared 24 hours before the trip</li>
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">3. Payment</h3>
              <ul className="list-disc list-inside text-gray-600 space-y-2 ml-4">
                <li>Advance payment may be required for certain bookings</li>
                <li>Payment can be made via UPI, bank transfer, or cash</li>
                <li>Payment details will be shared after booking confirmation</li>
                <li>Full payment is due before or at the start of the trip</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Booking Terms */}
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
          <div className="flex items-center mb-6">
            <Shield className="h-6 w-6 text-blue-600 mr-3" />
            <h2 className="text-2xl font-bold text-gray-900">Booking Terms</h2>
          </div>
          
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Advance Booking</h3>
              <ul className="list-disc list-inside text-gray-600 space-y-2 ml-4">
                <li>We recommend booking at least 24 hours in advance</li>
                <li>Same-day bookings are subject to vehicle availability</li>
                <li>Peak season bookings should be made 48-72 hours in advance</li>
                <li>Emergency bookings may incur additional charges</li>
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Vehicle Assignment</h3>
              <ul className="list-disc list-inside text-gray-600 space-y-2 ml-4">
                <li>Vehicles are assigned based on availability and booking requirements</li>
                <li>We reserve the right to provide an equivalent or higher category vehicle</li>
                <li>Specific vehicle requests are subject to availability and may incur additional charges</li>
                <li>All vehicles are well-maintained, clean, and sanitized</li>
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Pricing</h3>
              <ul className="list-disc list-inside text-gray-600 space-y-2 ml-4">
                <li>Prices are calculated based on distance, duration, and vehicle type</li>
                <li>Toll charges, parking fees, and state taxes are additional</li>
                <li>Waiting charges apply for delays beyond the scheduled time</li>
                <li>Night charges (11 PM - 6 AM) may apply for certain trips</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Customer Responsibilities */}
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
          <div className="flex items-center mb-6">
            <AlertCircle className="h-6 w-6 text-orange-600 mr-3" />
            <h2 className="text-2xl font-bold text-gray-900">Customer Responsibilities</h2>
          </div>
          
          <div className="space-y-4">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Before the Trip</h3>
              <ul className="list-disc list-inside text-gray-600 space-y-2 ml-4">
                <li>Provide accurate contact information and trip details</li>
                <li>Confirm the booking 24 hours before the scheduled trip</li>
                <li>Inform us of any changes or special requirements in advance</li>
                <li>Ensure all passengers have valid identification documents</li>
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">During the Trip</h3>
              <ul className="list-disc list-inside text-gray-600 space-y-2 ml-4">
                <li>Be ready at the pickup location at the scheduled time</li>
                <li>Treat the vehicle and driver with respect</li>
                <li>Follow safety guidelines and wear seat belts</li>
                <li>No smoking, alcohol consumption, or illegal activities in the vehicle</li>
                <li>Report any issues or concerns immediately to our support team</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Contact Information */}
        <div className="bg-blue-50 rounded-2xl p-8">
          <div className="flex items-center mb-4">
            <Clock className="h-6 w-6 text-blue-600 mr-3" />
            <h2 className="text-2xl font-bold text-gray-900">Need Help?</h2>
          </div>
          <p className="text-gray-600 mb-6">
            If you have any questions about our booking policy or need assistance with your booking, 
            please don't hesitate to contact us.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href="tel:+919015700304"
              className="flex items-center justify-center px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              <CreditCard className="h-5 w-5 mr-2" />
              Call: +91 90157 00304
            </a>
            <a
              href="mailto:vinaychaudhary101282@gmail.com"
              className="flex items-center justify-center px-6 py-3 bg-white text-blue-600 border border-blue-600 rounded-lg hover:bg-blue-50 transition-colors"
            >
              Email Us
            </a>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}