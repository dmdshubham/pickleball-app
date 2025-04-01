import { useDispatch, useSelector } from 'react-redux';
import {
  gameRequest,
  gameRequestAccept,
  gameRequestReject,
  pickupGameInvitations,
  pickupGameRequestAccept,
  pickupGameRequestReject,
  setGameInvitationsData
} from '@redux/reducers/gameRequestSlice';
import { GameRequestEndpointParams } from '@apis/Types';
import { AppDispatch, RootState } from '@redux/store';

export const useGameRequest = () => {
  const dispatch = useDispatch<AppDispatch>();

  const {
    loading,
    error,
    gameRequestData,
    gameInvitations,
    requestActionSuccess,
  } = useSelector((state: RootState) => state.reducer.gameRequestSlice);

  const getGameRequests = (params: GameRequestEndpointParams) => {
    dispatch(gameRequest(params));
  };
  const getPickupGameInvitations = (gameId?: string, gameDayId?: string) => {
    dispatch(pickupGameInvitations({ gameId, gameDayId }));
  };

  const accpetGameRequest = (gameId: number) => {
    dispatch(gameRequestAccept(gameId));
  };

  const rejectGameRequest = (gameId: number) => {
    dispatch(gameRequestReject(gameId));
  };

  const acceptPickupGameRequest = (gameId: string, gameDayId: string) => {
    dispatch(pickupGameRequestAccept({ gameId, gameDayId }));
  };

  const rejectPickupGameRequest = (gameId: string, gameDayId: string) => {
    dispatch(pickupGameRequestReject({ gameId, gameDayId }));
  };

  return {
    acceptLoading: loading,
    error,
    gameRequestData,
    gameInvitations,
    getGameRequests,
    accpetGameRequest,
    rejectGameRequest,
    getPickupGameInvitations,
    acceptPickupGameRequest,
    rejectPickupGameRequest,
    requestActionSuccess,
    setGameInvitationsData
  };
};
