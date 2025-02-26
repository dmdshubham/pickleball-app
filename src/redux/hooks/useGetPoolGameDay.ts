import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '@redux/store';
import {
  getPoolGameDay,
  resetGetPoolGameDayData,
} from '@redux/reducers/getPoolGameDaySlice';

export const useGetPoolGameDay = () => {
  const dispatch = useDispatch<AppDispatch>();

  const { loading, error, allPoolGameDayData } = useSelector(
    (state: RootState) => state.reducer.getPoolGameDay,
  );

  const GetPoolGameDay = (gameId: string) => {
    dispatch(getPoolGameDay(gameId));
  };

  const resetPoolGameDay = () => {
    dispatch(resetGetPoolGameDayData());
  };

  return {
    getDataLoading: loading,
    error,
    allPoolGameDayData,
    GetPoolGameDay,
    resetPoolGameDay,
  };
};
