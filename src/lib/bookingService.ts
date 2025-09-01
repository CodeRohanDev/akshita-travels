import { 
  collection, 
  doc, 
  setDoc, 
  serverTimestamp 
} from 'firebase/firestore';
import { db } from './firebase';
import { BookingEnquiry, BookingFormData } from '@/types/booking';

export class BookingService {
  private static readonly COLLECTION_NAME = 'bookingEnquiries';

  // Create a new booking enquiry
  static async createBookingEnquiry(bookingData: BookingFormData): Promise<string> {
    try {
      const bookingId = doc(collection(db, this.COLLECTION_NAME)).id;
      
      // Clean the data recursively to remove undefined values
      const cleanData = (obj: any): any => {
        if (obj === null || obj === undefined) return null;
        if (typeof obj !== 'object') return obj;
        if (Array.isArray(obj)) return obj.map(cleanData);
        
        const cleaned: any = {};
        for (const [key, value] of Object.entries(obj)) {
          if (value !== undefined && value !== '') {
            cleaned[key] = cleanData(value);
          }
        }
        return cleaned;
      };
      
      const cleanedData = cleanData(bookingData);
      
      const booking = {
        ...cleanedData,
        status: 'pending',
        priority: 'medium',
        source: 'website',
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp()
      };

      await setDoc(doc(db, this.COLLECTION_NAME, bookingId), booking);

      return bookingId;
    } catch (error) {
      console.error('Error creating booking enquiry:', error);
      throw new Error('Failed to submit booking enquiry');
    }
  }

  // Format phone number
  static formatPhoneNumber(phone: string): string {
    // Remove all non-digits
    const cleaned = phone.replace(/\D/g, '');
    
    // Add +91 if it's a 10-digit Indian number
    if (cleaned.length === 10) {
      return `+91${cleaned}`;
    }
    
    // Add + if it doesn't start with +
    if (!phone.startsWith('+')) {
      return `+${cleaned}`;
    }
    
    return phone;
  }

  // Validate booking data
  static validateBookingData(data: BookingFormData): string[] {
    const errors: string[] = [];

    // Required fields
    if (!data.customerName?.trim()) errors.push('Customer name is required');
    if (!data.customerPhone?.trim()) errors.push('Phone number is required');
    if (!data.fromLocation?.name?.trim()) errors.push('Pickup location is required');
    if (!data.travelDate) errors.push('Travel date is required');
    if (!data.numberOfMembers || data.numberOfMembers < 1) errors.push('Number of members must be at least 1');

    // Trip type specific validation
    if (data.tripType !== 'rental' && !data.toLocation?.name?.trim()) {
      errors.push('Drop location is required for one-way and round trips');
    }
    
    if (data.tripType === 'roundtrip' && !data.returnDate) {
      errors.push('Return date is required for round trips');
    }
    
    if (data.tripType === 'rental' && (!data.rentalDays || data.rentalDays < 1)) {
      errors.push('Rental days must be at least 1');
    }

    // Email validation (only if provided)
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (data.customerEmail?.trim() && !emailRegex.test(data.customerEmail.trim())) {
      errors.push('Please enter a valid email address');
    }

    // Phone validation
    const phoneRegex = /^[\+]?[1-9][\d]{9,14}$/;
    if (data.customerPhone && !phoneRegex.test(data.customerPhone.replace(/\s/g, ''))) {
      errors.push('Please enter a valid phone number');
    }

    // Alternate phone validation (only if provided)
    if (data.alternatePhone?.trim() && !phoneRegex.test(data.alternatePhone.replace(/\s/g, ''))) {
      errors.push('Please enter a valid alternate phone number');
    }

    // Date validation
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const travelDate = new Date(data.travelDate);
    
    if (travelDate < today) {
      errors.push('Travel date cannot be in the past');
    }

    if (data.returnDate) {
      const returnDate = new Date(data.returnDate);
      if (returnDate <= travelDate) {
        errors.push('Return date must be after travel date');
      }
    }

    return errors;
  }
}