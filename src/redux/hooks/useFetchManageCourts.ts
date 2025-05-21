import { sentryCaptureException } from '@analytics/sentryAnalytics';
import { getMyCourt } from '@apis/Services/courtsApiService';
import { CountInt, Length } from '@constants/common';
import { useEffect, useState } from 'react';

export const useFetchManageCourts = () => {
  const [courtsData, setCourtsData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [page, setPage] = useState(1);
  const [hasMoreData, setHasMoreData] = useState(false);

  const fetchCourtsData = async (currentPage: number) => {
    try {
      if (currentPage === CountInt.count1) setLoading(true);
      const data = await getMyCourt(currentPage);
      if (data.Data.length === Length.length0) {
        setHasMoreData(false); // No more data to load
      } else {
        setHasMoreData(true);
        setCourtsData(prevData => (currentPage === CountInt.count1 ? data.Data : [...prevData, ...data.Data] ));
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
      setPage(prevPage => prevPage + CountInt.count1);
    }
  };

  useEffect(() => {
    fetchCourtsData(page);
  }, [ page]);

  return {
    courtsData,
    loading,
    loadMoreCourts,
    loadingMore,
    hasMoreData,
  };
};
