import { useDispatch, useSelector } from 'react-redux';
import { useEffect } from 'react';
import {
  clearfavCourtState,
  favCourtLocation,
} from '@redux/reducers/favCourtLocationSlice';
import { getFavCourtLocation } from '@redux/reducers/getFavCourtLocationSlice';
import CourtsData from '../../data/courtsData.json';

export const useFavCourtLocation = () => {
  const dispatch = useDispatch();
  const { data, loading, error } = useSelector(
    state => state.reducer.favCourtLocation,
  );
  const favCourtData = useSelector(state => state.reducer.getFavCourtLocation);
  const toggleFavourite = (params: string) => {
    dispatch(favCourtLocation(params));
  };

  useEffect(() => {
    if (data?.favCourtUpdate) {
      dispatch(getFavCourtLocation());
    }
  }, [data]);

  useEffect(() => {
    return () => {
      dispatch(clearfavCourtState());
    };
  }, [dispatch]);

  return { loading, error, toggleFavourite, favCourtData };
};
