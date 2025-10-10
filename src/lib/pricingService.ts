export interface VehiclePricing {
  hourlyRate: { day: number; night: number };
  perKmRate: number;
  dailyRate?: number;
  timeKmPackages: Array<{
    hours: number;
    kilometers: number;
    dayRate: number;
    nightRate: number;
    extraKmRate: number;
  }>;
  capacity: string;
  description: string;
}

export interface PricingBreakdown {
  hourlyCharge?: number;
  packageCharge?: number;
  distanceCharge: number;
  dailyCharge?: number;
  kmCharge?: number;
  extraKmCharge?: number;
  discount?: number;
  discountPercentage?: number;
  totalBeforeTax: number;
  tax: number;
  finalAmount: number;
  extraInfo?: {
    isPackage?: boolean;
    packageHours?: number;
    packageKm?: number;
    extraKmRate?: number;
    isNightTime?: boolean;
  };
}

export interface PricingResult {
  calculatedAmount: number;
  breakdown: PricingBreakdown;
  vehicleType: string;
  confidence: 'high' | 'medium' | 'low';
}

// Import Firebase functions
import { 
  collection, 
  query, 
  where, 
  getDocs,
  doc,
  getDoc
} from 'firebase/firestore';
import { db } from './firebase';

export class PricingService {
  private static vehiclePricing: Record<string, VehiclePricing> = {
    'sedan': {
      hourlyRate: { day: 150, night: 200 },
      perKmRate: 12,
      dailyRate: 2500,
      timeKmPackages: [
        { hours: 4, kilometers: 40, dayRate: 600, nightRate: 800, extraKmRate: 15 },
        { hours: 8, kilometers: 80, dayRate: 1200, nightRate: 1600, extraKmRate: 15 }
      ],
      capacity: '4-5 seats',
      description: 'Comfortable for long journeys'
    },
    'suv': {
      hourlyRate: { day: 200, night: 250 },
      perKmRate: 15,
      dailyRate: 3500,
      timeKmPackages: [
        { hours: 4, kilometers: 40, dayRate: 800, nightRate: 1000, extraKmRate: 18 },
        { hours: 8, kilometers: 80, dayRate: 1600, nightRate: 2000, extraKmRate: 18 }
      ],
      capacity: '6-7 seats',
      description: 'Premium comfort for groups'
    },
    'suv_premium': {
      hourlyRate: { day: 300, night: 400 },
      perKmRate: 20,
      dailyRate: 5000,
      timeKmPackages: [
        { hours: 4, kilometers: 40, dayRate: 1200, nightRate: 1600, extraKmRate: 25 },
        { hours: 8, kilometers: 80, dayRate: 2400, nightRate: 3200, extraKmRate: 25 }
      ],
      capacity: '6-7 seats',
      description: 'Premium luxury experience'
    },
    'tempo_traveller': {
      hourlyRate: { day: 400, night: 500 },
      perKmRate: 25,
      dailyRate: 7000,
      timeKmPackages: [
        { hours: 4, kilometers: 40, dayRate: 1600, nightRate: 2000, extraKmRate: 30 },
        { hours: 8, kilometers: 80, dayRate: 3200, nightRate: 4000, extraKmRate: 30 }
      ],
      capacity: '12-15 seats',
      description: 'Perfect for large groups'
    }
  };

  // Get vehicle pricing from database only (no fallback to hardcoded)
  static async getVehiclePricing(vehicleType: string): Promise<VehiclePricing | null> {
    try {
      // Try API first
      const response = await fetch('/api/vehicles');
      if (response.ok) {
        const data = await response.json();
        const vehicle = data.vehicles?.find((v: any) => v.type === vehicleType);
        if (vehicle) {
          return {
            hourlyRate: vehicle.pricing.hourlyRate,
            perKmRate: vehicle.pricing.perKmRate,
            dailyRate: vehicle.pricing.dailyRate,
            timeKmPackages: vehicle.pricing.timeKmPackages || [],
            capacity: vehicle.capacity,
            description: vehicle.description
          };
        }
      }
    } catch (error) {
      console.warn('Failed to fetch vehicle pricing from API:', error);
    }

    try {
      // Try direct database access
      const vehiclesRef = collection(db, 'vehicles');
      const q = query(
        vehiclesRef, 
        where('type', '==', vehicleType),
        where('isActive', '==', true)
      );
      const querySnapshot = await getDocs(q);
      
      if (!querySnapshot.empty) {
        const vehicleData = querySnapshot.docs[0].data();
        return {
          hourlyRate: vehicleData.pricing.hourlyRate,
          perKmRate: vehicleData.pricing.perKmRate,
          dailyRate: vehicleData.pricing.dailyRate,
          timeKmPackages: vehicleData.pricing.timeKmPackages || [],
          capacity: vehicleData.capacity,
          description: vehicleData.description
        };
      }
    } catch (error) {
      console.warn('Failed to fetch vehicle pricing from database:', error);
    }

    // Return null if vehicle not found in database
    return null;
  }

