import { useDispatch, useSelector } from 'react-redux';
import {
  clearStartOverMatchesState,
  startOverMatchesThunk,
} from '@redux/reducers/startOverMatchesSlice';
import { AppDispatch, RootState } from '@redux/store';

export const useStartOverMatches = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { data, loading, error } = useSelector(
    (state: RootState) => state.reducer.startOverMatches,
  );

  const startOver = (params: string[]) => {
    dispatch(startOverMatchesThunk(params));
  };

  const clearStartOverMatches = () => {
    dispatch(clearStartOverMatchesState());
  };

  return {
    loading,
    error,
    startOver,
    clearStartOverMatches,
    success: data,
  };
};
