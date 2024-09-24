import { useDispatch, useSelector } from 'react-redux';
import { getAmenities } from '../reducers/amenitiesSlice';

export const useAmenities = () => {
  const dispatch = useDispatch();
  const { amenities, loading, error } = useSelector(
    state => state?.reducer?.amenities,
  );

  const getAmenitiesData = () => {
    dispatch(getAmenities());
  };

  return { getAmenitiesData, amenities, loading, error };
};