  // Synchronous version for backward compatibility
  static getVehiclePricingSync(vehicleType: string): VehiclePricing | null {
    return this.vehiclePricing[vehicleType] || null;
  }

  // Get all vehicle types from database only (no fallback to hardcoded)
  static async getAllVehicleTypes(): Promise<string[]> {
    try {
      // Try API first
      const response = await fetch('/api/vehicles');
      if (response.ok) {
        const data = await response.json();
        if (data.vehicles && data.vehicles.length > 0) {
          return data.vehicles.map((vehicle: any) => vehicle.type);
        }
      }
    } catch (error) {
      console.warn('Failed to fetch vehicles from API:', error);
    }

    try {
      // Try direct database access
      const vehiclesRef = collection(db, 'vehicles');
      const q = query(vehiclesRef, where('isActive', '==', true));
      const querySnapshot = await getDocs(q);
      
      if (!querySnapshot.empty) {
        return querySnapshot.docs.map(doc => doc.data().type);
      }
    } catch (error) {
      console.warn('Failed to fetch vehicles from database:', error);
    }

    // Return empty array if no vehicles found in database
    return [];
  }

  // Synchronous version for backward compatibility
  static getAllVehicleTypesSync(): string[] {
    return Object.keys(this.vehiclePricing);
  }

  static async calculateTripPricing(
    distance: number,
    vehicleType: string,
    perKmRate?: number,
    isRoundTrip: boolean = false
  ): Promise<PricingResult> {
    const vehiclePricing = await this.getVehiclePricing(vehicleType);
    if (!vehiclePricing) {
      throw new Error(`Vehicle type ${vehicleType} not found`);
    }

    const actualPerKmRate = perKmRate ?? vehiclePricing.perKmRate;

    // Calculate distance charges
    const tripDistance = isRoundTrip ? distance * 2 : distance;
    const distanceCharge = tripDistance * actualPerKmRate;

    // Final amount is just the distance charge (no tax, no discount)
    const finalAmount = distanceCharge;

    const breakdown: PricingBreakdown = {
      distanceCharge,
      totalBeforeTax: finalAmount,
      tax: 0,
      finalAmount
    };

    return {
      calculatedAmount: Math.round(finalAmount),
      breakdown,
      vehicleType,
      confidence: distance > 0 ? 'high' : 'medium'
    };
  }

  // Hourly rental with KM limit pricing
  static async calculateTimeKmPackagePricing(
    hours: number,
    kilometers: number,
    vehicleType: string,
    isNightTime: boolean = false
  ): Promise<PricingResult> {
    const vehiclePricing = await this.getVehiclePricing(vehicleType);
    if (!vehiclePricing) {
      throw new Error(`Vehicle type ${vehicleType} not found`);
    }

    // Find the best matching package
    let bestPackage = null;
    let packageCharge = 0;
    let extraKmCharge = 0;
    let extraKmRate = 0;

    for (const pkg of vehiclePricing.timeKmPackages) {
      if (hours <= pkg.hours && kilometers <= pkg.kilometers) {
        bestPackage = pkg;
        packageCharge = isNightTime ? pkg.nightRate : pkg.dayRate;
        extraKmRate = pkg.extraKmRate;
        break;
      }
    }

    // If no package fits, use hourly + per km rates
    if (!bestPackage) {
      const hourlyRate = isNightTime ? vehiclePricing.hourlyRate.night : vehiclePricing.hourlyRate.day;
      packageCharge = hours * hourlyRate;
      extraKmCharge = kilometers * vehiclePricing.perKmRate;
      extraKmRate = vehiclePricing.perKmRate;
    } else {
      // If package found but km exceeds limit, add extra km charges
      if (kilometers > bestPackage.kilometers) {
        extraKmCharge = (kilometers - bestPackage.kilometers) * bestPackage.extraKmRate;
      }
    }

    // Final amount is just the total charges (no tax, no discount)
    const finalAmount = packageCharge + extraKmCharge;

    const breakdown: PricingBreakdown = {
      packageCharge: bestPackage ? packageCharge : undefined,
      hourlyCharge: !bestPackage ? packageCharge : undefined,
      distanceCharge: !bestPackage ? extraKmCharge : 0,
      extraKmCharge: bestPackage && extraKmCharge > 0 ? extraKmCharge : undefined,
      totalBeforeTax: finalAmount,
      tax: 0,
      finalAmount,
      // Add extra info for display
      extraInfo: {
        isPackage: !!bestPackage,
        packageHours: bestPackage?.hours,
        packageKm: bestPackage?.kilometers,
        extraKmRate: extraKmRate,
        isNightTime: isNightTime
      }
    };

    return {
      calculatedAmount: Math.round(finalAmount),
      breakdown,
      vehicleType,
      confidence: 'high'
    };
  }

