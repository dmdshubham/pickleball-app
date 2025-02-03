import { useDispatch, useSelector } from 'react-redux';
import { GameInviteEndpointParams } from '@apis/Types';
import { AppDispatch, RootState } from '@redux/store';
import {
  inviteFriendsToGame,
  inviteGroupsToGame,
  resetGameInviteData,
  inviteFriendsToPickupGame,
  invitePickupGroupsToGame
} from '@redux/reducers/inviteToGameSlice';
import { useEffect } from 'react';

export const useGameInvite = () => {
  const dispatch = useDispatch<AppDispatch>();

  const { loading, error, gameInviteData,pickupGameInviteData } = useSelector(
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

  const inviteGroups = (params: GameInviteEndpointParams) => {
    dispatch(inviteGroupsToGame(params));
  };

  const pickupGameInviteFriends = (params: GameInviteEndpointParams) => {
    dispatch(inviteFriendsToPickupGame(params));
  };

  const pickupGameInviteGroups = (params: GameInviteEndpointParams) => {
    dispatch(invitePickupGroupsToGame(params));
  };

  return { loading, error, gameInviteData, inviteFriends, inviteGroups, pickupGameInviteGroups ,pickupGameInviteFriends,pickupGameInviteData};
};
