import { useDispatch, useSelector } from 'react-redux';
import { getAvailableTime } from '../reducers/getAvailableTimeSlice';
import { AppDispatch, RootState } from '@redux/store';

export const useGetAvailableTime = () => {
  const dispatch = useDispatch<AppDispatch>();

  const { availableData, loading } = useSelector(
    (state: RootState) => state.reducer.getAvailableTime,
  );

  const getData = () => {
    dispatch(getAvailableTime());
  };

  return { availableData, getData, loading };
};
