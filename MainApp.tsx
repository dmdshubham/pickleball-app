import React, { useEffect } from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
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
import DarkUIKitTheme from './src/screens/Chats/theme/DarkUIKitTheme';
import { initializeSDKs } from './src/config/sdkManager';
import { unregisterAdjust } from './src/analytics/analytics';
import { ChatEnum } from './src/constants/common';
import { navigate } from './src/utils/navUtils';
import * as screens from './src/constants/screens';
import { ToastProvider } from './src/utils/toastProvider';

const MainApp = () => {
    // can't use this useSelector hook in the App.tsx since it is was getting called before the provider
    // so moved all code from App.tsx to MainApp
    const { userData } = useSelector(
        (state: RootState) => state?.reducer?.getUserDetails,
    );

    useEffect(() => {
        console.log("userData?.uuid", userData?.uuid)
        firebase.initializeApp(firebaseConfig);    
        initializeSDKs(userData);
    
        return () => {
            unregisterAdjust();
        };
    }, []);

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
        <SendbirdUIKitContainer
            appId={`${Config.APP_ID}`}
            chatOptions={{ localCacheStorage: mmkv }}
            platformServices={platformServices}
            userProfile={{ onCreateChannel: handleCreateChannel }}
            styles={{ theme: DarkUIKitTheme }}>
            <SafeAreaProvider>
                <PersistGate loading={null} persistor={persistor}>
                    <ToastProvider>
                        <RootNavigator />
                    </ToastProvider>
                </PersistGate>
            </SafeAreaProvider>
        </SendbirdUIKitContainer>
    );
};

export default MainApp  