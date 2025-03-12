import { useDispatch, useSelector } from 'react-redux';
import { GameInviteEndpointParams, GameInviteQREndpointParams } from '@apis/Types';
import { AppDispatch, RootState } from '@redux/store';
import {
  inviteFriendsToGame,
  inviteGroupsToGame,
  resetGameInviteData,
  inviteFriendsToPickupGame,
  invitePickupGroupsToGame,
  setFriendsToInviteInfo,
  invitePickupFriendWithQR,
} from '@redux/reducers/inviteToGameSlice';
import { useEffect } from 'react';
import { Status } from '@enums/ENUM';
import { CountInt } from '@constants/common';

export const useGameInvite = () => {
  const dispatch = useDispatch<AppDispatch>();

  const {
    loading,
    error,
    gameInviteData,
    pickupGameInviteData,
    friendsToInviteInfo,
    joinGameStatus
  } = useSelector((state: RootState) => state.reducer.inviteToGame);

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
    dispatch(inviteFriendsToPickupGame(params)).then(response => {
      if (response.meta.requestStatus === Status.FULLFILLED) {
        const updatedArray = friendsToInviteInfo?.filter(
          item => item.game_uid !== String(params?.gameId),
        );
        if (updatedArray && updatedArray?.length > CountInt.count0) {
          dispatch(setFriendsToInviteInfo(updatedArray));
        } else {
          dispatch(setFriendsToInviteInfo(null));
        }
      }
    });
  };

  const pickupGameInviteGroups = (params: GameInviteEndpointParams) => {
    dispatch(invitePickupGroupsToGame(params));
  };

  const pickupGameInviteFriendWithQRScan = (params: GameInviteQREndpointParams) => {
    dispatch(invitePickupFriendWithQR(params));
  };

  return {
    loading,
    error,
    gameInviteData,
    inviteFriends,
    inviteGroups,
    pickupGameInviteGroups,
    pickupGameInviteFriends,
    pickupGameInviteData,
    pickupGameInviteFriendWithQRScan,
    joinGameStatus
  };
};
