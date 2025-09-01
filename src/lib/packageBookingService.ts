import { db } from '@/lib/firebase';
import { collection, addDoc, doc, updateDoc, getDoc, getDocs, query, where, orderBy } from 'firebase/firestore';
import { PackageBooking } from '@/types/booking';

export class PackageBookingService {
  static async createBooking(bookingData: Omit<PackageBooking, 'id' | 'createdAt' | 'updatedAt'>): Promise<string> {
    try {
      const docRef = await addDoc(collection(db, 'package-bookings'), {
        ...bookingData,
        createdAt: new Date(),
        updatedAt: new Date()
      });
      
      return docRef.id;
    } catch (error) {
      console.error('Error creating package booking:', error);
      throw error;
    }
  }

  static async updateBooking(bookingId: string, updates: Partial<PackageBooking>): Promise<void> {
    try {
      const docRef = doc(db, 'package-bookings', bookingId);
      await updateDoc(docRef, {
        ...updates,
        updatedAt: new Date()
      });
    } catch (error) {
      console.error('Error updating package booking:', error);
      throw error;
    }
  }

  static async submitPaymentDetails(
    bookingId: string, 
    paymentDetails: {
      utrNumber: string;
      paymentMethod: 'upi' | 'bank_transfer';
      paidAmount: number;
    }
  ): Promise<void> {
    try {
      // Update booking with payment details
      await this.updateBooking(bookingId, {
        paymentDetails: {
          utrNumber: paymentDetails.utrNumber,
          paymentMethod: paymentDetails.paymentMethod,
          paidAmount: paymentDetails.paidAmount,
          paymentDate: new Date()
        },
        status: 'payment_submitted'
      });
    } catch (error) {
      console.error('Error submitting payment details:', error);
      throw error;
    }
  }

  static async getBookingById(bookingId: string): Promise<PackageBooking | null> {
    try {
      const docRef = doc(db, 'package-bookings', bookingId);
      const docSnap = await getDoc(docRef);
      
      if (docSnap.exists()) {
        const data = docSnap.data();
        return {
          id: docSnap.id,
          ...data,
          createdAt: data.createdAt?.toDate() || new Date(),
          updatedAt: data.updatedAt?.toDate() || new Date(),
          paymentDetails: data.paymentDetails ? {
            ...data.paymentDetails,
            paymentDate: data.paymentDetails.paymentDate?.toDate() || new Date()
          } : undefined
        } as PackageBooking;
      }
      
      return null;
    } catch (error) {
      console.error('Error fetching package booking:', error);
      throw error;
    }
  }

  static async getBookingsByCustomer(email: string): Promise<PackageBooking[]> {
    try {
      const q = query(
        collection(db, 'package-bookings'),
        where('email', '==', email),
        orderBy('createdAt', 'desc')
      );
      
      const querySnapshot = await getDocs(q);
      const bookings: PackageBooking[] = [];
      
      querySnapshot.forEach((doc) => {
        const data = doc.data();
        bookings.push({
          id: doc.id,
          ...data,
          createdAt: data.createdAt?.toDate() || new Date(),
          updatedAt: data.updatedAt?.toDate() || new Date(),
          paymentDetails: data.paymentDetails ? {
            ...data.paymentDetails,
            paymentDate: data.paymentDetails.paymentDate?.toDate() || new Date()
          } : undefined
        } as PackageBooking);
      });
      
      return bookings;
    } catch (error) {
      console.error('Error fetching customer bookings:', error);
      throw error;
    }
  }
}