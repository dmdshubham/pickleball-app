import { getNearByTournament, setTournamentData } from '@redux/reducers/tournamentSlice';
import { useDispatch, useSelector } from 'react-redux';

export const useGetTournaments = () => {
  const dispatch = useDispatch();
  const { status, loading, error, tournamentData } = useSelector((state) => state?.reducer?.tournaments);

  const getTournaments = (latitude: number, longitude: number, distance: number) => {
    const params = {
      latitude,
      longitude,
      distance
    }
    dispatch(getNearByTournament(params));
  };

  const setTournament = () => {
    dispatch(setTournamentData());
  };

  return { status, loading, error, setTournament, getTournaments, tournamentData };
};
