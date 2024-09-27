import { useDispatch, useSelector } from 'react-redux';
import { gameInfo, resetGameInfoData } from '@redux/reducers/gameInfoSlice';
import { GameInfoEndpointParams } from '@apis/Types';
import { useEffect } from 'react';

export const useGameInfo = () => {
  const dispatch = useDispatch();

  const { loading, error, gameInfoData } = useSelector(
    state => state.reducer.gameInfoSlice,
  );

  useEffect(() => {
    if (gameInfoData) {
      dispatch(resetGameInfoData());
    }
  }, [gameInfoData]);

  const postGameInfo = (params: GameInfoEndpointParams) => {
    dispatch(gameInfo(params));
  };

  return { loading, error, gameInfoData, postGameInfo };
};
