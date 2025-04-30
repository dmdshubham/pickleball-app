import { useDispatch, useSelector } from 'react-redux';
import { lookupTimezones } from '../reducers/lookupTimezonesSlice';

export const useLookupTimezones = () => {
  const dispatch = useDispatch();
  const { state: lookupTimezone } = useSelector(
    state => state.reducer.lookupTimezonesSlice,
  );

  const getTimeZones = () => {
    dispatch(lookupTimezones());
  };

  return { lookupTimezone, getTimeZones };
};
