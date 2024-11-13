import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '@redux/store';
import { fetchCalendarEvents } from '@redux/reducers/calendarGameSlice';
import { useState } from 'react';

export const useCalendarGameInfo = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { CalenderEventGameInfo } = useSelector(
    (state: RootState) => state.reducer.calenderGameEvents,
  );
  const [loading, setLoading] = useState<boolean>(false);
  const fetchCalendarMonthEvents = (month: string, year: string) => {
    setLoading(true);
    dispatch(
      fetchCalendarEvents({
        month: month,
        year: year,
      }),
    ).finally(() => setLoading(false));
  };

  return { loading, CalenderEventGameInfo, fetchCalendarMonthEvents };
};
