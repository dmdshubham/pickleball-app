import React, { useEffect, useState } from 'react';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Platform, StatusBar, View } from 'react-native';
import { useSelector } from 'react-redux';
import { SendbirdUIKitContainer } from '@sendbird/uikit-react-native';
import Config from 'react-native-config';
import { MMKV } from 'react-native-mmkv';
import { PersistGate } from 'redux-persist/integration/react';
import { firebase } from '@react-native-firebase/messaging';
import { SendbirdGroupChannel } from '@sendbird/uikit-utils';
import RootNavigator from './src/navigators/RootNavigator';
import store, { persistor, RootState } from './src/redux/store';
import { platformServices } from './src/services';
import { firebaseConfig } from './firebaseConfig';
import LightUIKitTheme from './src/screens/Chats/theme/LightUIKitTheme';
import { initializeSDKs } from './src/config/sdkManager';
import { unregisterAdjust } from './src/analytics/analytics';
import {
  ChatEnum,
  Color,
  Dimension,
  Timeout,
  ToastEnumType,
} from './src/constants/common';
import { navigate } from './src/utils/navUtils';
import * as screens from './src/constants/screens';
import { ToastModal, ToastProvider } from './src/utils/toastProvider';
import { SignupPopupProvider } from './src/utils/SignupPopupProvider';
import useLocationPermission from './src/hooks/useLocationPermission';
import DeviceInfo from 'react-native-device-info';
import { check, PERMISSIONS, RESULTS } from 'react-native-permissions';
import useAppState from './src/hooks/useAppState';
import { AppStateEnum, STORAGE_KEYS, Themes } from './src/enums/ENUM';
import { useTheme } from './src/styles/theme/ThemeProvider';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useCheckAppVersion } from './src/hooks/useCheckAppVersion';
const MainApp = () => {
  // can't use this useSelector hook in the App.tsx since it is was getting called before the provider
  // so moved all code from App.tsx to MainApp
  const { userData } = useSelector(
    (state: RootState) => state?.reducer?.getUserDetails,
  );
  const { setThemeMode } = useTheme();
  const [isAppUpdateModalShow, setAppUpdateModalShow] = useState(false);
  const { isUpdateAvailable, latestVersion, openStore } = useCheckAppVersion();

  const { updateLocationPermission, updateLoadHomeFeed } =
    useLocationPermission();
  const appState = useAppState();
  const insets = useSafeAreaInsets();
  useEffect(() => {
    if (isUpdateAvailable) {
      setTimeout(() => {
        setAppUpdateModalShow(true);
      }, Timeout.timeout5Sec);
    }
  }, [isUpdateAvailable]);
  useEffect(() => {
    const loadStoredPreferences = async () => {
      try {
        const storedIsAutomatic = await AsyncStorage.getItem(
          STORAGE_KEYS.IS_AUTOMATIC,
        );
        const storedDarkMode = await AsyncStorage.getItem(STORAGE_KEYS.IS_DARK);

        if (storedIsAutomatic !== null && JSON.parse(storedIsAutomatic)) {
          setThemeMode(Themes.SYSTEM);
        } else if (storedDarkMode !== null) {
          setThemeMode(JSON.parse(storedDarkMode) ? Themes.DARK : Themes.LIGHT);
        }
      } catch (error) {}
    };

    loadStoredPreferences();
  }, [setThemeMode]);

  useEffect(() => {
    firebase.initializeApp(firebaseConfig);
    initializeSDKs(userData);
    updateLoadHomeFeed(false);
    return () => {
      unregisterAdjust();
    };
  }, []);

  useEffect(() => {
    const checkLocationPermission = async () => {
      const gpsEnabled = await DeviceInfo.isLocationEnabled();

      if (!gpsEnabled) {
        updateLocationPermission(false);
        return;
      }
      const permission = Platform.select({
        ios: PERMISSIONS.IOS.LOCATION_WHEN_IN_USE,
        android: PERMISSIONS.ANDROID.ACCESS_FINE_LOCATION,
      });

      const result = await check(permission);

      if (result === RESULTS.GRANTED) {
        updateLocationPermission(true);
      } else if (result === RESULTS.DENIED || result === RESULTS.BLOCKED) {
        updateLocationPermission(false);
      } else {
        updateLocationPermission(false);
      }
    };

    if (appState === AppStateEnum.ACTIVE) {
      // Just recheck location permission when the app is active
      checkLocationPermission();
    }
  }, [appState]);

  const mmkv = new MMKV();

  const handleCreateChannel = async (channel: SendbirdGroupChannel) => {
    try {
      await channel.updateChannel({
        name: ChatEnum.PrivateChat,
        isDistinct: true,
        isDiscoverable: false,
        isPublic: false,
        customType: ChatEnum.PrivateChat,
      });
      navigate(screens.GROUP_CHANNEL, { channelUrl: channel.url });
    } catch (error) {
      console.error('Error updating channel with custom parameters:', error);
    }
  };

  return (
    <View
      style={{
        flex: Dimension.xxxxSmall2,
        paddingTop: insets.top,
        backgroundColor: Color.white,
      }}>
      <StatusBar
        translucent
        barStyle="dark-content"
        backgroundColor={Color.white}
      />
      <SendbirdUIKitContainer
        appId={`${Config.APP_ID}`}
        chatOptions={{ localCacheStorage: mmkv }}
        platformServices={platformServices}
        userProfile={{ onCreateChannel: handleCreateChannel }}
        styles={{ theme: LightUIKitTheme }}>
        <PersistGate loading={null} persistor={persistor}>
          <ToastProvider>
            <SignupPopupProvider>
              <RootNavigator />
            </SignupPopupProvider>
          </ToastProvider>
        </PersistGate>
      </SendbirdUIKitContainer>
      {isAppUpdateModalShow ? (
        <ToastModal
          message={{
            message: 'Labels.common.updateAvailableMsg',
            type: ToastEnumType.appUpdate,
            onHide: () => setAppUpdateModalShow(false),
          }}
          onHide={() => {
            setAppUpdateModalShow(false);
            openStore();
          }}
        />
      ) : null}
      {}
    </View>
  );
};

export default MainApp;
