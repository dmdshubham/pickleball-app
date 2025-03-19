import {
  getEventsTourney,
  setTourneyList,
} from '@redux/reducers/eventsTourneySlice';
import { useDispatch, useSelector } from 'react-redux';
import type { AppDispatch } from '@redux/store';
import { EventTourneyItemProps } from '@components/EventTourneyCard/Types';
import { CountInt } from '@constants/common';
const useGetEventsTourney = () => {
  const dispatch = useDispatch<AppDispatch>();

  const { tourneyList, loading, error } = useSelector(
    state => state?.reducer?.eventsTourney,
  );

  const getEventsTourneyList = async () => {
    await dispatch(getEventsTourney(CountInt.count4));
  };

  const setEventsTourney = (list: EventTourneyItemProps[]) => {
    dispatch(setTourneyList(list));
  };

  return {
    loading,
    error,
    setEventsTourney,
    getEventsTourneyList,
    tourneyList,
  };
};

export default useGetEventsTourney;
