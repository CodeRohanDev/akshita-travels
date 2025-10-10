'use client';

import { Users, Award, Phone, Mail, MapPin, Star, Shield, Clock } from 'lucide-react';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';

export default function OurTeam() {
  const leadership = [
    {
      name: 'Vinay Chaudhary',
      role: 'Founder & CEO',
      image: '/api/placeholder/300/300',
      bio: 'With over 8 years of experience in the travel industry, Vinay founded Akshita Travels with a vision to revolutionize travel experiences.',
      specialties: ['Strategic Planning', 'Customer Relations', 'Business Development']
    },
    {
      name: 'Akshita Chaudhary',
      role: 'Co-Founder & Operations Director',
      image: '/api/placeholder/300/300',
      bio: 'Akshita brings expertise in operations management and ensures smooth execution of all travel services.',
      specialties: ['Operations Management', 'Quality Assurance', 'Team Leadership']
    }
  ];

  const departments = [
    {
      icon: Users,
      title: 'Customer Service Team',
      description: 'Our dedicated customer service representatives are available 24/7 to assist you with bookings, inquiries, and support.',
      teamSize: '12 Members',
      highlights: ['24/7 Availability', 'Multi-language Support', 'Quick Response Time']
    },
    {
      icon: Shield,
      title: 'Operations Team',
      description: 'Our operations team ensures seamless coordination between customers, drivers, and vehicles for smooth travel experiences.',
      teamSize: '8 Members',
      highlights: ['Trip Coordination', 'Quality Control', 'Safety Management']
    },
    {
      icon: MapPin,
      title: 'Driver Network',
      description: 'Our network of professional, verified drivers are the backbone of our service, ensuring safe and comfortable journeys.',
      teamSize: '50+ Drivers',
      highlights: ['Background Verified', 'Experienced Professionals', 'Local Expertise']
    },
    {
      icon: Clock,
      title: 'Maintenance Team',
      description: 'Our technical team ensures all vehicles are well-maintained, clean, and ready for safe travel at all times.',
      teamSize: '6 Members',
      highlights: ['Regular Maintenance', 'Safety Inspections', 'Vehicle Sanitization']
    }
  ];

  const values = [
    {
      icon: Star,
      title: 'Excellence',
      description: 'We strive for excellence in every interaction and service delivery.'
    },
    {
      icon: Shield,
      title: 'Integrity',
      description: 'We conduct business with honesty, transparency, and ethical practices.'
    },
    {
      icon: Users,
      title: 'Teamwork',
      description: 'We believe in the power of collaboration and mutual support.'
    },
    {
      icon: Award,
      title: 'Innovation',
      description: 'We continuously innovate to improve our services and customer experience.'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-600 to-pink-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center">
            <h1 className="text-4xl font-bold mb-4">Our Team</h1>
            <p className="text-xl text-purple-100 max-w-3xl mx-auto">
              Meet the passionate people behind Akshita Travels who work tirelessly to make 
              your travel dreams come true.
            </p>
          </div>
        </div>
      </div>

      {/* Leadership Team */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Leadership Team</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Our founders bring together decades of experience in travel, technology, and customer service.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-4xl mx-auto">
          {leadership.map((leader, index) => (
            <div key={index} className="bg-white rounded-2xl shadow-lg overflow-hidden">
              <div className="aspect-w-1 aspect-h-1">
                <div className="w-full h-64 bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center">
                  <div className="w-32 h-32 bg-white rounded-full flex items-center justify-center">
                    <Users className="h-16 w-16 text-gray-400" />
                  </div>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">{leader.name}</h3>
                <p className="text-blue-600 font-semibold mb-4">{leader.role}</p>
                <p className="text-gray-600 mb-4">{leader.bio}</p>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">Specialties:</h4>
                  <div className="flex flex-wrap gap-2">
                    {leader.specialties.map((specialty, idx) => (
                      <span
                        key={idx}
                        className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm"
                      >
                        {specialty}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Team Departments */}
      <div className="bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Departments</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Each department plays a crucial role in delivering exceptional travel experiences.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {departments.map((dept, index) => (
              <div key={index} className="bg-gray-50 rounded-2xl p-8">
                <div className="flex items-center mb-6">
                  <div className="bg-blue-100 p-3 rounded-lg mr-4">
                    <dept.icon className="h-8 w-8 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900">{dept.title}</h3>
                    <p className="text-blue-600 font-semibold">{dept.teamSize}</p>
                  </div>
                </div>
                <p className="text-gray-600 mb-6">{dept.description}</p>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-3">Key Highlights:</h4>
                  <ul className="space-y-2">
                    {dept.highlights.map((highlight, idx) => (
                      <li key={idx} className="flex items-center text-gray-600">
                        <div className="w-2 h-2 bg-blue-600 rounded-full mr-3"></div>
                        {highlight}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Team Values */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Team Values</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            These shared values unite our team and guide our daily work.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {values.map((value, index) => (
            <div key={index} className="bg-white rounded-2xl shadow-lg p-6 text-center">
              <div className="bg-purple-100 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <value.icon className="h-8 w-8 text-purple-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{value.title}</h3>
              <p className="text-gray-600">{value.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Team Stats */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Team by Numbers</h2>
            <p className="text-xl text-blue-100">
              Our growing team is committed to serving you better every day.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-4xl font-bold mb-2">75+</div>
              <div className="text-blue-100">Team Members</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold mb-2">50+</div>
              <div className="text-blue-100">Professional Drivers</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold mb-2">24/7</div>
              <div className="text-blue-100">Customer Support</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold mb-2">5+</div>
              <div className="text-blue-100">Years Experience</div>
            </div>
          </div>
        </div>
      </div>

      {/* Join Our Team */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="bg-white rounded-2xl shadow-lg p-8 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Join Our Team</h2>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            We're always looking for passionate individuals who share our commitment to 
            excellence in customer service and travel experiences.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/careers"
              className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
            >
              View Open Positions
            </a>
            <a
              href="mailto:vinaychaudhary101282@gmail.com"
              className="border border-blue-600 text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors"
            >
              Send Your Resume
            </a>
          </div>
        </div>
      </div>

      {/* Contact Team */}
      <div className="bg-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Get in Touch with Our Team</h2>
            <p className="text-xl text-gray-600">
              Have questions or want to connect with our team? We'd love to hear from you.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-4xl mx-auto">
            <a
              href="tel:+919899935435"
              className="flex items-center justify-center bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow"
            >
              <Phone className="h-6 w-6 text-blue-600 mr-3" />
              <div>
                <div className="font-semibold text-gray-900">Shiva Chaudhary</div>
                <div className="text-gray-600">+91 98999 35435</div>
                <div className="text-sm text-blue-600">(Primary)</div>
              </div>
            </a>

            <a
              href="tel:+919015700304"
              className="flex items-center justify-center bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow"
            >
              <Phone className="h-6 w-6 text-green-600 mr-3" />
              <div>
                <div className="font-semibold text-gray-900">Vinay Chaudhary</div>
                <div className="text-gray-600">+91 90157 00304</div>
              </div>
            </a>

            <a
              href="mailto:vinaychaudhary101282@gmail.com"
              className="flex items-center justify-center bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow"
            >
              <Mail className="h-6 w-6 text-green-600 mr-3" />
              <div>
                <div className="font-semibold text-gray-900">Email Us</div>
                <div className="text-gray-600">vinaychaudhary101282@gmail.com</div>
              </div>
            </a>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}