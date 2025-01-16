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
  disabled,
  buttonTitle,
  backgroundColor = Color.iris,
}: PlayerStatusBadgeProps) => {
  return (
    <View
      style={[
        playerSearchModalStyles.subsPlayerStyle,
        {
          backgroundColor: backgroundColor,
        },
      ]}>
      <View style={playerSearchModalStyles.userItemContainer}>
        <Image
          source={{ uri: profileUrl }}
          style={playerSearchModalStyles.avatar}
        />
        <View style={playerSearchModalStyles.userInfoContainer}>
          <Text
            fontSize={rf(FontSizes.fontMedium1)}
            content={title}
            style={playerSearchModalStyles.username}
          />
          <Text
            fontSize={rf(FontSizes.fontMedium1)}
            content={subTitle}
            style={playerSearchModalStyles.username}
          />
        </View>
        <TouchableOpacity
          disabled={disabled}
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
  );
};

export default PlayerStatusBadge;
