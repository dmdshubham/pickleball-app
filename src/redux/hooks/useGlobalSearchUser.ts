import { useEffect, useState } from 'react';
import { getSearchUserList } from '@apis/Services/userProfileService';
import { API_ERROR_RESPONSE } from '@constants/apiResponse';
import { sentryCaptureException } from '@analytics/sentryAnalytics';
import { sentryEvents } from '@analytics/sentryEvents';

const useGlobalSearchUser = () => {
  const [searchData, setSearchData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [loadingMore, setLoadingMore] = useState(false);
  const [page, setPage] = useState(1);
  const [hasMoreData, setHasMoreData] = useState(false);
  const [currentSearchText, setCurrentSearchText] = useState('');

  const fetchUserData = async (searchText: string, currentPage: number) => {
    try {
      const response = await getSearchUserList(searchText, currentPage);
      const isFirstPage = currentPage === 1;

      setSearchData(prevData => ({
        ...response,
        data: isFirstPage
          ? response.data
          : [...(prevData?.data || []), ...response.data],
      }));

      setHasMoreData(currentPage < response.total_pages);
    } catch (err) {
      setError(API_ERROR_RESPONSE.SOMETHING_WENT_WRONG);
      sentryCaptureException(err, sentryEvents.FOLLOW_USER);
    } finally {
      setLoading(false);
      setLoadingMore(false);
    }
  };

  const loadMoreUser = () => {
    if (hasMoreData && !loadingMore) {
      setLoadingMore(true);
      setPage(prevPage => prevPage + 1);
    }
  };
  useEffect(() => {
    setLoading(true);
    setPage(1);
    fetchUserData('', 1);
  }, []);

  useEffect(() => {
    const delayDebounce = setTimeout(() => {
      if (currentSearchText != '') {
        setLoading(true);
        setPage(1);
        fetchUserData(currentSearchText, 1);
      } else {
        setSearchData(null);
      }
    }, 700);
    return () => clearTimeout(delayDebounce);
  }, [currentSearchText]);

  useEffect(() => {
    if (page > 1) {
      fetchUserData(currentSearchText, page);
    }
  }, [page]);

  return {
    searchData,
    loading,
    error,
    loadMoreUser,
    loadingMore,
    hasMoreData,
    setCurrentSearchText,
    fetchUserData,
  };
};

export default useGlobalSearchUser;
