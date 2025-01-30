import { useDispatch, useSelector } from 'react-redux';
import {
  gameRequest,
  gameRequestAccept,
  gameRequestReject,
  pickupGameInvitations,
  pickupGameRequestAccept,
  pickupGameRequestReject,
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
  const getPickupGameInvitations = (gameId: string) => {
    dispatch(pickupGameInvitations(gameId));
  };

  const accpetGameRequest = (gameId: number) => {
    dispatch(gameRequestAccept(gameId));
  };

  const rejectGameRequest = (gameId: number) => {
    dispatch(gameRequestReject(gameId));
  };

  const acceptPickupGameRequest = (gameId: string) => {
    dispatch(pickupGameRequestAccept(gameId));
  };

  const rejectPickupGameRequest = (gameId: string) => {
    dispatch(pickupGameRequestReject(gameId));
  };

  return {
    loading,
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
  };
};
