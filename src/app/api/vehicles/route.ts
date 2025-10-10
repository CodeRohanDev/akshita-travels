import { NextResponse } from 'next/server';

export async function GET() {
  try {
    // Check if Firebase is properly configured
    if (!process.env.NEXT_PUBLIC_FIREBASE_API_KEY || !process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID) {
      console.warn('Firebase not configured, returning default vehicles');
      const defaultVehicles = [
        {
          id: 'sedan-1',
          type: 'sedan',
          capacity: '4-5 seats',
          description: 'Comfortable sedan for city travel',
          features: ['AC', 'Music System', 'GPS'],
          pricing: {
            hourlyRate: { day: 150, night: 200 },
            perKmRate: 12,
            timeKmPackages: [
              { hours: 4, kilometers: 40, dayRate: 600, nightRate: 800, extraKmRate: 15 },
              { hours: 8, kilometers: 80, dayRate: 1200, nightRate: 1600, extraKmRate: 15 }
            ],
            dailyRate: 2500
          },
          imageUrl: '/images/sedan.jpg'
        },
        {
          id: 'suv-1',
          type: 'suv',
          capacity: '6-7 seats',
          description: 'Spacious SUV for family trips',
          features: ['AC', 'Music System', 'GPS', 'Extra Space'],
          pricing: {
            hourlyRate: { day: 200, night: 250 },
            perKmRate: 15,
            timeKmPackages: [
              { hours: 4, kilometers: 40, dayRate: 800, nightRate: 1000, extraKmRate: 18 },
              { hours: 8, kilometers: 80, dayRate: 1600, nightRate: 2000, extraKmRate: 18 }
            ],
            dailyRate: 3500
          },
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
      orderBy('type')
    );
    const querySnapshot = await getDocs(q);
    
    const vehicles = querySnapshot.docs.map(doc => ({
      id: doc.id,
      type: doc.data().type,
      capacity: doc.data().capacity,
      description: doc.data().description,
      features: doc.data().features || [],
      pricing: doc.data().pricing,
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