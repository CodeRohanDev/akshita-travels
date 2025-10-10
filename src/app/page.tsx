'use client';

import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import SmartFareCalculator from '@/components/SmartFareCalculator';
import { GoogleMapsProvider } from '@/contexts/GoogleMapsContext';
import { usePackages } from '@/hooks/usePackages';
import {
  Plane, MapPin, Calendar, Users, Star, Shield, Clock,
  Award, TrendingUp, CheckCircle, ArrowRight, Zap,
  Car, Package, Globe, Heart, Phone, Mail, X, AlertCircle
} from 'lucide-react';
import Link from 'next/link';

export default function Home() {
  const { packages: featuredPackages, loading: packagesLoading } = usePackages({
    featured: true,
    limit: 3
  });

  const handleBookingClick = () => {
    // Direct navigation to booking enquiry page
    window.location.href = '/enquiry';
  };

  const features = [
    {
      icon: Zap,
      title: 'Smart Fare Calculator',
      description: 'AI-powered pricing with real-time distance calculation and automatic discounts'
    },
    {
      icon: Shield,
      title: 'Secure Booking',
      description: 'Safe and secure payment processing with 100% booking protection'
    },
    {
      icon: Clock,
      title: '24/7 Support',
      description: 'Round-the-clock customer support for all your travel needs'
    },
    {
      icon: Award,
      title: 'Best Price Guarantee',
      description: 'We guarantee the best prices or we\'ll match any competitor\'s offer'
    }
  ];

  const stats = [
    { number: '50,000+', label: 'Happy Customers' },
    { number: '1,000+', label: 'Destinations' },
    { number: '99.9%', label: 'Uptime' },
    { number: '4.9/5', label: 'Customer Rating' }
  ];

  return (
    <div className="min-h-screen bg-white">
      <Navigation />

      {/* Hero Section */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8 overflow-hidden min-h-screen flex items-center">
        {/* Background Image with Blur Effect */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: 'url(../../../homehero.jpg)',
            filter: 'blur(2px)',
            transform: 'scale(1.1)'
          }}
        ></div>
        
        {/* Overlay for better text readability */}
        <div className="absolute inset-0 bg-black/40"></div>
        
        {/* Gradient overlay for additional styling */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-900/30 via-indigo-900/20 to-purple-900/30"></div>

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 drop-shadow-lg">
              Your Dream Trip
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-300 to-purple-300">
                Starts Here
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-white/90 mb-8 max-w-4xl mx-auto drop-shadow-md">
              Discover amazing destinations with our smart travel platform.
              Get instant fare estimates, compare options, and book with confidence.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <a
                href="#calculator"
                className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-4 rounded-xl hover:from-blue-700 hover:to-purple-700 transition-all transform hover:scale-105 shadow-xl font-semibold text-lg text-center backdrop-blur-sm"
              >
                <Zap className="h-5 w-5 inline mr-2" />
                Calculate Fare Now
              </a>
              <Link
                href="/enquiry"
                className="border-2 border-white/80 text-white bg-white/10 backdrop-blur-sm px-8 py-4 rounded-xl hover:bg-white/20 transition-all font-semibold text-lg text-center shadow-lg"
              >
                <Globe className="h-5 w-5 inline mr-2" />
                Book Direct
              </Link>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
              {stats.map((stat, index) => (
                <div key={index} className="text-center bg-white/10 backdrop-blur-sm rounded-xl p-4 shadow-lg">
                  <div className="text-3xl md:text-4xl font-bold text-white mb-2 drop-shadow-md">
                    {stat.number}
                  </div>
                  <div className="text-white/80 text-sm md:text-base">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Fare Calculator Section */}
      <section id="calculator" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              🚀 Smart Fare Calculator
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Get instant, accurate fare estimates with our AI-powered calculator.
              Compare prices across different vehicle types and find the best deal for your journey.
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <GoogleMapsProvider>
              <SmartFareCalculator />
            </GoogleMapsProvider>
          </div>

          {/* Calculator Features */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-16">
            {features.map((feature, index) => (
              <div key={index} className="bg-white p-6 rounded-xl shadow-sm border hover:shadow-lg transition-shadow">
                <feature.icon className="h-12 w-12 text-blue-600 mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-gray-600 text-sm">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Our Services</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We offer a complete range of travel services to make your journey unforgettable
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="group text-center p-8 rounded-2xl border-2 border-gray-100 hover:border-blue-200 hover:shadow-xl transition-all">
              <div className="bg-blue-100 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:bg-blue-200 transition-colors">
                <Plane className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-gray-900">One-Way Trips</h3>
              <p className="text-gray-600 mb-4">Perfect for business travel or one-way journeys with smart pricing</p>
              <Link
                href="/enquiry"
                className="text-blue-600 hover:text-blue-700 font-medium flex items-center mx-auto"
              >
                Book Now <ArrowRight className="h-4 w-4 ml-1" />
              </Link>
            </div>

            <div className="group text-center p-8 rounded-2xl border-2 border-gray-100 hover:border-green-200 hover:shadow-xl transition-all">
              <div className="bg-green-100 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:bg-green-200 transition-colors">
                <MapPin className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-gray-900">Round Trips</h3>
              <p className="text-gray-600 mb-4">Complete round-trip packages with automatic discounts and savings</p>
              <Link
                href="/enquiry"
                className="text-green-600 hover:text-green-700 font-medium flex items-center mx-auto"
              >
                Book Now <ArrowRight className="h-4 w-4 ml-1" />
              </Link>
            </div>

            <div className="group text-center p-8 rounded-2xl border-2 border-gray-100 hover:border-purple-200 hover:shadow-xl transition-all">
              <div className="bg-purple-100 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:bg-purple-200 transition-colors">
                <Package className="h-8 w-8 text-purple-600" />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-gray-900">Travel Packages</h3>
              <p className="text-gray-600 mb-4">All-inclusive packages for worry-free travel experiences</p>
              <Link
                href="/packages"
                className="text-purple-600 hover:text-purple-700 font-medium flex items-center mx-auto"
              >
                Explore <ArrowRight className="h-4 w-4 ml-1" />
              </Link>
            </div>

            <div className="group text-center p-8 rounded-2xl border-2 border-gray-100 hover:border-orange-200 hover:shadow-xl transition-all">
              <div className="bg-orange-100 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:bg-orange-200 transition-colors">
                <Car className="h-8 w-8 text-orange-600" />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-gray-900">Car Rentals</h3>
              <p className="text-gray-600 mb-4">Flexible car rental options with progressive discounts</p>
              <Link
                href="/enquiry"
                className="text-orange-600 hover:text-orange-700 font-medium flex items-center mx-auto"
              >
                Rent Now <ArrowRight className="h-4 w-4 ml-1" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Packages */}
      <section id="packages" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Featured Packages</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Discover our most popular travel packages with unbeatable prices
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {packagesLoading ? (
              // Loading skeleton
              Array.from({ length: 3 }).map((_, index) => (
                <div key={index} className="bg-white rounded-2xl shadow-lg overflow-hidden animate-pulse">
                  <div className="h-48 bg-gray-300"></div>
                  <div className="p-6">
                    <div className="h-6 bg-gray-300 rounded mb-3"></div>
                    <div className="h-4 bg-gray-300 rounded mb-4 w-3/4"></div>
                    <div className="space-y-2 mb-6">
                      <div className="h-3 bg-gray-300 rounded"></div>
                      <div className="h-3 bg-gray-300 rounded"></div>
                      <div className="h-3 bg-gray-300 rounded"></div>
                    </div>
                    <div className="h-10 bg-gray-300 rounded"></div>
                  </div>
                </div>
              ))
            ) : featuredPackages.length > 0 ? (
              featuredPackages.map((pkg) => (
                <div key={pkg.id} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all transform hover:-translate-y-2">
                  <div className="relative">
                    <div className="h-48 bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center text-6xl">
                      {pkg.image}
                    </div>
                    <div className="absolute top-4 left-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        pkg.badge === 'Popular' ? 'bg-red-500 text-white' :
                        pkg.badge === 'Best Value' ? 'bg-green-500 text-white' :
                        pkg.badge === 'Premium' ? 'bg-purple-500 text-white' :
                        pkg.badge === 'Adventure' ? 'bg-orange-500 text-white' :
                        pkg.badge === 'Classic' ? 'bg-blue-500 text-white' :
                        pkg.badge === 'Budget' ? 'bg-gray-500 text-white' :
                        'bg-pink-500 text-white'
                      }`}>
                        {pkg.badge}
                      </span>
                    </div>
                    <div className="absolute top-4 right-4 bg-white rounded-full p-2">
                      <Heart className="h-5 w-5 text-gray-400 hover:text-red-500 cursor-pointer transition-colors" />
                    </div>
                    <div className="absolute bottom-4 left-4 bg-white rounded-lg px-3 py-1">
                      <div className="flex items-center text-sm">
                        <MapPin className="h-4 w-4 text-gray-500 mr-1" />
                        <span className="text-gray-700">{pkg.destination}</span>
                      </div>
                    </div>
                  </div>
                  <div className="p-6">
                    <div className="flex justify-between items-start mb-3">
                      <h3 className="text-xl font-bold text-gray-900">{pkg.packageName}</h3>
                      <div className="flex items-center">
                        <Star className="h-4 w-4 text-yellow-400 fill-current" />
                        <span className="text-sm text-gray-600 ml-1">{pkg.rating}</span>
                        <span className="text-xs text-gray-500 ml-1">({pkg.reviews})</span>
                      </div>
                    </div>
                    
                    <div className="flex items-center text-gray-600 mb-4 space-x-4">
                      <div className="flex items-center">
                        <Calendar className="h-4 w-4 mr-1" />
                        <span className="text-sm">{pkg.duration}</span>
                      </div>
                      <div className="flex items-center">
                        <Users className="h-4 w-4 mr-1" />
                        <span className="text-sm">
                          {pkg.availableSeats !== undefined ?
                            `${pkg.availableSeats} available` :
                            `${pkg.maxCapacity} people`
                          }
                        </span>
                      </div>
                    </div>

                    {/* Availability Status */}
                    {pkg.availableSeats !== undefined && pkg.availableSeats <= 5 && (
                      <div className="mb-4">
                        {pkg.availableSeats === 0 ? (
                          <div className="flex items-center text-red-600 bg-red-50 px-3 py-2 rounded-lg">
                            <X className="h-4 w-4 mr-2" />
                            <span className="text-sm font-medium">Fully Booked</span>
                          </div>
                        ) : (
                          <div className="flex items-center text-orange-600 bg-orange-50 px-3 py-2 rounded-lg">
                            <AlertCircle className="h-4 w-4 mr-2" />
                            <span className="text-sm font-medium">Only {pkg.availableSeats} seats left!</span>
                          </div>
                        )}
                      </div>
                    )}

                    <div className="grid grid-cols-2 gap-2 mb-4">
                      {pkg.features.slice(0, 4).map((feature, idx) => (
                        <div key={idx} className="flex items-center text-sm text-gray-600">
                          <CheckCircle className="h-3 w-3 text-green-500 mr-1 flex-shrink-0" />
                          <span className="truncate">{feature}</span>
                        </div>
                      ))}
                    </div>

                    <div className="flex justify-between items-center mb-4">
                      <div>
                        <div className="flex items-baseline">
                          <span className="text-2xl font-bold text-gray-900">₹{pkg.pricePerPerson.toLocaleString()}</span>
                          {pkg.originalPrice && (
                            <span className="text-sm text-gray-500 line-through ml-2">₹{pkg.originalPrice.toLocaleString()}</span>
                          )}
                        </div>
                        {pkg.originalPrice && (
                          <div className="text-xs text-green-600 font-medium">
                            Save ₹{(pkg.originalPrice - pkg.pricePerPerson).toLocaleString()}
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="flex space-x-3">
                      <Link
                        href={`/packages/${pkg.id}`}
                        className="flex-1 border border-blue-600 text-blue-600 py-2 px-4 rounded-lg hover:bg-blue-50 transition-colors text-center"
                      >
                        View Details
                      </Link>
                      {pkg.availableSeats === 0 ? (
                        <div className="flex-1 bg-gray-400 text-white py-2 px-4 rounded-lg font-semibold text-center cursor-not-allowed">
                          Fully Booked
                        </div>
                      ) : (
                        <Link
                          href={`/book?packageId=${pkg.id}&type=package`}
                          className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 text-white py-2 px-4 rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all font-semibold text-center"
                        >
                          Book Now
                        </Link>
                      )}
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="col-span-full text-center py-12">
                <div className="text-6xl mb-4">📦</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">No packages available yet</h3>
                <p className="text-gray-600 mb-4">We're working on bringing you amazing travel packages. Check back soon!</p>
                <Link
                  href="/enquiry"
                  className="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Book Custom Trip
                </Link>
              </div>
            )}
          </div>

          {/* View All Packages Button */}
          {!packagesLoading && featuredPackages.length > 0 && (
            <div className="text-center mt-12">
              <Link
                href="/packages"
                className="inline-flex items-center bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-4 rounded-xl hover:from-blue-700 hover:to-purple-700 transition-all transform hover:scale-105 font-semibold text-lg"
              >
                <Package className="h-5 w-5 mr-2" />
                View All Packages
                <ArrowRight className="h-5 w-5 ml-2" />
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Why Choose Akshita Travels?</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We&apos;re committed to making your travel experience exceptional with cutting-edge technology and personalized service
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: TrendingUp,
                title: 'Smart Pricing',
                description: 'AI-powered fare calculation with automatic discounts and real-time price optimization'
              },
              {
                icon: Shield,
                title: 'Secure & Safe',
                description: '100% secure booking with encrypted payments and comprehensive travel insurance'
              },
              {
                icon: Clock,
                title: '24/7 Support',
                description: 'Round-the-clock customer support with instant chat and emergency assistance'
              },
              {
                icon: Award,
                title: 'Best Price Guarantee',
                description: 'We guarantee the best prices or we\'ll match any competitor\'s legitimate offer'
              },
              {
                icon: Users,
                title: 'Expert Team',
                description: 'Experienced travel professionals dedicated to creating your perfect journey'
              },
              {
                icon: CheckCircle,
                title: 'Quality Assured',
                description: 'Verified partners, quality accommodations, and reliable transportation services'
              }
            ].map((item, index) => (
              <div key={index} className="text-center p-6">
                <div className="bg-blue-100 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <item.icon className="h-8 w-8 text-blue-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{item.title}</h3>
                <p className="text-gray-600">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-gradient-to-br from-blue-600 to-purple-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Start Your Journey?</h2>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto">
              Contact us today for personalized travel planning and instant booking assistance
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8">
              <div className="bg-white/20 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Phone className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Call Us</h3>
              <p className="text-blue-100 mb-4">Speak directly with our travel experts</p>
              <div className="space-y-2">
                <div>
                  <div className="text-sm text-blue-200">Shiva Chaudhary (Primary)</div>
                  <a
                    href="tel:+919899935435"
                    className="text-xl font-bold hover:text-blue-200 transition-colors block"
                  >
                    +91 98999 35435
                  </a>
                </div>
                <div>
                  <div className="text-sm text-blue-200">Vinay Chaudhary</div>
                  <a
                    href="tel:+919015700304"
                    className="text-xl font-bold hover:text-blue-200 transition-colors block"
                  >
                    +91 90157 00304
                  </a>
                </div>
              </div>
              <p className="text-sm text-blue-200 mt-4">Available 24/7</p>
            </div>

            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8">
              <div className="bg-white/20 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Mail className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Email Us</h3>
              <p className="text-blue-100 mb-4">Get detailed quotes and information</p>
              <a
                href="mailto:vinaychaudhary101282@gmail.com"
                className="text-lg font-semibold hover:text-blue-200 transition-colors"
              >
                vinaychaudhary101282@gmail.com
              </a>
              <p className="text-sm text-blue-200 mt-2">Response within 2 hours</p>
            </div>

            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8">
              <div className="bg-white/20 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Calendar className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Book Online</h3>
              <p className="text-blue-100 mb-4">Quick and easy online booking</p>
              <Link
                href="/enquiry"
                className="inline-block bg-white text-blue-600 px-6 py-3 rounded-xl font-semibold hover:bg-blue-50 transition-colors"
              >
                Book Now
              </Link>
              <p className="text-sm text-blue-200 mt-2">Instant confirmation</p>
            </div>
          </div>

          <div className="text-center mt-16">
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 max-w-2xl mx-auto">
              <h3 className="text-2xl font-bold mb-4">🎯 Quick Booking Process</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm">
                <div className="flex flex-col items-center">
                  <div className="bg-white/20 w-12 h-12 rounded-full flex items-center justify-center mb-3">
                    <span className="text-xl font-bold">1</span>
                  </div>
                  <p>Fill booking form with your travel details</p>
                </div>
                <div className="flex flex-col items-center">
                  <div className="bg-white/20 w-12 h-12 rounded-full flex items-center justify-center mb-3">
                    <span className="text-xl font-bold">2</span>
                  </div>
                  <p>Get instant fare estimate and confirmation call</p>
                </div>
                <div className="flex flex-col items-center">
                  <div className="bg-white/20 w-12 h-12 rounded-full flex items-center justify-center mb-3">
                    <span className="text-xl font-bold">3</span>
                  </div>
                  <p>Enjoy your perfectly planned trip</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}