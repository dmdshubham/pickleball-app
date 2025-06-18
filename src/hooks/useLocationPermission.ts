import { AppStateEnum } from '@enums/ENUM';
import { useEffect, useState } from 'react';
import { Platform } from 'react-native';
import { check, PERMISSIONS, RESULTS } from 'react-native-permissions';
import useAppState from './useAppState';
import DeviceInfo from 'react-native-device-info';

const useLocationPermission = () => {
  const [hasPermission, setHasPermission] = useState(false);
  const [isPermissionChecked, setIsPermissionChecked] = useState(false);
  const appState = useAppState();

  const checkLocationPermission = async () => {
    const gpsEnabled = await DeviceInfo.isLocationEnabled();

    if (!gpsEnabled) {
      setHasPermission(false);
      setIsPermissionChecked(true); // Mark that permission has been checked
      return;
    }
    const permission = Platform.select({
      ios: PERMISSIONS.IOS.LOCATION_WHEN_IN_USE,
      android: PERMISSIONS.ANDROID.ACCESS_FINE_LOCATION,
    });

    const result = await check(permission);

    if (result === RESULTS.GRANTED) {
      setHasPermission(true);
    } else if (result === RESULTS.DENIED || result === RESULTS.BLOCKED) {
      setHasPermission(false);
    } else {
      setHasPermission(false);
    }
    setIsPermissionChecked(true); // Mark that permission has been checked
  };

  useEffect(() => {
    if (appState === AppStateEnum.ACTIVE) {
      // Just recheck location permission when the app is active
      checkLocationPermission();
    }
  }, [appState]);

  // Return hasPermission only when permission check is completed
  return isPermissionChecked ? hasPermission : null;
};

export default useLocationPermission;
