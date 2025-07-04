import Text from '@components/Text';
import { commonStyles } from '@styles/globalStyles';
import { TouchableOpacity, View } from 'react-native';
import { createStyles } from './styles';
import { ReactNode } from 'react';
import { useTheme } from '@styles/theme/ThemeProvider';
import RightChevron from '@assets/images/rightChevron';
import { Height } from '@constants/common';

interface RenderItemProps {
  index?: string;
  image: ReactNode;
  label: string;
}

interface MenuListProps {
  item: RenderItemProps;
  handleItemClick: (label: string) => void;
}

const MenuList = ({ item, handleItemClick }: MenuListProps) => {
  const { theme } = useTheme();
  const styles = createStyles(theme);
  return (
    <TouchableOpacity
      onPress={() => handleItemClick(item.label)}
      key={item.index}
      style={[
        styles.menuStyle,
      ]}>
      <View style={styles.marginLeft8}>{item.image}</View>
      <Text content={item.label} style={[styles.textStyle, { flex: 1 }]} />
      <View style={styles.chevronIcon}>
        {item.label !== 'Labels.myAccount.logout' && <RightChevron color={theme.colors.primary} size={Height.height14} />}
      </View>
    </TouchableOpacity>
  );
};

export default MenuList;
