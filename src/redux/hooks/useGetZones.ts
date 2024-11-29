import { useDispatch, useSelector } from 'react-redux';
import { getZones } from '@redux/reducers/zonesSlice';

export const useGetZones = () => {
  const dispatch = useDispatch();
  const { loading, error, zonesData } = useSelector(
    state => state.reducer.getZones,
  );
  const fetchZones = () => {
    dispatch(getZones());
  };

  return { loading, error, zonesData, fetchZones };
};
