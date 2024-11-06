import { useDispatch, useSelector } from 'react-redux';
import { gameSetting } from '../reducers/gameSettingSlice';
import { GameSettingParams } from '@apis/Types';

export const useGameSettings = () => {
  const dispatch = useDispatch();
  const { gameSettingData, loading, error } = useSelector(
    state => state.reducer.signup,
  );

  const gamePermission = (params: GameSettingParams) => {
    dispatch(gameSetting(params));
  };

  return { loading, error, gamePermission, gameSettingData };
};
