import { Alert, Linking } from 'react-native';
import Geolocation from '@react-native-community/geolocation';
import { Buttons, Labels } from '../constants/labels';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Keys } from '../constants/common';
import { Links } from '@constants/links';
import { Affirmatives } from '@enums/ENUM';

export const openPickleballWebsite = () =>
  Linking.openURL(Links.Pickleball_Url);

export const isEmailValid = (email: string) => {
  const regex =
    /^[A-Za-z0-9](?!.*\.\.)[A-Za-z0-9._%+-]*@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;
  return regex.test(email);
};

export const isStringOnly = (str: string) => {
  const regex = /^[A-Za-z]+( [A-Za-z]+)?$/;
  return regex.test(str);
};

export const isPasswordValid = (password: string) => {
  const regex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{8,}$/;
  return regex.test(password);
};

export const storeData = async (key: string, value: string) => {
  try {
    await AsyncStorage.setItem(key, value);
  } catch (error) {
    // Error saving data
  }
};
export const retrieveData = async (key: string) => {
  try {
    const value = await AsyncStorage.getItem(key);
    if (value !== null) {
      return value;
    }
  } catch (error) {
    // Error retrieving data
  }
};

export const allowLocationAccess = ({ navigateToStep1 }) => {
  let isPermissionGranted = Affirmatives.NO;
  Geolocation.requestAuthorization(
    () => {
      isPermissionGranted = Affirmatives.YES;
      navigateToStep1();
      storeData(Keys.LOCATION_PERMISSION, isPermissionGranted);
    },
    () => {
      storeData(Keys.LOCATION_PERMISSION, isPermissionGranted);
      Alert.alert(
        Labels.onboarding.Location_Permission,
        Labels.onboarding.Location_Permission_Message,
        [
          {
            text: Buttons.CANCEL,
            style: 'cancel',
          },
          { text: Buttons.OK, onPress: () => navigateToStep1() },
        ],
      );
    },
  );
  return isPermissionGranted;
};

export const requestPermission = () => {
  const isLocationPermission = retrieveData(Keys.LOCATION_PERMISSION);
  return isLocationPermission;
};

export const onChangeText = (
  value: string,
  setValue: { (value: string | undefined): void },
) => {
  const regex = /^\d{0,1}(\.\d{0,1})?$/;
  if (regex.test(value) || value === '') {
    const numericValue = parseFloat(value);

    if (numericValue > 5.5) {
      setValue('5+');
    } else {
      setValue(value);
    }
  }
};
