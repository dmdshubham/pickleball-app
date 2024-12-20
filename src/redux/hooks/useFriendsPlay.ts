import { useDispatch, useSelector } from 'react-redux';
import { friendsLookingToPlay } from '@redux/reducers/friendsPlaySlice';

export const useFriendsPlay = () => {
  const dispatch = useDispatch();

  const { loading, error, friendsLookingToPlayData, pageNum } = useSelector(
    state => state.reducer.friendsPlay,
  );

  const getFriendsLookingToPlay = (pageNum: number) => {
    dispatch(friendsLookingToPlay(pageNum))

  };

  return { loading, error, friendsLookingToPlayData, pageNum, getFriendsLookingToPlay };
};
