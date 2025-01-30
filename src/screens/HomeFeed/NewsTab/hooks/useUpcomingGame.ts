import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '@redux/store';
import { getUpcomingGame,getPickupUpcomingGame } from '../reducers/upcomingGameSlice';

export interface UpcomingGameParams {
  page: number;
  limit: number;
}
export interface pickupUpcomingGameParams {
  page: number;
  limit: number;
  view:string
}

const useUpcomingGame = () => {
  const dispatch = useDispatch<AppDispatch>();

  const { upcomingGameData, loading, pickupUpcomingGameData } = useSelector(
    (state: RootState) => state?.reducer?.upcomingGameSlice,
  );
  const handleUpcomingGame = (params: UpcomingGameParams) => {
    dispatch(getUpcomingGame(params));
  };
  const getPickupUpcomingGameData = (params: pickupUpcomingGameParams) => {
    dispatch(getPickupUpcomingGame(params));
  };

  return { handleUpcomingGame, upcomingGameData, loading, getPickupUpcomingGameData , pickupUpcomingGameData};
};
export default useUpcomingGame;
