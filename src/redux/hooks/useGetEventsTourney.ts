import {
  getEventsTourney,
  setLeaguesList,
  setTourneyList,
} from '@redux/reducers/eventsTourneySlice';
import { useDispatch, useSelector } from 'react-redux';
import type { AppDispatch } from '@redux/store';
import { EventTourneyItemProps } from '@components/EventTourneyCard/Types';
import { EventLeagueItemProps } from '@components/EventLeagueCard/Types';

const useGetEventsTourney = () => {
  const dispatch = useDispatch<AppDispatch>();

  const { tourneyList, leaguesList, loading, error } = useSelector(
    state => state?.reducer?.eventsTourney,
  );

  const getEventsTourneyList = async () => {
    await dispatch(getEventsTourney('tournaments'));
  };

  const getEventsLeaguesList = async () => {
    await dispatch(getEventsTourney('team_leagues'));
  };

  const getEventsTeamLeaguesList = async () => {
    await dispatch(getEventsTourney('team_leagues'));
  };

  const setEventsTourney = (list: EventTourneyItemProps[]) => {
    dispatch(setTourneyList(list));
  };

  const setEventsLeagues = (list: EventLeagueItemProps[]) => {
    dispatch(setLeaguesList(list));
  };

  return {
    loading,
    error,
    setEventsTourney,
    getEventsTourneyList,
    tourneyList,
    leaguesList,
    getEventsLeaguesList,
    getEventsTeamLeaguesList,
    setEventsLeagues,
  };
};

export default useGetEventsTourney;
