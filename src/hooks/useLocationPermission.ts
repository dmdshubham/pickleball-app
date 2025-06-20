import { useDispatch, useSelector } from 'react-redux';
import { setHasPermission } from '../redux/reducers/locationService';
import { AppDispatch, RootState } from '@redux/store';

const useLocationPermission = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { hasPermission } = useSelector(
    (state: RootState) => state.reducer.locationService,
  );

  const updateLocationPermission = (value: boolean) => {
    dispatch(setHasPermission(value));
  };

  return {
    hasPermission,
    updateLocationPermission,
  };
};

export default useLocationPermission;
