import { sentryCaptureException } from '@analytics/sentryAnalytics';
import { sentryEvents } from '@analytics/sentryEvents';
import {
  getPickleBallSearchPlayerList,
  SearchPlayerParams
} from '@apis/Services/userProfileService';
import { API_ERROR_RESPONSE } from '@constants/apiResponse';
import { CountInt, Length } from '@constants/common';
import { PAGINATION_LIMIT } from '@enums/ENUM';
import { pickleballUserDataProps } from '@screens/UserProfile/types';
import { useState, useRef, useEffect } from 'react';

const usePickleballSearchPlayer = () => {
  const [pickleballPlayerData, setPickleballPlayerData] = useState<pickleballUserDataProps>();
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [hasMoreData, setHasMoreData] = useState<boolean>(false);
  const [loadingMore, setLoadingMore] = useState<boolean>(false);
  const [page, setPage] = useState<number>(CountInt.count1);
  
  // Refs to handle request cancellation and query tracking
  const abortControllerRef = useRef<AbortController | null>(null);
  const currentQueryRef = useRef<string>('');

  const getPickleballPlayerList = async (
    currentPage: number,
    searchQuery?: string,
    params?:SearchPlayerParams,
    limit=PAGINATION_LIMIT.PAGINATION_LIMIT_25 
  ) => {
    try {
      const isFirstPage = currentPage === CountInt.count1;
      
      // Cancel previous request if it exists
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }
      
      // Create new AbortController for this request
      const abortController = new AbortController();
      abortControllerRef.current = abortController;
      
      // Update current query reference
      const queryKey = `${searchQuery || ''}_${currentPage}_${JSON.stringify(params)}`;
      currentQueryRef.current = queryKey;
      
      if (isFirstPage) { setLoading(true); }
      
      const response = await getPickleBallSearchPlayerList(
        searchQuery,
        currentPage,
        params,
        limit,
        abortController
      );
      
      // Check if this response is still relevant (query hasn't changed)
      if (currentQueryRef.current !== queryKey) {
        // Query has changed, ignore this response
        return null;
      }
      
      setPickleballPlayerData(prevData => {
        if (isFirstPage) {
          return response?.results?.users;
        }
        const currentData = Array.isArray(prevData) ? prevData : [];
        const newUsers = response?.results?.users || [];
        return [...currentData, ...newUsers];
      });
      
      if (response?.results?.users.length === Length.length0 || response?.results?.users.length < limit) {
        setHasMoreData(false);
      }
      else{
        setHasMoreData(true);
      }

    } catch (err: unknown) {
      // Don't show error if request was aborted (cancelled)
      const error = err as { name?: string; code?: string };
      if (error?.name === 'AbortError' || error?.code === 'ERR_CANCELED') {
        return null;
      }
      setError(API_ERROR_RESPONSE.SOMETHING_WENT_WRONG);
      sentryCaptureException(err, sentryEvents.GET_USER_PROFILE);
    } finally {
      setLoading(false);
      setLoadingMore(false);
    }
    return null;
  };

  const loadMoreUser = () => {
    if (hasMoreData && !loadingMore) {
      setLoadingMore(true);
      setPage(prevPage => prevPage + CountInt.count1);
    }
  };

  // Cleanup function to cancel pending requests on unmount
  useEffect(() => {
    return () => {
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }
    };
  }, []);

  return {
    pickleballPlayerData,
    loading,
    error,
    getPickleballPlayerList,
    hasMoreData,
    loadingMore,
    loadMoreUser,
    page,
    setPage
  };
};
export default usePickleballSearchPlayer;

