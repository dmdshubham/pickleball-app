import { CHAT_USER_DEFAULT_PIC } from '@assets/images';
import Text from '@components/Text';
import { Color, Fonts, FontSizes, Opacity, Spacing } from '@constants/common';
import { playerSearchModalStyles } from '@screens/BracketBuilder/styles';
import { PlayerStatusBadgeProps } from '@screens/BracketBuilder/types';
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
}: PlayerStatusBadgeProps) => {
  const isProfilePic = profileUrl ? { uri: profileUrl } : CHAT_USER_DEFAULT_PIC;
  const playerName = title ? title : 'Labels.brackets.unnamed';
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
            <View style={playerSearchModalStyles.imageStyle}>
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
              fontFamily={Fonts.workSansRegular}
              content={playerName}
              style={playerSearchModalStyles.username}
            />
            {!isBlankSubstitution && subTitle ? (
              <Text
                fontSize={
                  ratings ? FontSizes.fontSmall4 : FontSizes.fontMedium1
                }
                fontFamily={Fonts.workSansRegular}
                lineHeight={Spacing.large2}
                content={subTitle}
                color={Color.white}
              />
            ) : null}
            {!isBlankSubstitution && ratings ? (
              <Text
                fontSize={FontSizes.fontSmall4}
                content={ratings}
                fontFamily={Fonts.workSansRegular}
                lineHeight={Spacing.large2}
                color={Color.white}
              />
            ) : null}
          </View>
          <TouchableOpacity
            disabled={disabledTextButton}
            activeOpacity={Opacity.opacity6}
            onPress={onPress && onPress}>
            <Text
              fontSize={rf(FontSizes.fontMedium1)}
              content={buttonTitle ?? ''}
              style={playerSearchModalStyles.username}
            />
          </TouchableOpacity>
        </View>
      </View>
    </TouchableOpacity>
  );
};

export default PlayerStatusBadge;
