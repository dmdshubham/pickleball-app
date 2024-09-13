import React, { useEffect } from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import RootNavigator from './src/navigators/RootNavigator';
import { Provider } from 'react-redux';
import store, { persistor } from './src/redux/store';
import { SendbirdUIKitContainer } from '@sendbird/uikit-react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { platformServices } from './src/services';
import { firebase } from '@react-native-firebase/messaging';
import { firebaseConfig } from './firebaseConfig'; //should be from env, will refactor
import DarkUIKitTheme from './src/screens/Chats/theme/DarkUIKitTheme';
import Config from 'react-native-config';
import branch from 'react-native-branch';
import { navigate } from './src/utils/navUtils';
import { PersistGate } from 'redux-persist/integration/react';

const App = () => {
  useEffect(() => {
    defaultCheckVerification();
    firebase.initializeApp(firebaseConfig);

    // Subscribe to Branch deep link events
    const unsubscribe = branch.subscribe(({ error, params }) => {
      console.log('Branch deep link subscription triggered', params);

      if (error) {
        console.error('Error from Branch: ', error);
        return;
      }

      if (params && params['+non_branch_link']) {
        // currently branch link is non branch link we should configure properly
        const isVerificationLink = params['+non_branch_link']
          .toString()
          .includes('pickleballgo://emailverification/');

        if (isVerificationLink) {
          const tokennumber = params['+non_branch_link']
            .toString()
            .replace('pickleballgo://emailverification/', '');
          if (tokennumber) {
            verifyTokenNumber(tokennumber);
          }
        } else {
          console.log('No Branch deep link clicked');
        }
      }
    });

    return () => {
      unsubscribe();
    };
  }, []);

  const defaultCheckVerification = async () => {
    const savedVerification = await AsyncStorage.setItem(
      'verificationScreen',
      'false',
    );
    const checkVerification = await AsyncStorage.getItem('verificationScreen');
    console.log('savedVerification', checkVerification);
  };

  const verifyTokenNumber = async tokennumber => {
    try {
      const response = await fetch(
        `https://dev.pickleball.net/emailverification/${tokennumber}`,
      );
      const result = await response.json();
      if (result.success) {
        const savedVerification = await AsyncStorage.setItem(
          'verificationScreen',
          'true',
        );
        // navigate('VerificationSuccessScreen');
      } else {
        const savedVerification = await AsyncStorage.setItem(
          'verificationScreen',
          'false',
        );
        // navigate('VerificationErrorScreen');
      }
    } catch (error) {
      const savedVerification = await AsyncStorage.setItem(
        'verificationScreen',
        'false',
      );
      console.log('savedVerification', savedVerification);
    }
  };

  return (
    <SendbirdUIKitContainer
      appId={`${Config.APP_ID}`}
      chatOptions={{ localCacheStorage: AsyncStorage }}
      platformServices={platformServices}
      styles={{ theme: DarkUIKitTheme }}>
      <SafeAreaProvider>
        <Provider store={store}>
          <PersistGate loading={null} persistor={persistor}>
            <RootNavigator />
          </PersistGate>
        </Provider>
      </SafeAreaProvider>
    </SendbirdUIKitContainer>
  );
};

export default App;
