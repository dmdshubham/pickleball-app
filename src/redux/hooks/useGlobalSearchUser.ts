import { useEffect, useState } from 'react';
import { getSearchUserList } from '@apis/Services/userProfileService';
import { API_ERROR_RESPONSE } from '@constants/apiResponse';
import { sentryCaptureException } from '@analytics/sentryAnalytics';
import { sentryEvents } from '@analytics/sentryEvents';

const PAGE_LIMIT: number = 15;
const useGlobalSearchUser = () => {
  const [searchData, setSearchData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [loadingMore, setLoadingMore] = useState(false);
  const [page, setPage] = useState(1);
  const [hasMoreData, setHasMoreData] = useState(false);
  const [currentSearchText, setCurrentSearchText] = useState('');
  const [filterParams, setFilterParams] = useState('');

  const fetchUserData = async (
    searchText: string,
    currentPage: number,
    filterParams: string,
    limit: number = PAGE_LIMIT,
  ) => {
    try {
      const response = await getSearchUserList(
        searchText,
        currentPage,
        filterParams,
        limit,
      );
      const isFirstPage = currentPage === 1;

      setSearchData(prevData => ({
        ...response,
        data: isFirstPage
          ? response.data
          : [...(prevData?.data || []), ...response.data],
      }));

      setHasMoreData(response?.data?.length < limit ? false : true);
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
    const delayDebounce = setTimeout(() => {
      setLoading(true);
      setPage(1);
      fetchUserData(currentSearchText, 1, filterParams);
    }, 700);
    return () => clearTimeout(delayDebounce);
  }, [currentSearchText]);

  useEffect(() => {
    if (filterParams) {
      setLoading(true);
    }
    fetchUserData(currentSearchText, 1, filterParams);
  }, [filterParams]);

  useEffect(() => {
    if (page > 1) {
      fetchUserData(currentSearchText, page, filterParams);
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
    setFilterParams,
  };
};

export default useGlobalSearchUser;
