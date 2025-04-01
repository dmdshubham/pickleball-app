import { useDispatch, useSelector } from 'react-redux';
import { getAllCourtSurface, getAllCourtType, getNetlinesAndSurfaces } from '../reducers/netlinesSlice';

export const useNetlinesAndSurfaces = () => {
  const dispatch = useDispatch();
  const { netlinesAndSurfaces, loading, error,  netlines,courtType,courtSurface } = useSelector(
    state => state?.reducer?.netlines,
  );

  const getNetlinesAndSurfaceData = () => {
    dispatch(getNetlinesAndSurfaces());
  };
  const getCourtSurface = () => {
    dispatch(getAllCourtSurface());
  };
  const getCourtType = () => {
    dispatch(getAllCourtType());
  };

  return { getNetlinesAndSurfaceData,getCourtSurface,getCourtType, netlinesAndSurfaces,netlines,courtType,courtSurface, loading, error };
};
