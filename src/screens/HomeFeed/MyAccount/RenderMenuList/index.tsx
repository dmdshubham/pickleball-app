import Text from '@components/Text';
import globalStyles from '@styles/globalStyles';
import { TouchableOpacity, View } from 'react-native';
import { styles } from './styles';
import { ReactNode } from 'react';

interface RenderItemProps {
  index?: string;
  image: ReactNode;
  label: string;
}

const RenderMenuList = (
  item: RenderItemProps,
  handleItemClick: (label: string) => void,
) => {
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

export default RenderMenuList;
