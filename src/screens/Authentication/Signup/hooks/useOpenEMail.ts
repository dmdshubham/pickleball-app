import { Links } from '@constants/links';
import { LOGIN_IN } from '@constants/screens';
import { Linking } from 'react-native';

export const openEmailClient = ({ navigation }) => {
  const url = Links.EMAIL_OPEN_LINK;
  Linking.openURL(url)
    .then(supported => {
      if (supported) {
        return Linking.openURL(url);
      }
    })
    .catch(err => console.error('An error occurred', err));
  navigation.navigate(LOGIN_IN);
};
