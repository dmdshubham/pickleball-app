import { useState, useEffect } from 'react';
import { useLocation } from '../../hooks/useLocation';
import { getCombinedCourts } from '@apis/Services/courtsApiService';
import { validationDataLocations } from '../../models/combinedCourtsModel';

export const useFetchCombinedCourts = () => {
  const [courtsData, setCourtsData] = useState({ locations: [] });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(1);  // Track current page
  const [loadingMore, setLoadingMore] = useState(false);
  const { lat, long, county } = useLocation();

  const fetchCourtsData = async (page) => {
    if (lat && long && county) {
      setLoading(true);
      try {
        const params = { county, lat, long };
        const data = await getCombinedCourts(params, page);
        const validatedData = validationDataLocations(data);

        setCourtsData(prevData => ({
          locations: [...prevData.locations, ...validatedData.locations],  // Append new data
        }));
        setLoading(false);
      } catch (err) {
        setError(err);
        setLoading(false);
      }
    }
  };

  const loadMoreCourts = () => {
    if (!loadingMore) {
      setLoadingMore(true);
      setPage(prevPage => {
        const newPage = prevPage + 1;
        fetchCourtsData(newPage);
        return newPage;
      });
      setLoadingMore(false);
    }
  };

  useEffect(() => {
    fetchCourtsData(page);
  }, [lat, long, county, page]);

  return {
    courtsData,
    loading,
    loadMoreCourts,
    loadingMore,
    error,
  };
};
