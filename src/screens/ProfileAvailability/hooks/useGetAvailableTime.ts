import { useDispatch, useSelector } from 'react-redux';
import { getAvailableTime } from '../reducers/getAvailableTimeSlice';
import { useEffect } from 'react';

export const useGetAvailableTime = () => {
  const dispatch = useDispatch();

  const { availableData, loading } = useSelector(
    state => state.reducer.getAvailableTime,
  );

  const getData = () => {
    dispatch(getAvailableTime());
  };

  return { availableData, getData, loading };
};
