import { useDispatch, useSelector } from 'react-redux';
import { useEffect } from 'react';
import {
  clearfavCourtState,
  favCourtLocation,
} from '@redux/reducers/favCourtLocationSlice';
import { getFavCourtLocation } from '@redux/reducers/getFavCourtLocationSlice';
import { getCourts } from '@redux/reducers/courtsSlice';
import { AppDispatch, RootState } from '@redux/store';

export const useFavCourtLocation = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { data, loading, error } = useSelector(
    (state:RootState) => state.reducer.favCourtLocation,
  );

  let { courts } = useSelector((state:RootState) => state.reducer.courts);
  const favCourtData = useSelector((state:RootState) => state.reducer.getFavCourtLocation);
  const getFavCourt = () => {
    dispatch(getFavCourtLocation());
  };

  const toggleFavourite = (params: string[]) => {
    dispatch(favCourtLocation(params));
  };

  const getFavCourtLocationData = params => {
    dispatch(getCourts(params));
  };

  useEffect(() => {
    if (data?.favCourtUpdate) {
      getFavCourt();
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
