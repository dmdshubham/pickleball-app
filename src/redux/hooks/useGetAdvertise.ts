import { getAdvertise } from '@redux/reducers/getAdvertiseSlice';
import { useDispatch, useSelector } from 'react-redux';

export const useGetAdvertise = () => {
  const dispatch = useDispatch();
  const { advertiseData, loading, error } = useSelector(
    state => state.reducer.getAdvertise,
  );

  const getAdd = () => {
    dispatch(getAdvertise());
  };
  return { getAdd, advertiseData, loading };
};
