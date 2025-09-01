import { db } from '@/lib/firebase';
import {
  collection,
  getDocs,
  query,
  where,
  orderBy,
  limit,
  addDoc,
  doc,
  getDoc,
  DocumentData,
  QueryDocumentSnapshot
} from 'firebase/firestore';
import { TourPackage, PackageFilters } from '@/types/package';

const COLLECTION_NAME = 'trips';

// Helper function to convert Firebase document to TourPackage
const convertFirebaseToTourPackage = (doc: QueryDocumentSnapshot<DocumentData>): TourPackage => {
  const data = doc.data();

  // Calculate duration from start and end dates
  const startDate = data.startDate?.toDate() || new Date();
  const endDate = data.endDate?.toDate() || new Date();
  const days = Math.ceil((endDate.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24));
  const nights = Math.max(0, days - 1);
  const duration = `${days} Days ${nights} Nights`;

  // Calculate available seats from bookings
  const maxCapacity = data.maxCapacity || 10;
  const bookedSeats = data.bookedSeats || 0;
  const availableSeats = Math.max(0, maxCapacity - bookedSeats);

  // Determine category based on destination or package name
  const packageName = data.packageName?.toLowerCase() || '';
  const destination = data.destination?.toLowerCase() || '';
  let category: TourPackage['category'] = 'cultural';

  if (packageName.includes('beach') || destination.includes('goa') || destination.includes('andaman') || destination.includes('kerala') || destination.includes('beach')) {
    category = 'beach';
  } else if (packageName.includes('mountain') || destination.includes('himachal') || destination.includes('manali') || destination.includes('shimla') || destination.includes('mountain') || destination.includes('hill')) {
    category = 'mountain';
  } else if (packageName.includes('heritage') || destination.includes('rajasthan') || destination.includes('delhi') || destination.includes('agra') || destination.includes('heritage') || destination.includes('historical')) {
    category = 'heritage';
  } else if (packageName.includes('adventure') || packageName.includes('trek') || packageName.includes('adventure') || destination.includes('adventure')) {
    category = 'adventure';
  } else if (packageName.includes('wildlife') || packageName.includes('safari') || destination.includes('wildlife') || destination.includes('safari')) {
    category = 'wildlife';
  }

  // Determine badge based on accommodation type or other factors
  let badge = '';
  if (data.accommodationType === 'luxury') badge = 'Premium';
  else if (data.accommodationType === 'premium') badge = 'Best Value';
  else if (data.accommodationType === 'standard') badge = 'Popular';
  else if (data.accommodationType === 'none') badge = 'Budget';
  else badge = 'Classic';

  // Generate appropriate emoji based on destination and category
  let image = '🏖️';
  if (category === 'beach' || destination.includes('goa') || destination.includes('kerala') || destination.includes('andaman')) {
    image = '🏖️';
  } else if (category === 'mountain' || destination.includes('himachal') || destination.includes('manali') || destination.includes('shimla') || destination.includes('kashmir')) {
    image = '🏔️';
  } else if (category === 'heritage' || destination.includes('rajasthan') || destination.includes('delhi') || destination.includes('agra') || destination.includes('jaipur')) {
    image = '🏛️';
  } else if (category === 'adventure' || packageName.includes('adventure') || packageName.includes('trek')) {
    image = '🏕️';
  } else if (category === 'wildlife' || destination.includes('wildlife') || destination.includes('safari')) {
    image = '🦁';
  } else if (destination.includes('gujarat') || destination.includes('kutch')) {
    image = '🌅';
  } else if (destination.includes('mumbai') || destination.includes('pune')) {
    image = '🏙️';
  } else {
    image = '🗺️';
  }

  return {
    id: doc.id,
    packageName: data.packageName || 'Untitled Package',
    destination: data.destination || 'Unknown Destination',
    pricePerPerson: data.pricePerPerson || 0,
    originalPrice: data.originalPrice || undefined, // Only show if actually set in database
    duration,
    rating: 4.5, // Default rating
    reviews: Math.floor(Math.random() * 200) + 50, // Random reviews between 50-250
    image,
    category,
    badge,
    maxCapacity,
    availableSeats,
    bookedSeats,
    features: data.inclusions?.slice(0, 4) || (data.roomIncluded && data.mealsIncluded ? 
      ['Transportation', 'Accommodation', 'Meals', 'Guide'] : 
      data.roomIncluded ? ['Transportation', 'Accommodation', 'Guide', 'Support'] :
      data.mealsIncluded ? ['Transportation', 'Meals', 'Guide', 'Support'] :
      ['Transportation', 'Guide', 'Support', 'Insurance']),
    highlights: data.highlights || [],
    inclusions: data.inclusions || [],
    exclusions: data.exclusions || [],
    description: `Experience the best of ${data.destination}. This ${days}-day package includes comfortable accommodation and guided tours.`,
    isPublished: data.isPublished || false,
    startDate: startDate,
    endDate: endDate,
    registrationDeadline: data.registrationDeadline?.toDate() || undefined,
    minimumBookings: data.minimumBookings || undefined,
    accommodationType: data.accommodationType || 'standard',
    roomType: data.roomType || 'double',
    mealPlan: data.mealPlan || 'breakfast',
    transportMode: data.transportMode || 'bus',
    roomIncluded: data.roomIncluded !== undefined ? data.roomIncluded : true,
    mealsIncluded: data.mealsIncluded !== undefined ? data.mealsIncluded : true,
    pickupPoints: data.pickupPoints || [],
    cancellationPolicy: data.cancellationPolicy || 'Standard cancellation policy applies',
    termsAndConditions: data.termsAndConditions || [],
    itinerary: data.itinerary || [],
    createdAt: data.createdAt?.toDate() || new Date(),
    updatedAt: data.updatedAt?.toDate() || new Date(),
  };
};

