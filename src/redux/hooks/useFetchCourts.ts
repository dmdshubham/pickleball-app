import { useState, useEffect, useCallback } from 'react';
import { useLocation } from '../../hooks/useLocation';
import { Court } from '../../types/common';
import { getCourtAPI } from '@apis/Services/courtsApiService';
import { SearchLocationFilter } from '@enums/ENUM';
import { CountInt } from '@constants/common';
import { useGetUserDetails } from '@screens/PersonalInfo/hooks/useGetUserDetails';

interface CourtsDataTypeProps {
  Data: Court[];
  Total:number
}

export const useFetchCourts = (initialRadius: number, latitude?: number, longitude?: number) => {
  const [courtsData, setCourtsData] = useState<CourtsDataTypeProps>({
    Data:[],
    Total:CountInt.count0
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const { userData } = useGetUserDetails();
  const { willing_to_travel_miles } = userData || {};

  const [radius, setRadius] = useState(() => willing_to_travel_miles ?? initialRadius); // Initialize radius

  const { lat: currentLat, long: currentLong, city } = useLocation();

  const [currentPage, setCurrentPage] = useState(CountInt.count1);

  const fetchCourts = useCallback(
    async (radiusToUse: number) => {

      const latToUse = latitude || currentLat;
      const longToUse = longitude || currentLong;

      if (latToUse && longToUse) {
        setLoading(true);
        try {
          const params = {
            county: city,
            lat: latToUse,
            long: longToUse,
            filter_by: SearchLocationFilter.CITY,
            radius: radiusToUse,
            page: currentPage,
          };
          const courtsData = await getCourtAPI(params);
          setCourtsData(courtsData);
        } catch (err) {
          setError(err);
        } finally {
          setLoading(false);
        }
      }
    },
    [latitude, longitude, currentLat, currentLong, city, currentPage]
  );

  // Update radius when initialRadius or willing_to_travel_miles changes
  useEffect(() => {
    const updatedRadius = willing_to_travel_miles ?? initialRadius;
    if (updatedRadius !== radius) {
      setRadius(updatedRadius);
    }
  }, [initialRadius, willing_to_travel_miles, radius]);

  useEffect(() => {
    fetchCourts(radius);
  }, [radius, fetchCourts]);

  const refetch = (newRadius: number) => {
    setRadius(newRadius);
  };

  const loadMoreData = (newPage: number) => {
    setCurrentPage(newPage);
  };

  return {
    courtsData,
    loading,
    error,
    refetch,
    loadMoreData,
  };
};
