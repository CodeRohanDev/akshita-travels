'use client';


import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import PublicFareCalculator from '@/components/PublicFareCalculator';
import { GoogleMapsProvider } from '@/contexts/GoogleMapsContext';
import { 
  Plane, Car, MapPin, Users, Clock, 
  Shield, Award, CheckCircle, ArrowRight, Zap,
  Package, Globe, Star, TrendingUp
} from 'lucide-react';

export default function ServicesPage() {
  const handleBookingClick = () => {
    window.location.href = '/enquiry';
  };

  const services = [
    {
      id: 'oneway',
      icon: Plane,
      title: 'One-Way Trips',
      description: 'Perfect for business travel, airport transfers, or one-way journeys',
      features: [
        'Real-time fare calculation',
        'Multiple vehicle options',
        'Professional drivers',
        'Door-to-door service',
        'GPS tracking',
        '24/7 customer support'
      ],
      pricing: 'Starting from ₹8/km',
      popular: true,
      benefits: [
        'No return booking required',
        'Flexible scheduling',
        'Instant booking confirmation',
        'Transparent pricing'
      ]
    },
    {
      id: 'roundtrip',
      icon: MapPin,
      title: 'Round Trips',
      description: 'Complete round-trip packages with automatic discounts and savings',
      features: [
        'Automatic return discounts',
        'Flexible return dates',
        'Waiting time included',
        'Multi-stop options',
        'Package deals',
        'Priority booking'
      ],
      pricing: 'Save up to 20% vs two one-way trips',
      popular: false,
      benefits: [
        'Cost-effective pricing',
        'Guaranteed return ride',
        'Flexible itinerary',
        'Single booking process'
      ]
    },
    {
      id: 'rental',
      icon: Car,
      title: 'Car Rentals',
      description: 'Flexible car rental options with progressive discounts for longer durations',
      features: [
        'Daily, weekly, monthly rates',
        'Self-drive or with driver',
        'Progressive discounts',
        'Fuel options available',
        'Insurance included',
        'Roadside assistance'
      ],
      pricing: 'Starting from ₹1,500/day',
      popular: false,
      benefits: [
        'Complete flexibility',
        'Long-term discounts',
        'Multiple pickup locations',
        'Comprehensive insurance'
      ]
    },
    {
      id: 'packages',
      icon: Package,
      title: 'Travel Packages',
      description: 'All-inclusive travel packages for worry-free vacation experiences',
      features: [
        'Accommodation included',
        'Meal plans available',
        'Guided tours',
        'Activity bookings',
        'Travel insurance',
        'Concierge service'
      ],
      pricing: 'Custom pricing based on package',
      popular: true,
      benefits: [
        'Everything included',
        'Expert planning',
        'Group discounts',
        'Hassle-free experience'
      ]
    }
  ];

  const whyChooseUs = [
    {
      icon: Zap,
      title: 'Smart Technology',
      description: 'AI-powered fare calculation with real-time pricing and automatic discounts'
    },
    {
      icon: Shield,
      title: 'Safe & Secure',
      description: 'Verified drivers, GPS tracking, and comprehensive insurance coverage'
    },
    {
      icon: Clock,
      title: '24/7 Support',
      description: 'Round-the-clock customer support with instant chat and phone assistance'
    },
    {
      icon: Award,
      title: 'Best Prices',
      description: 'Guaranteed best prices with transparent pricing and no hidden charges'
    },
    {
      icon: Users,
      title: 'Expert Team',
      description: 'Professional drivers and travel experts dedicated to your comfort'
    },
    {
      icon: TrendingUp,
      title: 'Proven Track Record',
      description: '50,000+ satisfied customers with 4.9/5 average rating'
    }
  ];

  const testimonials = [
    {
      name: 'Priya Sharma',
      location: 'Mumbai',
      rating: 5,
      comment: 'Excellent service! The fare calculator helped me choose the best option for my Pune trip. Driver was professional and punctual.',
      service: 'One-Way Trip'
    },
    {
      name: 'Rajesh Kumar',
      location: 'Delhi',
      rating: 5,
      comment: 'Used their car rental service for a week-long business trip. Great rates and the car was in perfect condition.',
      service: 'Car Rental'
    },
    {
      name: 'Anita Patel',
      location: 'Ahmedabad',
      rating: 5,
      comment: 'Booked a Goa package through them. Everything was perfectly organized and the pricing was very competitive.',
      service: 'Travel Package'
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <Navigation />

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Comprehensive Travel Services
            </h1>
            <p className="text-xl mb-8 max-w-3xl mx-auto">
              From one-way trips to complete vacation packages, we offer smart, reliable, 
              and affordable travel solutions for every need.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button 
                onClick={handleBookingClick}
                className="bg-white text-blue-600 px-8 py-3 rounded-xl hover:bg-gray-100 transition-colors font-semibold"
              >
                <Zap className="h-5 w-5 inline mr-2" />
                Calculate Fare Now
              </button>
              <button className="border-2 border-white text-white px-8 py-3 rounded-xl hover:bg-white hover:text-blue-600 transition-colors font-semibold">
                <Globe className="h-5 w-5 inline mr-2" />
                View All Services
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Our Services</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Choose from our range of travel services designed to meet every travel need
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {services.map((service) => (
              <div key={service.id} className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition-all">
                <div className="flex items-center mb-6">
                  <div className="bg-blue-100 p-3 rounded-xl mr-4">
                    <service.icon className="h-8 w-8 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900">{service.title}</h3>
                    {service.popular && (
                      <span className="bg-red-500 text-white text-xs px-2 py-1 rounded-full">Popular</span>
                    )}
                  </div>
                </div>

                <p className="text-gray-600 mb-6">{service.description}</p>

                <div className="mb-6">
                  <h4 className="font-semibold text-gray-900 mb-3">Features:</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {service.features.map((feature, idx) => (
                      <div key={idx} className="flex items-center text-sm text-gray-600">
                        <CheckCircle className="h-4 w-4 text-green-500 mr-2 flex-shrink-0" />
                        {feature}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mb-6">
                  <h4 className="font-semibold text-gray-900 mb-3">Benefits:</h4>
                  <div className="space-y-1">
                    {service.benefits.map((benefit, idx) => (
                      <div key={idx} className="flex items-center text-sm text-gray-600">
                        <ArrowRight className="h-3 w-3 text-blue-500 mr-2 flex-shrink-0" />
                        {benefit}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex justify-between items-center">
                  <div>
                    <div className="text-lg font-bold text-blue-600">{service.pricing}</div>
                  </div>
                  <button 
                    onClick={handleBookingClick}
                    className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    Book Now
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Fare Calculator Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Try Our Smart Fare Calculator
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Get instant, accurate fare estimates for any of our services with our AI-powered calculator
            </p>
          </div>
          
          <div className="max-w-4xl mx-auto">
            <GoogleMapsProvider>
              <PublicFareCalculator />
            </GoogleMapsProvider>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Why Choose Akshita Travels?</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We&apos;re committed to providing exceptional travel experiences with cutting-edge technology
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {whyChooseUs.map((item, index) => (
              <div key={index} className="bg-white p-6 rounded-xl shadow-sm hover:shadow-lg transition-shadow">
                <div className="bg-blue-100 w-12 h-12 rounded-xl flex items-center justify-center mb-4">
                  <item.icon className="h-6 w-6 text-blue-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{item.title}</h3>
                <p className="text-gray-600">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">What Our Customers Say</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Real experiences from real customers who trust Akshita Travels for their travel needs
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-gray-50 p-6 rounded-xl">
                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-gray-600 mb-4 italic">&quot;{testimonial.comment}&quot;</p>
                <div className="flex justify-between items-center">
                  <div>
                    <div className="font-semibold text-gray-900">{testimonial.name}</div>
                    <div className="text-sm text-gray-500">{testimonial.location}</div>
                  </div>
                  <div className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded">
                    {testimonial.service}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Start Your Journey?</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Join thousands of satisfied customers who trust Akshita Travels for their travel needs
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button 
              onClick={handleBookingClick}
              className="bg-white text-blue-600 px-8 py-3 rounded-xl hover:bg-gray-100 transition-colors font-semibold"
            >
              Book Your Trip Now
            </button>
            <button className="border-2 border-white text-white px-8 py-3 rounded-xl hover:bg-white hover:text-blue-600 transition-colors font-semibold">
              Contact Us
            </button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}