export class PackageService {
  static async getPackageAvailability(packageId: string): Promise<{
    totalSeats: number;
    bookedSeats: number;
    availableSeats: number;
    confirmedBookings: number;
  }> {
    try {
      // Get package details
      const packageDoc = await getDoc(doc(db, COLLECTION_NAME, packageId));
      if (!packageDoc.exists()) {
        throw new Error('Package not found');
      }

      const packageData = packageDoc.data();
      const maxCapacity = packageData.maxCapacity || 10;

      // Get confirmed bookings
      const bookingsQuery = query(
        collection(db, 'package-bookings'),
        where('packageId', '==', packageId),
        where('status', '==', 'confirmed')
      );

      const bookingsSnapshot = await getDocs(bookingsQuery);
      let totalTravelers = 0;
      let confirmedBookings = 0;

      bookingsSnapshot.forEach((doc) => {
        const booking = doc.data();
        totalTravelers += booking.numberOfTravelers || 0;
        confirmedBookings++;
      });

      return {
        totalSeats: maxCapacity,
        bookedSeats: totalTravelers,
        availableSeats: Math.max(0, maxCapacity - totalTravelers),
        confirmedBookings
      };
    } catch (error) {
      console.error('Error fetching package availability:', error);
      throw new Error('Failed to fetch package availability');
    }
  }

  static async getAllPackages(): Promise<TourPackage[]> {
    try {
      const q = query(
        collection(db, COLLECTION_NAME),
        where('type', '==', 'package'),
        where('isPublished', '==', true),
        orderBy('createdAt', 'desc')
      );

      const querySnapshot = await getDocs(q);
      const packages: TourPackage[] = [];

      // Get packages with real-time availability
      for (const docSnapshot of querySnapshot.docs) {
        const pkg = convertFirebaseToTourPackage(docSnapshot);
        
        // Get real-time availability
        try {
          const availability = await this.getPackageAvailability(pkg.id);
          pkg.availableSeats = availability.availableSeats;
          pkg.bookedSeats = availability.bookedSeats;
          pkg.maxCapacity = availability.totalSeats;
        } catch (error) {
          console.error(`Error fetching availability for package ${pkg.id}:`, error);
          // Keep original values if availability fetch fails
        }
        
        packages.push(pkg);
      }

      return packages;
    } catch (error) {
      console.error('Error fetching packages:', error);
      throw new Error('Failed to fetch tour packages');
    }
  }

