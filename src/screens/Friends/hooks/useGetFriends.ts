import { useEffect, useState } from 'react';
import { sentryCaptureException } from '@analytics/sentryAnalytics';
import { CountInt } from '@constants/common';
import { getFriendsApi } from '@apis/Services/userProfileService';

export const useGetFriends = () => {
  const [friendsList, setfriendsList] = useState<PickupfriendssResponse | null>(
    null,
  );
  const [friendsLoading, setfriendsLoading] = useState<boolean>(true);
  const [friendsLoadMore, setfriendsLoadMore] = useState<boolean>(false);
  const [page, setPage] = useState<number>(CountInt.count1);
  const [query, setQuery] = useState<string>("");
  const [friendsHasMoreData, setfriendsHasMoreData] = useState<boolean>(false);

  const fetchFriends = async (currentPage: number, query?: string) => {
    const pageLimit = CountInt.count10
    try {
      const params = { page: currentPage, limit: pageLimit, query: query || '' };
      setQuery(query || '');
      const response = await getFriendsApi(params);
      const isFirstPage = currentPage === CountInt.count1;
      if (response?.data) {
        setfriendsList(prevData => ({
          ...response,
          data: isFirstPage
            ? response?.data
            : [...(prevData?.data || []), ...response?.data],
        }));
        setfriendsHasMoreData(currentPage < response?.total_pages);
      } else {
        setfriendsList(null);
      }
    } catch (error) {
      sentryCaptureException(error, 'Error fetching friends invitation data');
      setfriendsHasMoreData(false);
    } finally {
      setfriendsLoading(false);
      setfriendsLoadMore(false);
    }
  };

  const loadMorefriendsList = () => {
    if (!friendsLoadMore && friendsHasMoreData) {
      setfriendsLoadMore(true);
      setPage(prevPage => prevPage + CountInt.count1);
    }
  };

  useEffect(() => {
    if (page > CountInt.count1) {
      fetchFriends(page, query);
    }
  }, [page]);

  return {
    friendsList,
    friendsLoading,
    loadMorefriendsList,
    friendsLoadMore,
    friendsHasMoreData,
    fetchFriends,
  };
};
