import { useDispatch, useSelector } from 'react-redux';
import { loginUser, logoutUser } from '../reducers/authSlice';
import { LoginEndpointParams } from '@apis/Types';

export const useAuth = () => {
  const dispatch = useDispatch();
  const { loading, error, authData } = useSelector(
    state => state.reducer.login,
  );

  const login = (params: LoginEndpointParams) => {
    dispatch(loginUser(params));
  };

  const logout = () => {
    dispatch(logoutUser());
  };

  return { loading, error, authData, login, logout };
};
