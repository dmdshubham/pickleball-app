import { useDispatch, useSelector } from 'react-redux';
import { useEffect } from 'react';
import {
  clearfavCourtState,
  favCourtLocation,
} from '@redux/reducers/favCourtLocationSlice';
import { getFavCourtLocation } from '@redux/reducers/getFavCourtLocationSlice';
import { getCourts } from '@redux/reducers/courtsSlice';
import { useUpdateUserDetails } from '@screens/PersonalInfo/hooks/useUpdateUserDetails';
import { Steps } from '@constants/common';

export const useFavCourtLocation = () => {
  const dispatch = useDispatch();
  const { data, loading, error } = useSelector(
    state => state.reducer.favCourtLocation,
  );
  const { updateUserDetailAPI } = useUpdateUserDetails();

  let { courts } = useSelector(state => state.reducer.courts);
  const favCourtData = useSelector(state => state.reducer.getFavCourtLocation);
  const getFavCourt = () => {
    dispatch(getFavCourtLocation());
  };

  const toggleFavourite = (params: string) => {
    dispatch(favCourtLocation(params));
  };

  const getFavCourtLocationData = params => {
    dispatch(getCourts(params));
  };

  useEffect(() => {
    if (data?.favCourtUpdate) {
      getFavCourt();
      const params = {
        profile_step: Steps.Step6,
      };
      updateUserDetailAPI(params);
    }
  }, [data]);

  useEffect(() => {
    return () => {
      dispatch(clearfavCourtState());
    };
  }, [dispatch]);

  return {
    loading,
    error,
    toggleFavourite,
    favCourtData,
    getFavCourtLocationData,
    courts,
    getFavCourt,
  };
};
