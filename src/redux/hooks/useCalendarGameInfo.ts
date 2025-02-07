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
  const fetchCalendarMonthEvents = (from_date: string, to_date: string) => {
    setLoading(true);
    dispatch(
      fetchCalendarEvents({
        from_date: from_date,
        to_date: to_date,
      }),
    ).finally(() => setLoading(false));
  };

  return { loading, CalenderEventGameInfo, fetchCalendarMonthEvents };
};
