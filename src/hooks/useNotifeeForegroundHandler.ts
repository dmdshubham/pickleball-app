import { useEffect, useRef } from 'react';
import notifee, { EventType } from '@notifee/react-native';
import { handleNavigationFromData } from '@utils/notificationHandler';
import useAppState from './useAppState';
import { Timeout } from '@constants/common';
const appState = useAppState();

export const useNotifeeForegroundHandler = () => {
  const handledNotificationIds = useRef(new Set());

  useEffect(() => {
    const unsubscribe = notifee.onForegroundEvent(({ type, detail }) => {
      if (type === EventType.PRESS && detail?.pressAction?.id === 'USER_TAP') {
        const notificationId = detail?.notification?.id;
        if (!notificationId || handledNotificationIds.current.has(notificationId)) return;

        handledNotificationIds.current.add(notificationId);

        const notificationData = detail?.notification?.data;
        if (notificationData) {
          handleNavigationFromData(notificationData);
        }

        // Remove from handled after short delay to prevent duplicates
        setTimeout(() => {
          handledNotificationIds.current.delete(notificationId);
        }, Timeout.timeoutHalfSec);
      }
    });

    return unsubscribe;
  }, [appState]);
};
