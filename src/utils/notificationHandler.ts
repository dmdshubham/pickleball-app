import { navigate } from './navUtils';
import { FRIENDS, GAME_DETAILS, NOTIFICATIONS, REQUEST_LIST } from '@constants/screens';
import { AppStateEnum } from '@enums/ENUM';
import { AppStateType } from '@hooks/useAppState';
import { isiOS } from '@constants/platform';
import * as screen from '@constants/screens';

export const handleNotification = (notification, appState: AppStateType) => {
  const notificationData = isiOS
    ? notification?.userInfo?.data
    : notification?.data;

  if (!notificationData) return;


  const goToGameDetails = () => {
    navigate(GAME_DETAILS, {
      gameId: notificationData?.game_id,
      isOrganizer:
        notificationData?.is_organizer === 'true' || notificationData?.is_organizer === true,
      gameDayId: notificationData?.game_day_id || '',
      categoryId: notificationData?.category_id || '',
    });
  };

  const goToNotificationsListing = () => navigate(NOTIFICATIONS);

  const goToFriendsRequest = () => navigate(screen.USER_PROFILE_NAVIGATOR, {
    screen: screen.REQUEST_LIST,
  });

  const goToFriendsListing = () => navigate(screen.USER_PROFILE_NAVIGATOR, {
    screen: screen.FRIENDS,
  });

  // Case 1: Tapped from background/inactive notification tray → go to screen directly
  if (appState === AppStateEnum.BACKGROUND || appState === AppStateEnum.INACTIVE) {
    const eventType = Number(notificationData?.event_type);
    const type = Number(notificationData?.type);
    const gameId = notificationData?.game_id;
    const allowedGameEventTypes = [1, 2, 3, 6, 7, 9];

    if (allowedGameEventTypes.includes(eventType) && gameId) {
      goToGameDetails();
    } else if (eventType === 4) {
      goToFriendsRequest();
    } else if (eventType === 5) {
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

