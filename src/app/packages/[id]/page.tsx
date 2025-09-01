'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { PackageService } from '@/lib/packageService';
import { TourPackage } from '@/types/package';
import {
  ArrowLeft, Star, Calendar, Users, MapPin, Clock, Share2, Heart,
  CheckCircle, X, Car, Utensils, Home, Wifi, Shield, Phone, Mail,
  AlertCircle, Timer, Info, Award, Zap, Globe, Camera, Map,
  CreditCard, BookOpen, MessageCircle, Download, ChevronDown, ChevronUp
} from 'lucide-react';
import Link from 'next/link';
import CustomQuoteModal from '@/components/CustomQuoteModal';

export default function PackageDetailsPage() {
  const params = useParams();
  const router = useRouter();
  const [packageData, setPackageData] = useState<TourPackage | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState('overview');
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [showFullDescription, setShowFullDescription] = useState(false);
  const [showCustomQuoteModal, setShowCustomQuoteModal] = useState(false);
  const [timeLeft, setTimeLeft] = useState<{
    days: number;
    hours: number;
    minutes: number;
    seconds: number;
  } | null>(null);

  useEffect(() => {
    const fetchPackage = async () => {
      try {
        setLoading(true);
        const pkg = await PackageService.getPackageById(params.id as string);
        if (pkg) {
          setPackageData(pkg);
        } else {
          setError('Package not found');
        }
      } catch (err) {
        setError('Failed to load package details');
        console.error('Error fetching package:', err);
      } finally {
        setLoading(false);
      }
    };

    if (params.id) {
      fetchPackage();
    }
  }, [params.id]);

  // Countdown timer for registration deadline
  useEffect(() => {
    if (!packageData?.registrationDeadline) return;

    const updateCountdown = () => {
      const now = new Date().getTime();
      const deadline = new Date(packageData.registrationDeadline!).getTime();
      const difference = deadline - now;

      if (difference > 0) {
        const days = Math.floor(difference / (1000 * 60 * 60 * 24));
        const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((difference % (1000 * 60)) / 1000);

        setTimeLeft({ days, hours, minutes, seconds });
      } else {
        setTimeLeft(null);
      }
    };

    updateCountdown();
    const timer = setInterval(updateCountdown, 1000);

    return () => clearInterval(timer);
  }, [packageData?.registrationDeadline]);

  const handleBookNow = () => {
    if (packageData) {
      router.push(`/book?packageId=${packageData.id}&type=package`);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navigation />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-300 rounded w-1/4 mb-6"></div>
            <div className="bg-white rounded-xl shadow-sm p-6">
              <div className="h-64 bg-gray-300 rounded mb-6"></div>
              <div className="h-6 bg-gray-300 rounded w-3/4 mb-4"></div>
              <div className="h-4 bg-gray-300 rounded w-1/2 mb-8"></div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-4">
                  <div className="h-4 bg-gray-300 rounded"></div>
                  <div className="h-4 bg-gray-300 rounded"></div>
                  <div className="h-4 bg-gray-300 rounded"></div>
                </div>
                <div className="space-y-4">
                  <div className="h-4 bg-gray-300 rounded"></div>
                  <div className="h-4 bg-gray-300 rounded"></div>
                  <div className="h-4 bg-gray-300 rounded"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  if (error || !packageData) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navigation />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center py-12">
            <div className="text-6xl mb-4">😞</div>
            <h1 className="text-2xl font-bold text-gray-900 mb-2">Package Not Found</h1>
            <p className="text-gray-600 mb-6">{error || 'The package you are looking for does not exist.'}</p>
            <button
              onClick={() => router.push('/packages')}
              className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
            >
              Back to Packages
            </button>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: packageData?.packageName,
        text: `Check out this amazing travel package: ${packageData?.packageName}`,
        url: window.location.href,
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert('Link copied to clipboard!');
    }
  };

  const handleWishlist = () => {
    setIsWishlisted(!isWishlisted);
    // Here you would typically save to localStorage or user account
  };

  const tabs = [
    { id: 'overview', name: 'Overview', icon: Info },
    { id: 'itinerary', name: 'Itinerary', icon: Map },
    { id: 'inclusions', name: 'What\'s Included', icon: CheckCircle },
    { id: 'pickup', name: 'Pickup Points', icon: MapPin },
    { id: 'terms', name: 'Terms & Conditions', icon: BookOpen },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />

      {/* Hero Section */}
      <div className="relative bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 text-white">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {/* Navigation */}
          <div className="flex items-center justify-between mb-8">
            <button
              onClick={() => router.back()}
              className="flex items-center text-white/80 hover:text-white transition-colors"
            >
              <ArrowLeft className="h-5 w-5 mr-2" />
              Back to Packages
            </button>
            <div className="flex items-center space-x-3">
              <button
                onClick={handleShare}
                className="p-2 bg-white/10 backdrop-blur-sm rounded-full hover:bg-white/20 transition-colors"
              >
                <Share2 className="h-5 w-5" />
              </button>
              <button
                onClick={handleWishlist}
                className={`p-2 backdrop-blur-sm rounded-full transition-colors ${isWishlisted ? 'bg-red-500 text-white' : 'bg-white/10 hover:bg-white/20'
                  }`}
              >
                <Heart className={`h-5 w-5 ${isWishlisted ? 'fill-current' : ''}`} />
              </button>
            </div>
          </div>

          {/* Package Hero Content */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div>
              <div className="flex items-center space-x-3 mb-4">
                <span className={`px-4 py-2 rounded-full text-sm font-semibold ${packageData.badge === 'Popular' ? 'bg-red-500' :
                  packageData.badge === 'Best Value' ? 'bg-green-500' :
                    packageData.badge === 'Premium' ? 'bg-purple-500' :
                      packageData.badge === 'Budget' ? 'bg-gray-500' :
                        'bg-blue-500'
                  }`}>
                  {packageData.badge}
                </span>
                <div className="flex items-center">
                  <Star className="h-5 w-5 text-yellow-400 fill-current" />
                  <span className="ml-1 font-semibold">{packageData.rating}</span>
                  <span className="ml-1 text-white/80">({packageData.reviews} reviews)</span>
                </div>
              </div>

              <h1 className="text-4xl md:text-5xl font-bold mb-4">{packageData.packageName}</h1>

              <div className="flex items-center text-xl mb-6">
                <MapPin className="h-6 w-6 mr-2" />
                <span>{packageData.destination}</span>
              </div>

              <div className="grid grid-cols-2 gap-6 mb-8">
                <div className="flex items-center">
                  <Calendar className="h-5 w-5 mr-3 text-white/80" />
                  <div>
                    <div className="font-semibold">{packageData.duration}</div>
                    <div className="text-sm text-white/80">Duration</div>
                  </div>
                </div>
                <div className="flex items-center">
                  <Users className="h-5 w-5 mr-3 text-white/80" />
                  <div>
                    <div className="font-semibold">
                      {packageData.availableSeats !== undefined ?
                        `${packageData.availableSeats} Available` :
                        `${packageData.maxCapacity} People`
                      }
                    </div>
                    <div className="text-sm text-white/80">
                      {packageData.bookedSeats && packageData.bookedSeats > 0 ?
                        `${packageData.bookedSeats} already booked` :
                        'Max Capacity'
                      }
                    </div>
                  </div>
                </div>
              </div>

              {/* Availability Alert */}
              {packageData.availableSeats !== undefined && packageData.availableSeats <= 5 && packageData.availableSeats > 0 && (
                <div className="bg-red-500/20 border border-red-300 rounded-lg p-4 mb-6">
                  <div className="flex items-center">
                    <AlertCircle className="h-5 w-5 text-red-300 mr-2" />
                    <span className="text-sm font-medium">
                      Only {packageData.availableSeats} seats left! Book now to secure your spot.
                    </span>
                  </div>
                </div>
              )}

              {packageData.availableSeats === 0 && (
                <div className="bg-gray-500/20 border border-gray-300 rounded-lg p-4 mb-6">
                  <div className="flex items-center">
                    <X className="h-5 w-5 text-gray-300 mr-2" />
                    <span className="text-sm font-medium">
                      This package is fully booked. Contact us to join the waitlist.
                    </span>
                  </div>
                </div>
              )}

              {/* Quick Features */}
              <div className="flex flex-wrap gap-3 mb-8">
                {packageData.roomIncluded && (
                  <div className="flex items-center bg-white/10 backdrop-blur-sm rounded-full px-4 py-2">
                    <Home className="h-4 w-4 mr-2" />
                    <span className="text-sm">Accommodation</span>
                  </div>
                )}
                {packageData.mealsIncluded && (
                  <div className="flex items-center bg-white/10 backdrop-blur-sm rounded-full px-4 py-2">
                    <Utensils className="h-4 w-4 mr-2" />
                    <span className="text-sm">Meals</span>
                  </div>
                )}
                <div className="flex items-center bg-white/10 backdrop-blur-sm rounded-full px-4 py-2">
                  <Car className="h-4 w-4 mr-2" />
                  <span className="text-sm capitalize">{packageData.transportMode}</span>
                </div>
                <div className="flex items-center bg-white/10 backdrop-blur-sm rounded-full px-4 py-2">
                  <Shield className="h-4 w-4 mr-2" />
                  <span className="text-sm">Insured</span>
                </div>
              </div>
            </div>

            {/* Right Content - Package Image */}
            <div className="relative">
              <div className="aspect-square bg-white/10 backdrop-blur-sm rounded-3xl flex items-center justify-center text-9xl border border-white/20">
                {packageData.image}
              </div>
              <div className="absolute -bottom-6 -right-6 bg-white text-gray-900 rounded-2xl p-6 shadow-2xl">
                <div className="text-center">
                  <div className="text-3xl font-bold text-blue-600">₹{packageData.pricePerPerson.toLocaleString()}</div>
                  <div className="text-sm text-gray-600">per person</div>
                  {packageData.originalPrice && (
                    <div className="text-sm text-gray-500 line-through">₹{packageData.originalPrice.toLocaleString()}</div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Registration Deadline Countdown */}
      {packageData.registrationDeadline && timeLeft && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-6 mb-8">
          <div className="bg-gradient-to-r from-red-500 to-pink-500 text-white rounded-2xl p-6 shadow-xl">
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <Timer className="h-6 w-6 mr-3" />
                <div>
                  <h3 className="text-xl font-bold">Registration Ends Soon!</h3>
                  <p className="text-red-100">Don't miss out on this amazing package</p>
                </div>
              </div>
              <div className="flex space-x-4">
                <div className="text-center">
                  <div className="text-2xl font-bold">{timeLeft.days}</div>
                  <div className="text-xs text-red-100">Days</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold">{timeLeft.hours}</div>
                  <div className="text-xs text-red-100">Hours</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold">{timeLeft.minutes}</div>
                  <div className="text-xs text-red-100">Min</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Tab Navigation */}
            <div className="bg-white rounded-2xl shadow-sm mb-8 overflow-hidden">
              <div className="border-b border-gray-200">
                <nav className="flex space-x-8 px-6" aria-label="Tabs">
                  {tabs.map((tab) => {
                    const Icon = tab.icon;
                    return (
                      <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id)}
                        className={`py-4 px-1 border-b-2 font-medium text-sm flex items-center transition-colors ${activeTab === tab.id
                          ? 'border-blue-500 text-blue-600'
                          : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                          }`}
                      >
                        <Icon className="h-4 w-4 mr-2" />
                        {tab.name}
                      </button>
                    );
                  })}
                </nav>
              </div>

              {/* Tab Content */}
              <div className="p-6">
                {activeTab === 'overview' && (
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-xl font-bold text-gray-900 mb-4">About This Package</h3>
                      <div className="prose prose-gray max-w-none">
                        <p className="text-gray-600 leading-relaxed">
                          {showFullDescription ? packageData.description : `${packageData.description.slice(0, 300)}...`}
                        </p>
                        <button
                          onClick={() => setShowFullDescription(!showFullDescription)}
                          className="text-blue-600 hover:text-blue-700 font-medium flex items-center mt-2"
                        >
                          {showFullDescription ? (
                            <>Show Less <ChevronUp className="h-4 w-4 ml-1" /></>
                          ) : (
                            <>Read More <ChevronDown className="h-4 w-4 ml-1" /></>
                          )}
                        </button>
                      </div>
                    </div>

                    {/* Package Highlights */}
                    <div>
                      <h4 className="text-lg font-semibold text-gray-900 mb-4">Package Highlights</h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {packageData.features.map((feature, index) => (
                          <div key={index} className="flex items-center p-3 bg-blue-50 rounded-lg">
                            <Award className="h-5 w-5 text-blue-600 mr-3 flex-shrink-0" />
                            <span className="text-gray-700">{feature}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Package Details Grid */}
                    <div>
                      <h4 className="text-lg font-semibold text-gray-900 mb-4">Package Details</h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-4">
                          <div className="flex justify-between items-center py-3 border-b border-gray-100">
                            <span className="text-gray-600 flex items-center">
                              <Calendar className="h-4 w-4 mr-2" />
                              Start Date
                            </span>
                            <span className="font-medium">{packageData.startDate.toLocaleDateString('en-IN', {
                              weekday: 'short',
                              month: 'short',
                              day: 'numeric',
                              year: 'numeric'
                            })}</span>
                          </div>
                          <div className="flex justify-between items-center py-3 border-b border-gray-100">
                            <span className="text-gray-600 flex items-center">
                              <Calendar className="h-4 w-4 mr-2" />
                              End Date
                            </span>
                            <span className="font-medium">{packageData.endDate.toLocaleDateString('en-IN', {
                              weekday: 'short',
                              month: 'short',
                              day: 'numeric',
                              year: 'numeric'
                            })}</span>
                          </div>
                          <div className="flex justify-between items-center py-3 border-b border-gray-100">
                            <span className="text-gray-600 flex items-center">
                              <Clock className="h-4 w-4 mr-2" />
                              Duration
                            </span>
                            <span className="font-medium">{packageData.duration}</span>
                          </div>
                        </div>

                        <div className="space-y-4">
                          <div className="flex justify-between items-center py-3 border-b border-gray-100">
                            <span className="text-gray-600 flex items-center">
                              <Users className="h-4 w-4 mr-2" />
                              Max Capacity
                            </span>
                            <span className="font-medium text-blue-600">{packageData.maxCapacity} people</span>
                          </div>
                          {packageData.roomIncluded && (
                            <div className="flex justify-between items-center py-3 border-b border-gray-100">
                              <span className="text-gray-600 flex items-center">
                                <Home className="h-4 w-4 mr-2" />
                                Accommodation
                              </span>
                              <span className="font-medium capitalize">{packageData.accommodationType} ({packageData.roomType})</span>
                            </div>
                          )}
                          {packageData.mealsIncluded && (
                            <div className="flex justify-between items-center py-3 border-b border-gray-100">
                              <span className="text-gray-600 flex items-center">
                                <Utensils className="h-4 w-4 mr-2" />
                                Meals
                              </span>
                              <span className="font-medium capitalize">{packageData.mealPlan?.replace('_', ' ')}</span>
                            </div>
                          )}
                          <div className="flex justify-between items-center py-3 border-b border-gray-100">
                            <span className="text-gray-600 flex items-center">
                              <Car className="h-4 w-4 mr-2" />
                              Transport
                            </span>
                            <span className="font-medium capitalize">{packageData.transportMode}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === 'itinerary' && (
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-6">Day-by-Day Itinerary</h3>
                    {packageData.itinerary && packageData.itinerary.length > 0 ? (
                      <div className="space-y-6">
                        {packageData.itinerary.map((day, index) => (
                          <div key={index} className="relative">
                            <div className="flex items-start">
                              <div className="flex-shrink-0 w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold text-lg">
                                {day.day}
                              </div>
                              <div className="ml-6 flex-1">
                                <h4 className="text-lg font-semibold text-gray-900 mb-2">{day.title}</h4>
                                <p className="text-gray-600 mb-4">{day.description}</p>
                                {day.activities && day.activities.length > 0 && (
                                  <div className="mb-4">
                                    <h5 className="font-medium text-gray-900 mb-2">Activities:</h5>
                                    <ul className="space-y-1">
                                      {day.activities.map((activity, actIndex) => (
                                        <li key={actIndex} className="flex items-center text-sm text-gray-600">
                                          <CheckCircle className="h-4 w-4 text-green-500 mr-2 flex-shrink-0" />
                                          {activity}
                                        </li>
                                      ))}
                                    </ul>
                                  </div>
                                )}
                                {day.meals && day.meals.length > 0 && (
                                  <div className="flex items-center text-sm text-gray-600">
                                    <Utensils className="h-4 w-4 mr-2" />
                                    <span>Meals: {day.meals.join(', ')}</span>
                                  </div>
                                )}
                              </div>
                            </div>
                            {index < packageData.itinerary.length - 1 && (
                              <div className="absolute left-6 top-12 w-0.5 h-6 bg-gray-200"></div>
                            )}
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="text-center py-12">
                        <Map className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                        <h4 className="text-lg font-medium text-gray-900 mb-2">Detailed Itinerary Coming Soon</h4>
                        <p className="text-gray-600">We're preparing a detailed day-by-day itinerary for this package.</p>
                      </div>
                    )}
                  </div>
                )}

                {activeTab === 'inclusions' && (
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-6">What's Included{packageData.exclusions && packageData.exclusions.length > 0 ? ' & Excluded' : ''}</h3>
                    <div className={`grid grid-cols-1 ${packageData.exclusions && packageData.exclusions.length > 0 ? 'md:grid-cols-2' : ''} gap-8`}>
                      <div>
                        <h4 className="font-semibold text-green-700 mb-4 flex items-center text-lg">
                          <CheckCircle className="h-6 w-6 mr-2" />
                          Inclusions
                        </h4>
                        <div className="space-y-3">
                          {packageData.inclusions && packageData.inclusions.length > 0 ? (
                            packageData.inclusions.map((item, index) => (
                              <div key={index} className="flex items-start p-3 bg-green-50 rounded-lg">
                                <CheckCircle className="h-5 w-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                                <span className="text-gray-700">{item}</span>
                              </div>
                            ))
                          ) : (
                            <div className="text-gray-500 italic">Inclusions will be updated soon</div>
                          )}

                          {/* Additional inclusions based on package settings */}
                          <div className="mt-6 pt-4 border-t border-green-100">
                            <h5 className="font-medium text-gray-700 mb-3">Package Features:</h5>
                            <div className="space-y-2">
                              {packageData.roomIncluded && (
                                <div className="flex items-start p-3 bg-blue-50 rounded-lg">
                                  <Home className="h-5 w-5 text-blue-500 mr-3 mt-0.5 flex-shrink-0" />
                                  <span className="text-gray-700">
                                    Accommodation ({packageData.accommodationType} - {packageData.roomType} room)
                                  </span>
                                </div>
                              )}
                              {packageData.mealsIncluded && (
                                <div className="flex items-start p-3 bg-orange-50 rounded-lg">
                                  <Utensils className="h-5 w-5 text-orange-500 mr-3 mt-0.5 flex-shrink-0" />
                                  <span className="text-gray-700">
                                    Meals ({packageData.mealPlan?.replace('_', ' ')})
                                  </span>
                                </div>
                              )}
                              <div className="flex items-start p-3 bg-purple-50 rounded-lg">
                                <Car className="h-5 w-5 text-purple-500 mr-3 mt-0.5 flex-shrink-0" />
                                <span className="text-gray-700">
                                  Transportation ({packageData.transportMode})
                                </span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Only show exclusions if they exist */}
                      {packageData.exclusions && packageData.exclusions.length > 0 && (
                        <div>
                          <h4 className="font-semibold text-red-700 mb-4 flex items-center text-lg">
                            <X className="h-6 w-6 mr-2" />
                            Exclusions
                          </h4>
                          <div className="space-y-3">
                            {packageData.exclusions.map((item, index) => (
                              <div key={index} className="flex items-start p-3 bg-red-50 rounded-lg">
                                <X className="h-5 w-5 text-red-500 mr-3 mt-0.5 flex-shrink-0" />
                                <span className="text-gray-700">{item}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {activeTab === 'pickup' && (
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-6">Pickup Points</h3>
                    {packageData.pickupPoints && packageData.pickupPoints.length > 0 ? (
                      <div className="space-y-4">
                        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
                          <div className="flex items-center">
                            <Info className="h-5 w-5 text-blue-600 mr-2" />
                            <p className="text-blue-800 text-sm">
                              Please be at your pickup point 15 minutes before the scheduled time. Our representative will contact you with final details.
                            </p>
                          </div>
                        </div>

                        <div className="grid gap-4">
                          {packageData.pickupPoints
                            .sort((a, b) => a.order - b.order)
                            .map((point, index) => (
                              <div key={index} className="bg-white border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                                <div className="flex items-start justify-between">
                                  <div className="flex-1">
                                    <div className="flex items-center mb-2">
                                      <div className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-bold mr-3">
                                        {point.order}
                                      </div>
                                      <h4 className="text-lg font-semibold text-gray-900">{point.name}</h4>
                                    </div>

                                    {point.address && (
                                      <div className="flex items-start text-gray-600 mb-2 ml-11">
                                        <MapPin className="h-4 w-4 mr-2 mt-0.5 flex-shrink-0" />
                                        <span className="text-sm">{point.address}</span>
                                      </div>
                                    )}

                                    <div className="flex items-center space-x-4 ml-11">
                                      {point.date && (
                                        <div className="flex items-center text-gray-600">
                                          <Calendar className="h-4 w-4 mr-1" />
                                          <span className="text-sm">{point.date}</span>
                                        </div>
                                      )}
                                      {point.time && (
                                        <div className="flex items-center text-gray-600">
                                          <Clock className="h-4 w-4 mr-1" />
                                          <span className="text-sm">{point.time}</span>
                                        </div>
                                      )}
                                    </div>
                                  </div>
                                </div>
                              </div>
                            ))}
                        </div>

                        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mt-6">
                          <div className="flex items-start">
                            <AlertCircle className="h-5 w-5 text-yellow-600 mr-2 mt-0.5 flex-shrink-0" />
                            <div>
                              <h5 className="font-medium text-yellow-800 mb-1">Important Notes:</h5>
                              <ul className="text-yellow-700 text-sm space-y-1">
                                <li>• Pickup times may vary by ±15 minutes depending on traffic conditions</li>
                                <li>• Please carry a valid ID proof and booking confirmation</li>
                                <li>• Contact our support team if you need to change your pickup point</li>
                              </ul>
                            </div>
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div className="text-center py-12">
                        <MapPin className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                        <h4 className="text-lg font-medium text-gray-900 mb-2">Pickup Points Not Available</h4>
                        <p className="text-gray-600 mb-4">Pickup points for this package will be updated soon, or this may be a self-reporting package.</p>
                        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 max-w-md mx-auto">
                          <p className="text-blue-800 text-sm">
                            Please contact our team for pickup arrangements and meeting point details.
                          </p>
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {activeTab === 'terms' && (
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-6">Terms & Conditions</h3>
                    {packageData.termsAndConditions && packageData.termsAndConditions.length > 0 ? (
                      <div className="space-y-6">
                        <div className="prose prose-gray max-w-none">
                          <div className="space-y-4">
                            {packageData.termsAndConditions.map((term, index) => (
                              <div key={index} className="flex items-start p-4 bg-gray-50 rounded-lg">
                                <div className="w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-xs font-bold mr-3 mt-0.5 flex-shrink-0">
                                  {index + 1}
                                </div>
                                <p className="text-gray-700 leading-relaxed">{term}</p>
                              </div>
                            ))}
                          </div>
                        </div>

                        {packageData.cancellationPolicy && (
                          <div className="mt-8 pt-6 border-t border-gray-200">
                            <h4 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                              <AlertCircle className="h-5 w-5 text-red-500 mr-2" />
                              Cancellation Policy
                            </h4>
                            <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                              <p className="text-red-800 leading-relaxed">{packageData.cancellationPolicy}</p>
                            </div>
                          </div>
                        )}
                      </div>
                    ) : (
                      <div className="space-y-6">
                        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
                          <div className="flex items-center">
                            <Info className="h-5 w-5 text-blue-600 mr-2" />
                            <p className="text-blue-800 text-sm">
                              Standard terms and conditions apply to this package. Detailed terms will be provided upon booking.
                            </p>
                          </div>
                        </div>

                        <div className="space-y-4">
                          <div className="flex items-start p-4 bg-gray-50 rounded-lg">
                            <div className="w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-xs font-bold mr-3 mt-0.5 flex-shrink-0">
                              1
                            </div>
                            <p className="text-gray-700 leading-relaxed">
                              All bookings are subject to availability and confirmation from our team.
                            </p>
                          </div>

                          <div className="flex items-start p-4 bg-gray-50 rounded-lg">
                            <div className="w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-xs font-bold mr-3 mt-0.5 flex-shrink-0">
                              2
                            </div>
                            <p className="text-gray-700 leading-relaxed">
                              Payment terms and cancellation policies will be shared during the booking process.
                            </p>
                          </div>

                          <div className="flex items-start p-4 bg-gray-50 rounded-lg">
                            <div className="w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-xs font-bold mr-3 mt-0.5 flex-shrink-0">
                              3
                            </div>
                            <p className="text-gray-700 leading-relaxed">
                              Travel insurance is recommended for all bookings. Please check with our team for available options.
                            </p>
                          </div>

                          <div className="flex items-start p-4 bg-gray-50 rounded-lg">
                            <div className="w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-xs font-bold mr-3 mt-0.5 flex-shrink-0">
                              4
                            </div>
                            <p className="text-gray-700 leading-relaxed">
                              All travelers must carry valid identification and required documents as per destination requirements.
                            </p>
                          </div>
                        </div>

                        <div className="mt-8 pt-6 border-t border-gray-200">
                          <h4 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                            <AlertCircle className="h-5 w-5 text-red-500 mr-2" />
                            Cancellation Policy
                          </h4>
                          <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                            <p className="text-red-800 leading-relaxed">
                              {packageData.cancellationPolicy ||
                                "Standard cancellation charges apply. Detailed cancellation policy will be shared during booking. Please contact our team for specific terms based on your travel dates."}
                            </p>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-6 space-y-6">
              {/* Booking Card */}
              <div className="bg-white rounded-2xl shadow-lg p-6">
              <div className="text-center mb-6">
                <div className="text-4xl font-bold text-gray-900 mb-2">
                  ₹{packageData.pricePerPerson.toLocaleString()}
                </div>
                <div className="text-gray-600">per person</div>
                {packageData.originalPrice && packageData.originalPrice > packageData.pricePerPerson && (
                  <div className="mt-2">
                    <span className="text-lg text-gray-500 line-through">₹{packageData.originalPrice.toLocaleString()}</span>
                    <div className="text-green-600 font-semibold">
                      Save ₹{(packageData.originalPrice - packageData.pricePerPerson).toLocaleString()}
                    </div>
                  </div>
                )}
              </div>

              <div className="space-y-4 mb-6">
                {packageData.availableSeats === 0 ? (
                  <div className="w-full bg-gray-400 text-white py-4 px-6 rounded-xl font-semibold text-center text-lg shadow-lg cursor-not-allowed">
                    Fully Booked
                  </div>
                ) : (
                  <Link
                    href={`/book?packageId=${packageData.id}&type=package`}
                    className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-4 px-6 rounded-xl hover:from-blue-700 hover:to-purple-700 transition-all transform hover:scale-105 font-semibold text-center block text-lg shadow-lg"
                  >
                    {packageData.availableSeats !== undefined && packageData.availableSeats <= 5 && packageData.availableSeats > 0 
                      ? `Book Now - Only ${packageData.availableSeats} Left!` 
                      : 'Book This Package'
                    }
                  </Link>
                )}
                <button
                  onClick={() => setShowCustomQuoteModal(true)}
                  className="w-full border-2 border-gray-300 text-gray-700 py-3 px-6 rounded-xl hover:border-blue-500 hover:text-blue-600 transition-colors font-medium"
                >
                  {packageData.availableSeats === 0 ? 'Join Waitlist' : 'Contact for Custom Quote'}
                </button>
              </div>

              <div className="border-t border-gray-200 pt-6">
                <h4 className="font-semibold text-gray-900 mb-4">Why Book With Us?</h4>
                <div className="space-y-3">
                  <div className="flex items-center text-sm text-gray-600">
                    <Shield className="h-4 w-4 text-green-500 mr-3" />
                    <span>100% Secure Booking</span>
                  </div>
                  <div className="flex items-center text-sm text-gray-600">
                    <Award className="h-4 w-4 text-green-500 mr-3" />
                    <span>Best Price Guarantee</span>
                  </div>
                  <div className="flex items-center text-sm text-gray-600">
                    <Phone className="h-4 w-4 text-green-500 mr-3" />
                    <span>24/7 Customer Support</span>
                  </div>
                  <div className="flex items-center text-sm text-gray-600">
                    <Zap className="h-4 w-4 text-green-500 mr-3" />
                    <span>Instant Confirmation</span>
                  </div>
                </div>
              </div>
            </div>

              {/* Contact Card */}
              <div className="bg-gradient-to-br from-blue-600 to-purple-600 text-white rounded-2xl p-6 shadow-lg">
                <h4 className="font-bold text-xl mb-4">Need Help?</h4>
                <p className="text-blue-100 mb-6">Our travel experts are here to help you plan the perfect trip.</p>

                <div className="space-y-4">
                  <a
                    href="tel:+919015700304"
                    className="flex items-center p-3 bg-white/10 backdrop-blur-sm rounded-lg hover:bg-white/20 transition-colors"
                  >
                    <Phone className="h-5 w-5 mr-3" />
                    <div>
                      <div className="font-semibold">Call Us</div>
                      <div className="text-sm text-blue-100">+91 90157 00304</div>
                    </div>
                  </a>
                  <a
                    href="mailto:vinaychaudhary101282@gmail.com"
                    className="flex items-center p-3 bg-white/10 backdrop-blur-sm rounded-lg hover:bg-white/20 transition-colors"
                  >
                    <Mail className="h-5 w-5 mr-3" />
                    <div>
                      <div className="font-semibold">Email Us</div>
                      <div className="text-sm text-blue-100">vinaychaudhary101282@gmail.com</div>
                    </div>
                  </a>
                  <button className="flex items-center p-3 bg-white/10 backdrop-blur-sm rounded-lg hover:bg-white/20 transition-colors w-full">
                    <MessageCircle className="h-5 w-5 mr-3" />
                    <div className="text-left">
                      <div className="font-semibold">Live Chat</div>
                      <div className="text-sm text-blue-100">Available 24/7</div>
                    </div>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />

      {/* Custom Quote Modal */}
      <CustomQuoteModal
        isOpen={showCustomQuoteModal}
        onClose={() => setShowCustomQuoteModal(false)}
        packageData={packageData}
      />
    </div>
  );
}