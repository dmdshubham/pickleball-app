import { useDispatch, useSelector } from 'react-redux';
import {
  setHasLoadHomeFeed,
  setHasPermission,
} from '../redux/reducers/locationService';
import { AppDispatch, RootState } from '@redux/store';

const useLocationPermission = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { hasPermission, hasLoadHomeFeed } = useSelector(
    (state: RootState) => state.reducer.locationService,
  );

  const updateLocationPermission = (value: boolean) => {
    dispatch(setHasPermission(value));
  };

  const updateLoadHomeFeed = (value: boolean) => {
    dispatch(setHasLoadHomeFeed(value));
  };

  return {
    hasPermission,
    updateLocationPermission,
    hasLoadHomeFeed,
    updateLoadHomeFeed,
  };
};

export default useLocationPermission;
