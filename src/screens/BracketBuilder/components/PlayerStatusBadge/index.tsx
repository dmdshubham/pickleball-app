import { CHAT_USER_DEFAULT_PIC } from '@assets/images';
import Text from '@components/Text';
import { Color, FontSizes, Opacity } from '@constants/common';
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
        <View style={playerSearchModalStyles.userItemContainer}>
          {!isBlankSubstitution ? (
            <View style={playerSearchModalStyles.imageStyle}>
            <Image
              source={isProfilePic}
              style={playerSearchModalStyles.avatar}
            />
            </View>
          ) : null}
          <View style={playerSearchModalStyles.userInfoContainer}>
            <Text
              fontSize={rf(FontSizes.fontMedium1)}
              content={playerName}
              style={playerSearchModalStyles.username}
            />
            {!isBlankSubstitution && title ? (
              <Text
                fontSize={rf(FontSizes.fontMedium1)}
                content={subTitle}
                style={playerSearchModalStyles.username}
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
