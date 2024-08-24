import { useDispatch, useSelector } from 'react-redux';
import { useEffect } from 'react';
import { clearSignupState } from '../reducers/validEmailSlice';
import { validateEmail } from '@redux/reducers/validEmailSlice';

export const useValidEmail = () => {
  const dispatch = useDispatch();
  const { data, loading, error } = useSelector(
    state => state.reducer.validEmail,
  );
  console.log('data valid', data);

  const emailLookUp = (email: string) => {
    dispatch(validateEmail(email));
  };

  useEffect(() => {
    return () => {
      dispatch(clearSignupState());
    };
  }, [dispatch]);

  return { loading, error, emailLookUp, data };
};
