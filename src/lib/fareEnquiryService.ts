import { 
  collection, 
  doc, 
  setDoc, 
  serverTimestamp 
} from 'firebase/firestore';
import { db } from './firebase';

export interface FareEnquiry {
  id?: string;
  // Customer Details
  mobileNumber: string;
  
  // Trip Details
  tripType: 'oneway' | 'roundtrip' | 'rental';
  rentalType?: 'hourly' | 'daily';
  fromLocation: {
    name: string;
    address: string;
  };
  toLocation?: {
    name: string;
    address: string;
  };
  travelDate?: string;
  returnDate?: string;
  
  // Rental Details
  rentalDays?: number;
  selectedHours?: number;
  selectedKm?: number;
  isNightTime?: boolean;
  pickupTime?: string;
  dropTime?: string;
  
  // Distance & Pricing
  estimatedDistance?: number;
  fareEstimates: Array<{
    vehicleType: string;
    estimatedFare: number;
    confidence: string;
  }>;
  
  // Metadata
  source: 'smart_calculator';
  status: 'enquiry';
  createdAt?: Date;
  updatedAt?: Date;
}

export class FareEnquiryService {
  private static readonly COLLECTION_NAME = 'bookingEnquiries';

  // Validate enquiry data
  private static validateEnquiryData(data: FareEnquiry): boolean {
    if (!data.mobileNumber || data.mobileNumber.length !== 10) {
      console.warn('Invalid mobile number:', data.mobileNumber);
      return false;
    }
    
    if (!data.tripType) {
      console.warn('Missing trip type');
      return false;
    }
    
    if (!data.fromLocation || !data.fromLocation.name) {
      console.warn('Missing from location');
      return false;
    }
    
    if (!data.fareEstimates || data.fareEstimates.length === 0) {
      console.warn('Missing fare estimates');
      return false;
    }
    
    return true;
  }

  // Save fare enquiry to Firebase
  static async saveFareEnquiry(enquiryData: FareEnquiry): Promise<string> {
    try {
      // Validate data first
      if (!this.validateEnquiryData(enquiryData)) {
        console.warn('Invalid enquiry data, skipping save');
        return 'invalid-data';
      }

      // Check if Firebase is initialized
      if (!db) {
        console.warn('Firebase not initialized, skipping save');
        return 'firebase-not-initialized';
      }

      // Check if we're in a browser environment
      if (typeof window === 'undefined') {
        console.warn('Not in browser environment, skipping save');
        return 'not-browser';
      }

      const enquiryId = doc(collection(db, this.COLLECTION_NAME)).id;
      
      // Clean the data to ensure it's serializable
      const enquiry: any = {
        id: enquiryId,
        mobileNumber: enquiryData.mobileNumber,
        tripType: enquiryData.tripType,
        fromLocation: {
          name: enquiryData.fromLocation.name,
          address: enquiryData.fromLocation.address || ''
        },
        fareEstimates: enquiryData.fareEstimates,
        source: 'smart_calculator',
        status: 'enquiry',
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp()
      };

      // Add optional fields only if they exist
      if (enquiryData.rentalType) enquiry.rentalType = enquiryData.rentalType;
      if (enquiryData.toLocation) enquiry.toLocation = enquiryData.toLocation;
      if (enquiryData.travelDate) enquiry.travelDate = enquiryData.travelDate;
      if (enquiryData.returnDate) enquiry.returnDate = enquiryData.returnDate;
      if (enquiryData.rentalDays) enquiry.rentalDays = enquiryData.rentalDays;
      if (enquiryData.selectedHours) enquiry.selectedHours = enquiryData.selectedHours;
      if (enquiryData.selectedKm) enquiry.selectedKm = enquiryData.selectedKm;
      if (enquiryData.isNightTime !== undefined) enquiry.isNightTime = enquiryData.isNightTime;
      if (enquiryData.pickupTime) enquiry.pickupTime = enquiryData.pickupTime;
      if (enquiryData.dropTime) enquiry.dropTime = enquiryData.dropTime;
      if (enquiryData.estimatedDistance) enquiry.estimatedDistance = enquiryData.estimatedDistance;

      await setDoc(doc(db, this.COLLECTION_NAME, enquiryId), enquiry);
      
      console.log('✅ Fare enquiry saved successfully:', enquiryId);
      return enquiryId;
    } catch (error) {
      console.error('❌ Detailed error saving fare enquiry:', error);
      
      // Log more details about the error
      if (error instanceof Error) {
        console.error('Error message:', error.message);
        console.error('Error name:', error.name);
        if (error.stack) {
          console.error('Error stack:', error.stack);
        }
      }
      
      // Log the data that failed to save (for debugging)
      console.error('Failed data:', JSON.stringify(enquiryData, null, 2));
      
      // Don't throw error to avoid breaking user experience
      console.warn('⚠️ Continuing without saving enquiry data');
      return 'save-failed';
    }
  }
}