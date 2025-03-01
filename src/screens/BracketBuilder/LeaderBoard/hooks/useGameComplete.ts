import { useDispatch, useSelector } from 'react-redux';
import {
  cleargameComplete,
  patchGameCompleteCall,
} from '../reducers/gameCompleteSlice';

export const useGameComplete = () => {
  const dispatch = useDispatch();
  const { status, loading, error, gameComplete } = useSelector(
    state => state?.reducer?.patchGameCompleteSlice,
  );

  const setGameComplete = (gameDayId: String) => {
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
  };
};
