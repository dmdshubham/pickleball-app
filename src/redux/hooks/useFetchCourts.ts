import { useState, useEffect } from 'react';
import { useLocation } from '../../hooks/useLocation';
import { Court } from '../../types/common';
import { getCourtAPI } from '@apis/Services/courtsApiService';
import { SearchLocationFilter } from '@enums/ENUM';
import { CountInt } from '@constants/common';

export const useFetchCourts = (radius: number, latitude?: number, longitude?: number) => {
  const [courtsData, setCourtsData] = useState<Court[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const { lat: currentLat, long: currentLong, city } = useLocation();

  useEffect(() => {
    const fetchCourts = async () => {
      const latToUse = latitude || currentLat;
      const longToUse = longitude || currentLong;

      if (latToUse && longToUse && city) {
        setLoading(true);
        try {
          const params = {
            county: city,
            lat: latToUse,
            long: longToUse,
            filter_by: SearchLocationFilter.CITY,
            radius:radius,
            page:CountInt.count1
          };
          const courtsdata = await getCourtAPI(params);
          setCourtsData(courtsdata);
        } catch (err) {
          setError(err);
        } finally {
          setLoading(false);
        }
      }
    };

    fetchCourts();
  }, [latitude, longitude, radius, currentLat, currentLong, city]);

  return {
    courtsData,
    loading,
    error,
  };
};