  static async getFeaturedPackages(limitCount: number = 3): Promise<TourPackage[]> {
    try {
      const q = query(
        collection(db, COLLECTION_NAME),
        where('type', '==', 'package'),
        where('isPublished', '==', true),
        orderBy('createdAt', 'desc'),
        limit(limitCount * 2) // Get more to filter from
      );

      const querySnapshot = await getDocs(q);
      const packages: TourPackage[] = [];

      querySnapshot.forEach((doc) => {
        packages.push(convertFirebaseToTourPackage(doc));
      });

      // Filter for featured packages and sort by rating
      const featuredPackages = packages
        .filter(pkg => ['Popular', 'Best Value', 'Premium'].includes(pkg.badge || ''))
        .sort((a, b) => (b.rating || 0) - (a.rating || 0))
        .slice(0, limitCount);

      // If not enough featured packages, fill with regular packages
      if (featuredPackages.length < limitCount) {
        const remainingPackages = packages
          .filter(pkg => !featuredPackages.find(fp => fp.id === pkg.id))
          .slice(0, limitCount - featuredPackages.length);
        featuredPackages.push(...remainingPackages);
      }

      return featuredPackages;
    } catch (error) {
      console.error('Error fetching featured packages:', error);
      throw new Error('Failed to fetch featured packages');
    }
  }

  static async getPackagesByCategory(category: string): Promise<TourPackage[]> {
    try {
      const q = query(
        collection(db, COLLECTION_NAME),
        where('type', '==', 'package'),
        where('isPublished', '==', true),
        orderBy('createdAt', 'desc')
      );

      const querySnapshot = await getDocs(q);
      const packages: TourPackage[] = [];

      querySnapshot.forEach((doc) => {
        const pkg = convertFirebaseToTourPackage(doc);
        if (pkg.category === category) {
          packages.push(pkg);
        }
      });

      // Sort by rating
      packages.sort((a, b) => (b.rating || 0) - (a.rating || 0));

      return packages;
    } catch (error) {
      console.error('Error fetching packages by category:', error);
      throw new Error('Failed to fetch packages by category');
    }
  }

  static async getPackageById(id: string): Promise<TourPackage | null> {
    try {
      const docRef = doc(db, COLLECTION_NAME, id);
      const docSnap = await getDoc(docRef);

      if (docSnap.exists()) {
        const data = docSnap.data();
        if (data.type === 'package' && data.isPublished) {
          const pkg = convertFirebaseToTourPackage(docSnap as QueryDocumentSnapshot<DocumentData>);
          
          // Get real-time availability
          try {
            const availability = await this.getPackageAvailability(pkg.id);
            pkg.availableSeats = availability.availableSeats;
            pkg.bookedSeats = availability.bookedSeats;
            pkg.maxCapacity = availability.totalSeats;
          } catch (error) {
            console.error(`Error fetching availability for package ${pkg.id}:`, error);
            // Keep original values if availability fetch fails
          }
          
          return pkg;
        }
      }

      return null;
    } catch (error) {
      console.error('Error fetching package by ID:', error);
      throw new Error('Failed to fetch package details');
    }
  }

  static async createPackage(packageData: Omit<TourPackage, 'id' | 'createdAt' | 'updatedAt'>): Promise<string> {
    try {
      // Convert TourPackage to PackageTrip format for storage
      const tripData = {
        type: 'package',
        status: 'pending',
        priority: 'medium',
        totalAmount: packageData.pricePerPerson * packageData.maxCapacity,
        paidAmount: 0,
        paymentStatus: 'unpaid',
        paymentMethod: 'pending',
        totalSeats: packageData.maxCapacity,
        bookedSeats: 0,
        availableSeats: packageData.maxCapacity,
        customers: [],
        packageName: packageData.packageName,
        destination: packageData.destination,
        startDate: packageData.startDate,
        endDate: packageData.endDate,
        pricePerPerson: packageData.pricePerPerson,
        maxCapacity: packageData.maxCapacity,
        accommodationType: packageData.accommodationType,
        roomType: packageData.roomType,
        mealPlan: packageData.mealPlan,
        transportMode: packageData.transportMode,
        pickupPoints: [],
        inclusions: packageData.inclusions,
        exclusions: [],
        roomIncluded: true,
        mealsIncluded: true,
        itinerary: packageData.itinerary,
        isPublished: packageData.isPublished,
        registrationDeadline: packageData.startDate,
        minimumBookings: 1,
        notes: packageData.description,
        internalNotes: '',
        createdAt: new Date(),
        updatedAt: new Date()
      };

      const docRef = await addDoc(collection(db, COLLECTION_NAME), tripData);
      return docRef.id;
    } catch (error) {
      console.error('Error creating package:', error);
      throw new Error('Failed to create package');
    }
  }

}