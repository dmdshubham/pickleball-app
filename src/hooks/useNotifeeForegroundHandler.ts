import { useEffect } from 'react';
import notifee, { EventType } from '@notifee/react-native';
import { handleNavigationFromData } from '@utils/notificationHandler';

export default function useNotifeeEvents() {

  useEffect(() => {
    const unsubscribe = notifee.onForegroundEvent(({ type, detail }) => {
      if (
        type === EventType.PRESS &&
        detail.notification?.data
      ) {
        handleNavigationFromData(detail.notification.data);
      }
    });

    notifee.getInitialNotification()
      .then(initial => {
        if (initial?.notification?.data) {
          handleNavigationFromData(initial.notification.data);
        }
      });

    return () => unsubscribe();
  }, []);
}
