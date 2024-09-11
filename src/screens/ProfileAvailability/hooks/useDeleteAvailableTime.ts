import { useDispatch, useSelector } from 'react-redux';
import { DeleteAvailabilityProps } from '../types';
import { deleteAvailableTime } from '../reducers/deleteAvailableTimeSlice';

export const useDeleteAvailableTime = () => {
  const dispatch = useDispatch();
  const { loading, error, deleteData } = useSelector(
    state => state.reducer.deleteAvailableTime,
  );
  const deleteAvailability = (params: DeleteAvailabilityProps) => {
    dispatch(deleteAvailableTime(params));
  };

  return { loading, error, deleteAvailability, deleteData };
};
