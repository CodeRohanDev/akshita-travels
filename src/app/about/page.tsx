'use client';

import { MapPin, Users, Award, Clock, Shield, Heart, Star, CheckCircle } from 'lucide-react';
import Link from 'next/link';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';

export default function AboutUs() {
  const stats = [
    { icon: Users, label: 'Happy Customers', value: '10,000+' },
    { icon: MapPin, label: 'Cities Covered', value: '50+' },
    { icon: Award, label: 'Years Experience', value: '5+' },
    { icon: Star, label: 'Average Rating', value: '4.8/5' }
  ];

  const values = [
    {
      icon: Shield,
      title: 'Safety First',
      description: 'Your safety is our top priority. All our vehicles are regularly maintained and our drivers are thoroughly verified.'
    },
    {
      icon: Clock,
      title: 'Reliability',
      description: 'We understand the importance of time. Our punctual service ensures you reach your destination on schedule.'
    },
    {
      icon: Heart,
      title: 'Customer Care',
      description: 'We treat every customer like family. Our 24/7 support team is always ready to assist you.'
    },
    {
      icon: Award,
      title: 'Excellence',
      description: 'We strive for excellence in every aspect of our service, from booking to drop-off.'
    }
  ];

  const milestones = [
    {
      year: '2019',
      title: 'Company Founded',
      description: 'Started with a vision to provide reliable and affordable travel solutions.'
    },
    {
      year: '2020',
      title: 'Digital Platform Launch',
      description: 'Launched our online booking platform to make travel booking easier.'
    },
    {
      year: '2021',
      title: 'Fleet Expansion',
      description: 'Expanded our fleet to include luxury vehicles and larger capacity options.'
    },
    {
      year: '2022',
      title: '5,000 Customers',
      description: 'Reached the milestone of serving 5,000 satisfied customers.'
    },
    {
      year: '2023',
      title: 'Multi-City Operations',
      description: 'Extended our services to cover 50+ cities across multiple states.'
    },
    {
      year: '2024',
      title: '10,000+ Trips',
      description: 'Successfully completed over 10,000 trips with excellent customer satisfaction.'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center">
            <h1 className="text-4xl font-bold mb-4">About Akshita Travels</h1>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto">
              Your trusted partner for memorable travel experiences. We've been connecting people 
              to their destinations with comfort, safety, and reliability since 2019.
            </p>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="bg-white rounded-2xl shadow-lg p-6">
                <div className="bg-blue-100 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <stat.icon className="h-8 w-8 text-blue-600" />
                </div>
                <div className="text-3xl font-bold text-gray-900 mb-2">{stat.value}</div>
                <div className="text-gray-600">{stat.label}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Our Story */}
      <div className="bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Story</h2>
              <div className="space-y-4 text-gray-600">
                <p>
                  Akshita Travels was born from a simple idea: travel should be comfortable, 
                  reliable, and accessible to everyone. Founded in 2019, we started as a small 
                  local transport service with just a few vehicles and a big dream.
                </p>
                <p>
                  Over the years, we've grown into a trusted travel partner serving thousands 
                  of customers across multiple cities. Our success is built on the foundation 
                  of customer satisfaction, safety, and continuous innovation.
                </p>
                <p>
                  Today, we offer a comprehensive range of travel services including one-way 
                  trips, round trips, car rentals, and customized travel packages. Our modern 
                  fleet and experienced drivers ensure that every journey with us is memorable 
                  for all the right reasons.
                </p>
              </div>
            </div>
            <div className="relative">
              <div className="bg-gradient-to-br from-blue-600 to-purple-600 rounded-2xl p-8 text-white">
                <h3 className="text-2xl font-bold mb-4">Our Mission</h3>
                <p className="text-blue-100 mb-6">
                  To provide safe, reliable, and comfortable travel experiences that exceed 
                  customer expectations while maintaining the highest standards of service quality.
                </p>
                <h3 className="text-2xl font-bold mb-4">Our Vision</h3>
                <p className="text-blue-100">
                  To become the most trusted and preferred travel partner, connecting people 
                  to their destinations across India with innovative and sustainable solutions.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Our Values */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Values</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            These core values guide everything we do and shape the way we serve our customers.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {values.map((value, index) => (
            <div key={index} className="bg-white rounded-2xl shadow-lg p-6 text-center">
              <div className="bg-blue-100 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <value.icon className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{value.title}</h3>
              <p className="text-gray-600">{value.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Our Journey */}
      <div className="bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Journey</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              From humble beginnings to becoming a trusted travel partner - here's our story.
            </p>
          </div>

          <div className="relative">
            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-blue-200"></div>
            <div className="space-y-12">
              {milestones.map((milestone, index) => (
                <div key={index} className={`flex items-center ${index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}>
                  <div className={`w-1/2 ${index % 2 === 0 ? 'pr-8 text-right' : 'pl-8 text-left'}`}>
                    <div className="bg-white rounded-2xl shadow-lg p-6">
                      <div className="text-2xl font-bold text-blue-600 mb-2">{milestone.year}</div>
                      <h3 className="text-xl font-bold text-gray-900 mb-3">{milestone.title}</h3>
                      <p className="text-gray-600">{milestone.description}</p>
                    </div>
                  </div>
                  <div className="relative z-10">
                    <div className="w-4 h-4 bg-blue-600 rounded-full border-4 border-white shadow-lg"></div>
                  </div>
                  <div className="w-1/2"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Why Choose Us */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Why Choose Akshita Travels?</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Here's what makes us different from other travel service providers.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            'Professional and experienced drivers',
            'Well-maintained and sanitized vehicles',
            '24/7 customer support',
            'Transparent pricing with no hidden charges',
            'Flexible booking and cancellation policies',
            'GPS tracking for all vehicles',
            'Comprehensive insurance coverage',
            'Multiple payment options',
            'Customized travel packages'
          ].map((feature, index) => (
            <div key={index} className="flex items-center bg-white rounded-lg shadow-md p-4">
              <CheckCircle className="h-6 w-6 text-green-600 mr-3 flex-shrink-0" />
              <span className="text-gray-700">{feature}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Call to Action */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center">
            <h2 className="text-3xl font-bold mb-4">Ready to Travel with Us?</h2>
            <p className="text-xl text-blue-100 mb-8 max-w-3xl mx-auto">
              Experience the difference of traveling with Akshita Travels. Book your next trip 
              and join thousands of satisfied customers.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/enquiry"
                className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors"
              >
                Book Your Trip
              </Link>
              <Link
                href="/contact"
                className="border border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition-colors"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}