import { useDispatch, useSelector } from 'react-redux';
import {
  cleargameComplete,
  patchGameCompleteCall,
} from '../reducers/gameCompleteSlice';
import { AppDispatch, RootState } from '@redux/store';

export const useGameComplete = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { status, loading, error, gameComplete } = useSelector(
    (state: RootState) => state?.reducer?.patchGameCompleteSlice,
  );

  const setGameComplete = (gameDayId: string) => {
    dispatch(patchGameCompleteCall(gameDayId));
  };

  const clearGameComplete = () => {
    dispatch(cleargameComplete());
  };

  return {
    status,
    loading,
    error,
    setGameComplete,
    gameComplete,
    clearGameComplete,
    patchGameCompleteCall,
    dispatch
  };
};
