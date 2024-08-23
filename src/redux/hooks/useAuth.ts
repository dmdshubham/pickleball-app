// src/hooks/useAuth.js
import { useDispatch, useSelector } from 'react-redux';
import { loginUser, logoutUser } from '../reducers/authSlice';
import { LoginEndpointParams } from '@apis/Types';

export const useAuth = () => {
  const dispatch = useDispatch();
  const data = useSelector(state => state.auth);
  console.log('~~~~~~', data);

  const login = (params: LoginEndpointParams) => {
    dispatch(loginUser(params));
  };

  const logout = () => {
    dispatch(logoutUser());
  };

  return { data, login, logout };
};
