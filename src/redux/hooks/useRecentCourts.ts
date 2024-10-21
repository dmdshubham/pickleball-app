import { useDispatch, useSelector } from 'react-redux';
import { getRecentCourts } from '../reducers/recentCourtsSlice';

export const useRecentCourts = () => {
  const dispatch = useDispatch();
  const { recentCourts, loading, error } = useSelector(
    state => state?.reducer?.recentCourts,
  );

  const getRecentCourtsData = () => {
    dispatch(getRecentCourts());
  };

  return { getRecentCourtsData, recentCourts, loading, error };
};
