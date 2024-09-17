import { useDispatch, useSelector } from 'react-redux';
import { signupUser, clearSignupState } from '../reducers/signupSlice';

export const useSignup = () => {
  const dispatch = useDispatch();
  const { data, loading, error } = useSelector(state => state.reducer.signup);

  const signup = userData => {
    dispatch(signupUser(userData));
  };

  return { loading, error, signup, data };
};
