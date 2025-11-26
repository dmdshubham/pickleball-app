import { Image, TouchableOpacity, View } from 'react-native';
import Text from '@components/Text';
import {
  ButtonRole,
  Color,
  CountInt,
  DateFormat,
  Durations,
  Fonts,
  FontSizes,
  Opacity,
  Spacing,
} from '@constants/common';
import { createStyles } from '../styles';
import moment from 'moment-timezone';
import { BracketBuilderEnum, NotificationTypes } from '@enums/ENUM';
import Button from '@components/Button';
import { useTheme } from '@styles/theme/ThemeProvider';
import ReminderNotiIcon from '@assets/images/reminderNotiIcon';
import UpdateLocationNotiIcon from '@assets/images/updateLocationNotiIcon';
import CancelNotiIcon from '@assets/images/cancelNotiIcon';
import { DefaultUserImg } from '@assets/images';
import { useDispatch, useSelector } from 'react-redux';
import {
  clearhandleRequestState,
  handleRequest,
} from '@screens/UserProfile/reducers/handleRequestSlice';
import { navigate } from '@utils/navUtils';
import {
  BRACKET_PICKUP_PICKLEBALL,
  FRIENDS,
  GAME_DETAILS,
  MY_GAMES,
  NOTIFICATIONS,
  PICKUP_CREATED_GAMES,
  RECORD_YOUR_GAMES,
  REQUEST_LIST,
  USER_PROFILE,
  USER_PROFILE_NAVIGATOR,
} from '@constants/screens';
import Ball from '@assets/images/ball';
import { useEffect, useState } from 'react';
import { RootState } from '@redux/store';
import { ShowGlobalToast } from '@utils/toastProvider';

interface NotificationTileProps {
  title: string;
  date: string;
  userImage: string;
  type: number;
  isOpened: boolean;
  onPressNotification: () => void;
}

