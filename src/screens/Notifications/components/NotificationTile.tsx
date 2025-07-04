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
import { NotificationsType } from '@enums/ENUM';
import Button from '@components/Button';
import { useTheme } from '@styles/theme/ThemeProvider';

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

  return (
    <TouchableOpacity
      activeOpacity={Opacity.opacity8}
      onPress={onPressNotification}>
      <View
        style={[
          styles.notificationTileContainer,
          !isOpened ? styles.backgroundColor : { backgroundColor: Color.white },
        ]}>
        <View style={styles.userImageStyle}>
          <Image style={styles.imageStyle} source={{ uri: userImage }} />
        </View>
        <View style={styles.NotificationTextWrapper}>
          <Text
            fontFamily={Fonts.workSansMedium}
            lineHeight={Spacing.large2}
            fontSize={FontSizes.fontSmall4}
            content={title}
            style={styles.notificationTitleTextStyle}
          />
          {type === NotificationsType.INVITE && (
            <View style={styles.buttonRowContainer}>
              <Button
                role={ButtonRole.primary}
                onPress={() => {}}
                title="Buttons.CONTINUE"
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
                color={Color.white}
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
            color={Color.lightWhite}
            style={styles.notificationDateTextStyle}
          />
        </View>
      </View>
    </TouchableOpacity>
  );
};

export default NotificationTile;
