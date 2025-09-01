import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  try {
    // Check if Firebase is properly configured
    if (!process.env.NEXT_PUBLIC_FIREBASE_API_KEY || !process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID) {
      console.warn('Firebase not configured, returning default tax settings');
      const defaultSettings = {
        serviceTaxRate: 5,
        gstRate: 18,
        taxType: 'service_tax',
        showTaxBreakdown: true,
        taxInclusiveDisplay: false,
        additionalCharges: [],
        updatedAt: new Date().toISOString()
      };

      return NextResponse.json({
        success: true,
        taxSettings: defaultSettings
      });
    }

    // Dynamically import Firebase to avoid build-time initialization
    const { doc, getDoc } = await import('firebase/firestore');
    const { db } = await import('@/lib/firebase');
    
    // Get tax settings from database
    const settingsRef = doc(db, 'settings', 'tax-configuration');
    const settingsSnap = await getDoc(settingsRef);

    if (settingsSnap.exists()) {
      const data = settingsSnap.data();
      return NextResponse.json({
        success: true,
        taxSettings: {
          ...data,
          updatedAt: data.updatedAt?.toDate?.()?.toISOString() || new Date().toISOString()
        }
      });
    } else {
      // Return default tax settings if not found
      const defaultSettings = {
        serviceTaxRate: 5,
        gstRate: 18,
        taxType: 'service_tax',
        showTaxBreakdown: true,
        taxInclusiveDisplay: false,
        additionalCharges: [],
        updatedAt: new Date().toISOString()
      };

      return NextResponse.json({
        success: true,
        taxSettings: defaultSettings
      });
    }
  } catch (error) {
    console.error('Error fetching tax settings:', error);
    
    // Return default settings on error
    const defaultSettings = {
      serviceTaxRate: 5,
      gstRate: 18,
      taxType: 'service_tax',
      showTaxBreakdown: true,
      taxInclusiveDisplay: false,
      additionalCharges: [],
      updatedAt: new Date().toISOString()
    };

    return NextResponse.json({
      success: true,
      taxSettings: defaultSettings
    });
  }
}