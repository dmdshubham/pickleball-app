import { USER_PROFILE } from '@constants/screens';
import { navigate } from '@utils/navUtils';
import { useEffect } from 'react';
import { Linking } from 'react-native';

export const useHandleUserProfileLink = () => {
  const handleDeepLink = (url: string) => {
    if (url.includes('userProfile')) {
      const idMatch = url.match(/id=([^&]+)/);
      if (idMatch && idMatch[1]) {
        const id = idMatch[1];
        navigate(USER_PROFILE, { userId: id });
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
};
