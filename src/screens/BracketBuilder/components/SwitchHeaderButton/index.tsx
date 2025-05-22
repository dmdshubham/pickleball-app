import { TouchableOpacity, View } from 'react-native';
import Text from '@components/Text';
import { Color, Opacity } from '@constants/common';
import { bracketBuilderStyles } from '@screens/BracketBuilder/styles';
import { SwitchHeaderButtonProps } from '@screens/BracketBuilder/types';

export const SwitchHeaderButton = ({
  title,
  selected,
  count,
  onPress,
  style,
  containerStyle,
}: SwitchHeaderButtonProps) => {
  return (
    <TouchableOpacity
      activeOpacity={Opacity.opacity7}
      onPress={onPress}
      style={[
        bracketBuilderStyles.tabSize,
        selected && bracketBuilderStyles.selectedTab,
        containerStyle,
      ]}>
      <View style={[bracketBuilderStyles.switchButtonStyle, style]}>
        <Text
          color={selected ? Color.white : Color.aquaMarine1}
          style={bracketBuilderStyles.switchButtonTitle}
          content={title}
        />
        {count ? (
          <View style={bracketBuilderStyles.countBackground}>
            <Text
              content={String(count)}
              style={bracketBuilderStyles.countText}
            />
          </View>
        ) : null}
      </View>
    </TouchableOpacity>
  );
};
