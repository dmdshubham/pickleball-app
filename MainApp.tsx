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
import RNPusherPushNotifications from 'react-native-pusher-push-notifications';
import { isiOS } from './src/constants/platform';

const MainApp = () => {
    // can't use this useSelector hook in the App.tsx since it is was getting called before the provider
    // so moved all code from App.tsx to MainApp
    const { userData } = useSelector(
        (state: RootState) => state?.reducer?.getUserDetails,
    );

    useEffect(() => {
        firebase.initializeApp(firebaseConfig);
        // TODO: time being i am commenting this else it will triggers unnecessory bg geo location events
        // utility function for background geolocation
        // const cleanupBackgroundGeolocation = configureBackgroundGeolocation();
        // Cleanup on unmount
        // return cleanupBackgroundGeolocation;
        RNPusherPushNotifications.setInstanceId(`${Config.BEAM_INSANCE_ID}`);
        console.log(`beam id ${Config.BEAM_INSANCE_ID}`)
        RNPusherPushNotifications.on('registered', () => { // TODO: this is just for testing purpose need to replace it properly with topic
            subscribe('debug-donuts');
          });
        RNPusherPushNotifications.on('notification', handleNotification);
        RNPusherPushNotifications.setOnSubscriptionsChangedListener(onSubscriptionsChanged);
        initializeSDKs(userData);
        return () => {
            unregisterAdjust();
        };
    }, []);

    /** TODO: need to replace consoles here, timebeing added those for debugging */
    const subscribe = (interest: string): void => {
        RNPusherPushNotifications.subscribe(
            interest,
            (statusCode, response) => {
                console.error(statusCode, response);
            },
            () => {
                console.log(`CALLBACK: Subscribed to ${interest}`);
            }
        );
    };

    /** TODO: need to replace consoles here, timebeing added those for debugging */
    const onSubscriptionsChanged = (interests: string[]): void => {
        console.log(interests);
    }

    // Handle notifications received
    const handleNotification = notification => {
        console.log(notification);

        // iOS app specific handling
        if (isiOS) {
            switch (notification.appState) {
                case 'inactive':
                // inactive: App came in foreground by clicking on notification.
                //           Use notification.userInfo for redirecting to specific view controller
                case 'background':
                // background: App is in background and notification is received.
                //             You can fetch required data here don't do anything with UI
                case 'active':
                // App is foreground and notification is received. Show a alert or something.
                default:
                    break;
            }
        } else {
            // console.log("android handled notification...");
        }
    }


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