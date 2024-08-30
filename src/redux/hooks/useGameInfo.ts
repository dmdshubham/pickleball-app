import { useDispatch, useSelector } from 'react-redux';
import { gameInfo } from '@redux/reducers/gameInfoSlice';
import { GameInfoEndpointParams } from '@apis/Types';

export const useGameInfo = () => {
  const dispatch = useDispatch();
  const { loading, error, gameInfoData } = useSelector(
    state => state.reducer.gameInfoSlice,
  );

  const postGameInfo = (params: GameInfoEndpointParams) => {
    dispatch(gameInfo(params));
  };

  return { loading, error, gameInfoData, postGameInfo };
};
