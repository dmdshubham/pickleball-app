import { getCountry, getStateByCountry } from '@redux/reducers/stateAndCountrySlice';
import { useDispatch, useSelector } from 'react-redux';

export const useStateAndCountry = () => {
  const dispatch = useDispatch();

  const { country,state, loading, error } = useSelector(
    state => state?.reducer?.stateAndCountry,
  );

  const getAllCountries = () => {
    dispatch(getCountry());
  };
  const getAllState = (param) => {
    dispatch(getStateByCountry(param));
  };

  return { getAllCountries,getAllState, country,state , loading, error };
};
