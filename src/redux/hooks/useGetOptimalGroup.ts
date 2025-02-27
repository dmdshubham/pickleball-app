import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '@redux/store';
import { pickupOptimalGroup } from '@redux/reducers/getPickupOptimalGroupSlice';

export const useGetOptimalGroup = () => {
  const dispatch = useDispatch<AppDispatch>();

  const { loading, error, pickupOptimalGroupData } = useSelector(
    (state: RootState) => state.reducer.pickupOptimalGroup,
  );

  const GetOptimalGroupData = (gameId: string, maxCourts: number) => {
    dispatch(pickupOptimalGroup({ gameId: gameId, maxCourts: maxCourts }));
  };

  return {
    loading,
    error,
    pickupOptimalGroupData,
    GetOptimalGroupData,
  };
};
