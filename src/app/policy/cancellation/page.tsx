'use client';

import { XCircle, Clock, RefreshCw, AlertTriangle, Phone, Mail } from 'lucide-react';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';

export default function CancellationPolicy() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      {/* Header */}
      <div className="bg-gradient-to-r from-red-600 to-pink-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center">
            <h1 className="text-4xl font-bold mb-4">Cancellation Policy</h1>
            <p className="text-xl text-red-100">
              Understand our cancellation terms and refund process
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Important Notice */}
        <div className="bg-yellow-50 border border-yellow-200 rounded-2xl p-6 mb-8">
          <div className="flex items-start">
            <AlertTriangle className="h-6 w-6 text-yellow-600 mr-3 mt-1" />
            <div>
              <h3 className="text-lg font-semibold text-yellow-800 mb-2">Important Notice</h3>
              <p className="text-yellow-700">
                Please read our cancellation policy carefully before booking. Cancellation charges 
                vary based on the timing of cancellation and type of booking.
              </p>
            </div>
          </div>
        </div>

        {/* Cancellation Timeline */}
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
          <div className="flex items-center mb-6">
            <Clock className="h-6 w-6 text-blue-600 mr-3" />
            <h2 className="text-2xl font-bold text-gray-900">Cancellation Timeline</h2>
          </div>
          
          <div className="space-y-6">
            <div className="border-l-4 border-green-500 pl-6">
              <h3 className="text-lg font-semibold text-green-700 mb-2">
                24+ Hours Before Trip
              </h3>
              <p className="text-gray-600 mb-2">
                <strong>Cancellation Charge:</strong> No charges
              </p>
              <p className="text-gray-600">
                Full refund of any advance payment made. No questions asked cancellation.
              </p>
            </div>

            <div className="border-l-4 border-yellow-500 pl-6">
              <h3 className="text-lg font-semibold text-yellow-700 mb-2">
                12-24 Hours Before Trip
              </h3>
              <p className="text-gray-600 mb-2">
                <strong>Cancellation Charge:</strong> 25% of total fare
              </p>
              <p className="text-gray-600">
                75% refund of advance payment. Charges apply due to vehicle allocation and driver assignment.
              </p>
            </div>

            <div className="border-l-4 border-orange-500 pl-6">
              <h3 className="text-lg font-semibold text-orange-700 mb-2">
                6-12 Hours Before Trip
              </h3>
              <p className="text-gray-600 mb-2">
                <strong>Cancellation Charge:</strong> 50% of total fare
              </p>
              <p className="text-gray-600">
                50% refund of advance payment. Higher charges due to limited time for reassignment.
              </p>
            </div>

            <div className="border-l-4 border-red-500 pl-6">
              <h3 className="text-lg font-semibold text-red-700 mb-2">
                Less than 6 Hours Before Trip
              </h3>
              <p className="text-gray-600 mb-2">
                <strong>Cancellation Charge:</strong> 100% of total fare
              </p>
              <p className="text-gray-600">
                No refund available. Vehicle and driver are already committed to your trip.
              </p>
            </div>
          </div>
        </div>

        {/* Modification Policy */}
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
          <div className="flex items-center mb-6">
            <RefreshCw className="h-6 w-6 text-blue-600 mr-3" />
            <h2 className="text-2xl font-bold text-gray-900">Modification Policy</h2>
          </div>
          
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Date & Time Changes</h3>
              <ul className="list-disc list-inside text-gray-600 space-y-2 ml-4">
                <li><strong>24+ hours before:</strong> Free modification (subject to availability)</li>
                <li><strong>12-24 hours before:</strong> ₹200 modification fee</li>
                <li><strong>6-12 hours before:</strong> ₹500 modification fee</li>
                <li><strong>Less than 6 hours:</strong> Modification not allowed</li>
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Route Changes</h3>
              <ul className="list-disc list-inside text-gray-600 space-y-2 ml-4">
                <li>Minor route changes: No additional charges</li>
                <li>Major route changes: Fare difference applies</li>
                <li>Distance increase: Additional charges as per rate card</li>
                <li>Distance decrease: Refund of fare difference</li>
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Vehicle Type Changes</h3>
              <ul className="list-disc list-inside text-gray-600 space-y-2 ml-4">
                <li>Upgrade: Pay fare difference</li>
                <li>Downgrade: Refund fare difference (if available)</li>
                <li>Subject to vehicle availability</li>
                <li>Changes allowed up to 12 hours before trip</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Special Circumstances */}
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
          <div className="flex items-center mb-6">
            <XCircle className="h-6 w-6 text-blue-600 mr-3" />
            <h2 className="text-2xl font-bold text-gray-900">Special Circumstances</h2>
          </div>
          
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Weather Conditions</h3>
              <p className="text-gray-600 mb-2">
                In case of severe weather conditions that make travel unsafe:
              </p>
              <ul className="list-disc list-inside text-gray-600 space-y-1 ml-4">
                <li>Full refund if trip is cancelled by us</li>
                <li>Free rescheduling to next available date</li>
                <li>No cancellation charges apply</li>
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Medical Emergency</h3>
              <p className="text-gray-600 mb-2">
                For genuine medical emergencies with proper documentation:
              </p>
              <ul className="list-disc list-inside text-gray-600 space-y-1 ml-4">
                <li>Reduced cancellation charges (case-by-case basis)</li>
                <li>Free rescheduling option available</li>
                <li>Medical certificate required</li>
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Vehicle Breakdown</h3>
              <p className="text-gray-600 mb-2">
                If our vehicle breaks down or we cannot provide service:
              </p>
              <ul className="list-disc list-inside text-gray-600 space-y-1 ml-4">
                <li>Full refund of all payments</li>
                <li>Alternative vehicle arrangement if possible</li>
                <li>Compensation for any inconvenience caused</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Refund Process */}
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
          <div className="flex items-center mb-6">
            <RefreshCw className="h-6 w-6 text-green-600 mr-3" />
            <h2 className="text-2xl font-bold text-gray-900">Refund Process</h2>
          </div>
          
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Processing Time</h3>
                <ul className="list-disc list-inside text-gray-600 space-y-1">
                  <li>UPI/Digital payments: 2-3 business days</li>
                  <li>Bank transfers: 5-7 business days</li>
                  <li>Cash payments: Immediate refund</li>
                </ul>
              </div>
              
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Refund Method</h3>
                <ul className="list-disc list-inside text-gray-600 space-y-1">
                  <li>Same method as original payment</li>
                  <li>Bank account transfer if needed</li>
                  <li>Cash refund for cash payments</li>
                </ul>
              </div>
            </div>
            
            <div className="bg-blue-50 rounded-lg p-4 mt-6">
              <p className="text-blue-800 text-sm">
                <strong>Note:</strong> Refunds are processed after deducting applicable cancellation charges. 
                You will receive a confirmation SMS/email once the refund is initiated.
              </p>
            </div>
          </div>
        </div>

        {/* Contact for Cancellation */}
        <div className="bg-red-50 rounded-2xl p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Need to Cancel or Modify?</h2>
          <p className="text-gray-600 mb-6">
            Contact us immediately to cancel or modify your booking. Our support team is available 24/7 
            to assist you with the cancellation process.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href="tel:+919015700304"
              className="flex items-center justify-center px-6 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
            >
              <Phone className="h-5 w-5 mr-2" />
              Call: +91 90157 00304
            </a>
            <a
              href="mailto:vinaychaudhary101282@gmail.com"
              className="flex items-center justify-center px-6 py-3 bg-white text-red-600 border border-red-600 rounded-lg hover:bg-red-50 transition-colors"
            >
              <Mail className="h-5 w-5 mr-2" />
              Email Us
            </a>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}