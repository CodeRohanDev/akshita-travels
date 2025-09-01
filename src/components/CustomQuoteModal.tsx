'use client';

import { useState } from 'react';
import { X, Mail, Phone, Calendar, Users, MapPin, Send, AlertCircle } from 'lucide-react';
import { TourPackage } from '@/types/package';

interface CustomQuoteModalProps {
  isOpen: boolean;
  onClose: () => void;
  packageData: TourPackage;
}

interface QuoteFormData {
  name: string;
  email: string;
  phone: string;
  numberOfTravelers: number;
  preferredDates: string;
  budget: string;
  customizations: string;
  additionalRequests: string;
}

export default function CustomQuoteModal({ isOpen, onClose, packageData }: CustomQuoteModalProps) {
  const [formData, setFormData] = useState<QuoteFormData>({
    name: '',
    email: '',
    phone: '',
    numberOfTravelers: 2,
    preferredDates: '',
    budget: '',
    customizations: '',
    additionalRequests: ''
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      // Here you would submit the quote request to your API
      console.log('Quote request:', { ...formData, packageId: packageData.id });
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      setSubmitted(true);
    } catch (error) {
      console.error('Quote request error:', error);
      alert('Failed to submit quote request. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleClose = () => {
    setSubmitted(false);
    setFormData({
      name: '',
      email: '',
      phone: '',
      numberOfTravelers: 2,
      preferredDates: '',
      budget: '',
      customizations: '',
      additionalRequests: ''
    });
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Request Custom Quote</h2>
            <p className="text-gray-600 mt-1">{packageData.packageName}</p>
          </div>
          <button
            onClick={handleClose}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          {submitted ? (
            <div className="text-center py-8">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Send className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Quote Request Sent!</h3>
              <p className="text-gray-600 mb-6">
                Thank you for your interest! Our travel experts will review your requirements and get back to you within 24 hours with a customized quote.
              </p>
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
                <div className="flex items-start">
                  <AlertCircle className="h-5 w-5 text-blue-600 mr-2 mt-0.5 flex-shrink-0" />
                  <div className="text-left">
                    <p className="text-blue-800 text-sm">
                      <strong>What happens next?</strong>
                    </p>
                    <ul className="text-blue-700 text-sm mt-2 space-y-1">
                      <li>• Our team will review your customization requests</li>
                      <li>• We'll prepare a detailed quote with pricing</li>
                      <li>• You'll receive the quote via email within 24 hours</li>
                      <li>• Our travel consultant will call you to discuss details</li>
                    </ul>
                  </div>
                </div>
              </div>
              <button
                onClick={handleClose}
                className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
              >
                Close
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Package Info */}
              <div className="bg-gray-50 rounded-lg p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-semibold text-gray-900">{packageData.packageName}</h4>
                    <div className="flex items-center text-gray-600 mt-1">
                      <MapPin className="h-4 w-4 mr-1" />
                      <span className="text-sm">{packageData.destination}</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-lg font-bold text-blue-600">₹{packageData.pricePerPerson.toLocaleString()}</div>
                    <div className="text-sm text-gray-600">per person</div>
                  </div>
                </div>
              </div>

              {/* Contact Information */}
              <div>
                <h4 className="text-lg font-semibold text-gray-900 mb-4">Contact Information</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Enter your full name"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Enter your email"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData(prev => ({ ...prev, phone: e.target.value }))}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="+91 90157 00304"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Number of Travelers *
                    </label>
                    <select
                      required
                      value={formData.numberOfTravelers}
                      onChange={(e) => setFormData(prev => ({ ...prev, numberOfTravelers: parseInt(e.target.value) }))}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      {Array.from({ length: packageData.maxCapacity }, (_, i) => i + 1).map(num => (
                        <option key={num} value={num}>{num} {num === 1 ? 'person' : 'people'}</option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              {/* Travel Preferences */}
              <div>
                <h4 className="text-lg font-semibold text-gray-900 mb-4">Travel Preferences</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Preferred Travel Dates
                    </label>
                    <input
                      type="text"
                      value={formData.preferredDates}
                      onChange={(e) => setFormData(prev => ({ ...prev, preferredDates: e.target.value }))}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="e.g., March 15-22, 2024"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Budget Range (Optional)
                    </label>
                    <select
                      value={formData.budget}
                      onChange={(e) => setFormData(prev => ({ ...prev, budget: e.target.value }))}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="">Select budget range</option>
                      <option value="budget">Budget (₹10,000 - ₹25,000 per person)</option>
                      <option value="standard">Standard (₹25,000 - ₹50,000 per person)</option>
                      <option value="premium">Premium (₹50,000 - ₹1,00,000 per person)</option>
                      <option value="luxury">Luxury (₹1,00,000+ per person)</option>
                      <option value="flexible">Flexible - Please suggest</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Customization Requests */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Customization Requests
                </label>
                <textarea
                  value={formData.customizations}
                  onChange={(e) => setFormData(prev => ({ ...prev, customizations: e.target.value }))}
                  rows={4}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Tell us what you'd like to customize: accommodation upgrades, additional destinations, activity preferences, meal options, etc."
                />
              </div>

              {/* Additional Requests */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Additional Requests or Requirements
                </label>
                <textarea
                  value={formData.additionalRequests}
                  onChange={(e) => setFormData(prev => ({ ...prev, additionalRequests: e.target.value }))}
                  rows={3}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Any special requirements: dietary restrictions, accessibility needs, celebration occasions, etc."
                />
              </div>

              {/* Info Box */}
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <div className="flex items-start">
                  <AlertCircle className="h-5 w-5 text-blue-600 mr-2 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-blue-800 text-sm">
                      <strong>Free Quote Service:</strong> Our travel experts will create a personalized itinerary based on your preferences. No obligation to book!
                    </p>
                  </div>
                </div>
              </div>

              {/* Submit Button */}
              <div className="flex justify-end space-x-4">
                <button
                  type="button"
                  onClick={handleClose}
                  className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center"
                >
                  {submitting ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4 mr-2" />
                      Send Quote Request
                    </>
                  )}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}