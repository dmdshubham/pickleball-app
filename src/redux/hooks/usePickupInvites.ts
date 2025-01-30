import { useEffect, useState } from 'react';
import { sentryCaptureException } from '@analytics/sentryAnalytics';
import { pickupGameInvitesApi } from '@apis/Services/gameInviteApiService';
import { CountInt, Length } from '@constants/common';
import { PickupInvitesResponse, UsePickupInvites } from '@screens/HomeFeed/NewsList/Types/types';

export const usePickupInvites = (): UsePickupInvites => {
  const [invitedList, setInvitedList] = useState<PickupInvitesResponse | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [loadingMore, setLoadingMore] = useState<boolean>(false);
  const [page, setPage] = useState<number>(CountInt.count1);
  const [limit, setLimit] = useState<number>(CountInt.count10);
  const [hasMoreData, setHasMoreData] = useState<boolean>(false);

  const fetchPickupInvitations = async (currentPage: number, limit: number) => {
    try {
      currentPage === CountInt.count1 ? setLoading(true) : setLoadingMore(true);

      const params = { page, limit };
      const data = await pickupGameInvitesApi(params);

      if (data?.data?.length === Length.length0) {
        setHasMoreData(false);
      } else {
        setHasMoreData(true);
        setInvitedList((prevData) => ({
          data: currentPage === CountInt.count1 ? data.data : [...(prevData?.data || []), ...data.data],
          total_count: data?.total_count,
          total_pages: data?.total_pages,
        }));
      }
    } catch (error) {
      sentryCaptureException(error, 'Error fetching pickup invitation data');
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
    fetchPickupInvitations(page, limit);
  }, [page, limit]);

  return {
    invitedList,
    loading,
    loadMoreCourts,
    loadingMore,
    hasMoreData,
  };
};
