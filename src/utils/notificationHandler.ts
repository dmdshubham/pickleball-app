import { navigate } from './navUtils';
import { FRIENDS, GAME_DETAILS, NOTIFICATIONS, REQUEST_LIST } from '@constants/screens';
import { AppStateEnum } from '@enums/ENUM';
import { AppStateType } from '@hooks/useAppState';
import { isiOS } from '@constants/platform';

export const handleNotification = (notification, appState: AppStateType) => {
  const notificationData = isiOS
    ? notification?.userInfo?.data
    : notification?.data;

  if (!notificationData) return;

  console.log('notificationData', notificationData);

  const isTypeGame = notificationData?.type === '4001' || notificationData?.type === 4001;
  const gameId = notificationData?.game_id;

  if (!isTypeGame || !gameId) return;

  const goToGameDetails = () => {
    navigate(GAME_DETAILS, {
      gameId,
      isOrganizer:
        notificationData?.is_organizer === 'true' || notificationData?.is_organizer === true,
      gameDayId: notificationData?.game_day_id || '',
      categoryId: notificationData?.category_id || '',
    });
  };

  const goToNotificationsListing = () => navigate(NOTIFICATIONS);
  const goToFriendsRequest = () => navigate(REQUEST_LIST);
  const goToFriendsListing = () => navigate(FRIENDS);

  // Case 1: Tapped from background/inactive notification tray → go to screen directly
  if (appState === AppStateEnum.BACKGROUND || appState === AppStateEnum.INACTIVE) {
    const allowedEventTypes = ['1', '2', '3', '6', '7', '9'];
    const eventType = notificationData?.event_type;

    if (allowedEventTypes.includes(eventType)) {
      goToGameDetails();
    } else if (eventType === '4') {
      goToFriendsRequest();
    } else if (eventType === '5') {
      goToFriendsListing();
    } else {
      goToNotificationsListing();
    }
    return;
  }

  // TODO: will revisit this once in-app notifications integrted
  // Case 2: App is active → show alert
  //   if (appState === AppStateEnum.ACTIVE) {
  //     const alertTitle = isiOS
  //       ? notification?.userInfo?.aps?.alert?.title
  //       : notification?.title || notification?.data?.title || 'Game Notification';

  //     const alertBody = isiOS
  //       ? notification?.userInfo?.aps?.alert?.body
  //       : notification?.body || notification?.data?.body || 'You have a new game update.';

  //     Alert.alert(alertTitle, alertBody, [
  //       { text: 'View Game', onPress: goToGameDetails },
  //       { text: 'Dismiss', style: 'cancel' },
  //     ]);
  //   }
};
