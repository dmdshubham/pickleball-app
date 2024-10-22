import { useEffect, useState } from 'react';
import { Alert, Platform } from 'react-native';
import { check, PERMISSIONS, RESULTS } from 'react-native-permissions';
import useAppState from './useAppState';
import { AppStateEnum } from '@enums/ENUM';
import { Buttons, Labels } from '@constants/labels';

const useLocationPermission = () => {
  const [hasPermission, setHasPermission] = useState(false);
  const appState = useAppState();

  const checkLocationPermission = async () => {
    const permission = Platform.select({
      ios: PERMISSIONS.IOS.LOCATION_WHEN_IN_USE,
      android: PERMISSIONS.ANDROID.ACCESS_FINE_LOCATION,
    });

    const result = await check(permission);

    if (result === RESULTS.GRANTED) {
      setHasPermission(true);
    } else if (result === RESULTS.DENIED || result === RESULTS.BLOCKED) {
      setHasPermission(false);
      Alert.alert(
        Labels.locationAlert.Title,
        Labels.locationAlert.Message,
        [{ text: Buttons.OK }]
      );
    } else {
      setHasPermission(false);
    }
  };

  useEffect(() => {
    if (appState === AppStateEnum.ACTIVE) {
      // Just recheck location permission when the app is active
      checkLocationPermission();
    }
  }, [appState]);

  return hasPermission;
};

export default useLocationPermission;
