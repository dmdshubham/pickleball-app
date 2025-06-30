import { TouchableOpacity, View } from 'react-native';
import Text from '@components/Text';
import { Color, Opacity } from '@constants/common';
import { createStyles } from '@screens/BracketBuilder/styles';
import { SwitchHeaderButtonProps } from '@screens/BracketBuilder/types';
import { useTheme } from '@styles/theme/ThemeProvider';

export const SwitchHeaderButton = ({
  title,
  selected,
  count,
  onPress,
  style,
  containerStyle,
}: SwitchHeaderButtonProps) => {
  const { theme } = useTheme();
  const bracketBuilderStyles = createStyles(theme);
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
          color={
            selected
              ? theme.dark
                ? Color.white
                : Color.black
              : Color.aquaMarine1
          }
          style={bracketBuilderStyles.switchButtonTitle}
          content={title}
        />
        {count ? (
          <View style={bracketBuilderStyles.countBackground}>
            <Text
              content={String(count)}
              style={
                ([bracketBuilderStyles.countText],
                !theme.dark ? { color: Color.white } : null)
              }
            />
          </View>
        ) : null}
      </View>
    </TouchableOpacity>
  );
};
