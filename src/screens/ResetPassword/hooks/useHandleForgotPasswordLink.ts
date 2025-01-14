import { SIGNUP_PASSWORD } from '@constants/screens';
import { navigate } from '@utils/navUtils';
import { useEffect, useState } from 'react';
import { Linking } from 'react-native';

export const useHandleForgotPasswordLink = () => {
  const [secretId, setSecretId] = useState(null);
  const handleDeepLink = (url: string) => {
    const queryString = url.split('?')[1];
    if (queryString) {
      const params = queryString.split('&').reduce((acc, param) => {
        const [key, value] = param.split('=');
        acc[key] = value;
        return acc;
      }, {});
      if (params.op === 'forgot-password') {
        const secret = params.secret;

        if (secret) {
          setSecretId(secretId);
          navigate(SIGNUP_PASSWORD, {
            changePassword: true,
            secret: secret,
          });
          console.log(`Found secret: ${secret}`);
        }
      }
    }
  };

  useEffect(() => {
    const handleInitialLink = async () => {
      try {
        const initialUrl = await Linking.getInitialURL();
        if (initialUrl) {
          handleDeepLink(initialUrl);
        }
      } catch (error) {}
    };
    const handleLinkEvent = (event: { url: string }) => {
      handleDeepLink(event.url);
    };
    handleInitialLink();
    const subscription = Linking.addEventListener('url', handleLinkEvent);
    return () => {
      subscription.remove();
    };
  }, []);
  return { secretId };
};
