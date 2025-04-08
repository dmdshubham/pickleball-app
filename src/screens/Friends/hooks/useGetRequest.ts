import { useEffect, useState } from 'react';
import { sentryCaptureException } from '@analytics/sentryAnalytics';
import { CountInt } from '@constants/common';
import { getPendingRequestApi } from '@apis/Services/userProfileService';

export const useGetRequest = () => {
  const [requestList, setrequestList] = useState(null);
  const [requestLoading, setrequestLoading] = useState<boolean>(true);
  const [requestLoadMore, setrequestLoadMore] = useState<boolean>(false);
  const [page, setPage] = useState<number>(CountInt.count1);
  const [limit, setLimit] = useState<number>(CountInt.count10);
  const [requestHasMoreData, setrequestHasMoreData] = useState<boolean>(false);

  const fetchrequest = async (currentPage: number, limit: number) => {
    try {
      const params = { page: currentPage, limit: limit };
      const response = await getPendingRequestApi(params);
      const isFirstPage = currentPage === CountInt.count1;
      if (response?.data) {
        setrequestList(prevData => ({
          ...response,
          data: isFirstPage
            ? response?.data
            : [...(prevData?.data || []), ...response?.data],
        }));
        setrequestHasMoreData(currentPage < response?.total_pages);
      } else {
        setrequestList(null);
      }
    } catch (error) {
      sentryCaptureException(error, 'Error fetching request invitation data');
      setrequestHasMoreData(false);
    } finally {
      setrequestLoading(false);
      setrequestLoadMore(false);
    }
  };

  const loadMorerequestList = () => {
    if (!requestLoadMore && requestHasMoreData) {
      setrequestLoadMore(true);
      setPage(prevPage => prevPage + CountInt.count1);
    }
  };

  useEffect(() => {
    if (page > CountInt.count1) {
      fetchrequest(page, limit);
    }
  }, [page]);

  return {
    requestList,
    requestLoading,
    loadMorerequestList,
    requestLoadMore,
    requestHasMoreData,
    fetchrequest,
  };
};
