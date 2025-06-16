import { useState, useEffect, useCallback } from 'react';
import { Court } from '../../types/common';
import {
  getCourtAPI,
  getOwnedCourtCount,
} from '@apis/Services/courtsApiService';
import { SearchLocationFilter, SliderValues } from '@enums/ENUM';
import { CountInt } from '@constants/common';
import { useGetUserDetails } from '@screens/PersonalInfo/hooks/useGetUserDetails';
import { getCurrentPosition, getGeocodeFromLatLng } from '@utils/commonUtils';
import useLocationPermission from '@hooks/useLocationPermission';

interface CourtsDataTypeProps {
  Data: Court[];
  Total: number;
}

export const useFetchCourts = (
  initialRadius: number,
  latitude?: number,
  longitude?: number,
  favCourtIds?: number[],
  isUser?: boolean,
) => {
  const [courtsData, setCourtsData] = useState<CourtsDataTypeProps>({
    Data: [],
    Total: CountInt.count0,
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [isCourtCountChecking, setIsCourtCountChecking] = useState(false);

  const { userData } = useGetUserDetails();

  const [radius, setRadius] = useState(
    () => initialRadius ?? SliderValues.DEFAULT,
  );
  const [currentLat, setCurrentLat] = useState<number | null>(null);
  const [currentLong, setCurrentLong] = useState<number | null>(null);
  const [city, setCity] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(CountInt.count1);
  const [isApiCalling, setIsApiCalling] = useState<boolean>(true);
  const hasPermission = useLocationPermission();

  const fetchLocationDetails = useCallback(async () => {
    try {
      setLoading(true);
      const location = await getCurrentPosition();
      setCurrentLat(location.latitude);
      setCurrentLong(location.longitude);
      const geocodeData = await getGeocodeFromLatLng(
        location.latitude,
        location.longitude,
      );
      setCity(geocodeData.city);
    } catch (err) {
      setError(err);
    } finally {
      setLoading(false);
    }
  }, []);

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
            fav: favCourtIds,
          };

          const courtsData = await getCourtAPI(params);
          setCourtsData(courtsData);
        } catch (err) {
          setError(err);
        } finally {
          setLoading(false);
          setIsApiCalling(false);
        }
      }
    },
    [latitude, longitude, currentLat, currentLong, city, currentPage],
  );

  useEffect(() => {
    if (hasPermission) {
      fetchLocationDetails();
    }
  }, [hasPermission]);

  useEffect(() => {
    if (currentLat && currentLong) {
      fetchCourts(radius);
    }
  }, [radius, currentLat, currentLong, fetchCourts]);

  useEffect(() => {
    const updatedRadius = initialRadius;
    if (updatedRadius !== radius) {
      setRadius(updatedRadius);
    }
  }, [initialRadius, radius]);

  const refetch = (newRadius: number) => {
    setRadius(newRadius);
  };

  const loadMoreData = (newPage: number) => {
    setCurrentPage(newPage);
  };

  const checkAlreadyCreatedCourt = useCallback(async () => {
    try {
      setIsCourtCountChecking(true);
      const count = await getOwnedCourtCount();
      return count;
    } catch (err) {
      setError(err);
      return {
        owned_courts_count: 0,
      };
    } finally {
      setIsCourtCountChecking(false);
    }
  }, []);

  return {
    courtsData,
    loading,
    error,
    refetch,
    loadMoreData,
    isApiCalling,
    fetchCourts,
    isCourtCountChecking,
    checkAlreadyCreatedCourt,
  };
};