const NotificationTile = ({
  title,
  date,
  userImage,
  type,
  isOpened,
  onPressNotification,
  location,
  uuid,
  userName,
  parsedMetadata,
  isPendingRequest,
}: NotificationTileProps) => {
  const deviceTimezone = moment.tz.guess();
  const [isDisabled, setDisabled] = useState(false);
  const { theme } = useTheme();
  const dispatch = useDispatch();
  const styles = createStyles(theme);

  const getNotificationIcon = (type: number) => {
    switch (type) {
      case NotificationTypes.GAME_REMINDER_NOTIFICATION:
        return <ReminderNotiIcon />;
      case NotificationTypes.GAME_TIME_LOCATION_UPDATE_NOTIFICATION:
        return <UpdateLocationNotiIcon />;
      case NotificationTypes.GAME_DELETE_NOTIFICATION:
        return <CancelNotiIcon />;
      case NotificationTypes.FRIEND_INVITATION_ACCEPTED_NOTIFICATION:
      case NotificationTypes.FRIEND_INVITATION_NOTIFICATION:
      case NotificationTypes.GAME_INVITATION_ACCEPTED_NOTIFICATION:
      case NotificationTypes.GAME_INVITATION_DECLINED_NOTIFICATION:
      case NotificationTypes.GAME_INVITATION_NOTIFICATION:
        if (userImage) {
          return (
            <Image style={styles.imageStyle} source={{ uri: userImage }} />
          );
        } else {
          return <DefaultUserImg />;
        }

      case NotificationTypes.MATCH_RESULT_UPDATE_NOTIFICATION:
      case NotificationTypes.GAME_CANCELED_NOTIFICATION:
        return <Ball />;
      default:
        return <DefaultUserImg />;
    }
  };
  const getTitle = (type: number) => {
    switch (type) {
      case NotificationTypes.GAME_REMINDER_NOTIFICATION:
        return 'Labels.notification.reminder' + title;
      case NotificationTypes.GAME_TIME_LOCATION_UPDATE_NOTIFICATION:
        return 'Labels.notification.updatedLocation' + title;
      case NotificationTypes.GAME_DELETE_NOTIFICATION:
        return title;
      case NotificationTypes.FRIEND_INVITATION_NOTIFICATION:
        return 'You have a new Friend request from ' + userName;
      case NotificationTypes.FRIEND_INVITATION_ACCEPTED_NOTIFICATION:
      case NotificationTypes.GAME_INVITATION_ACCEPTED_NOTIFICATION:
      case NotificationTypes.GAME_INVITATION_DECLINED_NOTIFICATION:
      case NotificationTypes.GAME_INVITATION_NOTIFICATION:
      case NotificationTypes.GAME_CANCELED_NOTIFICATION:
        return title;

      default:
        return title;
    }
  };

  const confirmFriendRequest = () => {
    setDisabled(true);
    const params = {
      friend_user_id: uuid,
      approve: true,
    };
    setTimeout(() => {
      dispatch(handleRequest(params));
      onPressNotification();
    }, Durations.Low);
  };
  const handleDeclineRequest = () => {
    const params = {
      friend_user_id: uuid,
      approve: false,
    };
    setTimeout(() => {
      dispatch(handleRequest(params));
      onPressNotification();
    }, Durations.Low);
  };

  const getType = () => {
    switch (type) {
      case NotificationTypes.GAME_REMINDER_NOTIFICATION:
      case NotificationTypes.GAME_INVITATION_NOTIFICATION:
      case NotificationTypes.GAME_INVITATION_ACCEPTED_NOTIFICATION:
      case NotificationTypes.GAME_INVITATION_DECLINED_NOTIFICATION:
      case NotificationTypes.GAME_TIME_LOCATION_UPDATE_NOTIFICATION:
      case NotificationTypes.GAME_CANCELED_NOTIFICATION:
        navigate(BRACKET_PICKUP_PICKLEBALL, {
          screen: GAME_DETAILS,
          params: {
            gameId: parsedMetadata?.game_id,
            isOrganizer: parsedMetadata?.is_organizer,
            gameDayId: parsedMetadata?.game_day_id,
            categoryId: parsedMetadata?.category_id,
            routeFrom: BracketBuilderEnum.InviteCard,
            isGameDayInvite: parsedMetadata?.is_game_day_invite,
          },
        });
        break;
      case NotificationTypes.MATCH_RESULT_UPDATE_NOTIFICATION:
        if (parsedMetadata?.category_id === CountInt.count3) {
          navigate(RECORD_YOUR_GAMES, {
            routeFrom: NOTIFICATIONS,
            recordGameId: parsedMetadata?.game_id,
            recordGameType:
              parsedMetadata?.format_id === CountInt.count1
                ? 'Doubles'
                : 'Singles',
            isOrganizer: parsedMetadata?.is_organizer,
          });
        } else {
          navigate(PICKUP_CREATED_GAMES, {
            gameId: parsedMetadata?.game_id,
            isOrganiser: parsedMetadata?.is_organizer,
            gameFormatId: Number(parsedMetadata?.game_format_id),
            gameDayId: parsedMetadata?.game_day_id,
          });
        }
        break;
      case NotificationTypes.GAME_DELETE_NOTIFICATION:
        navigate(BRACKET_PICKUP_PICKLEBALL, {
          screen: MY_GAMES,
        });
        break;
      case NotificationTypes.FRIEND_INVITATION_NOTIFICATION:
        if (isPendingRequest) {
          navigate(USER_PROFILE_NAVIGATOR, { screen: REQUEST_LIST });
        } else {
          navigate(USER_PROFILE_NAVIGATOR, { screen: FRIENDS });
        }
        break;
      case NotificationTypes.FRIEND_INVITATION_ACCEPTED_NOTIFICATION:
        navigate(USER_PROFILE_NAVIGATOR, { screen: FRIENDS });
        break;
    }
  };

  return (
    <View>
      <View
        style={[
          styles.notificationTileContainer,
          !isOpened ? styles.backgroundColor : { backgroundColor: Color.white },
        ]}>
        <TouchableOpacity
          onPress={() =>
            navigate(USER_PROFILE_NAVIGATOR, {
              screen: USER_PROFILE,
              params: { userId: uuid },
            })
          }
          style={styles.userImageStyle}>
          {getNotificationIcon(type)}
        </TouchableOpacity>
        <TouchableOpacity
          activeOpacity={Opacity.opacity8}
          onPress={() => {
            getType();
            setTimeout(() => {
              onPressNotification();
            }, 100);
          }}
          style={styles.NotificationTextWrapper}>
          <View>
            <Text
              content={getTitle(type)}
              fontFamily={Fonts.interRegular}
              lineHeight={Spacing.large2}
              fontSize={FontSizes.fontSmall4}
              color={Color.lightBlack}
              style={styles.notificationTitleTextStyle}
              links={[
                {
                  text: 'Labels.notification.updatedLocation',
                  onPress: () => {
                    getType();
                    setTimeout(() => {
                      onPressNotification();
                    }, 100);
                  },
                  style: {
                    fontFamily: Fonts.workSansMedium,
                    color: Color.lightBlack,
                  },
                },
                {
                  text: 'Labels.notification.reminder',
                  onPress: () => {
                    getType();
                    setTimeout(() => {
                      onPressNotification();
                    }, 100);
                  },
                  style: {
                    fontFamily: Fonts.workSansMedium,
                    color: Color.lightBlack,
                  },
                },
                {
                  text: 'Friend request',
                  onPress: () => {
                    getType();
                    setTimeout(() => {
                      onPressNotification();
                    }, 100);
                  },
                  style: {
                    fontFamily: Fonts.workSansMedium,
                    color: Color.lightBlack,
                  },
                },
                {
                  text: userName,
                  onPress: () => {
                    getType();
                    setTimeout(() => {
                      onPressNotification();
                    }, 100);
                  },
                  style: {
                    fontFamily: Fonts.workSansMedium,
                    color: Color.lightBlack,
                  },
                },
              ]}
            />
          </View>
          {type === NotificationTypes.FRIEND_INVITATION_NOTIFICATION && (
            <>
              <Text
                fontFamily={Fonts.interRegular}
                lineHeight={Spacing.large2}
                fontSize={FontSizes.fontSmall4}
                content={location}
                style={styles.notificationTitleTextStyle}
              />
              {isPendingRequest ? (
                <View style={styles.buttonRowContainer}>
                  <Button
                    role={ButtonRole.primary}
                    onPress={() => confirmFriendRequest()}
                    title="Buttons.CONFIRM"
                    titleStyle={styles.inviteButtonTextStyle}
                    style={styles.inviteContinueButtonStyle}
                    color={Color.black}
                    activeOpacity={Opacity.opacity7}
                    disabled={isDisabled}
                  />
                  <Button
                    role={ButtonRole.transparentContainerYellow}
                    onPress={() => handleDeclineRequest()}
                    title="Buttons.DECLINE"
                    titleStyle={styles.inviteButtonTextStyle}
                    style={styles.inviteButtonStyle}
                    color={theme.colors.textActive}
                    activeOpacity={Opacity.opacity7}
                    disabled={isDisabled}
                  />
                </View>
              ) : null}
            </>
          )}

          <Text
            fontFamily={Fonts.interRegular}
            lineHeight={Spacing.large2}
            fontSize={FontSizes.fontSmall4}
            content={moment(date)
              .tz(deviceTimezone)
              .format(`${DateFormat.ddd_MMM_D_YYYY} | ${DateFormat.H_MM_A_Z}`)}
            color={Color.lightBlack}
            style={styles.notificationDateTextStyle}
          />
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default NotificationTile;
