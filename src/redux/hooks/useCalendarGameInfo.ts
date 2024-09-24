import { useSelector } from 'react-redux';
import { RootState } from '@redux/store';

export const useCalendarGameInfo = () => {
  const { loading, CalenderEventGameInfo } = useSelector(
    (state: RootState) => state.reducer.CalendarGame,
  );

  return { loading, CalenderEventGameInfo };
};
