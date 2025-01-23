import {
  getNearByGame,
  setNearByGameData,
} from '@redux/reducers/exploreGameSlice';
import { useDispatch, useSelector } from 'react-redux';

export const useExploreGame = () => {
  const dispatch = useDispatch();
  const { loading, error, nearByGameData } = useSelector(
    state => state?.reducer?.nearByGame,
  );

  const getGameCourtList = (
    latitude: number,
    longitude: number,
    extraParam: string,
  ) => {
    const params = {
      latitude,
      longitude,
      extraParam,
    };
    dispatch(getNearByGame(params));
  };

  const setNearByGame = () => {
    dispatch(setNearByGameData());
  };

  return { loading, error, setNearByGame, getGameCourtList, nearByGameData };
};
