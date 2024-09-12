import { useDispatch, useSelector } from 'react-redux';
import { logoutUser } from '../reducers/logoutSlice';

export const useLogout = () => {
  const dispatch = useDispatch();
  const { loading, error, authData } = useSelector(
    state => state.reducer.login,
  );

  const logout = () => {
    dispatch(logoutUser());
  };

  return { loading, error, authData, logout };
};
