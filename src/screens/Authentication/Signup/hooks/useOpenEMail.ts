import { Linking } from 'react-native';
import { Labels } from '@constants/labels';
import { Links } from '@constants/links';
import { LOGIN_IN } from '@constants/screens';
import { NavigationProps } from '@types/navigationTypes';

export const openEmailClient = ({ navigation }: NavigationProps) => {
  const url = Links.EMAIL_OPEN_LINK;
  Linking.openURL(url)
    .then(supported => {
      if (supported) {
        return Linking.openURL(url);
      }
    })
    .catch(err => console.error(Labels.onboarding.Open_Email_Error, err));
  navigation.navigate(LOGIN_IN);
};
