import { Links } from '@constants/links';
import { Linking } from 'react-native';

export const openEmailClient = () => {
  const url = Links.EMAIL_OPEN_LINK;
  Linking.openURL(url)
    .then(supported => {
      if (supported) {
        return Linking.openURL(url);
      }
    })
    .catch(err => console.error('An error occurred', err));
};
