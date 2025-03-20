import { useDispatch, useSelector } from 'react-redux';
import { nearByGame } from '@redux/reducers/nearByGameSlice';
import { NearByGameParams } from '@apis/Types';

export const useNearByGame = () => {
  const dispatch = useDispatch();
  const { data, loading, error } = useSelector(
    state => state?.reducer?.nearByGameSlice,
  );

  const getNearByGame = (params: NearByGameParams) => {
    dispatch(nearByGame(params));
  };

  return { getNearByGame, data, loading, error };
};
