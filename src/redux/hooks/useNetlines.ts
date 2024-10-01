import { useDispatch, useSelector } from 'react-redux';
import { getNetlinesAndSurfaces } from '../reducers/netlinesSlice';

export const useNetlinesAndSurfaces = () => {
  const dispatch = useDispatch();
  const { netlinesAndSurfaces, loading, error } = useSelector(
    state => state?.reducer?.netlines,
  );

  const getNetlinesAndSurfaceData = () => {
    dispatch(getNetlinesAndSurfaces());
  };

  return { getNetlinesAndSurfaceData, netlinesAndSurfaces, loading, error };
};
