export interface BookingEnquiry {
  id: string;
  // Trip Details
  tripType: 'oneway' | 'roundtrip' | 'rental' | 'package';
  fromLocation: {
    name: string;
    address: string;
    coordinates?: {
      lat: number;
      lng: number;
    };
  };
  toLocation?: {
    name: string;
    address: string;
    coordinates?: {
      lat: number;
      lng: number;
    };
  };
  travelDate: string;
  returnDate?: string;
  rentalDays?: number;

  // Customer Details
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  alternatePhone?: string;

  // Trip Preferences
  vehicleType?: string;
  numberOfMembers: number;
  estimatedDistance?: number;
  estimatedFare?: number;

  // Additional Details
  specialRequirements?: string;
  pickupTime?: string;
  dropTime?: string;
  luggage?: 'light' | 'medium' | 'heavy';
  acPreference?: boolean;

  // Package specific fields
  packageName?: string;
  destination?: string;
  startDate?: string;
  endDate?: string;
  pricePerPerson?: number;
  maxCapacity?: number;
  accommodationType?: 'budget' | 'standard' | 'premium' | 'luxury';
  roomType?: 'single' | 'double' | 'triple' | 'family' | 'suite';
  mealPlan?: 'room_only' | 'breakfast' | 'half_board' | 'full_board' | 'all_inclusive';
  transportMode?: 'flight' | 'train' | 'bus' | 'car' | 'mixed';
  roomIncluded?: boolean;
  mealsIncluded?: boolean;
  inclusions?: string;
  exclusions?: string;
  registrationDeadline?: string;
  minimumBookings?: number;
  isPublished?: boolean;

  // Status and Metadata
  status: 'pending' | 'confirmed' | 'cancelled' | 'completed';
  priority: 'low' | 'medium' | 'high';
  source: 'website' | 'phone' | 'email' | 'walk-in';
  notes?: string;
  adminNotes?: string;

  // Timestamps
  createdAt: Date;
  updatedAt: Date;
  confirmedAt?: Date;
  completedAt?: Date;
}

export interface BookingFormData {
  // Trip Details
  tripType: 'oneway' | 'roundtrip' | 'rental' | 'package';
  fromLocation: {
    name: string;
    address: string;
  };
  toLocation?: {
    name: string;
    address: string;
  };
  travelDate: string;
  returnDate?: string;
  rentalDays?: number;

  // Customer Details
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  alternatePhone?: string;

  // Trip Preferences
  vehicleType?: string;
  numberOfMembers: number;

  // Additional Details
  specialRequirements?: string;
  pickupTime?: string;
  dropTime?: string;
  luggage?: 'light' | 'medium' | 'heavy';
  acPreference?: boolean;

  // Package specific fields
  packageName?: string;
  destination?: string;
  startDate?: string;
  endDate?: string;
  pricePerPerson?: number;
  maxCapacity?: number;
  accommodationType?: 'budget' | 'standard' | 'premium' | 'luxury';
  roomType?: 'single' | 'double' | 'triple' | 'family' | 'suite';
  mealPlan?: 'room_only' | 'breakfast' | 'half_board' | 'full_board' | 'all_inclusive';
  transportMode?: 'flight' | 'train' | 'bus' | 'car' | 'mixed';
  roomIncluded?: boolean;
  mealsIncluded?: boolean;
  inclusions?: string;
  exclusions?: string;
  registrationDeadline?: string;
  minimumBookings?: number;
  isPublished?: boolean;
}

export interface PackageBooking {
  id?: string;
  packageId: string;
  packageName: string;
  customerName: string;
  email: string;
  phone: string;
  alternatePhone?: string;
  numberOfTravelers: number;
  totalAmount: number;
  advanceAmount: number;
  remainingAmount: number;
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
  paymentDetails?: {
    utrNumber: string;
    paymentMethod: 'upi' | 'bank_transfer';
    paidAmount: number;
    paymentDate: Date;
  };
  status: 'pending_payment' | 'payment_submitted' | 'payment_verified' | 'confirmed' | 'cancelled' | 'completed';
  createdAt: Date;
  updatedAt: Date;
}