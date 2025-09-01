import { db } from '@/lib/firebase';
import { doc, getDoc } from 'firebase/firestore';

export interface PaymentDetails {
  id: string;
  bankAccountName: string;
  bankAccountNumber: string;
  bankBranch: string;
  bankIfscCode: string;
  bankName: string;
  googlePayNumber: string;
  phonePayNumber: string;
  supportEmail: string;
  upiId: string;
  whatsappNumber: string;
  updatedAt: Date;
  updatedBy: string;
}

export class PaymentDetailsService {
  static async getPaymentDetails(): Promise<PaymentDetails | null> {
    try {
      const docRef = doc(db, 'settings', 'payment-details');
      const docSnap = await getDoc(docRef);
      
      if (docSnap.exists()) {
        const data = docSnap.data();
        return {
          id: docSnap.id,
          bankAccountName: data.bankAccountName || '',
          bankAccountNumber: data.bankAccountNumber || '',
          bankBranch: data.bankBranch || '',
          bankIfscCode: data.bankIfscCode || '',
          bankName: data.bankName || '',
          googlePayNumber: data.googlePayNumber || '',
          phonePayNumber: data.phonePayNumber || '',
          supportEmail: data.supportEmail || '',
          upiId: data.upiId || '',
          whatsappNumber: data.whatsappNumber || '',
          updatedAt: data.updatedAt?.toDate() || new Date(),
          updatedBy: data.updatedBy || ''
        };
      }
      
      return null;
    } catch (error) {
      console.error('Error fetching payment details:', error);
      throw error;
    }
  }
}