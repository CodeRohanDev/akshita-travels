'use client';

import { useState, useEffect, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { PackageService } from '@/lib/packageService';
import { TourPackage } from '@/types/package';
import { PaymentDetailsService, PaymentDetails } from '@/lib/paymentDetailsService';
import { PackageBookingService } from '@/lib/packageBookingService';
import { PackageBooking } from '@/types/booking';
import {
  ArrowLeft, Calendar, Users, MapPin, Clock, CreditCard, Shield,
  User, Mail, Phone, AlertCircle, CheckCircle, Info, Star,
  Car, Home, Utensils, Plus, Minus, X
} from 'lucide-react';

interface BookingFormData {
  customerName: string;
  email: string;
  phone: string;
  alternatePhone?: string;
  numberOfTravelers: number;
  specialRequests?: string;
  emergencyContact: {
    name: string;
    phone: string;
    relation: string;
  };
  travelers: Array<{
    name: string;
    age: number;
    gender: 'male' | 'female' | 'other';
    idType: 'passport' | 'aadhar' | 'driving_license' | 'voter_id';
    idNumber: string;
  }>;
}

function BookingPageContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const packageId = searchParams.get('packageId');
  const type = searchParams.get('type');

  const [packageData, setPackageData] = useState<TourPackage | null>(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [currentStep, setCurrentStep] = useState(1);
  const [paymentDetails, setPaymentDetails] = useState<PaymentDetails | null>(null);
  const [paymentForm, setPaymentForm] = useState({
    utrNumber: '',
    paymentMethod: 'upi' as 'upi' | 'bank_transfer'
  });
  const [formData, setFormData] = useState<BookingFormData>({
    customerName: '',
    email: '',
    phone: '',
    alternatePhone: '',
    numberOfTravelers: 1,
    specialRequests: '',
    emergencyContact: {
      name: '',
      phone: '',
      relation: ''
    },
    travelers: [{
      name: '',
      age: 0,
      gender: 'male',
      idType: 'aadhar',
      idNumber: ''
    }]
  });

  useEffect(() => {
    const fetchData = async () => {
      if (!packageId) {
        router.push('/packages');
        return;
      }

      try {
        setLoading(true);
        const [pkg, paymentInfo] = await Promise.all([
          PackageService.getPackageById(packageId),
          PaymentDetailsService.getPaymentDetails()
        ]);
        
        if (pkg) {
          setPackageData(pkg);
          setPaymentDetails(paymentInfo);
        } else {
          router.push('/packages');
        }
      } catch (err) {
        console.error('Error fetching data:', err);
        router.push('/packages');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [packageId, router]);

  const updateTravelerCount = (count: number) => {
    const newCount = Math.max(1, Math.min(count, packageData?.maxCapacity || 10));
    setFormData(prev => {
      const newTravelers = [...prev.travelers];
      
      if (newCount > prev.travelers.length) {
        // Add new travelers
        for (let i = prev.travelers.length; i < newCount; i++) {
          newTravelers.push({
            name: '',
            age: 0,
            gender: 'male',
            idType: 'aadhar',
            idNumber: ''
          });
        }
      } else if (newCount < prev.travelers.length) {
        // Remove excess travelers
        newTravelers.splice(newCount);
      }

      return {
        ...prev,
        numberOfTravelers: newCount,
        travelers: newTravelers
      };
    });
  };

  const updateTraveler = (index: number, field: string, value: any) => {
    setFormData(prev => ({
      ...prev,
      travelers: prev.travelers.map((traveler, i) => 
        i === index ? { ...traveler, [field]: value } : traveler
      )
    }));
  };

  const handleProceedToPayment = () => {
    // Just move to payment step without creating booking yet
    setCurrentStep(4);
  };

  const handlePaymentSubmit = async () => {
    if (!packageData) return;
    
    setSubmitting(true);
    try {
      const totalAmount = calculateTotal();
      const advanceAmount = Math.round(totalAmount * 0.1); // 10% advance
      const remainingAmount = totalAmount - advanceAmount;

      // Create booking with payment details in one go
      const bookingData: Omit<PackageBooking, 'id' | 'createdAt' | 'updatedAt'> = {
        packageId: packageData.id,
        packageName: packageData.packageName,
        customerName: formData.customerName,
        email: formData.email,
        phone: formData.phone,
        alternatePhone: formData.alternatePhone,
        numberOfTravelers: formData.numberOfTravelers,
        totalAmount,
        advanceAmount,
        remainingAmount,
        specialRequests: formData.specialRequests,
        emergencyContact: formData.emergencyContact,
        travelers: formData.travelers,
        paymentDetails: {
          utrNumber: paymentForm.utrNumber,
          paymentMethod: paymentForm.paymentMethod,
          paidAmount: advanceAmount,
          paymentDate: new Date()
        },
        status: 'payment_submitted'
      };

      const newBookingId = await PackageBookingService.createBooking(bookingData);
      
      alert('Booking created and payment details submitted successfully! We will verify your payment and confirm your booking shortly.');
      router.push('/packages');
    } catch (error) {
      console.error('Booking and payment submission error:', error);
      alert('Failed to submit booking and payment details. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const calculateTotal = () => {
    if (!packageData) return 0;
    return packageData.pricePerPerson * formData.numberOfTravelers;
  };

  const calculateAdvance = () => {
    return Math.round(calculateTotal() * 0.1); // 10% advance
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navigation />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-300 rounded w-1/4 mb-6"></div>
            <div className="bg-white rounded-xl shadow-sm p-6">
              <div className="h-64 bg-gray-300 rounded mb-6"></div>
            </div>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  if (!packageData) {
    return null;
  }

  const steps = [
    { id: 1, name: 'Contact Details', icon: User },
    { id: 2, name: 'Traveler Information', icon: Users },
    { id: 3, name: 'Review & Confirm', icon: CheckCircle },
    { id: 4, name: 'Payment', icon: CreditCard }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />

      {/* Header */}
      <div className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <button
              onClick={() => router.back()}
              className="flex items-center text-gray-600 hover:text-gray-900 transition-colors"
            >
              <ArrowLeft className="h-5 w-5 mr-2" />
              Back to Package
            </button>
            <div className="text-right">
              <h1 className="text-2xl font-bold text-gray-900">Book Your Trip</h1>
              <p className="text-gray-600">{packageData.packageName}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Progress Steps */}
            <div className="bg-white rounded-2xl shadow-sm p-6 mb-8">
              <div className="flex items-center justify-between">
                {steps.map((step, index) => {
                  const Icon = step.icon;
                  const isActive = currentStep === step.id;
                  const isCompleted = currentStep > step.id;
                  
                  return (
                    <div key={step.id} className="flex items-center">
                      <div className={`flex items-center justify-center w-10 h-10 rounded-full ${
                        isCompleted ? 'bg-green-500 text-white' :
                        isActive ? 'bg-blue-600 text-white' :
                        'bg-gray-200 text-gray-600'
                      }`}>
                        {isCompleted ? (
                          <CheckCircle className="h-5 w-5" />
                        ) : (
                          <Icon className="h-5 w-5" />
                        )}
                      </div>
                      <span className={`ml-3 font-medium ${
                        isActive ? 'text-blue-600' : 'text-gray-600'
                      }`}>
                        {step.name}
                      </span>
                      {index < steps.length - 1 && (
                        <div className={`w-16 h-0.5 mx-4 ${
                          isCompleted ? 'bg-green-500' : 'bg-gray-200'
                        }`} />
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Form Content */}
            <div className="bg-white rounded-2xl shadow-sm p-6">
              {currentStep === 1 && (
                <div className="space-y-6">
                  <h3 className="text-xl font-bold text-gray-900">Contact Information</h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        value={formData.customerName}
                        onChange={(e) => setFormData(prev => ({ ...prev, customerName: e.target.value }))}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder="Enter your full name"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder="Enter your email"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => setFormData(prev => ({ ...prev, phone: e.target.value }))}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder="+91 90157 00304"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Alternate Phone
                      </label>
                      <input
                        type="tel"
                        value={formData.alternatePhone}
                        onChange={(e) => setFormData(prev => ({ ...prev, alternatePhone: e.target.value }))}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder="+91 90157 00304"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Number of Travelers *
                    </label>
                    <div className="flex items-center space-x-4">
                      <button
                        type="button"
                        onClick={() => updateTravelerCount(formData.numberOfTravelers - 1)}
                        className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50"
                        disabled={formData.numberOfTravelers <= 1}
                      >
                        <Minus className="h-4 w-4" />
                      </button>
                      <span className="text-xl font-semibold px-4">{formData.numberOfTravelers}</span>
                      <button
                        type="button"
                        onClick={() => updateTravelerCount(formData.numberOfTravelers + 1)}
                        className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50"
                        disabled={formData.numberOfTravelers >= (packageData?.maxCapacity || 10)}
                      >
                        <Plus className="h-4 w-4" />
                      </button>
                      <span className="text-sm text-gray-600">
                        (Max: {packageData?.maxCapacity} people)
                      </span>
                    </div>
                  </div>

                  <div>
                    <h4 className="text-lg font-semibold text-gray-900 mb-4">Emergency Contact</h4>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Name *
                        </label>
                        <input
                          type="text"
                          value={formData.emergencyContact.name}
                          onChange={(e) => setFormData(prev => ({
                            ...prev,
                            emergencyContact: { ...prev.emergencyContact, name: e.target.value }
                          }))}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          placeholder="Emergency contact name"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Phone *
                        </label>
                        <input
                          type="tel"
                          value={formData.emergencyContact.phone}
                          onChange={(e) => setFormData(prev => ({
                            ...prev,
                            emergencyContact: { ...prev.emergencyContact, phone: e.target.value }
                          }))}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          placeholder="+91 90157 00304"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Relation *
                        </label>
                        <select
                          value={formData.emergencyContact.relation}
                          onChange={(e) => setFormData(prev => ({
                            ...prev,
                            emergencyContact: { ...prev.emergencyContact, relation: e.target.value }
                          }))}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        >
                          <option value="">Select relation</option>
                          <option value="spouse">Spouse</option>
                          <option value="parent">Parent</option>
                          <option value="sibling">Sibling</option>
                          <option value="friend">Friend</option>
                          <option value="other">Other</option>
                        </select>
                      </div>
                    </div>
                  </div>

                  <div className="flex justify-end">
                    <button
                      onClick={() => setCurrentStep(2)}
                      className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
                    >
                      Next: Traveler Details
                    </button>
                  </div>
                </div>
              )}

              {currentStep === 2 && (
                <div className="space-y-6">
                  <h3 className="text-xl font-bold text-gray-900">Traveler Information</h3>
                  
                  {formData.travelers.map((traveler, index) => (
                    <div key={index} className="border border-gray-200 rounded-lg p-6">
                      <h4 className="text-lg font-semibold text-gray-900 mb-4">
                        Traveler {index + 1}
                      </h4>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Full Name *
                          </label>
                          <input
                            type="text"
                            value={traveler.name}
                            onChange={(e) => updateTraveler(index, 'name', e.target.value)}
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            placeholder="Enter full name"
                          />
                        </div>
                        
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Age *
                          </label>
                          <input
                            type="number"
                            value={traveler.age || ''}
                            onChange={(e) => updateTraveler(index, 'age', parseInt(e.target.value) || 0)}
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            placeholder="Age"
                            min="1"
                            max="120"
                          />
                        </div>
                        
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Gender *
                          </label>
                          <select
                            value={traveler.gender}
                            onChange={(e) => updateTraveler(index, 'gender', e.target.value)}
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          >
                            <option value="male">Male</option>
                            <option value="female">Female</option>
                            <option value="other">Other</option>
                          </select>
                        </div>
                        
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            ID Type *
                          </label>
                          <select
                            value={traveler.idType}
                            onChange={(e) => updateTraveler(index, 'idType', e.target.value)}
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          >
                            <option value="aadhar">Aadhar Card</option>
                            <option value="passport">Passport</option>
                            <option value="driving_license">Driving License</option>
                            <option value="voter_id">Voter ID</option>
                          </select>
                        </div>
                        
                        <div className="md:col-span-2">
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            ID Number *
                          </label>
                          <input
                            type="text"
                            value={traveler.idNumber}
                            onChange={(e) => updateTraveler(index, 'idNumber', e.target.value)}
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            placeholder="Enter ID number"
                          />
                        </div>
                      </div>
                    </div>
                  ))}

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Special Requests or Requirements
                    </label>
                    <textarea
                      value={formData.specialRequests}
                      onChange={(e) => setFormData(prev => ({ ...prev, specialRequests: e.target.value }))}
                      rows={4}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Any dietary restrictions, accessibility needs, or special requests..."
                    />
                  </div>

                  <div className="flex justify-between">
                    <button
                      onClick={() => setCurrentStep(1)}
                      className="border border-gray-300 text-gray-700 px-6 py-3 rounded-lg hover:bg-gray-50 transition-colors"
                    >
                      Back
                    </button>
                    <button
                      onClick={() => setCurrentStep(3)}
                      className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
                    >
                      Review Booking
                    </button>
                  </div>
                </div>
              )}

              {currentStep === 3 && (
                <div className="space-y-6">
                  <h3 className="text-xl font-bold text-gray-900">Review & Confirm</h3>
                  
                  <div className="bg-gray-50 rounded-lg p-6">
                    <h4 className="text-lg font-semibold text-gray-900 mb-4">Booking Summary</h4>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Package:</span>
                        <span className="font-medium">{packageData.packageName}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Destination:</span>
                        <span className="font-medium">{packageData.destination}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Duration:</span>
                        <span className="font-medium">{packageData.duration}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Number of Travelers:</span>
                        <span className="font-medium">{formData.numberOfTravelers}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Price per person:</span>
                        <span className="font-medium">₹{packageData.pricePerPerson.toLocaleString()}</span>
                      </div>
                      <div className="border-t pt-3 flex justify-between text-lg font-bold">
                        <span>Total Amount:</span>
                        <span className="text-blue-600">₹{calculateTotal().toLocaleString()}</span>
                      </div>
                    </div>
                  </div>

                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                    <div className="flex items-start">
                      <Info className="h-5 w-5 text-blue-600 mr-2 mt-0.5 flex-shrink-0" />
                      <div>
                        <h5 className="font-medium text-blue-800 mb-1">Important Information</h5>
                        <ul className="text-blue-700 text-sm space-y-1">
                          <li>• This is a booking request. Final confirmation will be sent via email/SMS</li>
                          <li>• Payment details will be shared after booking confirmation</li>
                          <li>• Please ensure all traveler information is accurate</li>
                          <li>• Cancellation policy applies as per terms and conditions</li>
                        </ul>
                      </div>
                    </div>
                  </div>

                  <div className="flex justify-between">
                    <button
                      onClick={() => setCurrentStep(2)}
                      className="border border-gray-300 text-gray-700 px-6 py-3 rounded-lg hover:bg-gray-50 transition-colors"
                    >
                      Back
                    </button>
                    <button
                      onClick={handleProceedToPayment}
                      className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition-colors"
                    >
                      Proceed to Payment
                    </button>
                  </div>
                </div>
              )}

              {currentStep === 4 && (
                <div className="space-y-6">
                  <h3 className="text-xl font-bold text-gray-900">Payment Details</h3>
                  
                  <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                    <div className="flex items-start">
                      <AlertCircle className="h-5 w-5 text-yellow-600 mr-2 mt-0.5 flex-shrink-0" />
                      <div>
                        <h5 className="font-medium text-yellow-800 mb-1">Advance Payment Required</h5>
                        <p className="text-yellow-700 text-sm">
                          Please pay 10% advance amount (₹{calculateAdvance().toLocaleString()}) to confirm your booking. 
                          The remaining amount (₹{(calculateTotal() - calculateAdvance()).toLocaleString()}) will be collected before the trip.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {/* Payment Methods */}
                    <div>
                      <h4 className="text-lg font-semibold text-gray-900 mb-4">Choose Payment Method</h4>
                      
                      <div className="space-y-4">
                        <label className="flex items-center p-4 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50">
                          <input
                            type="radio"
                            name="paymentMethod"
                            value="upi"
                            checked={paymentForm.paymentMethod === 'upi'}
                            onChange={(e) => setPaymentForm(prev => ({ ...prev, paymentMethod: e.target.value as 'upi' | 'bank_transfer' }))}
                            className="mr-3"
                          />
                          <div className="flex-1">
                            <div className="font-medium text-gray-900">UPI Payment</div>
                            <div className="text-sm text-gray-600">Pay using Google Pay, PhonePe, Paytm, or any UPI app</div>
                          </div>
                        </label>
                        
                        <label className="flex items-center p-4 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50">
                          <input
                            type="radio"
                            name="paymentMethod"
                            value="bank_transfer"
                            checked={paymentForm.paymentMethod === 'bank_transfer'}
                            onChange={(e) => setPaymentForm(prev => ({ ...prev, paymentMethod: e.target.value as 'upi' | 'bank_transfer' }))}
                            className="mr-3"
                          />
                          <div className="flex-1">
                            <div className="font-medium text-gray-900">Bank Transfer</div>
                            <div className="text-sm text-gray-600">Direct bank transfer using NEFT/RTGS/IMPS</div>
                          </div>
                        </label>
                      </div>
                    </div>

                    {/* Payment Details */}
                    <div>
                      <h4 className="text-lg font-semibold text-gray-900 mb-4">Payment Information</h4>
                      
                      {paymentDetails ? (
                        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                          {paymentForm.paymentMethod === 'upi' ? (
                            <div className="space-y-3">
                              <div>
                                <div className="text-sm font-medium text-gray-700">UPI ID</div>
                                <div className="text-lg font-mono text-blue-600 select-all">{paymentDetails.upiId}</div>
                              </div>
                              <div>
                                <div className="text-sm font-medium text-gray-700">Google Pay</div>
                                <div className="text-blue-600 select-all">{paymentDetails.googlePayNumber}</div>
                              </div>
                              <div>
                                <div className="text-sm font-medium text-gray-700">PhonePe</div>
                                <div className="text-blue-600 select-all">{paymentDetails.phonePayNumber}</div>
                              </div>
                              <div className="text-xs text-gray-600 mt-3">
                                Use any UPI app to pay ₹{calculateAdvance().toLocaleString()}
                              </div>
                            </div>
                          ) : (
                            <div className="space-y-3">
                              <div>
                                <div className="text-sm font-medium text-gray-700">Account Name</div>
                                <div className="text-blue-600 font-semibold">{paymentDetails.bankAccountName}</div>
                              </div>
                              <div>
                                <div className="text-sm font-medium text-gray-700">Account Number</div>
                                <div className="text-lg font-mono text-blue-600 select-all">{paymentDetails.bankAccountNumber}</div>
                              </div>
                              <div>
                                <div className="text-sm font-medium text-gray-700">IFSC Code</div>
                                <div className="text-lg font-mono text-blue-600 select-all">{paymentDetails.bankIfscCode}</div>
                              </div>
                              <div>
                                <div className="text-sm font-medium text-gray-700">Bank Name</div>
                                <div className="text-blue-600">{paymentDetails.bankName}</div>
                              </div>
                              {paymentDetails.bankBranch && (
                                <div>
                                  <div className="text-sm font-medium text-gray-700">Branch</div>
                                  <div className="text-blue-600">{paymentDetails.bankBranch}</div>
                                </div>
                              )}
                              <div className="text-xs text-gray-600 mt-3">
                                Transfer ₹{calculateAdvance().toLocaleString()} to the above account using NEFT/RTGS/IMPS
                              </div>
                            </div>
                          )}
                        </div>
                      ) : (
                        <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
                          <div className="text-center text-gray-600 mb-3">
                            Payment details not available
                          </div>
                          <div className="text-center">
                            <p className="text-sm text-gray-600 mb-2">Please contact our support team for payment details:</p>
                            <div className="space-y-1">
                              <div className="text-blue-600 font-medium">+91 90157 00304</div>
                              <div className="text-blue-600">vinaychaudhary101282@gmail.com</div>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* UTR Number Input */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      UTR/Transaction Reference Number *
                    </label>
                    <input
                      type="text"
                      required
                      value={paymentForm.utrNumber}
                      onChange={(e) => setPaymentForm(prev => ({ ...prev, utrNumber: e.target.value }))}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Enter UTR/Transaction ID (e.g., 123456789012)"
                    />
                    <p className="text-sm text-gray-600 mt-1">
                      Enter the 12-digit UTR number you received after making the payment
                    </p>
                  </div>

                  <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                    <div className="flex items-start">
                      <CheckCircle className="h-5 w-5 text-green-600 mr-2 mt-0.5 flex-shrink-0" />
                      <div>
                        <h5 className="font-medium text-green-800 mb-1">Payment Instructions</h5>
                        <ul className="text-green-700 text-sm space-y-1">
                          <li>1. Make payment of ₹{calculateAdvance().toLocaleString()} using the details above</li>
                          <li>2. Note down the UTR/Transaction ID from your payment app/bank</li>
                          <li>3. Enter the UTR number in the field below</li>
                          <li>4. Click "Complete Booking" to submit your booking with payment details</li>
                          <li>5. We will verify your payment and confirm your booking within 2-4 hours</li>
                          <li>6. You will receive confirmation via email and SMS</li>
                        </ul>
                      </div>
                    </div>
                  </div>

                  <div className="flex justify-between">
                    <button
                      onClick={() => setCurrentStep(3)}
                      className="border border-gray-300 text-gray-700 px-6 py-3 rounded-lg hover:bg-gray-50 transition-colors"
                    >
                      Back
                    </button>
                    <button
                      onClick={handlePaymentSubmit}
                      disabled={submitting || !paymentForm.utrNumber.trim()}
                      className="bg-green-600 text-white px-8 py-3 rounded-lg hover:bg-green-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {submitting ? 'Creating Booking...' : 'Complete Booking'}
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            {/* Package Summary */}
            <div className="bg-white rounded-2xl shadow-sm p-6 sticky top-6">
              <div className="text-center mb-6">
                <div className="text-6xl mb-4">{packageData.image}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{packageData.packageName}</h3>
                <div className="flex items-center justify-center text-gray-600 mb-4">
                  <MapPin className="h-4 w-4 mr-1" />
                  <span>{packageData.destination}</span>
                </div>
                <div className="flex items-center justify-center">
                  <Star className="h-4 w-4 text-yellow-400 fill-current mr-1" />
                  <span className="font-medium">{packageData.rating}</span>
                  <span className="text-gray-600 ml-1">({packageData.reviews} reviews)</span>
                </div>
              </div>

              <div className="space-y-4 mb-6">
                <div className="flex items-center justify-between py-2 border-b border-gray-100">
                  <div className="flex items-center text-gray-600">
                    <Calendar className="h-4 w-4 mr-2" />
                    <span>Duration</span>
                  </div>
                  <span className="font-medium">{packageData.duration}</span>
                </div>
                
                <div className="flex items-center justify-between py-2 border-b border-gray-100">
                  <div className="flex items-center text-gray-600">
                    <Users className="h-4 w-4 mr-2" />
                    <span>Travelers</span>
                  </div>
                  <span className="font-medium">{formData.numberOfTravelers} people</span>
                </div>

                {packageData.roomIncluded && (
                  <div className="flex items-center justify-between py-2 border-b border-gray-100">
                    <div className="flex items-center text-gray-600">
                      <Home className="h-4 w-4 mr-2" />
                      <span>Accommodation</span>
                    </div>
                    <span className="font-medium text-green-600">Included</span>
                  </div>
                )}

                {packageData.mealsIncluded && (
                  <div className="flex items-center justify-between py-2 border-b border-gray-100">
                    <div className="flex items-center text-gray-600">
                      <Utensils className="h-4 w-4 mr-2" />
                      <span>Meals</span>
                    </div>
                    <span className="font-medium text-green-600">Included</span>
                  </div>
                )}

                <div className="flex items-center justify-between py-2 border-b border-gray-100">
                  <div className="flex items-center text-gray-600">
                    <Car className="h-4 w-4 mr-2" />
                    <span>Transport</span>
                  </div>
                  <span className="font-medium text-green-600">Included</span>
                </div>
              </div>

              <div className="border-t pt-6">
                <div className="text-center mb-4">
                  <div className="text-3xl font-bold text-gray-900">₹{calculateTotal().toLocaleString()}</div>
                  <div className="text-gray-600">Total for {formData.numberOfTravelers} travelers</div>
                  
                  {currentStep === 4 && (
                    <div className="mt-4 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                      <div className="text-lg font-bold text-yellow-800">₹{calculateAdvance().toLocaleString()}</div>
                      <div className="text-sm text-yellow-700">Advance Payment (10%)</div>
                      <div className="text-xs text-yellow-600 mt-1">
                        Remaining: ₹{(calculateTotal() - calculateAdvance()).toLocaleString()}
                      </div>
                    </div>
                  )}
                </div>

                <div className="space-y-3">
                  <div className="flex items-center text-sm text-gray-600">
                    <Shield className="h-4 w-4 text-green-500 mr-2" />
                    <span>Secure booking process</span>
                  </div>
                  <div className="flex items-center text-sm text-gray-600">
                    <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                    <span>Instant confirmation</span>
                  </div>
                  <div className="flex items-center text-sm text-gray-600">
                    <Phone className="h-4 w-4 text-green-500 mr-2" />
                    <span>24/7 support</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}

export default function BookingPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading booking page...</p>
        </div>
      </div>
    }>
      <BookingPageContent />
    </Suspense>
  );
}