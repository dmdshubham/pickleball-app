import { useState, useEffect } from 'react';
import { useLocation } from '../../hooks/useLocation';
import { getCombinedCourts } from '@apis/Services/courtsApiService';
import { validationDataLocations } from '../../models/combinedCourtsModel';
import { sentryCaptureException } from '@analytics/sentryAnalytics';
import { CountInt, MapRadius } from '@constants/common';
import { useGetUserDetails } from '@screens/PersonalInfo/hooks/useGetUserDetails';

export const useFetchCombinedCourts = () => {
  const [courtsData, setCourtsData] = useState({ locations: [] });
  const [loading, setLoading] = useState<boolean>(false);
  const [loadingMore, setLoadingMore] = useState<boolean>(false);
  const [page, setPage] = useState<number>(1);
  const [hasMoreData, setHasMoreData] = useState<boolean>(false);
  const { lat, long, county, loading: locationLoading } = useLocation();

  const { userData } = useGetUserDetails();
  const willing_to_travel_miles =
    userData?.willing_to_travel_miles ?? MapRadius;

  const fetchCourtsData = async (currentPage: number) => {
    if (!lat || !long || !county) {
      setLoading(false);
      setHasMoreData(false);
      return;
    }

    try {
      if (currentPage === CountInt.count1) {
        setLoading(true);
      }
      const params = { county, lat, long, willing_to_travel_miles };
      const data = await getCombinedCourts(params, currentPage);
      const validatedData = validationDataLocations(data);

      if (validatedData.locations.length === 0) {
        setHasMoreData(false); // No more data to load
      } else {
        setHasMoreData(true);
        setCourtsData(prevData => ({
          locations:
            currentPage === CountInt.count1
              ? validatedData.locations
              : [...prevData.locations, ...validatedData.locations],
        }));
      }
    } catch (error) {
      sentryCaptureException(error, 'Error fetching courts data');
      setHasMoreData(false);
    } finally {
      setLoading(false);
      setLoadingMore(false);
    }
  };

  const loadMoreCourts = () => {
    if (!loadingMore && hasMoreData) {
      setLoadingMore(true);
      setPage(prevPage => prevPage + 1);
    }
  };

  useEffect(() => {
    if (!locationLoading || page > CountInt.count1) {
      fetchCourtsData(page);
    }
  }, [lat, long, county, page, locationLoading]);

  useEffect(() => {
    setLoading(locationLoading);
  }, [locationLoading]);

  return {
    courtsData,
    loading,
    loadMoreCourts,
    loadingMore,
    hasMoreData,
  };
};
