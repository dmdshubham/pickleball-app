import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '@redux/store';
import {
  pickupGameDetails,
  resetPickupGameDetailData,
  setPickupGameDetailData
} from '@redux/reducers/getPickupGameDetailsSlice';

export const useGetPickupGameDetails = () => {
  const dispatch = useDispatch<AppDispatch>();

  const { loading, error, pickupGameData } = useSelector(
    (state: RootState) => state.reducer.pickupGameDetails,
  );

  const getPickupGameData = (gameId: string) => {
    dispatch(pickupGameDetails(gameId));
  };

  const resetPickupGameDetail = () => {
    dispatch(resetPickupGameDetailData());
  };

  return {
    loading,
    error,
    pickupGameData,
    resetPickupGameDetail,
    getPickupGameData,
    dispatch,
    pickupGameDetails,
    setPickupGameDetailData
  };
};
