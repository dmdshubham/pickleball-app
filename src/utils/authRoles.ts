import { AuthRoles } from '@enums/ENUM';
import { RootState } from '@redux/store';
import { useSelector } from 'react-redux';

type UserRole =
  | AuthRoles.GUEST_USER
  | AuthRoles.LOGGEDIN_USER
  | AuthRoles.UNAUTH_USER
  | AuthRoles.GUEST_TOKEN_USER
  | null;

export const getUserRole = (role: string): UserRole => {
  switch (role) {
    case AuthRoles.GUEST_USER:
      return AuthRoles.GUEST_USER;
    case AuthRoles.LOGGEDIN_USER:
      return AuthRoles.LOGGEDIN_USER;
    case AuthRoles.GUEST_TOKEN_USER:
      return AuthRoles.GUEST_TOKEN_USER;
    case AuthRoles.UNAUTH_USER:
      return AuthRoles.UNAUTH_USER;
    default:
      return null;
  }
};

export const useUserRole = () => {
  const state = useSelector((state: RootState) => state);
  const { role } = state.reducer.authRoles;
  return role;
};

export const isGuestUser = () => {
  const state = useSelector((state: RootState) => state);
  const { role } = state.reducer.authRoles;
  if (role === AuthRoles.GUEST_USER || role === AuthRoles.UNAUTH_USER || role === AuthRoles.GUEST_TOKEN_USER || role === null) {
    return true;
  }
  return false;
};


export const isGuestTokenUser = () => {
  const state = useSelector((state: RootState) => state);
  const { role } = state.reducer.authRoles;
  if (role === AuthRoles.GUEST_TOKEN_USER) {
    return true;
  }
  return false;
};
