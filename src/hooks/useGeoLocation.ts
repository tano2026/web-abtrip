import { useState, useEffect } from 'react';
import { getUserLocation } from '../utils/geo';

interface GeoLocation {
  city: string;
  country: string;
  countryCode: string;
  region: string;
  latitude: number;
  longitude: number;
  ip: string;
}

export function useGeoLocation() {
  const [location, setLocation] = useState<GeoLocation | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function detectLocation() {
      try {
        const data = await getUserLocation();
        if (data) {
          setLocation(data);
        } else {
          setError("Could not detect location");
        }
      } catch (err) {
        setError("Error during GEO detection");
      } finally {
        setLoading(false);
      }
    }

    detectLocation();
  }, []);

  return { location, loading, error };
}
