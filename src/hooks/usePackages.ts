import { useState, useEffect } from 'react';
import { TourPackage } from '@/types/package';
import { PackageService } from '@/lib/packageService';

interface UsePackagesOptions {
  featured?: boolean;
  category?: string;
  limit?: number;
}

interface UsePackagesReturn {
  packages: TourPackage[];
  loading: boolean;
  error: string | null;
  refetch: () => void;
}

export function usePackages(options: UsePackagesOptions = {}): UsePackagesReturn {
  const [packages, setPackages] = useState<TourPackage[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchPackages = async () => {
    try {
      setLoading(true);
      setError(null);

      let fetchedPackages: TourPackage[];

      if (options.featured) {
        const limitCount = options.limit || 3;
        fetchedPackages = await PackageService.getFeaturedPackages(limitCount);
      } else if (options.category && options.category !== 'all') {
        fetchedPackages = await PackageService.getPackagesByCategory(options.category);
      } else {
        fetchedPackages = await PackageService.getAllPackages();
      }

      setPackages(fetchedPackages);
    } catch (err) {
      console.error('Error fetching packages:', err);
      setError(err instanceof Error ? err.message : 'Failed to fetch packages');
      setPackages([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPackages();
  }, [options.featured, options.category, options.limit]);

  // Auto-retry on error after 5 seconds
  useEffect(() => {
    if (error && !loading) {
      const retryTimer = setTimeout(() => {
        console.log('Auto-retrying package fetch...');
        fetchPackages();
      }, 5000);

      return () => clearTimeout(retryTimer);
    }
  }, [error, loading]);

  return {
    packages,
    loading,
    error,
    refetch: fetchPackages
  };
}