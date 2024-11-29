import { useState, useEffect } from 'react';
import { getData } from '@apis/Config/commonRequests';
import { useLocation } from '../../hooks/useLocation';
import { Court } from '../../types/common';
import { getCourtAPI } from '@apis/Services/courtsApiService';
import { SearchLocationFilter } from '@enums/ENUM';

export const useFetchCourts = (radius: number, latitude?: number, longitude?: number) => {
  const [courtsData, setCourtsData] = useState<Court[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const { lat: currentLat, long: currentLong, county } = useLocation();

  useEffect(() => {
    const fetchCourts = async () => {
      const latToUse = latitude || currentLat;
      const longToUse = longitude || currentLong;

      if (latToUse && longToUse && county) {
        setLoading(true);
        try {
          const params = {
            county,
            lat: latToUse,
            long: longToUse,
            filter_by: SearchLocationFilter.CITY,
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
  }, [latitude, longitude, radius, currentLat, currentLong, county]);

  return {
    courtsData,
    loading,
    error,
  };
};
