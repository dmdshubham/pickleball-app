import { AuthRoles } from '@enums/ENUM';

type UserRole =
  | AuthRoles.GUEST_USER
  | AuthRoles.LOGGEDIN_USER
  | AuthRoles.UNAUTH_USER
  | null;

export const getUserRole = (role: string): UserRole => {
  switch (role) {
  case AuthRoles.GUEST_USER:
    return AuthRoles.GUEST_USER;
  case AuthRoles.LOGGEDIN_USER:
    return AuthRoles.LOGGEDIN_USER;
  case AuthRoles.UNAUTH_USER:
    return AuthRoles.UNAUTH_USER;
  default:
    return null;
  }
};