  static async calculateRentalPricing(
    days: number,
    vehicleType: string,
    dailyRate?: number,
    expectedKm: number = 0
  ): Promise<PricingResult> {
    const vehiclePricing = await this.getVehiclePricing(vehicleType);
    if (!vehiclePricing) {
      throw new Error(`Vehicle type ${vehicleType} not found`);
    }

    const actualDailyRate = dailyRate ?? vehiclePricing.dailyRate ?? vehiclePricing.perKmRate * 100;

    // Calculate daily charges
    const dailyCharge = actualDailyRate * days;

    // Calculate KM charges if expected KM is provided
    const kmCharge = expectedKm > 0 ? expectedKm * vehiclePricing.perKmRate : 0;

    // Final amount is just the total charges (no tax, no discount)
    const finalAmount = dailyCharge + kmCharge;

    const breakdown: PricingBreakdown = {
      dailyCharge,
      kmCharge: kmCharge > 0 ? kmCharge : undefined,
      distanceCharge: 0,
      totalBeforeTax: finalAmount,
      tax: 0,
      finalAmount
    };

    return {
      calculatedAmount: Math.round(finalAmount),
      breakdown,
      vehicleType,
      confidence: 'high'
    };
  }

  static formatCurrency(amount: number): string {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount);
  }

  static getVehicleIcon(vehicleType: string): string {
    switch (vehicleType) {
      case 'sedan':
        return '🚙';
      case 'suv':
        return '🚐';
      case 'suv_premium':
        return '🏎️';
      case 'tempo_traveller':
        return '🚌';
      default:
        return '🚗';
    }
  }

  static async getCapacityInfo(vehicleType: string): Promise<string> {
    const pricing = await this.getVehiclePricing(vehicleType);
    return pricing ? `${pricing.capacity} • ${pricing.description}` : 'Standard vehicle';
  }

  // Synchronous version for backward compatibility
  static getCapacityInfoSync(vehicleType: string): string {
    const pricing = this.getVehiclePricingSync(vehicleType);
    return pricing ? `${pricing.capacity} • ${pricing.description}` : 'Standard vehicle';
  }

  // Get tax settings from API
  static async getTaxSettings(): Promise<any> {
    try {
      // Try API first
      const response = await fetch('/api/tax-settings');
      if (response.ok) {
        const data = await response.json();
        if (data.success && data.taxSettings) {
          return data.taxSettings;
        }
      }
    } catch (error) {
      console.warn('Failed to fetch tax settings from API:', error);
    }

    try {
      // Fallback to direct database access
      const settingsRef = doc(db, 'settings', 'tax-configuration');
      const settingsSnap = await getDoc(settingsRef);

      if (settingsSnap.exists()) {
        return settingsSnap.data();
      }
    } catch (error) {
      console.warn('Failed to fetch tax settings from database:', error);
    }

    // Return default tax settings if all else fails
    return {
      serviceTaxRate: 5,
      gstRate: 18,
      taxType: 'service_tax',
      showTaxBreakdown: true,
      taxInclusiveDisplay: false,
      additionalCharges: []
    };
  }

  // Calculate tax based on settings
  static async calculateTaxFromSettings(amount: number): Promise<{
    taxAmount: number;
    breakdown: { name: string; rate: number; amount: number }[];
  }> {
    const taxSettings = await this.getTaxSettings();
    const breakdown: { name: string; rate: number; amount: number }[] = [];
    let totalTaxAmount = 0;

    switch (taxSettings.taxType) {
      case 'service_tax':
        const serviceTaxAmount = amount * (taxSettings.serviceTaxRate / 100);
        totalTaxAmount += serviceTaxAmount;
        breakdown.push({
          name: 'Service Tax',
          rate: taxSettings.serviceTaxRate,
          amount: serviceTaxAmount
        });
        break;

      case 'gst':
        const gstAmount = amount * (taxSettings.gstRate / 100);
        totalTaxAmount += gstAmount;
        breakdown.push({
          name: 'GST',
          rate: taxSettings.gstRate,
          amount: gstAmount
        });
        break;

      case 'both':
        const serviceAmount = amount * (taxSettings.serviceTaxRate / 100);
        const gstAmountBoth = amount * (taxSettings.gstRate / 100);
        totalTaxAmount += serviceAmount + gstAmountBoth;
        breakdown.push(
          {
            name: 'Service Tax',
            rate: taxSettings.serviceTaxRate,
            amount: serviceAmount
          },
          {
            name: 'GST',
            rate: taxSettings.gstRate,
            amount: gstAmountBoth
          }
        );
        break;

      case 'none':
      default:
        // No tax
        break;
    }

    // Add additional charges
    if (taxSettings.additionalCharges) {
      taxSettings.additionalCharges.forEach((charge: any) => {
        if (charge.isActive) {
          const chargeAmount = charge.type === 'percentage' 
            ? amount * (charge.amount / 100)
            : charge.amount;
          totalTaxAmount += chargeAmount;
          breakdown.push({
            name: charge.name,
            rate: charge.type === 'percentage' ? charge.amount : 0,
            amount: chargeAmount
          });
        }
      });
    }

    return {
      taxAmount: Math.round(totalTaxAmount * 100) / 100, // Round to 2 decimal places
      breakdown
    };
  }
}