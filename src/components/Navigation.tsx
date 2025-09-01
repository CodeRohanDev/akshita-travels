'use client';

import { useState } from 'react';
import { MapPin, Menu, X, Package, Car, Calendar, Phone, Mail } from 'lucide-react';
import Link from 'next/link';

export default function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navigationItems = [
    { name: 'Home', href: '/', icon: MapPin },
    { name: 'Trip Calculator', href: '#calculator', icon: MapPin },
    { name: 'Book Trip', href: '/enquiry', icon: Calendar },
    { name: 'Packages', href: '/packages', icon: Package },
    { name: 'Services', href: '/services', icon: Car },
    { name: 'Contact', href: '#contact', icon: Phone },
  ];

  return (
    <nav className="bg-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          {/* Logo */}
          <div className="flex items-center">
            <Link href="/" className="flex items-center">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                <MapPin className="h-5 w-5 text-white" />
              </div>
              <span className="ml-2 text-xl font-bold text-gray-900">Akshita Travels</span>
            </Link>
          </div>
          
          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-8">
            {navigationItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="text-gray-700 hover:text-blue-600 transition-colors flex items-center"
              >
                <item.icon className="h-4 w-4 mr-1" />
                {item.name}
              </Link>
            ))}
          </div>

          {/* Contact Info */}
          <div className="hidden lg:flex items-center space-x-4">
            <a
              href="tel:+919015700304"
              className="flex items-center text-blue-600 hover:text-blue-800 font-medium transition-colors"
            >
              <Phone className="h-4 w-4 mr-1" />
              +91 90157 00304
            </a>
            <Link
              href="/enquiry"
              className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
            >
              Book Now
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="lg:hidden flex items-center">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-700 hover:text-blue-600 transition-colors"
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="lg:hidden">
          <div className="px-2 pt-2 pb-3 space-y-1 bg-white border-t shadow-lg">
            {navigationItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="block px-3 py-2 text-gray-700 hover:text-blue-600 hover:bg-gray-50 rounded-md transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                <item.icon className="h-4 w-4 inline mr-2" />
                {item.name}
              </Link>
            ))}
            
            <div className="border-t border-gray-200 pt-4">
              <div className="px-3 py-2 space-y-2">
                <a
                  href="tel:+919015700304"
                  className="flex items-center text-blue-600 hover:text-blue-800 font-medium"
                  onClick={() => setIsMenuOpen(false)}
                >
                  <Phone className="h-4 w-4 mr-2" />
                  Call: +91 90157 00304
                </a>
                <a
                  href="mailto:vinaychaudhary101282@gmail.com"
                  className="flex items-center text-blue-600 hover:text-blue-800 font-medium"
                  onClick={() => setIsMenuOpen(false)}
                >
                  <Mail className="h-4 w-4 mr-2" />
                  Email Us
                </a>
                <Link
                  href="/enquiry"
                  className="block bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 text-center transition-colors"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Book Now
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}