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
import { PersistGate } from 'redux-persist/integration/react';
import {emailVerification} from './src/apis/Services/authApiService';

const App = () => {
  useEffect(() => {
    firebase.initializeApp(firebaseConfig);
  }, []);

  // const verifyTokenNumber = async tokennumber => {
  //   try {
  //     const response = await fetch(
  //       `https://dev-api.pbgo.io/v1/users/sso/validate-email/${tokennumber}`,
  //     );
  //     const result = await response.json();
  //     console.log('Result ->', result);
  //     if (result.success) {
  //       await storeData('verificationScreen', 'true');
  //       console.log(await retrieveData('verificationScreen'));
  //     } else {
  //       await storeData('verificationScreen', 'false');
  //       console.log(await retrieveData('verificationScreen'));
  //     }
  //   } catch (error) {
  //     await storeData('verificationScreen', 'false');
  //     console.log(await retrieveData('verificationScreen'));
  //   }
  // };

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
