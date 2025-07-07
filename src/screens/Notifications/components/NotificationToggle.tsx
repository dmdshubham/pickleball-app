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
import { createNotificationSettingStyles } from '../styles';
import moment from 'moment-timezone';
import { NotificationsType } from '@enums/ENUM';
import Button from '@components/Button';
import ToggleSwitch from '@components/ToggleSwitch';
import { useTheme } from '@styles/theme/ThemeProvider';

interface NotificationToggleProps {
  title: string;
  isToggled: boolean;
  onChangeToggle: (val: boolean) => void;
}
const NotificationToggle = ({
  title,
  isToggled,
  onChangeToggle,
}: NotificationToggleProps) => {
  const { theme } = useTheme();
  const notificationSettingStyles = createNotificationSettingStyles(theme);
  return (
    <View style={notificationSettingStyles.notificationToggleContainer}>
      <View style={notificationSettingStyles.notificationTitleWrapper}>
        <Text
          fontFamily={Fonts.workSansMedium}
          fontSize={FontSizes.fontMedium1}
          lineHeight={Spacing.large3}
          color={theme.colors.text}
          content={title}
        />
      </View>
      <View style={notificationSettingStyles.notificationToggleWrapper}>
        <ToggleSwitch onChangeToggle={onChangeToggle} isToggled={isToggled} />
      </View>
    </View>
  );
};

export default NotificationToggle;
