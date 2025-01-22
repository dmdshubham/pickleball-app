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
        <Image
          source={{ uri: profileUrl }}
          style={playerSearchModalStyles.avatar}
        />
          ) : null}
        <View style={playerSearchModalStyles.userInfoContainer}>
          <Text
            fontSize={rf(FontSizes.fontMedium1)}
            content={title}
            style={playerSearchModalStyles.username}
          />
            {!isBlankSubstitution ? (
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
