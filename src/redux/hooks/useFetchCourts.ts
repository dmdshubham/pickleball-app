import { useState, useEffect, useCallback } from 'react';
import { useLocation } from '../../hooks/useLocation';
import { Court } from '../../types/common';
import { getCourtAPI } from '@apis/Services/courtsApiService';
import { SearchLocationFilter } from '@enums/ENUM';
import { CountInt } from '@constants/common';
import { useSelector } from 'react-redux';
import { RootState } from '@redux/store';

export const useFetchCourts = (initialRadius: number, latitude?: number, longitude?: number) => {
  const [courtsData, setCourtsData] = useState<Court[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const { userData } = useSelector(
  (state: RootState) => state?.reducer?.getUserDetails,
  );
 const{ willing_to_travel_miles=initialRadius}= userData || {};

  const [radius, setRadius] = useState(willing_to_travel_miles);

  const { lat: currentLat, long: currentLong, city } = useLocation();

  const fetchCourts = useCallback(async (radiusToUse: number) => {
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
          radius: radiusToUse,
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
  }, [latitude, longitude, currentLat, currentLong, city]);

  useEffect(() => {
    fetchCourts(radius);
  }, [radius, fetchCourts]);

  const refetch = (newRadius: number) => {
    setRadius(newRadius);
  };

  return {
    courtsData,
    loading,
    error,
    refetch,
  };
};
