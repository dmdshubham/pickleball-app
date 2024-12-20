import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '@redux/store';
import { gameDetail, resetGameDetailData } from '@redux/reducers/gameDetailSlice';

export const useGameDetail = () => {
  const dispatch = useDispatch<AppDispatch>();

  const { loading, error, gameDetailData } = useSelector(
    (state: RootState) => state.reducer.gameDetails,
  );

  const getGameDetail = (gameId: number) => {
    dispatch(gameDetail(gameId));
  };

  const resetGameDetail = () => {
    dispatch(resetGameDetailData());
  };

  return { loading, error, gameDetailData, getGameDetail, resetGameDetail };
};
