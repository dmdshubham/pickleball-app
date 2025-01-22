import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '@redux/store';
import { getUpcomingGame } from '../reducers/upcomingGameSlice';

export interface UpcomingGameParams {
  page: number;
  limit: number;
}

const useUpcomingGame = () => {
  const dispatch = useDispatch<AppDispatch>();

  const { upcomingGameData, loading } = useSelector(
    (state: RootState) => state?.reducer?.upcomingGameSlice,
  );
  const handleUpcomingGame = (params: UpcomingGameParams) => {
    dispatch(getUpcomingGame(params));
  };

  return { handleUpcomingGame, upcomingGameData, loading };
};
export default useUpcomingGame;
