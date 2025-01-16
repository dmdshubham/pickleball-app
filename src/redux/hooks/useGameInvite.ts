import { useDispatch, useSelector } from 'react-redux';
import {GameInviteEndpointParams } from '@apis/Types';
import { AppDispatch, RootState } from '@redux/store';
import { inviteFriendsToGame, resetGameInviteData } from '@redux/reducers/inviteToGameSlice';
import { useEffect } from 'react';

export const useGameInvite = () => {
  const dispatch = useDispatch<AppDispatch>();

  const { loading, error, gameInviteData } = useSelector(
    (state: RootState) => state.reducer.inviteToGame,
  );

  useEffect(() => {
    if (gameInviteData) {
      dispatch(resetGameInviteData());
    }
  }, [gameInviteData]);

  const inviteFriends = (params: GameInviteEndpointParams) => {
    dispatch(inviteFriendsToGame(params));
  };

  return { loading, error, gameInviteData, inviteFriends };
};
