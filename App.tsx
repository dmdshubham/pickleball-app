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
import { SafeAreaView } from 'react-native';
import globalStyles from './src/styles/globalStyles';

const App = () => {
  useEffect(() => {
    firebase.initializeApp(firebaseConfig);
  }, []);

  const renderHeader = () => null;
  return (
    <SendbirdUIKitContainer
      appId={`${Config.APP_ID}`}
      chatOptions={{ localCacheStorage: AsyncStorage }}
      platformServices={platformServices}
      styles={{ theme: DarkUIKitTheme, HeaderComponent: renderHeader }}>
      <SafeAreaProvider>
        <Provider store={store}>
          <PersistGate loading={null} persistor={persistor}>
            <SafeAreaView style={globalStyles.safeAreaView}>
              <RootNavigator />
            </SafeAreaView>
          </PersistGate>
        </Provider>
      </SafeAreaProvider>
    </SendbirdUIKitContainer>
  );
};

export default App;
