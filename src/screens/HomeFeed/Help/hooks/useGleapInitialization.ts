import { useEffect } from 'react';
import Gleap from 'react-native-gleapsdk';
import messaging from '@react-native-firebase/messaging';
import Config from 'react-native-config';
import { alertBox } from '@utils/commonUtils';
import { useTranslation } from 'react-i18next';
import { GleapInitializationEnum } from '@enums/ENUM';

const GleapInitialization = () => {
  const { t } = useTranslation();
  useEffect(() => {
    Gleap.initialize(Config.GLEAP_TOKEN + ''); // prod key
    Gleap.registerListener(
      GleapInitializationEnum.REGISTER_PUSH_MESSAGE_GROUP,
      topic => {
        messaging()
          .subscribeToTopic(topic)
          .then(() =>
            alertBox({
              title: t('Labels.myAccount.subscribed'),
              message: t('Labels.myAccount.subscribedToGleap'),
            }),
          );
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
