import { useDispatch, useSelector } from 'react-redux';
import { getLocations } from '@redux/reducers/getLocationByGroupIdSlice';
import { AppDispatch, RootState } from '@redux/store';
import { useCallback, useState } from 'react';
import { getCurrentPosition } from '@utils/commonUtils';
import { errorMessage } from '@constants/errorMessage';

export const useLocationsByGroupId = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { locations, loading } = useSelector(
    (state: RootState) => state.reducer.locationsByGroupId,
  );

  const [error, setError] = useState<Error | null>(null);

  const getLocationByGroupIdData = useCallback(async (groupId: string) => {
    try {
      const location = await getCurrentPosition();

      if (!location || !location.latitude || !location.longitude) {
        throw new Error(errorMessage.FAILED_TO_RETRIVE_LOCATION);
      }
      const params = {
        lat: location.latitude,
        long: location.longitude,
        groupId,
      };
      dispatch(getLocations(params));
    } catch (err) {
      setError(err as Error);
    } 
  }, [dispatch]);

  return { getLocationByGroupIdData, locations, loading, error };
};
