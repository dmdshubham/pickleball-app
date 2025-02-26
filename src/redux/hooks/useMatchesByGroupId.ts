import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '@redux/store';
import { useCallback, useState } from 'react';
import { getMatches } from '@redux/reducers/groupMatchesSlice';

export const useMatchesByGroupId = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { matches, loading } = useSelector(
    (state: RootState) => state.reducer.matchesByGroupId,
  );

  const [error, setError] = useState<Error | null>(null);

  const getMatchesByGroupIdData = useCallback(async (groupId: string, fromDate: string, toDate: string) => {
    try {
      const params = {
        groupId,
        fromDate,
        toDate
      };
      dispatch(getMatches(params));
    } catch (err) {
      setError(err as Error);
    } 
  }, [dispatch]);

  return { getMatchesByGroupIdData, matches, loading, error };
};
