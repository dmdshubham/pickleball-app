import { useDispatch, useSelector } from 'react-redux';
import { friendsLookingToPlay } from '@redux/reducers/friendsPlaySlice';
import { FriendsApiParam } from '@apis/Types';

export const useFriendsPlay = () => {
  const dispatch = useDispatch();

  const { loading=true, error, friendsLookingToPlayData, pageNum } = useSelector(
    state => state.reducer.friendsPlay,
  );

  const getFriendsLookingToPlay = (friendsApiParam: FriendsApiParam) => {
    dispatch(friendsLookingToPlay(friendsApiParam))

  };

  return { loading, error, friendsLookingToPlayData, pageNum, getFriendsLookingToPlay };
};
