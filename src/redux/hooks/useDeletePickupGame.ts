import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '@redux/store';
import {
  deletePickupGame,
  resetDeleteGameAction,
} from '@redux/reducers/deletePickupGameSlice';

export const useDeletePickupGame = () => {
  const dispatch = useDispatch<AppDispatch>();

  const { loading, error, deleteGameResponse } = useSelector(
    (state: RootState) => state.reducer.deletePickupGame,
  );

  const deletePickupGameCall = (gameId: string) => {
    dispatch(deletePickupGame({ gameId: gameId }));
  };

  const resetDeleteGame = () => {
    dispatch(resetDeleteGameAction());
  };

  return {
    loading,
    error,
    deleteGameResponse,
    deletePickupGameCall,
    resetDeleteGame,
  };
};
