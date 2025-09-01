import { NextResponse } from 'next/server';

export async function GET() {
  try {
    // Check if Firebase is properly configured
    if (!process.env.NEXT_PUBLIC_FIREBASE_API_KEY || !process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID) {
      console.warn('Firebase not configured, returning default vehicles');
      const defaultVehicles = [
        {
          id: 'sedan-1',
          name: 'Sedan',
          type: 'sedan',
          baseFare: 500,
          perKmRate: 12,
          dailyRate: 2500,
          capacity: 4,
          description: 'Comfortable sedan for city travel',
          features: ['AC', 'Music System', 'GPS'],
          imageUrl: '/images/sedan.jpg'
        },
        {
          id: 'suv-1',
          name: 'SUV',
          type: 'suv',
          baseFare: 800,
          perKmRate: 18,
          dailyRate: 4000,
          capacity: 7,
          description: 'Spacious SUV for family trips',
          features: ['AC', 'Music System', 'GPS', 'Extra Space'],
          imageUrl: '/images/suv.jpg'
        }
      ];

      return NextResponse.json({ vehicles: defaultVehicles });
    }

    // Dynamically import Firebase to avoid build-time initialization
    const { collection, query, where, getDocs, orderBy } = await import('firebase/firestore');
    const { db } = await import('@/lib/firebase');
    
    const vehiclesRef = collection(db, 'vehicles');
    const q = query(
      vehiclesRef, 
      where('isActive', '==', true),
      orderBy('name')
    );
    const querySnapshot = await getDocs(q);
    
    const vehicles = querySnapshot.docs.map(doc => ({
      id: doc.id,
      name: doc.data().name,
      type: doc.data().type,
      baseFare: doc.data().baseFare,
      perKmRate: doc.data().perKmRate,
      dailyRate: doc.data().dailyRate,
      capacity: doc.data().capacity,
      description: doc.data().description,
      features: doc.data().features || [],
      imageUrl: doc.data().imageUrl
    }));

    return NextResponse.json({ vehicles });
  } catch (error) {
    console.error('Error fetching vehicles:', error);
    return NextResponse.json(
      { error: 'Failed to fetch vehicles' },
      { status: 500 }
    );
  }
}