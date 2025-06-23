import RightChevron from '@assets/images/rightChevron';
import Text from '@components/Text';
import { BorderWidth, Color, Height } from '@constants/common';
import { Pressable, View } from 'react-native';
import { MenuItemProps, SettingItemProps } from './types';
import { createStyles } from './styles';
import { Labels } from '@constants/labels';
import GhostIcon from '@assets/images/ghostIcon';
import { useTheme } from '@styles/theme/ThemeProvider';
export const MenuItem: React.FC<MenuItemProps> = ({
  count,
  label,
  onPress,
  style,
  labelStyle,
}) => {
  const { theme } = useTheme();

  const styles = createStyles(theme);

  return (
    <Pressable style={[styles.settingItem, style]} onPress={onPress}>
      {!!count && <Text style={styles.count} content={`${count}`} />}
      <Text style={[styles.label, labelStyle]} content={label} />
      <RightChevron color={theme.colors.primary} size={Height.height20} />
    </Pressable>
  );
};

export const SettingItem: React.FC<SettingItemProps> = ({
  label,
  value,
  onPress,
  style,
}) => {
  const { theme } = useTheme();

  const styles = createStyles(theme);

  return (
    <Pressable style={[styles.menuItem, style]} onPress={onPress}>
      <View style={styles.ghostIconContainer}>
        <GhostIcon color={theme.colors.primary} />
      </View>
      <Text style={styles.label} content={label} />
      <Text content={value ? Labels.setStatus.on : Labels.setStatus.off} />
      <RightChevron color={theme.colors.primary} size={Height.height20} />
    </Pressable>
  );
};

export const MenuOptionItem: React.FC<SettingItemProps> = ({
  label,
  onPress,
  icon,
  style,
}) => {
  const { theme } = useTheme();

  const styles = createStyles(theme);

  return (
    <Pressable style={[styles.menuOptionItem, style]} onPress={onPress}>
      <View style={styles.menuOptionIcon}>{icon}</View>
      <Text style={styles.menuOptionlabel} content={label} />
    </Pressable>
  );
};

export const DuprMenuItem: React.FC<SettingItemProps> = ({
  label,
  count,
  onPress,
  icon,
  style,
  isSelfRating = false,
}) => {
  const { theme } = useTheme();

  const styles = createStyles(theme);

  return (
    <Pressable
      style={[
        styles.duprMenuOptionItem,
        style,
        !theme?.dark
          ? {
              borderColor: Color.lightThemeBorder,
              borderWidth: BorderWidth.small1,
            }
          : null,
      ]}
      onPress={onPress}>
      <View style={styles.ghostIconContainer}>{icon}</View>
      <Text style={styles.label} content={label} />
      {isSelfRating && count != Labels.myAccount.noRatingInShort ? (
        <Text
          style={styles.selfRating}
          content={`(${Labels.myAccount.self})`}
        />
      ) : null}
      <Text style={styles.duprCount} content={`${count}`} />
    </Pressable>
  );
};
