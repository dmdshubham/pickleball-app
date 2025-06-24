import Text from '@components/Text';
import { commonStyles } from '@styles/globalStyles';
import { TouchableOpacity, View } from 'react-native';
import { createStyles } from './styles';
import { ReactNode } from 'react';
import { useTheme } from '@styles/theme/ThemeProvider';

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
  const globalStyles = commonStyles(theme);
  return (
    <TouchableOpacity
      onPress={() => handleItemClick(item.label)}
      key={item.index}
      style={styles.menuStyle}>
      <View style={[globalStyles.yelloCircle, styles.marginLeft8]}>
        {item.image}
      </View>
      <Text content={item.label} style={styles.textStyle} />
    </TouchableOpacity>
  );
};

export default MenuList;
