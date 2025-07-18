import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '@redux/store';
import {
  editPickupGameDetails,
  resetEditGameDetailData,
} from '@redux/reducers/editPickupGameDetailsSlice';
import { NewPickupGameDetailsTypes } from '@screens/BracketBuilder/Scramble/BasicInfo/types';

export const useEditPickupGameDetails = () => {
  const dispatch = useDispatch<AppDispatch>();

  const { loading, error, editGameResponse } = useSelector(
    (state: RootState) => state.reducer.editPickupGameDetails,
  );

  const editPickupGame = (
    params: NewPickupGameDetailsTypes,
    gameId: string,
  ) => {
    dispatch(
      editPickupGameDetails({
        params: params,
        gameId: gameId,
      }),
    );
  };

  const resetEditGameDetail = () => {
    dispatch(resetEditGameDetailData());
  };

  return {
    editLoading: loading,
    error,
    editGameResponse,
    resetEditGameDetail,
    editPickupGame,
  };
};
