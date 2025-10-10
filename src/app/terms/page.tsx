'use client';

import { Shield, FileText, AlertCircle, Scale } from 'lucide-react';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';

export default function TermsOfService() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      {/* Header */}
      <div className="bg-gradient-to-r from-gray-800 to-gray-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center">
            <h1 className="text-4xl font-bold mb-4">Terms of Service</h1>
            <p className="text-xl text-gray-200">
              Legal terms and conditions for using Akshita Travels services
            </p>
            <p className="text-sm text-gray-300 mt-4">
              Last updated: December 2024
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Introduction */}
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
          <div className="flex items-center mb-6">
            <FileText className="h-6 w-6 text-blue-600 mr-3" />
            <h2 className="text-2xl font-bold text-gray-900">Introduction</h2>
          </div>
          
          <div className="prose prose-gray max-w-none">
            <p className="text-gray-600 leading-relaxed">
              Welcome to Akshita Travels. These Terms of Service ("Terms") govern your use of our 
              travel services, website, and mobile applications. By booking our services or using 
              our platform, you agree to be bound by these Terms.
            </p>
            <p className="text-gray-600 leading-relaxed mt-4">
              Please read these Terms carefully before using our services. If you do not agree 
              with any part of these Terms, you should not use our services.
            </p>
          </div>
        </div>

        {/* Service Agreement */}
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
          <div className="flex items-center mb-6">
            <Shield className="h-6 w-6 text-blue-600 mr-3" />
            <h2 className="text-2xl font-bold text-gray-900">Service Agreement</h2>
          </div>
          
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">1. Service Description</h3>
              <ul className="list-disc list-inside text-gray-600 space-y-2 ml-4">
                <li>Akshita Travels provides transportation services including car rentals, one-way trips, round trips, and travel packages</li>
                <li>We act as a service provider connecting customers with transportation solutions</li>
                <li>All services are subject to availability and confirmation</li>
                <li>We reserve the right to modify or discontinue services with reasonable notice</li>
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">2. Booking and Confirmation</h3>
              <ul className="list-disc list-inside text-gray-600 space-y-2 ml-4">
                <li>All bookings are subject to our confirmation and vehicle availability</li>
                <li>A booking is confirmed only when you receive written confirmation from us</li>
                <li>We may decline bookings at our discretion without providing reasons</li>
                <li>Booking confirmation does not guarantee specific vehicle models, only vehicle categories</li>
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">3. Payment Terms</h3>
              <ul className="list-disc list-inside text-gray-600 space-y-2 ml-4">
                <li>Payment terms will be communicated at the time of booking confirmation</li>
                <li>Advance payment may be required for certain bookings</li>
                <li>All prices are inclusive of driver charges but exclusive of tolls, parking, and state taxes</li>
                <li>Payment can be made through various methods as specified during booking</li>
              </ul>
            </div>
          </div>
        </div>

        {/* User Responsibilities */}
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
          <div className="flex items-center mb-6">
            <AlertCircle className="h-6 w-6 text-orange-600 mr-3" />
            <h2 className="text-2xl font-bold text-gray-900">User Responsibilities</h2>
          </div>
          
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">4. Customer Obligations</h3>
              <ul className="list-disc list-inside text-gray-600 space-y-2 ml-4">
                <li>Provide accurate and complete information during booking</li>
                <li>Be present at the pickup location at the scheduled time</li>
                <li>Treat our vehicles, drivers, and staff with respect and courtesy</li>
                <li>Follow all safety guidelines and traffic rules during the journey</li>
                <li>Pay all applicable charges as per the agreed terms</li>
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">5. Prohibited Activities</h3>
              <ul className="list-disc list-inside text-gray-600 space-y-2 ml-4">
                <li>Smoking, consumption of alcohol, or illegal substances in vehicles</li>
                <li>Carrying illegal, hazardous, or prohibited items</li>
                <li>Damaging or misusing vehicle property</li>
                <li>Harassing or inappropriate behavior towards drivers or staff</li>
                <li>Using services for illegal activities or purposes</li>
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">6. Age and Capacity</h3>
              <ul className="list-disc list-inside text-gray-600 space-y-2 ml-4">
                <li>You must be at least 18 years old to book our services</li>
                <li>You must have the legal capacity to enter into binding agreements</li>
                <li>You are responsible for all bookings made under your account</li>
                <li>Minors must be accompanied by adults during travel</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Liability and Insurance */}
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
          <div className="flex items-center mb-6">
            <Scale className="h-6 w-6 text-blue-600 mr-3" />
            <h2 className="text-2xl font-bold text-gray-900">Liability and Insurance</h2>
          </div>
          
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">7. Limitation of Liability</h3>
              <ul className="list-disc list-inside text-gray-600 space-y-2 ml-4">
                <li>Our liability is limited to the amount paid for the specific service</li>
                <li>We are not liable for indirect, consequential, or punitive damages</li>
                <li>We are not responsible for delays due to traffic, weather, or circumstances beyond our control</li>
                <li>Personal belongings are carried at the customer's own risk</li>
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">8. Insurance Coverage</h3>
              <ul className="list-disc list-inside text-gray-600 space-y-2 ml-4">
                <li>All our vehicles are covered by comprehensive insurance</li>
                <li>Insurance covers vehicle damage and third-party liability</li>
                <li>Personal accident insurance for passengers as per policy terms</li>
                <li>Customers are advised to have their own travel insurance for comprehensive coverage</li>
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">9. Force Majeure</h3>
              <ul className="list-disc list-inside text-gray-600 space-y-2 ml-4">
                <li>We are not liable for service disruptions due to natural disasters, strikes, or government actions</li>
                <li>In such cases, we will try to provide alternative solutions or full refunds</li>
                <li>Force majeure events include but are not limited to floods, earthquakes, pandemics, and civil unrest</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Privacy and Data */}
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Privacy and Data Protection</h2>
          
          <div className="space-y-4">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">10. Data Collection and Use</h3>
              <ul className="list-disc list-inside text-gray-600 space-y-2 ml-4">
                <li>We collect personal information necessary to provide our services</li>
                <li>Your data is used for booking management, communication, and service improvement</li>
                <li>We do not sell or share your personal information with third parties without consent</li>
                <li>Please refer to our Privacy Policy for detailed information about data handling</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Modifications and Termination */}
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Modifications and Termination</h2>
          
          <div className="space-y-4">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">11. Changes to Terms</h3>
              <ul className="list-disc list-inside text-gray-600 space-y-2 ml-4">
                <li>We reserve the right to modify these Terms at any time</li>
                <li>Changes will be effective immediately upon posting on our website</li>
                <li>Continued use of our services constitutes acceptance of modified Terms</li>
                <li>We will notify users of significant changes via email or website notice</li>
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">12. Service Termination</h3>
              <ul className="list-disc list-inside text-gray-600 space-y-2 ml-4">
                <li>We may terminate or suspend services for violation of these Terms</li>
                <li>You may discontinue using our services at any time</li>
                <li>Termination does not affect existing bookings or payment obligations</li>
                <li>We will provide reasonable notice before service termination unless immediate action is required</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Governing Law */}
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Governing Law and Disputes</h2>
          
          <div className="space-y-4">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">13. Applicable Law</h3>
              <ul className="list-disc list-inside text-gray-600 space-y-2 ml-4">
                <li>These Terms are governed by the laws of India</li>
                <li>Any disputes will be subject to the jurisdiction of Indian courts</li>
                <li>We encourage resolving disputes through direct communication first</li>
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">14. Contact Information</h3>
              <p className="text-gray-600 mb-4">
                For questions about these Terms of Service, please contact us:
              </p>
              <div className="bg-gray-50 rounded-lg p-4">
                <p className="text-gray-700"><strong>Phone:</strong> +91 90157 00304</p>
                <p className="text-gray-700"><strong>Email:</strong> vinaychaudhary101282@gmail.com</p>
              </div>
            </div>
          </div>
        </div>

        {/* Acceptance */}
        <div className="bg-blue-50 rounded-2xl p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Acceptance of Terms</h2>
          <p className="text-gray-600">
            By using Akshita Travels services, you acknowledge that you have read, understood, 
            and agree to be bound by these Terms of Service. If you do not agree with these Terms, 
            please do not use our services.
          </p>
        </div>
      </div>
      <Footer />
    </div>
  );
}