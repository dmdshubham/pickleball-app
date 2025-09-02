import {
  AuthConfiguration,
  BaseAuthConfiguration,
} from 'react-native-app-auth';
import Config from 'react-native-config';

export const ssoLoginConfig: AuthConfiguration = {
  issuer: Config.OIDC_ISSUER,
  clientId: Config.OIDC_CLIENT_ID ?? '',
  clientSecret: Config.OIDC_CLIENT_SECRET,
  redirectUrl: Config.OIDC_REDIRECT_URL ?? '',
  scopes: ['offline_access', 'offline', 'openid'],
  usePKCE: false,
  serviceConfiguration: {
    authorizationEndpoint: Config.OIDC_AUTHORIZATION_ENDPOINT ?? '',
    tokenEndpoint: Config.OIDC_TOKEN_ENDPOINT ?? '',
    revocationEndpoint: Config.OIDC_REVOCATION_ENDPOINT,
  },
};

export const ssoLogoutConfig: BaseAuthConfiguration = {
  issuer: Config.OIDC_ISSUER,
  clientId: Config.OIDC_CLIENT_ID ?? '',
  serviceConfiguration: {
    authorizationEndpoint: Config.OIDC_AUTHORIZATION_ENDPOINT ?? '',
    tokenEndpoint: Config.OIDC_TOKEN_ENDPOINT ?? '',
    revocationEndpoint: Config.OIDC_REVOCATION_ENDPOINT ?? '',
  },
};
