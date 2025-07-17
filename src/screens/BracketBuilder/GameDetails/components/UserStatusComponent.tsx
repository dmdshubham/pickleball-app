import { Image, View } from 'react-native';
import { createGameInfoStyles } from '../styles';
import { UserStatusComponentTypeProps } from '@screens/BracketBuilder/types';
import { CHAT_USER_DEFAULT_PIC } from '@assets/images';
import Text from '@components/Text';
import {
  ButtonRole,
  Color,
  Fonts,
  FontSizes,
  Opacity,
  Percentages,
  Spacing,
} from '@constants/common';
import Button from '@components/Button';
import { startCase } from 'lodash';
import { useTheme } from '@styles/theme/ThemeProvider';

export const UserStatusComponent = ({
  onPressUpdate,
  userData,
  userStatus,
  style,
  isShowUpdateButton,
}: UserStatusComponentTypeProps) => {
  const { theme } = useTheme();
  const GameInfoStyles = createGameInfoStyles(theme);
  return (
    <View style={[GameInfoStyles.userStatusRowContainer, style]}>
      <View style={GameInfoStyles.userProfilePicture}>
        <Image
          source={
            userData?.profile_image
              ? { uri: userData?.profile_image }
              : CHAT_USER_DEFAULT_PIC
          }
          style={GameInfoStyles.profileImageStyle}
        />
      </View>
      <View style={GameInfoStyles.useNameWrapper}>
        <Text
          fontFamily={Fonts.workSansMedium}
          fontSize={FontSizes.fontMedium1}
          content={userData?.first_name + ' ' + userData?.last_name}
          style={GameInfoStyles.userNameTextStyle}
          lineHeight={Spacing.large3}
        />
        {userStatus && (
          <Text
            fontFamily={Fonts.interRegular}
            fontSize={FontSizes.fontSmall4}
            style={GameInfoStyles.userStatusTextStyle}
            content={startCase(userStatus)}
            lineHeight={Spacing.large2}
          />
        )}
      </View>
      {isShowUpdateButton && (
        <Button
          width={Percentages.percent35}
          style={GameInfoStyles.updateButton}
          title="Buttons.UPDATE"
          role={ButtonRole.transparentContainerYellow}
          onPress={onPressUpdate}
          activeOpacity={Opacity.opacity8}
          titleStyle={GameInfoStyles.goToGameDayTextStyle}
        />
      )}
    </View>
  );
};
