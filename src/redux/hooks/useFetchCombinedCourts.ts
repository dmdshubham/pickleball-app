import { useState, useEffect } from 'react';
import { useLocation } from '../../hooks/useLocation';
import { getCombinedCourts } from '@apis/Services/courtsApiService';
import { validationDataLocations } from '../../models/combinedCourtsModel';

export const useFetchCombinedCourts = () => {
  const [courtsData, setCourtsData] = useState({ locations: [] });
  const [loading, setLoading] = useState(false);
  const [loadingMore, setLoadingMore] = useState(false);
  const [page, setPage] = useState(0);
  const { lat, long, county } = useLocation();

  const fetchCourtsData = async (page) => {
    if (lat && long && county) {
      if (page === 0) setLoading(true);
      else setLoadingMore(true);

      try {
        const params = { county, lat, long };
        const data = await getCombinedCourts(params, page);
        const validatedData = validationDataLocations(data);

        setCourtsData(prevData => ({
          locations: [...prevData.locations, ...validatedData.locations],
        }));
      } catch (err) {
        console.error('Error fetching courts data:', err);
        setLoadingMore(false);
      } finally {
        setLoading(false);
        setLoadingMore(false);
      }
    }
  };

  const loadMoreCourts = () => {
    if (!loadingMore) {
      setPage(prevPage => prevPage + 1);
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
  };
};

