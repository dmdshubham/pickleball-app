import { TouchableOpacity, View } from 'react-native';
import Text from '@components/Text';
import { Color, Fonts, FontSizes, Opacity, Spacing } from '@constants/common';
import { SwitchHeaderButtonProps } from '@screens/BracketBuilder/types';
import { useTheme } from '@styles/theme/ThemeProvider';
import { createSwitchHeaderStyles } from './styles';

export const SwitchHeaderButton = ({
  title,
  selected,
  count,
  onPress,
  style,
  containerStyle,
}: SwitchHeaderButtonProps) => {
  const { theme } = useTheme();
  const styles = createSwitchHeaderStyles(theme);
  return (
    <TouchableOpacity
      activeOpacity={Opacity.opacity7}
      onPress={onPress}
      style={[styles.tabSize, selected && styles.selectedTab, containerStyle]}>
      <View style={[styles.switchButtonStyle, style]}>
        <Text
          color={selected ? theme.colors.primary : Color.aquaMarine1}
          style={styles.switchButtonTitle}
          content={title}
          fontFamily={Fonts.workSansMedium}
          fontSize={FontSizes.fontMedium1}
          lineHeight={Spacing.large3}
        />
        <View
          style={[
            styles.countBackground,
            count === '99+' ? { width: Spacing.xLarge2 } : null,

            !count && styles.transparent,
            count && selected && { backgroundColor: theme.colors.primary },
          ]}>
          {count ? (
            <Text
              content={String(count)}
              style={styles.countText}
              color={theme.colors.background}
              fontFamily={Fonts.interRegular}
              lineHeight={Spacing.large2}
            />
          ) : null}
        </View>
      </View>
    </TouchableOpacity>
  );
};
