'use client';

import { Shield, Eye, Lock, Database, UserCheck, AlertCircle } from 'lucide-react';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      {/* Header */}
      <div className="bg-gradient-to-r from-green-600 to-teal-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center">
            <h1 className="text-4xl font-bold mb-4">Privacy Policy</h1>
            <p className="text-xl text-green-100">
              How we collect, use, and protect your personal information
            </p>
            <p className="text-sm text-green-200 mt-4">
              Last updated: December 2024
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Introduction */}
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
          <div className="flex items-center mb-6">
            <Shield className="h-6 w-6 text-green-600 mr-3" />
            <h2 className="text-2xl font-bold text-gray-900">Our Commitment to Privacy</h2>
          </div>
          
          <div className="prose prose-gray max-w-none">
            <p className="text-gray-600 leading-relaxed">
              At Akshita Travels, we are committed to protecting your privacy and ensuring the 
              security of your personal information. This Privacy Policy explains how we collect, 
              use, disclose, and safeguard your information when you use our services.
            </p>
            <p className="text-gray-600 leading-relaxed mt-4">
              We believe in transparency and want you to understand exactly how your information 
              is handled. Please read this policy carefully to understand our practices.
            </p>
          </div>
        </div>

        {/* Information We Collect */}
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
          <div className="flex items-center mb-6">
            <Database className="h-6 w-6 text-blue-600 mr-3" />
            <h2 className="text-2xl font-bold text-gray-900">Information We Collect</h2>
          </div>
          
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">1. Personal Information</h3>
              <p className="text-gray-600 mb-3">
                We collect personal information that you voluntarily provide when using our services:
              </p>
              <ul className="list-disc list-inside text-gray-600 space-y-2 ml-4">
                <li>Name, email address, and phone number</li>
                <li>Pickup and drop-off locations</li>
                <li>Travel dates and preferences</li>
                <li>Payment information (processed securely through third-party providers)</li>
                <li>Emergency contact details</li>
                <li>Special requirements or requests</li>
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">2. Automatically Collected Information</h3>
              <p className="text-gray-600 mb-3">
                We may automatically collect certain information when you use our website:
              </p>
              <ul className="list-disc list-inside text-gray-600 space-y-2 ml-4">
                <li>IP address and browser information</li>
                <li>Device type and operating system</li>
                <li>Pages visited and time spent on our website</li>
                <li>Referring website or search terms</li>
                <li>Location data (with your permission)</li>
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">3. Communication Records</h3>
              <ul className="list-disc list-inside text-gray-600 space-y-2 ml-4">
                <li>Phone call recordings for quality assurance</li>
                <li>Email correspondence</li>
                <li>Chat messages and support tickets</li>
                <li>Feedback and reviews</li>
              </ul>
            </div>
          </div>
        </div>

        {/* How We Use Information */}
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
          <div className="flex items-center mb-6">
            <Eye className="h-6 w-6 text-purple-600 mr-3" />
            <h2 className="text-2xl font-bold text-gray-900">How We Use Your Information</h2>
          </div>
          
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">4. Service Provision</h3>
              <ul className="list-disc list-inside text-gray-600 space-y-2 ml-4">
                <li>Process and manage your bookings</li>
                <li>Communicate with you about your trips</li>
                <li>Provide customer support and assistance</li>
                <li>Send booking confirmations and updates</li>
                <li>Coordinate with drivers and vehicles</li>
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">5. Service Improvement</h3>
              <ul className="list-disc list-inside text-gray-600 space-y-2 ml-4">
                <li>Analyze usage patterns to improve our services</li>
                <li>Develop new features and offerings</li>
                <li>Conduct market research and surveys</li>
                <li>Monitor and improve website performance</li>
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">6. Legal and Safety</h3>
              <ul className="list-disc list-inside text-gray-600 space-y-2 ml-4">
                <li>Comply with legal obligations and regulations</li>
                <li>Protect against fraud and unauthorized activities</li>
                <li>Ensure passenger and driver safety</li>
                <li>Resolve disputes and enforce our terms</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Information Sharing */}
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
          <div className="flex items-center mb-6">
            <UserCheck className="h-6 w-6 text-orange-600 mr-3" />
            <h2 className="text-2xl font-bold text-gray-900">Information Sharing</h2>
          </div>
          
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">7. When We Share Information</h3>
              <p className="text-gray-600 mb-3">
                We may share your information in the following circumstances:
              </p>
              <ul className="list-disc list-inside text-gray-600 space-y-2 ml-4">
                <li><strong>Service Providers:</strong> With drivers and vehicle operators to fulfill your booking</li>
                <li><strong>Payment Processors:</strong> With secure payment gateways to process transactions</li>
                <li><strong>Legal Requirements:</strong> When required by law or to protect our rights</li>
                <li><strong>Emergency Situations:</strong> To protect safety in emergency circumstances</li>
                <li><strong>Business Transfers:</strong> In case of merger, acquisition, or sale of assets</li>
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">8. What We Don't Share</h3>
              <ul className="list-disc list-inside text-gray-600 space-y-2 ml-4">
                <li>We do not sell your personal information to third parties</li>
                <li>We do not share your information for marketing purposes without consent</li>
                <li>We do not provide your data to competitors or unrelated businesses</li>
                <li>We limit access to your information on a need-to-know basis</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Data Security */}
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
          <div className="flex items-center mb-6">
            <Lock className="h-6 w-6 text-red-600 mr-3" />
            <h2 className="text-2xl font-bold text-gray-900">Data Security</h2>
          </div>
          
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">9. Security Measures</h3>
              <ul className="list-disc list-inside text-gray-600 space-y-2 ml-4">
                <li>SSL encryption for all data transmission</li>
                <li>Secure servers with regular security updates</li>
                <li>Access controls and authentication systems</li>
                <li>Regular security audits and monitoring</li>
                <li>Staff training on data protection practices</li>
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">10. Data Retention</h3>
              <ul className="list-disc list-inside text-gray-600 space-y-2 ml-4">
                <li>We retain your information only as long as necessary</li>
                <li>Booking records are kept for legal and tax purposes</li>
                <li>Inactive accounts may be deleted after reasonable notice</li>
                <li>You can request deletion of your personal information</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Your Rights */}
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
          <div className="flex items-center mb-6">
            <AlertCircle className="h-6 w-6 text-blue-600 mr-3" />
            <h2 className="text-2xl font-bold text-gray-900">Your Privacy Rights</h2>
          </div>
          
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">11. Your Rights</h3>
              <p className="text-gray-600 mb-3">
                You have the following rights regarding your personal information:
              </p>
              <ul className="list-disc list-inside text-gray-600 space-y-2 ml-4">
                <li><strong>Access:</strong> Request a copy of your personal information</li>
                <li><strong>Correction:</strong> Update or correct inaccurate information</li>
                <li><strong>Deletion:</strong> Request deletion of your personal information</li>
                <li><strong>Portability:</strong> Request your data in a portable format</li>
                <li><strong>Objection:</strong> Object to certain uses of your information</li>
                <li><strong>Withdrawal:</strong> Withdraw consent for data processing</li>
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">12. How to Exercise Your Rights</h3>
              <p className="text-gray-600 mb-3">
                To exercise any of these rights, please contact us using the information below. 
                We will respond to your request within a reasonable timeframe.
              </p>
            </div>
          </div>
        </div>

        {/* Cookies and Tracking */}
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Cookies and Tracking</h2>
          
          <div className="space-y-4">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">13. Use of Cookies</h3>
              <ul className="list-disc list-inside text-gray-600 space-y-2 ml-4">
                <li>We use cookies to improve your browsing experience</li>
                <li>Essential cookies for website functionality</li>
                <li>Analytics cookies to understand usage patterns</li>
                <li>You can control cookie settings in your browser</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Updates and Contact */}
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Policy Updates and Contact</h2>
          
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">14. Policy Updates</h3>
              <ul className="list-disc list-inside text-gray-600 space-y-2 ml-4">
                <li>We may update this Privacy Policy from time to time</li>
                <li>Changes will be posted on our website with the updated date</li>
                <li>Significant changes will be communicated via email</li>
                <li>Continued use of our services constitutes acceptance of updates</li>
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">15. Contact Us</h3>
              <p className="text-gray-600 mb-4">
                If you have questions about this Privacy Policy or our data practices, please contact us:
              </p>
              <div className="bg-gray-50 rounded-lg p-4">
                <p className="text-gray-700"><strong>Phone:</strong> +91 90157 00304</p>
                <p className="text-gray-700"><strong>Email:</strong> vinaychaudhary101282@gmail.com</p>
                <p className="text-gray-700 mt-2">
                  <strong>Response Time:</strong> We will respond to privacy-related inquiries within 48 hours
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Commitment Statement */}
        <div className="bg-green-50 rounded-2xl p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Our Privacy Commitment</h2>
          <p className="text-gray-600">
            We are committed to maintaining the highest standards of privacy protection. Your trust 
            is important to us, and we will continue to implement best practices to safeguard your 
            personal information while providing you with excellent travel services.
          </p>
        </div>
      </div>
      <Footer />
    </div>
  );
}