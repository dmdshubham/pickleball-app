import { useDispatch, useSelector } from 'react-redux';
import { gameInfo, resetGameInfoData } from '@redux/reducers/gameInfoSlice';
import { GameInfoEndpointParams } from '@apis/Types';
import { useEffect } from 'react';
import { AppDispatch, RootState } from '@redux/store';

export const useGameInfo = () => {
  const dispatch = useDispatch<AppDispatch>();

  const { loading, error, gameInfoData } = useSelector(
    (state:RootState) => state.reducer.gameInfoSlice,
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
