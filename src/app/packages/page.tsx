'use client';

import { useState, useEffect } from 'react';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { usePackages } from '@/hooks/usePackages';
import { TourPackage } from '@/types/package';
import {
  Search, Filter, Star, Calendar, Users, MapPin,
  Heart, CheckCircle,
  AlertCircle,
  X
} from 'lucide-react';
import Link from 'next/link';

export default function PackagesPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [priceRange, setPriceRange] = useState('all');
  const [duration, setDuration] = useState('all');
  const [sortBy, setSortBy] = useState('popularity');
  const [filteredPackages, setFilteredPackages] = useState<TourPackage[]>([]);

  const { packages: allPackages, loading: packagesLoading, error, refetch } = usePackages();

  const handleBookingClick = (packageId: string) => {
    window.location.href = `/book?packageId=${packageId}&type=package`;
  };

  const handleViewDetails = (packageId: string) => {
    window.location.href = `/packages/${packageId}`;
  };



  // Calculate category counts from real data
  const categories = [
    { id: 'all', name: 'All Packages', count: allPackages.length },
    { id: 'beach', name: 'Beach & Islands', count: allPackages.filter(p => p.category === 'beach').length },
    { id: 'mountain', name: 'Mountains & Hills', count: allPackages.filter(p => p.category === 'mountain').length },
    { id: 'heritage', name: 'Heritage & Culture', count: allPackages.filter(p => p.category === 'heritage').length },
    { id: 'adventure', name: 'Adventure', count: allPackages.filter(p => p.category === 'adventure').length },
    { id: 'wildlife', name: 'Wildlife', count: allPackages.filter(p => p.category === 'wildlife').length },
    { id: 'cultural', name: 'Cultural', count: allPackages.filter(p => p.category === 'cultural').length }
  ];

  // Filter and sort packages based on search and filters
  useEffect(() => {
    let filtered = allPackages.filter(pkg => {
      const matchesSearch = pkg.packageName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        pkg.destination.toLowerCase().includes(searchTerm.toLowerCase()) ||
        pkg.inclusions.some(inclusion => inclusion.toLowerCase().includes(searchTerm.toLowerCase()));
      const matchesCategory = selectedCategory === 'all' || pkg.category === selectedCategory;
      const matchesPrice = priceRange === 'all' ||
        (priceRange === 'budget' && pkg.pricePerPerson < 20000) ||
        (priceRange === 'mid' && pkg.pricePerPerson >= 20000 && pkg.pricePerPerson < 35000) ||
        (priceRange === 'luxury' && pkg.pricePerPerson >= 35000);
      const matchesDuration = duration === 'all' ||
        (duration === 'short' && (pkg.duration.includes('3') || pkg.duration.includes('4'))) ||
        (duration === 'medium' && (pkg.duration.includes('5') || pkg.duration.includes('6'))) ||
        (duration === 'long' && (pkg.duration.includes('7') || pkg.duration.includes('8') || pkg.duration.includes('9')));

      return matchesSearch && matchesCategory && matchesPrice && matchesDuration;
    });

    // Apply sorting
    switch (sortBy) {
      case 'price-low':
        filtered.sort((a, b) => a.pricePerPerson - b.pricePerPerson);
        break;
      case 'price-high':
        filtered.sort((a, b) => b.pricePerPerson - a.pricePerPerson);
        break;
      case 'duration':
        filtered.sort((a, b) => {
          const aDays = parseInt(a.duration.match(/\d+/)?.[0] || '0');
          const bDays = parseInt(b.duration.match(/\d+/)?.[0] || '0');
          return aDays - bDays;
        });
        break;
      case 'rating':
        filtered.sort((a, b) => (b.rating || 0) - (a.rating || 0));
        break;
      case 'popularity':
      default:
        filtered.sort((a, b) => (b.reviews || 0) - (a.reviews || 0));
        break;
    }

    setFilteredPackages(filtered);
  }, [allPackages, searchTerm, selectedCategory, priceRange, duration, sortBy]);

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Discover Amazing Travel Packages
            </h1>
            <p className="text-xl mb-8 max-w-3xl mx-auto">
              Explore our curated collection of travel packages designed to create unforgettable memories
            </p>

            {/* Search Bar */}
            <div className="max-w-2xl mx-auto">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                <input
                  type="text"
                  placeholder="Search destinations, activities, or experiences..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-12 pr-4 py-4 rounded-xl text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-white"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Filters Sidebar */}
          <div className="lg:w-1/4">
            <div className="bg-white rounded-xl shadow-sm p-6 sticky top-6">
              <div className="flex items-center mb-6">
                <Filter className="h-5 w-5 text-gray-600 mr-2" />
                <h2 className="text-lg font-semibold text-gray-900">Filters</h2>
              </div>

              {/* Categories */}
              <div className="mb-6">
                <h3 className="font-medium text-gray-900 mb-3">Categories</h3>
                <div className="space-y-2">
                  {categories.map((category) => (
                    <button
                      key={category.id}
                      onClick={() => setSelectedCategory(category.id)}
                      className={`w-full text-left px-3 py-2 rounded-lg transition-colors ${selectedCategory === category.id
                        ? 'bg-blue-100 text-blue-700'
                        : 'text-gray-600 hover:bg-gray-100'
                        }`}
                    >
                      <div className="flex justify-between items-center">
                        <span>{category.name}</span>
                        <span className="text-sm text-gray-500">({category.count})</span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Price Range */}
              <div className="mb-6">
                <h3 className="font-medium text-gray-900 mb-3">Price Range</h3>
                <div className="space-y-2">
                  {[
                    { id: 'all', name: 'All Prices' },
                    { id: 'budget', name: 'Under ₹20,000' },
                    { id: 'mid', name: '₹20,000 - ₹35,000' },
                    { id: 'luxury', name: 'Above ₹35,000' }
                  ].map((range) => (
                    <button
                      key={range.id}
                      onClick={() => setPriceRange(range.id)}
                      className={`w-full text-left px-3 py-2 rounded-lg transition-colors ${priceRange === range.id
                        ? 'bg-blue-100 text-blue-700'
                        : 'text-gray-600 hover:bg-gray-100'
                        }`}
                    >
                      {range.name}
                    </button>
                  ))}
                </div>
              </div>

              {/* Duration */}
              <div>
                <h3 className="font-medium text-gray-900 mb-3">Duration</h3>
                <div className="space-y-2">
                  {[
                    { id: 'all', name: 'Any Duration' },
                    { id: 'short', name: '3-4 Days' },
                    { id: 'medium', name: '5-6 Days' },
                    { id: 'long', name: '7+ Days' }
                  ].map((dur) => (
                    <button
                      key={dur.id}
                      onClick={() => setDuration(dur.id)}
                      className={`w-full text-left px-3 py-2 rounded-lg transition-colors ${duration === dur.id
                        ? 'bg-blue-100 text-blue-700'
                        : 'text-gray-600 hover:bg-gray-100'
                        }`}
                    >
                      {dur.name}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Packages Grid */}
          <div className="lg:w-3/4">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-gray-900">
                {filteredPackages.length} Package{filteredPackages.length !== 1 ? 's' : ''} Found
              </h2>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="popularity">Sort by: Popularity</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="duration">Duration</option>
                <option value="rating">Rating</option>
              </select>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {error ? (
                <div className="col-span-full text-center py-12">
                  <div className="text-6xl mb-4">⚠️</div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">Error loading packages</h3>
                  <p className="text-gray-600 mb-4">{error}</p>
                  <div className="flex justify-center space-x-4">
                    <button
                      onClick={() => refetch()}
                      className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
                    >
                      Try Again
                    </button>
                    <Link
                      href="/enquiry"
                      className="bg-gray-600 text-white px-6 py-2 rounded-lg hover:bg-gray-700 transition-colors"
                    >
                      Book Custom Trip
                    </Link>
                  </div>
                </div>
              ) : packagesLoading ? (
                // Loading skeleton
                Array.from({ length: 6 }).map((_, index) => (
                  <div key={index} className="bg-white rounded-2xl shadow-lg overflow-hidden animate-pulse">
                    <div className="h-48 bg-gray-300"></div>
                    <div className="p-6">
                      <div className="h-6 bg-gray-300 rounded mb-3"></div>
                      <div className="h-4 bg-gray-300 rounded mb-4 w-3/4"></div>
                      <div className="grid grid-cols-2 gap-2 mb-4">
                        <div className="h-3 bg-gray-300 rounded"></div>
                        <div className="h-3 bg-gray-300 rounded"></div>
                        <div className="h-3 bg-gray-300 rounded"></div>
                        <div className="h-3 bg-gray-300 rounded"></div>
                      </div>
                      <div className="flex space-x-3">
                        <div className="flex-1 h-10 bg-gray-300 rounded"></div>
                        <div className="flex-1 h-10 bg-gray-300 rounded"></div>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                filteredPackages.map((pkg) => (
                  <div key={pkg.id} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all">
                    <div className="relative">
                      <div className="h-48 bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center text-6xl">
                        {pkg.image}
                      </div>
                      <div className="absolute top-4 left-4">
                        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${pkg.badge === 'Popular' ? 'bg-red-500 text-white' :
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
                      {pkg.availableSeats !== undefined && (
                        <div className="mb-4">
                          {pkg.availableSeats === 0 ? (
                            <div className="flex items-center text-red-600 bg-red-50 px-3 py-2 rounded-lg">
                              <X className="h-4 w-4 mr-2" />
                              <span className="text-sm font-medium">Fully Booked</span>
                            </div>
                          ) : pkg.availableSeats <= 5 ? (
                            <div className="flex items-center text-orange-600 bg-orange-50 px-3 py-2 rounded-lg">
                              <AlertCircle className="h-4 w-4 mr-2" />
                              <span className="text-sm font-medium">Only {pkg.availableSeats} seats left!</span>
                            </div>
                          ) : (
                            <div className="flex items-center text-green-600 bg-green-50 px-3 py-2 rounded-lg">
                              <CheckCircle className="h-4 w-4 mr-2" />
                              <span className="text-sm font-medium">Available</span>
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
                            <span className="text-sm text-gray-500 line-through ml-2">₹{pkg.originalPrice?.toLocaleString()}</span>
                          </div>
                          <div className="text-xs text-green-600 font-medium">
                            Save ₹{((pkg.originalPrice || 0) - pkg.pricePerPerson).toLocaleString()}
                          </div>
                        </div>
                      </div>

                      <div className="flex space-x-3">
                        <button
                          onClick={() => handleViewDetails(pkg.id)}
                          className="flex-1 border border-blue-600 text-blue-600 py-2 px-4 rounded-lg hover:bg-blue-50 transition-colors"
                        >
                          View Details
                        </button>
                        <button
                          onClick={() => handleBookingClick(pkg.id)}
                          disabled={pkg.availableSeats === 0}
                          className={`flex-1 py-2 px-4 rounded-lg transition-colors ${pkg.availableSeats === 0
                            ? 'bg-gray-400 text-white cursor-not-allowed'
                            : 'bg-blue-600 text-white hover:bg-blue-700'
                            }`}
                        >
                          {pkg.availableSeats === 0 ? 'Fully Booked' : 'Book Now'}
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {!packagesLoading && filteredPackages.length === 0 && (
              <div className="text-center py-12">
                <div className="text-6xl mb-4">🔍</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">No packages found</h3>
                <p className="text-gray-600 mb-4">Try adjusting your filters or search terms</p>

                <button
                  onClick={() => {
                    setSearchTerm('');
                    setSelectedCategory('all');
                    setPriceRange('all');
                    setDuration('all');
                  }}
                  className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Clear Filters
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}