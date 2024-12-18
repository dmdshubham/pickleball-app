import { useState, useEffect } from 'react';
import { useLocation } from '../../hooks/useLocation';
import { getCombinedCourts } from '@apis/Services/courtsApiService';
import { validationDataLocations } from '../../models/combinedCourtsModel';
import { sentryCaptureException } from '@analytics/sentryAnalytics';
import { useSelector } from 'react-redux';
import { RootState } from '@redux/store';
import { MapRadius } from '@constants/common';

export const useFetchCombinedCourts = () => {
  const [courtsData, setCourtsData] = useState({ locations: [] });
  const [loading, setLoading] = useState(false);
  const [loadingMore, setLoadingMore] = useState(false);
  const [page, setPage] = useState(1);
  const [hasMoreData, setHasMoreData] = useState(false);
  const { lat, long, county } = useLocation();

   const { userData } = useSelector(
    (state: RootState) => state?.reducer?.getUserDetails,
  );
  const { willing_to_travel_miles = MapRadius } = userData || {};


  const fetchCourtsData = async (currentPage) => {
    if (!lat || !long || !county) return;

    if (currentPage === 1) {
      setLoading(true);
    } else {
      setLoadingMore(true);
    }

    try {
      const params = { county, lat, long, willing_to_travel_miles };
      const data = await getCombinedCourts(params, currentPage);
      const validatedData = validationDataLocations(data);

      if (validatedData.locations.length === 0) {
        setHasMoreData(false); // No more data to load
      } else {
        setHasMoreData(true);
        setCourtsData((prevData) => ({
          locations: currentPage === 1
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
      setPage((prevPage) => prevPage + 1);
    }
  };

  useEffect(() => {
    fetchCourtsData(page);
    setTimeout(() => {
      setLoading(false);
    }, 5000);
  }, [lat, long, county, page]);

  return {
    courtsData,
    loading,
    loadMoreCourts,
    loadingMore,
    hasMoreData,
  };
};
