import { useEffect, useState } from 'react';
import { sentryCaptureException } from '@analytics/sentryAnalytics';
import { pickupGameInvitesApi } from '@apis/Services/gameInviteApiService';
import { CountInt, Length } from '@constants/common';

interface Invite {
  id: string;
  name: string;
  gender: 'Mens' | 'Womens' | 'Mixed'; // Assuming these are the possible values
  age_range_from: number;
  age_range_to: number;
  allow_players_to_invite_others: boolean;
  bracket_format_id: number;
  count_in_dupr_ratings: boolean;
  custom_number_of_days: number;
  playoff_format_type: number;
  date_time_start: string; // ISO string format
  date_time_end: string;
  end_repeated: string;
  end_repeated_time: string;
  format_id: number;
  location_description: string;
  max_players: number;
  playoff_format: boolean;
  rating_range_from: number;
  rating_range_to: number;
  repeated: string;
  score_format_id: number;
  set_private: boolean;
  specify_how_many_per_group_move_on: number;
  system_location_id: number;
  use_waiting_list: boolean;
  stop_automation_prior_to_start: string;
  player_group_id: number;
}
interface PickupInvitesResponse {
  data: Invite[];
  total_count: number;
  total_pages: number;
}

interface UsePickupInvites {
  invitedList: PickupInvitesResponse | null;
  loading: boolean;
  loadingMore: boolean;
  hasMoreData: boolean;
  loadMoreCourts: () => void;
}

export const usePickupInvites = (): UsePickupInvites => {
  const [invitedList, setInvitedList] = useState<PickupInvitesResponse | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [loadingMore, setLoadingMore] = useState<boolean>(false);
  const [page, setPage] = useState<number>(1);
  const [limit, setLimit] = useState<number>(10);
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
