import { Image, TouchableOpacity, View } from 'react-native';
import Text from '@components/Text';
import {
  ButtonRole,
  Color,
  DateFormat,
  Fonts,
  FontSizes,
  Opacity,
  Percentages,
  Spacing,
} from '@constants/common';
import { createStyles } from '../styles';
import moment from 'moment-timezone';
import { NotificationTypes } from '@enums/ENUM';
import Button from '@components/Button';
import { useTheme } from '@styles/theme/ThemeProvider';
import PendingNotiIcon from '@assets/images/pendingNotiIcon';
import ReminderNotiIcon from '@assets/images/reminderNotiIcon';
import TimeUpdateNotiIcon from '@assets/images/timeUpdateNotiIcon';
import UpdateLocationNotiIcon from '@assets/images/updateLocationNotiIcon';
import CancelNotiIcon from '@assets/images/cancelNotiIcon';
import { DefaultBoyImg, DefaultUserImg } from '@assets/images';

interface NotificationTileProps {
  title: string;
  date: string;
  userImage: string;
  type: string;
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
}: NotificationTileProps) => {
  const deviceTimezone = moment.tz.guess();
  const { theme } = useTheme();
  const styles = createStyles(theme);

  const getNotificationIcon = (type: number) => {
    switch (type) {
      case NotificationTypes.GAME_REMINDER_NOTIFICATION:
        return <ReminderNotiIcon />;
      case NotificationTypes.GAME_TIME_LOCATION_UPDATE_NOTIFICATION:
        return <UpdateLocationNotiIcon />;
      case NotificationTypes.GAME_DELETE_NOTIFICATION:
        return <CancelNotiIcon />;
      case NotificationTypes.FRIEND_INVITATION_ACCEPTED_NOTIFICATION ||
        NotificationTypes.FRIEND_INVITATION_NOTIFICATION ||
        NotificationTypes.GAME_INVITATION_ACCEPTED_NOTIFICATION ||
        NotificationTypes.GAME_INVITATION_DECLINED_NOTIFICATION:
        <Image style={styles.imageStyle} source={{ uri: userImage }} />;
      default:
        return <DefaultUserImg />; //
    }
  };
  return (
    <TouchableOpacity
      activeOpacity={Opacity.opacity8}
      onPress={onPressNotification}>
      <View
        style={[
          styles.notificationTileContainer,
          !isOpened ? styles.backgroundColor : { backgroundColor: Color.white },
        ]}>
        <View style={styles.userImageStyle}>{getNotificationIcon(type)}</View>
        <View style={styles.NotificationTextWrapper}>
          <Text
            fontFamily={Fonts.workSansMedium}
            lineHeight={Spacing.large2}
            fontSize={FontSizes.fontSmall4}
            content={title}
            style={styles.notificationTitleTextStyle}
          />
          {type === NotificationTypes.FRIEND_INVITATION_NOTIFICATION && (
            <View style={styles.buttonRowContainer}>
              <Button
                role={ButtonRole.primary}
                onPress={() => {}}
                title="Buttons.CONFIRM"
                titleStyle={styles.inviteButtonTextStyle}
                style={styles.inviteContinueButtonStyle}
                color={Color.black}
                activeOpacity={Opacity.opacity7}
              />
              <Button
                role={ButtonRole.transparentContainerYellow}
                onPress={() => {}}
                title="Buttons.DECLINE"
                titleStyle={styles.inviteButtonTextStyle}
                style={styles.inviteButtonStyle}
                color={theme.colors.textActive}
                activeOpacity={Opacity.opacity7}
              />
            </View>
          )}
          <Text
            fontFamily={Fonts.interRegular}
            lineHeight={Spacing.large2}
            fontSize={FontSizes.fontSmall4}
            content={moment(date)
              .tz(deviceTimezone)
              .format(`${DateFormat.MMM_D}, ${DateFormat.H_MM_A_Z}`)}
            color={Color.greyDim}
            style={styles.notificationDateTextStyle}
          />
        </View>
      </View>
    </TouchableOpacity>
  );
};

export default NotificationTile;
