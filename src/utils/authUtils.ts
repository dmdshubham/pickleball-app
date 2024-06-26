import { Linking } from 'react-native';
import { Pickleball_Url } from '../constants/labels';

export const openPickleballWebsite = () =>
  Linking.openURL(Pickleball_Url);
