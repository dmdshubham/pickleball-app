import { useEffect } from 'react';
import Gleap from 'react-native-gleapsdk';
import messaging from '@react-native-firebase/messaging';
import { useTranslation } from 'react-i18next';
import { GleapInitializationEnum } from '@enums/ENUM';

const GleapInitialization = () => {
  useEffect(() => {
    Gleap.registerListener(
      GleapInitializationEnum.REGISTER_PUSH_MESSAGE_GROUP,
      topic => {
        messaging().subscribeToTopic(topic);
      },
    );
    return () => {
      Gleap.registerListener(
        GleapInitializationEnum.UNREGISTER_PUSH_MESSAGE_GROUP,
        topic => {
          messaging().unsubscribeFromTopic(topic);
        },
      );
    };
  }, []);
};

export default GleapInitialization;
