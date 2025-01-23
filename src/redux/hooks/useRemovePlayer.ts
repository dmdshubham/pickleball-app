import { useDispatch, useSelector } from 'react-redux';
import { RemovePlayerEndpointParams } from '@apis/Types';
import { AppDispatch, RootState } from '@redux/store';
import { useEffect } from 'react';
import { removePlayerFromGame, resetRemovePlayerData } from '@redux/reducers/removeFromGameSlice';

export const useRemovePlayer = () => {
  const dispatch = useDispatch<AppDispatch>();

  const { loading, error, removePlayerData } = useSelector(
    (state: RootState) => state.reducer.removePlayerFromGame,
  );

  useEffect(() => {
    if (removePlayerData) {
      dispatch(resetRemovePlayerData());
    }
  }, [removePlayerData]);

  const removePlayer = (params: RemovePlayerEndpointParams) => {
    dispatch(removePlayerFromGame(params));
  };


  return { loading, error, removePlayer, removePlayerData};
};
