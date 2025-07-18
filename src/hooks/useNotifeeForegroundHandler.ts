import { useEffect, useRef } from 'react';
import notifee, { EventType } from '@notifee/react-native';
import { handleNavigationFromData } from '@utils/notificationHandler';
import useAppState from '@hooks/useAppState';
import { Timeout } from '@constants/common';

export const useNotifeeForegroundHandler = () => {
  const handledNotificationIds = useRef(new Set());
  const appState = useAppState();

  useEffect(() => {
    const unsubscribe = notifee.onForegroundEvent(({ type, detail }) => {
      if (type === EventType.PRESS && detail?.pressAction?.id === 'USER_TAP') {
        const notificationId = detail?.notification?.id;
        if (!notificationId || handledNotificationIds.current.has(notificationId)) return;

        handledNotificationIds.current.add(notificationId);

        const notificationData = detail?.notification?.data;
        if (!notificationData) return;

        //Navigate on user tap
        setTimeout(() => {
          handleNavigationFromData(notificationData);
        }, Timeout.timeoutHalfSec);
      }
    });

    return unsubscribe;
  }, [appState]);
};
