import { useDispatch, useSelector } from 'react-redux';
import { RootState, AppDispatch } from '../store';
import {
  fetchSchedule,
  clearSchedule,
  setLoading,
} from '@redux/reducers/scheduleSlice';
import { ScheduleListParams } from '@apis/Types';

export const useSchedule = () => {
  const dispatch = useDispatch<AppDispatch>();

  const schedule = useSelector((state: RootState) => state.reducer.mySchedule);

  const clearScheduleData = () => {
    dispatch(clearSchedule());
  };

  const setLoadingData = (loading: boolean) => {
    dispatch(setLoading(loading));
  };

  const loadSchedule = (params: ScheduleListParams) => {
    dispatch(fetchSchedule(params));
  };

  return {
    ...schedule,
    loadSchedule,
    clearScheduleData,
    setLoadingData,
  };
};
