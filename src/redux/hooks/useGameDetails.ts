import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '@redux/store';
import { gameDetail } from '@redux/reducers/gameDetailSlice';

export const useGameDetail = () => {
  const dispatch = useDispatch<AppDispatch>();

  const { loading, error, gameDetailData } = useSelector(
    (state: RootState) => state.reducer.gameDetails,
  );

  const getGameDetail = (gameId: number) => {
    dispatch(gameDetail(gameId));
  };

  return { loading, error, gameDetailData, getGameDetail };
};
