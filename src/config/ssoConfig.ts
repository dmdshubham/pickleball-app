import {
  AuthConfiguration,
  BaseAuthConfiguration,
} from 'react-native-app-auth';
import OIDSConfig from '../../src/config/oidcDevManager.json';

export const ssoLoginConfig: AuthConfiguration = {
  issuer: OIDSConfig.issuer,
  clientId: OIDSConfig.clientId,
  clientSecret: OIDSConfig.clientSecret,
  redirectUrl: OIDSConfig.redirectUrl,
  scopes: OIDSConfig.scopes_supported,
  usePKCE: false,
  serviceConfiguration: {
    authorizationEndpoint: OIDSConfig.authorization_endpoint,
    tokenEndpoint: OIDSConfig.token_endpoint,
    revocationEndpoint: OIDSConfig.revocation_endpoint,
  },
};

export const ssoLogoutConfig: BaseAuthConfiguration = {
  issuer: OIDSConfig.issuer,
  clientId: OIDSConfig.clientId,
  serviceConfiguration: {
    authorizationEndpoint: OIDSConfig.authorization_endpoint,
    tokenEndpoint: OIDSConfig.token_endpoint,
    revocationEndpoint: OIDSConfig.revocation_endpoint,
  },
};
