import { useDispatch, useSelector } from 'react-redux';
import { saveAvailableTime } from '../reducers/saveAvailableTimeSlice';
import { SaveAvailabilityProps } from '../types';

export const useSaveAvailableTime = () => {
  const dispatch = useDispatch();
  const { loading, error, data } = useSelector(
    state => state.reducer.saveAvailableTime,
  );
  const saveAvailability = (params: SaveAvailabilityProps) => {
    dispatch(saveAvailableTime(params));
  };

  return { loading, error, saveAvailability, data };
};
