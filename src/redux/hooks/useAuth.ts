import { useDispatch, useSelector } from 'react-redux';
import { loginUser, logoutUser } from '../reducers/authSlice';
import { LoginEndpointParams } from '@apis/Types';

export const useAuth = () => {
  const dispatch = useDispatch();
  const authState = useSelector(state => state.auth);

  const login = (params: LoginEndpointParams) => {
    dispatch(loginUser(params));
  };

  const logout = () => {
    dispatch(logoutUser());
  };

  return { ...authState, login, logout };
};
