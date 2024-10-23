import { useDispatch, useSelector } from 'react-redux';
import { getGameInfo, resetGameInfoData } from '@redux/reducers/getGameInfoSlice';

export const useGetGameInfo = () => {
  const dispatch = useDispatch();

  const { loading, error, getGameInfoData } = useSelector(
    state => state.reducer.getGameInfo,
  );
  const getUserGameInfo = () => {
    dispatch(getGameInfo());
  };
  const resetGameInfo = () => {
    dispatch(resetGameInfoData());
  };

  return { loading, error, getGameInfoData, getUserGameInfo, resetGameInfo };
};
