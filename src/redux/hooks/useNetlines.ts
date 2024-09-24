import { useDispatch, useSelector } from 'react-redux';
import { getNetlines } from '../reducers/netlinesSlice';

export const useNetlines = () => {
  const dispatch = useDispatch();
  const { netlines, loading, error } = useSelector(
    state => state?.reducer?.netlines,
  );

  const getNetlinesData = () => {
    dispatch(getNetlines());
  };

  return { getNetlinesData, netlines, loading, error };
};
