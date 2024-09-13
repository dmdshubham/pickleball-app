import { useDispatch, useSelector } from 'react-redux';
import { getGameInfo } from '@redux/reducers/getGameInfoSlice';

export const useGetGameInfo = () => {
  const dispatch = useDispatch();

  const { loading, error, getGameInfoData } = useSelector(
    state => state.reducer.getGameInfo,
  );
  const getUserGameInfo = () => {
    dispatch(getGameInfo());
  };

  return { loading, error, getGameInfoData, getUserGameInfo };
};
