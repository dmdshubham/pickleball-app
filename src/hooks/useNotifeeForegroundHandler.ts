import { useEffect, useRef } from 'react';
import notifee, { EventType } from '@notifee/react-native';
import { handleNavigationFromData } from '@utils/notificationHandler';
import useAppState from '@hooks/useAppState';
import { Timeout } from '@constants/common';
export const useNotifeeForegroundHandler = (wasHandledInBackground: boolean) => {
  const handledNotificationIds = useRef(new Set());
  const appState = useAppState();

  useEffect(() => {
    const unsubscribe = notifee.onForegroundEvent(({ type, detail }) => {
      if (type === EventType.PRESS && detail?.pressAction?.id === 'USER_TAP') {
        const notificationId = detail?.notification?.id;

        if (!notificationId) return;
        // If it was already handled in background
        if (wasHandledInBackground) {
          wasHandledInBackground = false; // Reset the flag
          return;
        }
        if (handledNotificationIds.current.has(notificationId)) {
          return;
        }
        handledNotificationIds.current.add(notificationId);

        const notificationData = detail?.notification?.data;
        if (!notificationData) return;
        
        //handleNavigationFromData(notificationData);
        // Clean up after a delay
        setTimeout(() => {
          handledNotificationIds.current.delete(notificationId);
        }, Timeout.timeoutHalfSec);
      }
    });

    return unsubscribe;
  }, [appState]);
};
