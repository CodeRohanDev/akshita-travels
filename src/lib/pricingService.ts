export interface VehiclePricing {
  baseFare: number;
  perKmRate: number;
  dailyRate?: number;
  capacity: string;
  description: string;
}

export interface PricingBreakdown {
  baseFare: number;
  distanceCharge: number;
  dailyCharge?: number;
  kmCharge?: number;
  discount?: number;
  discountPercentage?: number;
  totalBeforeTax: number;
  tax: number;
  finalAmount: number;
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
    'Hatchback': {
      baseFare: 200,
      perKmRate: 8,
      dailyRate: 1800,
      capacity: '4 seats',
      description: 'Economy option for city trips'
    },
    'Sedan': {
      baseFare: 300,
      perKmRate: 10,
      dailyRate: 2500,
      capacity: '4-5 seats',
      description: 'Comfortable for long journeys'
    },
    'SUV': {
      baseFare: 500,
      perKmRate: 15,
      dailyRate: 4000,
      capacity: '6-7 seats',
      description: 'Premium comfort for groups'
    },
    'Tempo Traveller': {
      baseFare: 800,
      perKmRate: 20,
      dailyRate: 6000,
      capacity: '12-15 seats',
      description: 'Perfect for large groups'
    },
    'Luxury Sedan': {
      baseFare: 800,
      perKmRate: 25,
      dailyRate: 8000,
      capacity: '4-5 seats',
      description: 'Premium luxury experience'
    },
    'Bus': {
      baseFare: 1200,
      perKmRate: 30,
      dailyRate: 10000,
      capacity: '25-35 seats',
      description: 'Large group transportation'
    }
  };

  // Get vehicle pricing from database only (no fallback to hardcoded)
  static async getVehiclePricing(vehicleType: string): Promise<VehiclePricing | null> {
    try {
      // Try API first
      const response = await fetch('/api/vehicles');
      if (response.ok) {
        const data = await response.json();
        const vehicle = data.vehicles?.find((v: any) => v.name === vehicleType);
        if (vehicle) {
          return {
            baseFare: vehicle.baseFare,
            perKmRate: vehicle.perKmRate,
            dailyRate: vehicle.dailyRate,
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
        where('name', '==', vehicleType),
        where('isActive', '==', true)
      );
      const querySnapshot = await getDocs(q);
      
      if (!querySnapshot.empty) {
        const vehicleData = querySnapshot.docs[0].data();
        return {
          baseFare: vehicleData.baseFare,
          perKmRate: vehicleData.perKmRate,
          dailyRate: vehicleData.dailyRate,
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
          return data.vehicles.map((vehicle: any) => vehicle.name);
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
        return querySnapshot.docs.map(doc => doc.data().name);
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
    baseFare?: number,
    perKmRate?: number,
    baseFareApplicable: boolean = true,
    isRoundTrip: boolean = false
  ): Promise<PricingResult> {
    const vehiclePricing = await this.getVehiclePricing(vehicleType);
    if (!vehiclePricing) {
      throw new Error(`Vehicle type ${vehicleType} not found`);
    }

    const actualBaseFare = baseFare ?? vehiclePricing.baseFare;
    const actualPerKmRate = perKmRate ?? vehiclePricing.perKmRate;

    // Calculate distance charges
    const tripDistance = isRoundTrip ? distance * 2 : distance;
    const distanceCharge = tripDistance * actualPerKmRate;

    // Apply base fare if applicable
    const baseAmount = baseFareApplicable ? actualBaseFare : 0;

    // Calculate subtotal
    let subtotal = baseAmount + distanceCharge;

    // Apply discounts
    let discount = 0;
    let discountPercentage = 0;

    // Long distance discount (300km+)
    if (tripDistance >= 300) {
      discountPercentage = 10;
      discount = subtotal * 0.1;
    }

    // Round trip discount (additional 5% if not already discounted)
    if (isRoundTrip && discountPercentage === 0) {
      discountPercentage = 5;
      discount = subtotal * 0.05;
    }

    const totalBeforeTax = subtotal - discount;
    
    // Get tax settings and calculate tax
    const taxCalculation = await this.calculateTaxFromSettings(totalBeforeTax);
    const finalAmount = totalBeforeTax + taxCalculation.taxAmount;

    const breakdown: PricingBreakdown = {
      baseFare: baseAmount,
      distanceCharge,
      discount: discount > 0 ? discount : undefined,
      discountPercentage: discountPercentage > 0 ? discountPercentage : undefined,
      totalBeforeTax,
      tax: taxCalculation.taxAmount,
      finalAmount
    };

    return {
      calculatedAmount: Math.round(finalAmount),
      breakdown,
      vehicleType,
      confidence: distance > 0 ? 'high' : 'medium'
    };
  }

  static async calculateRentalPricing(
    days: number,
    vehicleType: string,
    dailyRate?: number,
    baseFare?: number,
    perKmRate?: number,
    baseFareApplicable: boolean = true,
    expectedKm: number = 0
  ): Promise<PricingResult> {
    const vehiclePricing = await this.getVehiclePricing(vehicleType);
    if (!vehiclePricing) {
      throw new Error(`Vehicle type ${vehicleType} not found`);
    }

    const actualDailyRate = dailyRate ?? vehiclePricing.dailyRate ?? vehiclePricing.perKmRate * 100;
    const actualBaseFare = baseFare ?? vehiclePricing.baseFare;
    const actualPerKmRate = perKmRate ?? vehiclePricing.perKmRate;

    // Calculate daily charges
    const dailyCharge = actualDailyRate * days;

    // Apply base fare if applicable
    const baseAmount = baseFareApplicable ? actualBaseFare : 0;

    // Calculate KM charges if expected KM is provided
    const kmCharge = expectedKm > 0 ? expectedKm * actualPerKmRate : 0;

    // Calculate subtotal
    let subtotal = baseAmount + dailyCharge + kmCharge;

    // Apply discounts for longer rentals
    let discount = 0;
    let discountPercentage = 0;

    if (days >= 7) {
      discountPercentage = 15; // 15% discount for weekly rentals
      discount = subtotal * 0.15;
    } else if (days >= 3) {
      discountPercentage = 8; // 8% discount for 3+ day rentals
      discount = subtotal * 0.08;
    }

    const totalBeforeTax = subtotal - discount;
    
    // Get tax settings and calculate tax
    const taxCalculation = await this.calculateTaxFromSettings(totalBeforeTax);
    const finalAmount = totalBeforeTax + taxCalculation.taxAmount;

    const breakdown: PricingBreakdown = {
      baseFare: baseAmount,
      dailyCharge,
      kmCharge: kmCharge > 0 ? kmCharge : undefined,
      distanceCharge: 0,
      discount: discount > 0 ? discount : undefined,
      discountPercentage: discountPercentage > 0 ? discountPercentage : undefined,
      totalBeforeTax,
      tax: taxCalculation.taxAmount,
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
      case 'Hatchback':
        return '🚗';
      case 'Sedan':
        return '🚙';
      case 'SUV':
        return '🚐';
      case 'Tempo Traveller':
        return '🚌';
      case 'Luxury Sedan':
        return '🏎️';
      case 'Bus':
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