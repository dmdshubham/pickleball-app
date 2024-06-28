import { Linking } from 'react-native';
import { Pickleball_Url } from '../constants/labels';

export const openPickleballWebsite = () =>
  Linking.openURL(Pickleball_Url);

export const  isEmailValid = (email: string) => {
  const regex = /^\S+@\S+\.\S+$/;
  return regex.test(email);
};

export const isPasswordValid = (password: string) => {
  return true;
};
