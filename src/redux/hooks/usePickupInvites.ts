import { useEffect, useState } from 'react';
import { sentryCaptureException } from '@analytics/sentryAnalytics';
import { pickupGameInvitesApi } from '@apis/Services/gameInviteApiService';
import { CountInt, Length } from '@constants/common';
import { PickupInvitesResponse } from '@screens/HomeFeed/NewsList/Types/types';

export const usePickupInvites = () => {
  const [invitedList, setInvitedList] = useState<PickupInvitesResponse | null>(
    null,
  );
  const [inviteLoading, setInviteLoading] = useState<boolean>(true);
  const [inviteLoadMore, setInviteLoadMore] = useState<boolean>(false);
  const [page, setPage] = useState<number>(CountInt.count1);
  const [limit, setLimit] = useState<number>(CountInt.count10);
  const [inviteHasMoreData, setInviteHasMoreData] = useState<boolean>(false);

  const fetchPickupInvitations = async (currentPage: number, limit: number) => {
    try {
      const params = { page: currentPage, limit: limit };
      const response = await pickupGameInvitesApi(params);
      const isFirstPage = currentPage === CountInt.count1;
      if (response?.data) {
        setInvitedList(prevData => ({
          ...response,
          data: isFirstPage
            ? response?.data
            : [...(prevData?.data || []), ...response?.data],
        }));
        setInviteHasMoreData(currentPage < response?.total_pages);
      } else {
        setInvitedList(null);
      }
    } catch (error) {
      sentryCaptureException(error, 'Error fetching pickup invitation data');
      setInviteHasMoreData(false);
    } finally {
      setInviteLoading(false);
      setInviteLoadMore(false);
    }
  };

  const loadMoreInvitedList = () => {
    if (!inviteLoadMore && inviteHasMoreData) {
      setInviteLoadMore(true);
      setPage(prevPage => prevPage + CountInt.count1);
    }
  };

  useEffect(() => {
    if (page > CountInt.count1) {
      fetchPickupInvitations(page, limit);
    }
  }, [page]);

  return {
    invitedList,
    inviteLoading,
    loadMoreInvitedList,
    inviteLoadMore,
    inviteHasMoreData,
    fetchPickupInvitations,
  };
};
