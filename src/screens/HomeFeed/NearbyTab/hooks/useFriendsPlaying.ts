import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '@redux/store';
import { getFriendsPlaying } from '../reducers/friendsPlayingSlice';

export interface LocationProps {
  latitude: string;
  longitude: string;
}
const useFriendsPlaying = () => {
  const dispatch = useDispatch<AppDispatch>();

  const { friendsPlayingList, loading } = useSelector(
    (state: RootState) => state?.reducer?.friendsPlayingListSlice,
  );
  const handleFriendsPlaying = ({ latitude, longitude }: LocationProps) => {
    dispatch(getFriendsPlaying({ latitude, longitude }));
  };
  return { handleFriendsPlaying, friendsPlayingList, loading };
};
export default useFriendsPlaying;
