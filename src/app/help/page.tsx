'use client';

import { Phone, Mail, MessageCircle, Clock, Search, ChevronDown, ChevronUp } from 'lucide-react';
import { useState } from 'react';
import Link from 'next/link';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';

export default function HelpCenter() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  const faqs = [
    {
      question: "How do I book a trip?",
      answer: "You can book a trip by visiting our booking page, filling out the trip details, and submitting your request. Our team will contact you within 2 hours to confirm your booking."
    },
    {
      question: "What payment methods do you accept?",
      answer: "We accept various payment methods including UPI, Google Pay, PhonePe, bank transfers, and cash payments. Payment details will be shared after booking confirmation."
    },
    {
      question: "Can I cancel or modify my booking?",
      answer: "Yes, you can cancel or modify your booking. Please refer to our cancellation policy for terms and conditions. Contact us as soon as possible for any changes."
    },
    {
      question: "Do you provide pickup and drop services?",
      answer: "Yes, we provide door-to-door pickup and drop services. You can specify your pickup location when booking, and our driver will arrive at the scheduled time."
    },
    {
      question: "Are your vehicles sanitized?",
      answer: "Yes, all our vehicles are thoroughly sanitized before and after each trip. We follow strict hygiene protocols to ensure passenger safety."
    },
    {
      question: "What if my trip gets delayed?",
      answer: "In case of delays due to traffic or unforeseen circumstances, we will keep you informed. There are no additional charges for reasonable delays beyond our control."
    },
    {
      question: "Do you offer group discounts?",
      answer: "Yes, we offer special rates for group bookings. Contact us with your group size and travel details for a customized quote."
    },
    {
      question: "Can I track my booking status?",
      answer: "Yes, you will receive booking confirmation and updates via SMS and email. You can also call us anytime to check your booking status."
    }
  ];

  const filteredFaqs = faqs.filter(faq => 
    faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
    faq.answer.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center">
            <h1 className="text-4xl font-bold mb-4">Help Center</h1>
            <p className="text-xl text-blue-100 mb-8">
              Find answers to your questions or get in touch with our support team
            </p>
            
            {/* Search Bar */}
            <div className="max-w-2xl mx-auto relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
              <input
                type="text"
                placeholder="Search for help..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-4 rounded-lg text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-300"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Contact Options */}
          <div className="lg:col-span-1">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Get Support</h2>
            
            <div className="space-y-4">
              <div className="bg-white rounded-lg shadow-md p-4">
                <div className="flex items-start">
                  <div className="bg-blue-100 p-3 rounded-lg mr-4">
                    <Phone className="h-6 w-6 text-blue-600" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900 mb-2">Call Us</h3>
                    <div className="space-y-2">
                      <div>
                        <div className="font-medium text-gray-700">Shiva Chaudhary (Primary)</div>
                        <a href="tel:+919899935435" className="text-blue-600 hover:text-blue-800">
                          +91 98999 35435
                        </a>
                      </div>
                      <div>
                        <div className="font-medium text-gray-700">Vinay Chaudhary</div>
                        <a href="tel:+919015700304" className="text-blue-600 hover:text-blue-800">
                          +91 90157 00304
                        </a>
                      </div>
                    </div>
                    <p className="text-sm text-gray-500 mt-2">Available 24/7</p>
                  </div>
                </div>
              </div>

              <a
                href="mailto:vinaychaudhary101282@gmail.com"
                className="flex items-center p-4 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow"
              >
                <div className="bg-green-100 p-3 rounded-lg mr-4">
                  <Mail className="h-6 w-6 text-green-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">Email Us</h3>
                  <p className="text-gray-600">vinaychaudhary101282@gmail.com</p>
                  <p className="text-sm text-gray-500">Response within 2 hours</p>
                </div>
              </a>

              <Link
                href="/contact"
                className="flex items-center p-4 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow"
              >
                <div className="bg-purple-100 p-3 rounded-lg mr-4">
                  <MessageCircle className="h-6 w-6 text-purple-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">Contact Form</h3>
                  <p className="text-gray-600">Send us a message</p>
                  <p className="text-sm text-gray-500">Detailed inquiries</p>
                </div>
              </Link>
            </div>

            {/* Business Hours */}
            <div className="mt-8 p-4 bg-white rounded-lg shadow-md">
              <div className="flex items-center mb-3">
                <Clock className="h-5 w-5 text-gray-600 mr-2" />
                <h3 className="font-semibold text-gray-900">Business Hours</h3>
              </div>
              <div className="space-y-1 text-sm text-gray-600">
                <div className="flex justify-between">
                  <span>Monday - Sunday</span>
                  <span>24/7</span>
                </div>
                <p className="text-xs text-gray-500 mt-2">
                  Emergency support available round the clock
                </p>
              </div>
            </div>
          </div>

          {/* FAQ Section */}
          <div className="lg:col-span-2">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              Frequently Asked Questions
            </h2>
            
            <div className="space-y-4">
              {filteredFaqs.map((faq, index) => (
                <div key={index} className="bg-white rounded-lg shadow-md">
                  <button
                    onClick={() => setOpenFaq(openFaq === index ? null : index)}
                    className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-gray-50 transition-colors"
                  >
                    <h3 className="font-semibold text-gray-900">{faq.question}</h3>
                    {openFaq === index ? (
                      <ChevronUp className="h-5 w-5 text-gray-500" />
                    ) : (
                      <ChevronDown className="h-5 w-5 text-gray-500" />
                    )}
                  </button>
                  
                  {openFaq === index && (
                    <div className="px-6 pb-4">
                      <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>

            {filteredFaqs.length === 0 && searchQuery && (
              <div className="text-center py-8">
                <p className="text-gray-500">No results found for "{searchQuery}"</p>
                <p className="text-sm text-gray-400 mt-2">
                  Try different keywords or contact our support team
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}