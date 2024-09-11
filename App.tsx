import React, { useEffect } from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import RootNavigator from './src/navigators/RootNavigator';
import { Provider } from 'react-redux';
import store from './src/redux/store';
import { SendbirdUIKitContainer } from '@sendbird/uikit-react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { platformServices } from './src/services';
import { firebase } from '@react-native-firebase/messaging';
import { firebaseConfig } from './firebaseConfig'; //should be from env, will refactor
import DarkUIKitTheme from './src/screens/Chats/theme/DarkUIKitTheme';
import Config from 'react-native-config';
import branch from 'react-native-branch';

const App = () => {
  useEffect(() => {
    firebase.initializeApp(firebaseConfig);

    // Subscribe to Branch deep link events
    const unsubscribe = branch.subscribe(({ error, params }) => {
      console.log('Branch deep link subscription triggered', params);

      if (error) {
        console.error('Error from Branch: ', error);
        return;
      }

      if (params && params['+clicked_branch_link']) {
        const tokennumber = params['tokennumber']; // Extract the tokennumber
        if (tokennumber) {
          //verifyTokenNumber(tokennumber); OR
          //handleDeepLink(params)
        }
      } else {
        console.log('No Branch deep link clicked');
      }
    });

    return () => {
      unsubscribe();
    };
  }, []);

  const handleDeepLink = params => {
    console.log('Handling deep link with data: ', params);
    // Add your deep link handling logic here
  };

  return (
    <SendbirdUIKitContainer
      appId={`${Config.APP_ID}`}
      chatOptions={{ localCacheStorage: AsyncStorage }}
      platformServices={platformServices}
      styles={{ theme: DarkUIKitTheme }}>
      <SafeAreaProvider>
        <Provider store={store}>
          <RootNavigator />
        </Provider>
      </SafeAreaProvider>
    </SendbirdUIKitContainer>
  );
};

export default App;
