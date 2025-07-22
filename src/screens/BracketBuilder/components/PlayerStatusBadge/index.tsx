import { CHAT_USER_DEFAULT_PIC } from '@assets/images';
import Text from '@components/Text';
import { Color, Fonts, FontSizes, Opacity, Spacing } from '@constants/common';
import { createPlayerSearchModalStyles } from '@screens/BracketBuilder/styles';
import { PlayerStatusBadgeProps } from '@screens/BracketBuilder/types';
import { useTheme } from '@styles/theme/ThemeProvider';
import { rf } from '@utils/commonUtils';
import { Image, TouchableOpacity, View } from 'react-native';

const PlayerStatusBadge = ({
  profileUrl,
  title,
  subTitle,
  onPress,
  disabledTextButton,
  buttonTitle,
  backgroundColor = Color.iris,
  style,
  onPressPlayer,
  isTouchable,
  isBlankSubstitution,
  ratings,
  playerInfoStyle,
  playerRowContainer,
  isSelected,
  buttonColor,
  address,
}: PlayerStatusBadgeProps) => {
  const isProfilePic = profileUrl ? { uri: profileUrl } : CHAT_USER_DEFAULT_PIC;
  const playerName = title ? title : 'Labels.brackets.unnamed';
  const { theme } = useTheme();
  const playerSearchModalStyles = createPlayerSearchModalStyles(theme);
  return (
    <TouchableOpacity
      onPress={onPressPlayer}
      activeOpacity={isTouchable ? Opacity.opacity7 : Opacity.opacity10}>
      <View
        style={[
          playerSearchModalStyles.subsPlayerStyle,
          style,
          { backgroundColor: backgroundColor },
        ]}>
        <View
          style={[
            playerSearchModalStyles.userItemContainer,
            playerRowContainer,
          ]}>
          {!isBlankSubstitution ? (
            <View
              style={[
                playerSearchModalStyles.imageStyle,
                {
                  borderColor: isSelected
                    ? theme.colors.textInActive
                    : theme.colors.borderWhite,
                },
              ]}>
              <Image
                source={isProfilePic}
                style={playerSearchModalStyles.avatar}
              />
            </View>
          ) : null}
          <View
            style={[
              playerSearchModalStyles.userInfoContainer,
              playerInfoStyle,
            ]}>
            <Text
              fontSize={FontSizes.fontMedium1}
              fontFamily={Fonts.workSansMedium}
              content={playerName}
              color={isSelected ? theme.colors.buttonText : theme.colors.text}
            />
            {!isBlankSubstitution && subTitle ? (
              <Text
                fontSize={
                  ratings ? FontSizes.fontSmall4 : FontSizes.fontMedium1
                }
                fontFamily={Fonts.interRegular}
                lineHeight={Spacing.large2}
                content={subTitle}
                color={isSelected ? theme.colors.buttonText : theme.colors.text}
              />
            ) : null}
            {!isBlankSubstitution && address ? (
              <Text
                fontSize={FontSizes.fontSmall4}
                fontFamily={Fonts.interRegular}
                lineHeight={Spacing.large2}
                content={address}
                color={isSelected ? theme.colors.buttonText : theme.colors.text}
              />
            ) : null}
            {!isBlankSubstitution && ratings ? (
              <Text
                fontSize={FontSizes.fontSmall4}
                content={ratings}
                fontFamily={Fonts.workSansRegular}
                lineHeight={Spacing.large2}
                color={isSelected ? theme.colors.buttonText : theme.colors.text}
              />
            ) : null}
          </View>
          <TouchableOpacity
            disabled={disabledTextButton}
            activeOpacity={Opacity.opacity6}
            onPress={onPress && onPress}>
            <Text
              fontSize={FontSizes.fontMedium1}
              content={buttonTitle ?? ''}
              color={
                buttonColor
                  ? buttonColor
                  : isSelected
                    ? theme.colors.background
                    : theme.colors.primary
              }
              fontFamily={Fonts.workSansMedium}
            />
          </TouchableOpacity>
        </View>
      </View>
    </TouchableOpacity>
  );
};

export default PlayerStatusBadge;
