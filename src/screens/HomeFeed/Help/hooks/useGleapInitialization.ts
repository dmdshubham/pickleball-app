import { useEffect } from 'react';
import Gleap from 'react-native-gleapsdk';
import messaging from '@react-native-firebase/messaging';
import Config from 'react-native-config';

const GleapInitialization = () => {
  useEffect(() => {
    Gleap.initialize(Config.GLEAP_TOKEN + ''); // prod key
    Gleap.registerListener('registerPushMessageGroup', topic => {
      messaging()
        .subscribeToTopic(topic)
        .then(() => console.log('Subscribed to topic!'));
    });

    Gleap.registerListener('unregisterPushMessageGroup', topic => {
      messaging()
        .unsubscribeFromTopic(topic)
        .then(() => console.log('Subscribed to topic!'));
    });
    return () => {
      Gleap.registerListener('unregisterPushMessageGroup', topic => {
        messaging()
          .unsubscribeFromTopic(topic)
          .then(() => console.log('Unsubscribed to topic!'));
      });
    };
  }, []);
};

export default GleapInitialization;
