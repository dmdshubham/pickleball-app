import { useDispatch, useSelector } from 'react-redux';
import { gameInfo, resetGameInfoData } from '@redux/reducers/gameInfoSlice';
import { GameInfoEndpointParams } from '@apis/Types';
import { useEffect } from 'react';
import { AppDispatch, RootState } from '@redux/store';
import { useUpdateUserDetails } from '@screens/PersonalInfo/hooks/useUpdateUserDetails';
import { Steps } from '@constants/common';

export const useGameInfo = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { updateUserDetailAPI } = useUpdateUserDetails();

  const { loading, error, gameInfoData } = useSelector(
    (state: RootState) => state.reducer.gameInfoSlice,
  );

  useEffect(() => {
    if (gameInfoData) {
      const params = {
        profile_step: Steps.Step4,
      };
      updateUserDetailAPI(params);
      dispatch(resetGameInfoData());
    }
  }, [gameInfoData]);

  const postGameInfo = (params: GameInfoEndpointParams) => {
    dispatch(gameInfo(params));
  };

  return { loading, error, gameInfoData, postGameInfo };
};
