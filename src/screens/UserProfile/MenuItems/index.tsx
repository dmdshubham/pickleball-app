import RightChevron from '@assets/images/rightChevron';
import Text from '@components/Text';
import { Color, Height } from '@constants/common';
import { Pressable, View } from 'react-native';
import { MenuItemProps, SettingItemProps } from './types';
import styles from './styles';
import { Labels } from '@constants/labels';
import GhostIcon from '@assets/images/ghostIcon';

export const MenuItem: React.FC<MenuItemProps> = ({
  count,
  label,
  onPress,
  style,
  labelStyle,
}) => {
  return (
    <Pressable style={[styles.settingItem, style]} onPress={onPress}>
      {!!count && <Text style={styles.count} content={`${count}`} />}
      <Text style={[styles.label, labelStyle]} content={label} />
      <RightChevron color={Color.arcticLime} size={Height.height20} />
    </Pressable>
  );
};

export const SettingItem: React.FC<SettingItemProps> = ({
  label,
  value,
  onPress,
  style,
}) => {
  return (
    <Pressable style={[styles.menuItem, style]} onPress={onPress}>
      <View style={styles.ghostIconContainer}>
        <GhostIcon />
      </View>
      <Text style={styles.label} content={label} />
      <Text content={value ? Labels.setStatus.on : Labels.setStatus.off} />
      <RightChevron color={Color.arcticLime} size={Height.height20} />
    </Pressable>
  );
};

export const MenuOptionItem: React.FC<SettingItemProps> = ({
  label,
  onPress,
  icon,
  style,
}) => {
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
  return (
    <Pressable style={[styles.duprMenuOptionItem, style]} onPress={onPress}>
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
