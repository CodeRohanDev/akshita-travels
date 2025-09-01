export interface TourPackage {
  id: string;
  packageName: string; // title
  destination: string; // location
  pricePerPerson: number; // price
  originalPrice?: number;
  duration: string; // calculated from startDate/endDate
  rating?: number;
  reviews?: number;
  image: string;
  category: 'beach' | 'mountain' | 'heritage' | 'adventure' | 'wildlife' | 'cultural';
  badge?: string;
  maxCapacity: number; // groupSize
  availableSeats?: number; // real-time availability
  bookedSeats?: number; // current bookings
  features: string[]; // derived from inclusions
  highlights: string[];
  inclusions: string[];
  exclusions?: string[];
  description: string;
  isPublished: boolean; // isActive
  startDate: Date;
  endDate: Date;
  registrationDeadline?: Date;
  minimumBookings?: number;
  accommodationType: 'budget' | 'standard' | 'premium' | 'luxury' | 'none';
  roomType: 'single' | 'double' | 'triple' | 'family' | 'suite' | 'none';
  mealPlan: 'room_only' | 'breakfast' | 'half_board' | 'full_board' | 'all_inclusive' | 'none';
  transportMode: 'flight' | 'train' | 'bus' | 'car' | 'mixed';
  roomIncluded?: boolean;
  mealsIncluded?: boolean;
  pickupPoints?: Array<{
    name: string;
    address?: string;
    date?: string;
    time?: string;
    order: number;
  }>;
  cancellationPolicy?: string;
  termsAndConditions?: string[];
  itinerary: {
    day: number;
    title: string;
    description: string;
    activities: string[];
    meals: string[];
    accommodation?: string;
  }[];
  createdAt: Date;
  updatedAt: Date;
}

export interface PackageFilters {
  category?: string;
  priceRange?: string;
  duration?: string;
  search?: string;
}